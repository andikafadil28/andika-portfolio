# SUMMARY

> Snapshot ringkas konteks dan keputusan aktif proyek portfolio Andika.

# PROJECT

- Produk: landing page portfolio personal Andika.
- Brand utama: `DIKA.`; nama lengkap `M Andika Fadhil Eka Putra`.
- Positioning: Full-Stack Developer dari Indonesia untuk personal branding.
- Framework: Astro static-first dengan TypeScript, CSS langsung, data project lokal, dan tanpa Tailwind CSS.
- Hosting: Cloudflare Pages dengan automatic deployment dari branch `main`.
- Production: `https://port.dikadevit.my.id`.
- Repository: `https://github.com/andikafadil28/andika-portfolio`.
- Theme: light/dark dengan system preference dan persistensi pilihan user.
- Konten: Navbar, Hero, Highlights, About, Skills, Featured Projects, project tambahan, Journey, Contact, dan Footer.
- Sumber project: GitHub `andikafadil28`; data dan deskripsi wajib diverifikasi dari repository.
- Featured: Rangkumin dan Rangkita. Project tambahan: KantinApp, KantinLaravel, dan CarWashPHP.
- TempUndanganNikah tidak ditampilkan karena sudah menjadi bagian dari Rangkita.
- Contact: `andikafadil28@gmail.com`, GitHub `andikafadil28`, dan LinkedIn Andika Fadhil Eka Putra.

# VISUAL DIRECTION

- Hero memakai komposisi editorial dua kolom: copy dan CTA di kiri, foto Andika di kanan.
- Headline: `Belajar, membangun, berkembang.`
- Foto hitam-putih dibuat sebagai cutout transparan, dibalik horizontal, dan ditempatkan di depan shape cobalt.
- Palet utama: warm white, deep navy, dan cobalt; tipografi bergaya grotesk editorial.
- Referensi yang diberikan user dipakai sebagai inspirasi, bukan disalin identik.
- Pada mobile, hero ditumpuk dan harus menjaga keterbacaan headline, CTA, serta foto.
- Project featured memakai editorial browser frame dan collage screenshot.
- Aset terpilih berada di `src/assets/images` dan diproses oleh `astro:assets` menjadi responsive WebP.

# CONTENT

- About menceritakan pekerjaan IT Support, latar Teknik Informatika, awal membangun aplikasi pada 2025, serta pembelajaran serius sejak 2026.
- Skill utama: HTML, CSS, PHP, Laravel, MySQL/MariaDB, Git, GitHub, dan Cloudflare.
- JavaScript/TypeScript hanya disebut pada project terkait, bukan skill utama.
- Journey: Amikom Yogyakarta 2018-2022; IT Support RSU Sakina Idaman 2023-sekarang; project mandiri 2025; fokus full-stack 2026.
- CTA kontak menggunakan link langsung tanpa form dan tanpa download CV pada versi pertama.

# CURRENT STATUS

- Implementasi portfolio versi pertama sudah selesai dan live di custom domain.
- Seluruh section, dual theme, responsive navigation, metadata SEO, social preview, favicon, dan direct contact links sudah aktif.
- Foto hero dan screenshot lima project berada di `src/assets/images`; semua aset sudah dinormalisasi, disanitasi, dan diaudit sebelum publikasi.
- Security/cache headers Cloudflare tersedia di `public/_headers`.
- Quality gate terakhir: `astro check` bersih, `npm audit` menemukan 0 vulnerability, production build berhasil, dan QA manual desktop/mobile lolos.
- Lighthouse mobile terakhir: Performance 99, Accessibility 100, Best Practices 100, dan SEO 100.
- Repository Git memakai branch `main` dengan automatic deployment Cloudflare Pages setiap push.

# MAINTENANCE WORKFLOW

1. Edit dan review perubahan secara lokal.
2. Jalankan `npm run dev`, `npm run check`, dan `npm run build`.
3. Periksa `git status` dan `git diff`, lalu commit hanya file relevan.
4. Push ke `origin/main` untuk memicu deployment otomatis Cloudflare Pages.
5. Verifikasi hasil di `https://port.dikadevit.my.id` dan cek log deployment jika build gagal.
6. Commit, push, perubahan DNS, dan deployment manual tetap memerlukan permintaan eksplisit user.

# BEHAVIOR

- Gunakan Bahasa Indonesia yang santai, modern, sopan, teknis, dan to the point.
- Pahami codebase, cari root cause, dan ikuti konvensi sebelum mengubah kode.
- Pilih solusi yang sederhana, proven, aman, performant, dan mudah dirawat.
- Fokus pada permintaan aktif dan jangan memperluas scope tanpa persetujuan.
- Verifikasi lint, typecheck, test, build, dan security sebelum klaim selesai.
- Jangan masukkan secret, credential, identifier pribadi, atau data sensitif ke repository.
- Commit, push, deploy, dan operasi destruktif memerlukan permintaan eksplisit.
