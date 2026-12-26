// Deployed on Cloudflare as "beam-api", with the D1 database "beam-mailing-list" bound as DB.
// The site reaches it at /api/* through the rewrite in vercel.json.
const SITE = "https://www.beamumn.org";
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const HOURLY_CAP = 300;
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/health") {
      try { await env.DB.prepare("SELECT 1 FROM mailing_list LIMIT 1").all(); return json({ ok: true }); }
      catch { return json({ ok: false }, 503); }
    }
    if (pathname !== "/subscribe") return json({ ok: false, error: "Not found" }, 404);
    if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
    if (Number(request.headers.get("content-length") || 0) > 4096) return json({ ok: false, error: "Too large" }, 413);
    const isJson = (request.headers.get("content-type") || "").includes("application/json");
    const done = (state, status, error) => isJson
      ? json(error ? { ok: false, error } : { ok: true }, status)
      : Response.redirect(SITE + (state === "ok" ? "/joined" : "/joined?error=1"), 303);
    let data;
    try { data = isJson ? await request.json() : Object.fromEntries(await request.formData()); }
    catch { return done("bad", 400, "That request could not be read."); }
    if (data && data.website) return done("ok", 200);
    const email = String((data && data.email) || "").trim().toLowerCase();
    if (email.length > 254 || !EMAIL.test(email)) return done("bad", 400, "Check the email address and try again.");
    try {
      const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM mailing_list WHERE created_at > strftime('%Y-%m-%dT%H:%M:%SZ','now','-1 hour')").first();
      if (recent.n >= HOURLY_CAP) return done("bad", 429, "The list is busy right now. Try again in an hour, or email beam@umn.edu.");
      await env.DB.prepare("INSERT INTO mailing_list (email) VALUES (?1) ON CONFLICT(email) DO NOTHING").bind(email).run();
      return done("ok", 200);
    } catch (e) {
      console.error("subscribe failed", e && e.message);
      return done("bad", 503, "The list did not save your address. Email beam@umn.edu and we will add you.");
    }
  }
};
