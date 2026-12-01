import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

type ImageInput = { r2_key: string; alt_text?: string; is_primary?: boolean; sort_order?: number };

export const GET: APIRoute = async ({ locals }) => {
  const db = env.DB;
  const { results: projects } = await db
    .prepare(
      "SELECT id, slug, title, description_id, description_en, tech_stack, live_url, repo_url, is_featured, sort_order FROM projects ORDER BY is_featured DESC, sort_order ASC, id ASC",
    )
    .all();

  const { results: images } = await db
    .prepare(
      "SELECT id, project_id, r2_key, alt_text, is_primary, sort_order FROM project_images ORDER BY sort_order ASC, id ASC",
    )
    .all();

  const imagesByProject = new Map<number, typeof images>();
  for (const img of images) {
    const pid = Number(img.project_id);
    if (!imagesByProject.has(pid)) imagesByProject.set(pid, []);
    imagesByProject.get(pid)!.push(img);
  }

  return Response.json(
    projects.map((p: Record<string, unknown>) => ({
      ...p,
      tech_stack: JSON.parse(String(p.tech_stack || "[]")),
      images: imagesByProject.get(Number(p.id)) ?? [],
    })),
  );
};

export const POST: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    slug?: string;
    title?: string;
    description_id?: string;
    description_en?: string;
    tech_stack?: string[];
    live_url?: string;
    repo_url?: string;
    is_featured?: boolean;
    sort_order?: number;
    images?: ImageInput[];
  };

  if (!body.slug?.trim() || !body.title?.trim()) {
    return Response.json({ error: "Slug dan title wajib diisi" }, { status: 400 });
  }

  const db = env.DB;
  const res = await db
    .prepare(
      "INSERT INTO projects (slug, title, description_id, description_en, tech_stack, live_url, repo_url, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(
      body.slug.trim().toLowerCase(),
      body.title.trim(),
      (body.description_id ?? "").trim(),
      (body.description_en ?? body.description_id ?? "").trim(),
      JSON.stringify(Array.isArray(body.tech_stack) ? body.tech_stack : []),
      body.live_url?.trim() || null,
      body.repo_url?.trim() || null,
      body.is_featured ? 1 : 0,
      Number(body.sort_order ?? 0),
    )
    .run();

  const projectId = res.meta.last_row_id;
  if (Array.isArray(body.images) && body.images.length > 0) {
    const stmts = body.images.map((img, idx) =>
      db
        .prepare(
          "INSERT INTO project_images (project_id, r2_key, alt_text, is_primary, sort_order) VALUES (?, ?, ?, ?, ?)",
        )
        .bind(projectId, img.r2_key, img.alt_text ?? "", img.is_primary ? 1 : 0, img.sort_order ?? idx),
    );
    await db.batch(stmts);
  }

  return Response.json({ id: projectId }, { status: 201 });
};

export const PUT: APIRoute = async ({ request, locals }) => {
  const body = (await request.json()) as {
    id?: number;
    slug?: string;
    title?: string;
    description_id?: string;
    description_en?: string;
    tech_stack?: string[];
    live_url?: string;
    repo_url?: string;
    is_featured?: boolean;
    sort_order?: number;
    images?: ImageInput[];
  };

  if (!body.id || !body.slug?.trim() || !body.title?.trim()) {
    return Response.json({ error: "ID, slug, dan title wajib diisi" }, { status: 400 });
  }

  const db = env.DB;
  await db
    .prepare(
      "UPDATE projects SET slug = ?, title = ?, description_id = ?, description_en = ?, tech_stack = ?, live_url = ?, repo_url = ?, is_featured = ?, sort_order = ? WHERE id = ?",
    )
    .bind(
      body.slug.trim().toLowerCase(),
      body.title.trim(),
      (body.description_id ?? "").trim(),
      (body.description_en ?? body.description_id ?? "").trim(),
      JSON.stringify(Array.isArray(body.tech_stack) ? body.tech_stack : []),
      body.live_url?.trim() || null,
      body.repo_url?.trim() || null,
      body.is_featured ? 1 : 0,
      Number(body.sort_order ?? 0),
      body.id,
    )
    .run();

  if (Array.isArray(body.images)) {
    const bucket = env.BUCKET;
    const { results: oldImages } = await db
      .prepare("SELECT r2_key FROM project_images WHERE project_id = ?")
      .bind(body.id)
      .all();
    const retainedKeys = new Set(body.images.map((image) => image.r2_key));

    for (const image of oldImages) {
      if (image.r2_key && !retainedKeys.has(String(image.r2_key))) {
        await bucket.delete(String(image.r2_key));
      }
    }

    await db.prepare("DELETE FROM project_images WHERE project_id = ?").bind(body.id).run();
    if (body.images.length > 0) {
      const stmts = body.images.map((img, idx) =>
        db
          .prepare(
            "INSERT INTO project_images (project_id, r2_key, alt_text, is_primary, sort_order) VALUES (?, ?, ?, ?, ?)",
          )
          .bind(body.id, img.r2_key, img.alt_text ?? "", img.is_primary ? 1 : 0, img.sort_order ?? idx),
      );
      await db.batch(stmts);
    }
  }

  return Response.json({ ok: true });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) {
    return Response.json({ error: "ID wajib diisi" }, { status: 400 });
  }

  const db = env.DB;
  const bucket = env.BUCKET;

  const { results: imgs } = await db
    .prepare("SELECT r2_key FROM project_images WHERE project_id = ?")
    .bind(id)
    .all();

  for (const img of imgs) {
    if (img.r2_key) await bucket.delete(String(img.r2_key));
  }

  await db.prepare("DELETE FROM projects WHERE id = ?").bind(id).run();
  return Response.json({ ok: true });
};
