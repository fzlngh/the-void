// Hanya menghitung. Isi pesan tidak pernah dikirim ke server.
export const dynamic = "force-dynamic";

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(...cmd) {
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("redis " + res.status);
  return (await res.json()).result;
}

async function handle(fn) {
  if (!url || !token) return Response.json({ count: null });
  try {
    return await fn();
  } catch (e) {
    console.error(e);
    return Response.json({ count: null }, { status: 503 });
  }
}

export const GET = () =>
  handle(async () => Response.json({ count: Number(await redis("GET", "void:count")) || 0 }));

export const POST = (req) =>
  handle(async () => {
    // Batas 10 per menit per IP. Kunci IP terhapus otomatis.
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "anon";
    const key = `void:rl:${ip}`;
    await redis("SET", key, 0, "EX", 60, "NX");
    if ((await redis("INCR", key)) > 10) return Response.json({ count: null }, { status: 429 });
    return Response.json({ count: await redis("INCR", "void:count") });
  });
