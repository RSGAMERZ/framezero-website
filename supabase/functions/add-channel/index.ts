import { createClient } from "npm:@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const adminPassword = Deno.env.get("ADMIN_PASSWORD");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!adminPassword || !supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: "Server not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json().catch(() => ({}));
    const { password, channel_name, subscriber_count, thumbnail_url, channel_url, gradient, verify_only } = body ?? {};

    if (!password || typeof password !== "string" || password !== adminPassword) {
      return new Response(JSON.stringify({ error: "Invalid password" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (verify_only === true) {
      return new Response(JSON.stringify({ success: true, verified: true }), {
        status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const name = typeof channel_name === "string" ? channel_name.trim() : "";
    const subs = Number(subscriber_count);
    const thumb = typeof thumbnail_url === "string" ? thumbnail_url.trim() : "";
    const cUrl = typeof channel_url === "string" ? channel_url.trim() : "";

    if (!name || name.length > 200) {
      return new Response(JSON.stringify({ error: "Invalid channel name" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!Number.isFinite(subs) || subs < 0 || subs > 1e12) {
      return new Response(JSON.stringify({ error: "Invalid subscriber count" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!thumb || thumb.length > 1000 || !/^https?:\/\//i.test(thumb)) {
      return new Response(JSON.stringify({ error: "Invalid logo URL" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!cUrl || cUrl.length > 1000 || !/^https?:\/\//i.test(cUrl)) {
      return new Response(JSON.stringify({ error: "Invalid channel URL" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const allowedGradients = ["gold","blue","purple","pink","cyan","emerald","crimson","sunset","midnight"];
    const grad = typeof gradient === "string" && allowedGradients.includes(gradient) ? gradient : "gold";

    const channelData = {
      channel_id: `manual_${crypto.randomUUID()}`,
      channel_name: name,
      subscriber_count: Math.floor(subs),
      thumbnail_url: thumb,
      channel_url: cUrl,
      gradient: grad,
    };

    const supabase = createClient(supabaseUrl, serviceKey);
    const { error: insertError } = await supabase.from("channels").insert(channelData);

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
    console.error("add-channel error", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
