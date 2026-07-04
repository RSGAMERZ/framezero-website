const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function parseChannelInput(input: string) {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^UC[A-Za-z0-9_-]{20,}$/.test(trimmed)) return { type: "id" as const, value: trimmed };
  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    const parts = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    if (parts[0]?.startsWith("@")) return { type: "handle" as const, value: parts[0].slice(1) };
    if (parts[0] === "channel" && parts[1]) return { type: "id" as const, value: parts[1] };
    if ((parts[0] === "c" || parts[0] === "user") && parts[1]) return { type: "username" as const, value: parts[1] };
    if (parts[0]) return { type: "handle" as const, value: parts[0].startsWith("@") ? parts[0].slice(1) : parts[0] };
  } catch {
    const v = trimmed.startsWith("@") ? trimmed.slice(1) : trimmed;
    return { type: "handle" as const, value: v };
  }
  return null;
}

async function fetchChannelById(id: string, apiKey: string) {
  const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${encodeURIComponent(id)}&key=${apiKey}`);
  const j = await r.json();
  return j.items?.[0] ?? null;
}

async function resolveChannel(parsed: { type: "id" | "handle" | "username"; value: string }, apiKey: string) {
  if (parsed.type === "id") return await fetchChannelById(parsed.value, apiKey);
  if (parsed.type === "handle") {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet&forHandle=@${encodeURIComponent(parsed.value)}&key=${apiKey}`);
    const j = await r.json();
    if (j.items?.[0]) return j.items[0];
  }
  if (parsed.type === "username") {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet&forUsername=${encodeURIComponent(parsed.value)}&key=${apiKey}`);
    const j = await r.json();
    if (j.items?.[0]) return j.items[0];
  }
  const terms = parsed.type === "handle" ? [`@${parsed.value}`, parsed.value] : [parsed.value];
  for (const t of terms) {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&maxResults=1&q=${encodeURIComponent(t)}&key=${apiKey}`);
    const j = await r.json();
    const id = j.items?.[0]?.id?.channelId ?? j.items?.[0]?.snippet?.channelId;
    if (id) {
      const item = await fetchChannelById(id, apiKey);
      if (item) return item;
    }
  }
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const apiKey = Deno.env.get("YOUTUBE_API_KEY");
    const adminPassword = Deno.env.get("ADMIN_PASSWORD");
    if (!apiKey || !adminPassword) {
      return new Response(JSON.stringify({ error: "Server not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { url, password } = await req.json().catch(() => ({}));
    if (password !== adminPassword) {
      return new Response(JSON.stringify({ error: "Invalid password" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!url || typeof url !== "string") {
      return new Response(JSON.stringify({ error: "Invalid url" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const parsed = parseChannelInput(url);
    if (!parsed) {
      return new Response(JSON.stringify({ error: "Could not parse channel" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const item = await resolveChannel(parsed, apiKey);
    if (!item) {
      return new Response(JSON.stringify({ error: "Channel not found" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    return new Response(JSON.stringify({
      success: true,
      channel_name: item.snippet?.title ?? "",
      channel_logo_url: item.snippet?.thumbnails?.high?.url ?? item.snippet?.thumbnails?.medium?.url ?? item.snippet?.thumbnails?.default?.url ?? "",
      channel_url: `https://www.youtube.com/channel/${item.id}`,
    }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
