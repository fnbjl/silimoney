const corsHeaders = {
  "Access‑Control‑Allow‑Origin": "*",
  "Access‑Control‑Allow‑Methods": "GET,POST,OPTIONS",
  "Access‑Control‑Allow‑Headers": "*",
};

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (request.method === "POST") {
    const payload = await request.text();
    await env.ASSET_KV.put("asset_db", payload);
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method === "GET") {
    const raw = await env.ASSET_KV.get("asset_db");
    return new Response(raw || "{}", {
      headers: { ...corsHeaders, "Content‑Type": "application/json" }
    });
  }
  return new Response("method not allowed", { status: 405, headers: corsHeaders });
}
