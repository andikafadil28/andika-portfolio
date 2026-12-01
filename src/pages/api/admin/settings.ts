import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

export const GET: APIRoute = async ({ locals }) => {
  const { results } = await env.DB.prepare(
    "SELECT key, value_id, value_en FROM site_settings ORDER BY key ASC",
  ).all();

  return Response.json(results);
};

export const PUT: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    items?: Array<{ key: string; value_id: string; value_en: string }>;
  };

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return Response.json({ error: "Data settings wajib diisi" }, { status: 400 });
  }

  const db = env.DB;
  const stmts = body.items.map((item) =>
    db
      .prepare(
        "INSERT INTO site_settings (key, value_id, value_en, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(key) DO UPDATE SET value_id = excluded.value_id, value_en = excluded.value_en, updated_at = CURRENT_TIMESTAMP",
      )
      .bind(item.key.trim(), item.value_id ?? "", item.value_en ?? ""),
  );

  await db.batch(stmts);
  return Response.json({ ok: true });
};
