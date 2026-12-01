# Roadmap: Migrasi Portfolio ke Dinamis (Astro SSR + Cloudflare D1 & R2)

## 1. Setup Infrastruktur & Konfigurasi
- [x] Install `@astrojs/cloudflare` dan `wrangler` (`devDependencies`)
- [x] Update `astro.config.mjs`: set `output: 'server'` dan `adapter: cloudflare({ imageService: 'cloudflare' })`
- [x] Buat `wrangler.toml` dengan binding `DB` (D1) dan `BUCKET` (R2)
- [x] Tambahkan typing `Runtime` di `src/env.d.ts` untuk `Astro.locals.runtime.env` (`DB` & `BUCKET`)

## 2. Database (Cloudflare D1)
- [x] Buat `schema.sql` untuk tabel:
  - [x] `site_settings` (copy Hero, About, Highlights, Contact dalam `id` & `en`)
  - [x] `skills`
  - [x] `journeys` (`id` & `en`)
  - [x] `projects` (`id` & `en`)
  - [x] `project_images` (relasi ke `projects` + `r2_key`)
- [x] Buat `seed.sql` dari data existing (`src/data/projects.ts` & `src/i18n/translations.ts`)
- [x] Jalankan migrasi & seed lokal via `wrangler d1 execute --local`

## 3. Storage & Media (Cloudflare R2)
- [x] Buat endpoint `src/pages/api/media/[...key].ts` untuk serve gambar dari R2 (dengan cache header)
- [x] Buat endpoint `src/pages/api/admin/upload.ts` (validasi MIME type PNG/JPG/WebP, maks 2MB, upload ke R2)

## 4. API CRUD Admin (`/api/admin/*`)
- [x] Endpoint `settings` (`GET`, `PUT`)
- [x] Endpoint `skills` (`GET`, `POST`, `PUT`, `DELETE`)
- [x] Endpoint `journeys` (`GET`, `POST`, `PUT`, `DELETE`)
- [x] Endpoint `projects` (`GET`, `POST`, `PUT`, `DELETE` — termasuk cleanup gambar di R2 saat hapus)

## 5. Integrasi Frontend & Halaman Admin
- [x] Update `src/pages/index.astro` dan `src/pages/en/index.astro` untuk query data dari D1 (dengan fallback jika kosong)
- [x] Update komponen (`Hero`, `Highlights`, `About`, `Skills`, `FeaturedProjects`, `AdditionalProjects`, `Journey`, `Contact`) agar menerima props dinamis
- [x] Buat halaman `src/pages/admin/index.astro` (form edit Profile/Copy, CRUD Skills, CRUD Journey, CRUD Projects + Upload Gambar)

## 6. Keamanan & Deployment (Cloudflare Dashboard)
- [ ] Buat D1 Database & R2 Bucket di dashboard Cloudflare
- [ ] Jalankan `schema.sql` dan `seed.sql` ke D1 remote (`--remote`)
- [ ] Set D1 & R2 bindings di Cloudflare Pages Settings > Functions
- [ ] Pasang **Cloudflare Access (Zero Trust)** untuk proteksi route `/admin/*` dan `/api/admin/*`

## 7. Verifikasi
- [x] Jalankan `npm run check` (Astro & TypeScript check tanpa error)
- [x] Jalankan `npm run build` (production build sukses)
- [ ] Test CRUD + upload gambar lokal via `wrangler pages dev`
- [ ] Verifikasi live site di `https://port.dikadevit.my.id`
