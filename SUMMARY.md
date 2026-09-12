# SUMMARY

> Snapshot ringkas konteks dan keputusan aktif proyek portfolio Andika.

# PROJECT

- Produk: landing page portfolio personal Andika.
- Brand utama: `DIKA.`; nama lengkap `M Andika Fadhil Eka Putra`.
- Positioning: Full-Stack Developer dari Indonesia untuk personal branding.
- Framework: Astro static-first dengan TypeScript, CSS langsung, data project lokal, dan tanpa Tailwind CSS.
- Hosting: Cloudflare Pages.
- Target domain: `port.dikadevit.my.id`.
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
- Aset terpilih nantinya dipindahkan ke `src/assets/images` dan diproses oleh `astro:assets`.

# CONTENT

- About menceritakan pekerjaan IT Support, latar Teknik Informatika, awal membangun aplikasi pada 2025, serta pembelajaran serius sejak 2026.
- Skill utama: HTML, CSS, PHP, Laravel, MySQL/MariaDB, Git, GitHub, dan Cloudflare.
- JavaScript/TypeScript hanya disebut pada project terkait, bukan skill utama.
- Journey: Amikom Yogyakarta 2018-2022; IT Support RSU Sakina Idaman 2023-sekarang; project mandiri 2025; fokus full-stack 2026.
- CTA kontak menggunakan link langsung tanpa form dan tanpa download CV pada versi pertama.

# CURRENT STATUS

- Planning konten, visual, copy, dan pilihan project sudah selesai.
- Foto hero dan screenshot lima project sudah tersedia di `public/images`.
- Semua nama aset sudah dinormalisasi tanpa hostname, IP privat, `localhost`, atau timestamp.
- Screenshot laporan KantinApp dan CarWashPHP sudah dicrop sebelum tabel data. Screenshot order KantinLaravel sudah dicrop; kode order dan identitas kios diganti menjadi `DEMO-001` dan `Kios Demo`.
- Dashboard KantinApp yang memuat statistik operasional telah dihapus; versi dashboard kosong tetap tersedia.
- Dokumentasi dan sanitasi aset sudah selesai. Scaffold serta implementasi Astro belum dimulai.

# NEXT IMPLEMENTATION

1. Inisialisasi Astro dan struktur source.
2. Pindahkan aset aman ke `src/assets/images`, rename, lalu proses melalui `astro:assets`.
3. Bangun design system, layout, SEO, dual theme, dan seluruh section landing page.
4. Verifikasi Astro check, build, responsive layout, accessibility, performance, serta keamanan aset.
5. Deploy dan konfigurasi domain hanya setelah ada permintaan eksplisit.

# BEHAVIOR

- Gunakan Bahasa Indonesia yang santai, modern, sopan, teknis, dan to the point.
- Pahami codebase, cari root cause, dan ikuti konvensi sebelum mengubah kode.
- Pilih solusi yang sederhana, proven, aman, performant, dan mudah dirawat.
- Fokus pada permintaan aktif dan jangan memperluas scope tanpa persetujuan.
- Verifikasi lint, typecheck, test, build, dan security sebelum klaim selesai.
- Jangan masukkan secret, credential, identifier pribadi, atau data sensitif ke repository.
- Commit, push, deploy, dan operasi destruktif memerlukan permintaan eksplisit.
