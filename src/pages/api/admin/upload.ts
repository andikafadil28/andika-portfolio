import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_SIZE_BYTES = 2 * 1024 * 1024;
const MAX_BUCKET_BYTES = 9.5 * 1024 * 1024 * 1024; // Hard cap 9.5 GB (buffer sebelum limit 10 GB)

export const POST: APIRoute = async ({ request, locals }) => {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return Response.json({ error: "File wajib diisi" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return Response.json(
      { error: "Tipe file harus PNG, JPG, atau WebP" },
      { status: 400 },
    );
  }

  if (file.size > MAX_SIZE_BYTES) {
    return Response.json(
      { error: "Ukuran file maksimal 2MB" },
      { status: 400 },
    );
  }

  let totalBytes = 0;
  let cursor: string | undefined;
  do {
    const listed = await env.BUCKET.list({ cursor });
    for (const obj of listed.objects) totalBytes += obj.size;
    cursor = listed.truncated ? listed.cursor : undefined;
  } while (cursor);

  if (totalBytes + file.size > MAX_BUCKET_BYTES) {
    return Response.json(
      { error: "Batas storage R2 (9.5 GB) tercapai, upload ditolak" },
      { status: 413 },
    );
  }

  const ext = file.type.split("/")[1] === "jpeg" ? "jpg" : file.type.split("/")[1];
  const key = `projects/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

  await env.BUCKET.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type },
  });

  return Response.json({ key, url: `/api/media/${key}` }, { status: 201 });
};
