import { createClient } from "npm:@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function parseChannelInput(input: string): { type: "id" | "handle" | "username"; value: string } | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^UC[A-Za-z0-9_-]{20,}$/.test(trimmed)) return { type: "id", value: trimmed };

  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    const parts = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    if (parts[0]?.startsWith("@")) return { type: "handle", value: parts[0].slice(1) };
    if (parts[0] === "channel" && parts[1]) return { type: "id", value: parts[1] };
    if ((parts[0] === "c" || parts[0] === "user") && parts[1]) return { type: "username", value: parts[1] };
    if (parts[0]) return { type: "handle", value: parts[0].startsWith("@") ? parts[0].slice(1) : parts[0] };
  } catch (_) {
    const v = trimmed.startsWith("@") ? trimmed.slice(1) : trimmed;
    return { type: "handle", value: v };
  }
  return null;
}

async function resolveChannelId(parsed: { type: "id" | "handle" | "username"; value: string }, apiKey: string): Promise<string | null> {
  if (parsed.type === "id") return parsed.value;

  if (parsed.type === "handle") {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=id&forHandle=@${encodeURIComponent(parsed.value)}&key=${apiKey}`);
    const j = await r.json();
    console.log("forHandle response:", JSON.stringify(j).slice(0, 300));
    if (j.items?.[0]?.id) return j.items[0].id;
  }

  if (parsed.type === "username") {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=id&forUsername=${encodeURIComponent(parsed.value)}&key=${apiKey}`);
    const j = await r.json();
    console.log("forUsername response:", JSON.stringify(j).slice(0, 300));
    if (j.items?.[0]?.id) return j.items[0].id;
  }

  // Fallback: search (try with @ prefix for handles, then bare term)
  const searchTerms = parsed.type === "handle" ? [`@${parsed.value}`, parsed.value] : [parsed.value];
  for (const term of searchTerms) {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&maxResults=1&q=${encodeURIComponent(term)}&key=${apiKey}`);
    const j = await r.json();
    console.log(`search "${term}" response:`, JSON.stringify(j).slice(0, 300));
    const id = j.items?.[0]?.snippet?.channelId ?? j.items?.[0]?.id?.channelId;
    if (id) return id;
  }
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const apiKey = Deno.env.get("YOUTUBE_API_KEY");
    const adminPassword = Deno.env.get("ADMIN_PASSWORD");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!apiKey || !adminPassword || !supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: "Server not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { url, password } = await req.json().catch(() => ({}));

    if (!password || typeof password !== "string" || password !== adminPassword) {
      return new Response(JSON.stringify({ error: "Invalid password" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!url || typeof url !== "string" || url.length > 500) {
      return new Response(JSON.stringify({ error: "Invalid url" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const parsed = parseChannelInput(url);
    if (!parsed) {
      return new Response(JSON.stringify({ error: "Could not parse channel from URL" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const channelId = await resolveChannelId(parsed, apiKey);
    if (!channelId) {
      return new Response(JSON.stringify({ error: "Channel not found" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const detailsRes = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${apiKey}`);
    const details = await detailsRes.json();
    const item = details.items?.[0];
    if (!item) {
      return new Response(JSON.stringify({ error: "Channel details not available" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const channelData = {
      channel_id: item.id,
      channel_name: item.snippet?.title ?? "Unknown",
      subscriber_count: Number(item.statistics?.subscriberCount ?? 0),
      thumbnail_url:
        item.snippet?.thumbnails?.high?.url ??
        item.snippet?.thumbnails?.medium?.url ??
        item.snippet?.thumbnails?.default?.url ??
        "",
      channel_url: `https://www.youtube.com/channel/${item.id}`,
    };

    // Insert with service role (bypasses RLS) — safe because password was verified server-side.
    const supabase = createClient(supabaseUrl, serviceKey);
    const { error: insertError } = await supabase
      .from("channels")
      .upsert(channelData, { onConflict: "channel_id" });

    if (insertError) {
      return new Response(JSON.stringify({ error: insertError.message }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true, channel: channelData }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    console.error("fetch-youtube-channel error", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
