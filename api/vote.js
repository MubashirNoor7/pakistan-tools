// Kalkio helpful votes. Counts only: no name, email, IP, or location is
// stored or logged. Storage is Upstash Redis via its REST API, reached with
// server-side environment variables. Two naming sets are accepted: the
// Upstash names (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) or the
// Vercel KV names (KV_REST_API_URL / KV_REST_API_TOKEN), which Vercel adds
// automatically when a KV store is connected to the project. Never put a
// token in page code. Same contract as the FreeForAll vote endpoint, with
// kalkio:vote: key prefixes and an ESM export (this repo uses type: module).
function env(name, fallback) {
  return process.env[name] || process.env[fallback] || "";
}
const UPSTASH_URL = env("UPSTASH_REDIS_REST_URL", "KV_REST_API_URL");
const UPSTASH_TOKEN = env("UPSTASH_REDIS_REST_TOKEN", "KV_REST_API_TOKEN");

function validSlug(s) {
  return typeof s === "string" && s.length >= 1 && s.length <= 80 &&
    /^[a-z0-9]+(?:[-\/][a-z0-9]+)*$/.test(s);
}

async function redisFetch(path, options) {
  const res = await fetch(UPSTASH_URL + path, Object.assign({
    headers: { Authorization: "Bearer " + UPSTASH_TOKEN }
  }, options || {}));
  if (!res.ok) throw new Error("upstash status " + res.status);
  return res.json();
}

function toCount(v) {
  const n = parseInt(v, 10);
  return isNaN(n) || n < 0 ? 0 : n;
}

async function readCounts(slug) {
  const data = await redisFetch("/pipeline", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + UPSTASH_TOKEN,
      "Content-Type": "application/json"
    },
    body: JSON.stringify([
      ["GET", "kalkio:vote:" + slug + ":yes"],
      ["GET", "kalkio:vote:" + slug + ":no"]
    ])
  });
  const rows = Array.isArray(data) ? data : data.result;
  const yes = rows && rows[0] ? rows[0].result : null;
  const no = rows && rows[1] ? rows[1].result : null;
  return { yes: toCount(yes), no: toCount(no) };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");
  if (!UPSTASH_URL || !UPSTASH_TOKEN) {
    res.status(503).json({ ok: false, error: "voting is not set up yet" });
    return;
  }
  try {
    if (req.method === "GET") {
      const slug = req.query && req.query.slug;
      if (!validSlug(slug)) { res.status(400).json({ ok: false, error: "bad slug" }); return; }
      const counts = await readCounts(slug);
      res.status(200).json({ ok: true, yes: counts.yes, no: counts.no });
      return;
    }
    if (req.method === "POST") {
      let body = req.body;
      if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
      if (!body || !validSlug(body.slug) || (body.vote !== "yes" && body.vote !== "no")) {
        res.status(400).json({ ok: false, error: "bad vote" });
        return;
      }
      await redisFetch("/incr/kalkio:vote:" + body.slug + ":" + body.vote, { method: "POST" });
      const after = await readCounts(body.slug);
      res.status(200).json({ ok: true, yes: after.yes, no: after.no });
      return;
    }
    res.status(405).json({ ok: false, error: "method not allowed" });
  } catch (err) {
    res.status(502).json({ ok: false, error: "vote store unreachable" });
  }
}
