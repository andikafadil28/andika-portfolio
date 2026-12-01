import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ locals }) => {
  const { results } = await locals.runtime.env.DB.prepare(
    "SELECT id, period, title_id, title_en, organization, description_id, description_en, sort_order FROM journeys ORDER BY sort_order ASC, id ASC",
  ).all();
  return Response.json(results);
};

export const POST: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    period?: string;
    title_id?: string;
    title_en?: string;
    organization?: string;
    description_id?: string;
    description_en?: string;
    sort_order?: number;
  };

  if (!body.period?.trim() || !body.title_id?.trim() || !body.organization?.trim()) {
    return Response.json(
      { error: "Period, title_id, dan organization wajib diisi" },
      { status: 400 },
    );
  }

  const res = await locals.runtime.env.DB.prepare(
    "INSERT INTO journeys (period, title_id, title_en, organization, description_id, description_en, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(
      body.period.trim(),
      body.title_id.trim(),
      (body.title_en ?? body.title_id).trim(),
      body.organization.trim(),
      (body.description_id ?? "").trim(),
      (body.description_en ?? body.description_id ?? "").trim(),
      Number(body.sort_order ?? 0),
    )
    .run();

  return Response.json({ id: res.meta.last_row_id }, { status: 201 });
};

export const PUT: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    id?: number;
    period?: string;
    title_id?: string;
    title_en?: string;
    organization?: string;
    description_id?: string;
    description_en?: string;
    sort_order?: number;
  };

  if (!body.id || !body.period?.trim() || !body.title_id?.trim() || !body.organization?.trim()) {
    return Response.json(
      { error: "ID, period, title_id, dan organization wajib diisi" },
      { status: 400 },
    );
  }

  await locals.runtime.env.DB.prepare(
    "UPDATE journeys SET period = ?, title_id = ?, title_en = ?, organization = ?, description_id = ?, description_en = ?, sort_order = ? WHERE id = ?",
  )
    .bind(
      body.period.trim(),
      body.title_id.trim(),
      (body.title_en ?? body.title_id).trim(),
      body.organization.trim(),
      (body.description_id ?? "").trim(),
      (body.description_en ?? body.description_id ?? "").trim(),
      Number(body.sort_order ?? 0),
      body.id,
    )
    .run();

  return Response.json({ ok: true });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) {
    return Response.json({ error: "ID wajib diisi" }, { status: 400 });
  }

  await locals.runtime.env.DB.prepare("DELETE FROM journeys WHERE id = ?").bind(id).run();
  return Response.json({ ok: true });
};
