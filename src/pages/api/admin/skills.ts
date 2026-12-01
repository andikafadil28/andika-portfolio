import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ locals }) => {
  const { results } = await locals.runtime.env.DB.prepare(
    "SELECT id, name, category, sort_order FROM skills ORDER BY sort_order ASC, id ASC",
  ).all();
  return Response.json(results);
};

export const POST: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    name?: string;
    category?: string;
    sort_order?: number;
  };
  if (!body.name?.trim()) {
    return Response.json({ error: "Nama skill wajib diisi" }, { status: 400 });
  }

  const res = await locals.runtime.env.DB.prepare(
    "INSERT INTO skills (name, category, sort_order) VALUES (?, ?, ?)",
  )
    .bind(body.name.trim(), body.category?.trim() || "core", Number(body.sort_order ?? 0))
    .run();

  return Response.json({ id: res.meta.last_row_id }, { status: 201 });
};

export const PUT: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    id?: number;
    name?: string;
    category?: string;
    sort_order?: number;
  };
  if (!body.id || !body.name?.trim()) {
    return Response.json({ error: "ID dan nama skill wajib diisi" }, { status: 400 });
  }

  await locals.runtime.env.DB.prepare(
    "UPDATE skills SET name = ?, category = ?, sort_order = ? WHERE id = ?",
  )
    .bind(body.name.trim(), body.category?.trim() || "core", Number(body.sort_order ?? 0), body.id)
    .run();

  return Response.json({ ok: true });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) {
    return Response.json({ error: "ID wajib diisi" }, { status: 400 });
  }

  await locals.runtime.env.DB.prepare("DELETE FROM skills WHERE id = ?").bind(id).run();
  return Response.json({ ok: true });
};
