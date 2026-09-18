export type Language = "id" | "en";

export const translations = {
  id: {
    meta: {
      description:
        "Portfolio M Andika Fadhil Eka Putra, Full-Stack Developer dari Indonesia.",
      imageAlt: "DIKA. | Portfolio M Andika Fadhil Eka Putra",
    },
    navigation: {
      items: [
        { label: "Tentang", href: "#tentang" },
        { label: "Skill", href: "#skill" },
        { label: "Project", href: "#project" },
        { label: "Perjalanan", href: "#perjalanan" },
        { label: "Kontak", href: "#kontak" },
      ],
      skip: "Lewati ke konten utama",
      label: "Navigasi utama",
      brandLabel: "DIKA, kembali ke awal halaman",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      languageLabel: "Pilihan bahasa",
    },
    theme: {
      activateDark: "Aktifkan tema gelap",
      activateLight: "Aktifkan tema terang",
    },
    hero: {
      title: ["Belajar,", "membangun,", "berkembang."],
      description:
        "Saya seorang Full-Stack Developer dari Indonesia yang belajar melalui project nyata, dokumentasi, dan eksplorasi teknologi untuk membangun solusi web yang berguna.",
      projectsCta: "Lihat Project",
      contactCta: "Hubungi Saya",
      status: "Terbuka untuk kolaborasi dan project menarik",
      imageAlt: "M Andika Fadhil Eka Putra",
    },
    highlights: {
      eyebrow: "01 / Highlights",
      title: "Proses yang terus bertumbuh.",
      items: [
        {
          value: "05",
          label: "Project terkurasi",
          description: "Aplikasi web yang dibangun dari kebutuhan dan proses nyata.",
        },
        {
          value: "2023",
          label: "Mulai sebagai IT Support",
          description:
            "Menangani perangkat, jaringan, dan dukungan sistem rumah sakit.",
        },
        {
          value: "2025",
          label: "Mulai membangun aplikasi",
          description:
            "Mengembangkan project web mandiri sambil terus memperdalam full-stack.",
        },
      ],
    },
    about: {
      eyebrow: "02 / Tentang",
      title: "Saya Dika.",
      identity: [
        { label: "Nama", value: "M Andika Fadhil Eka Putra" },
        { label: "Peran", value: "Full-Stack Developer" },
        { label: "Basis", value: "Indonesia" },
      ],
      paragraphs: [
        "Sehari-hari saya bekerja sebagai IT Support, sementara di luar pekerjaan saya menikmati proses belajar dan membangun aplikasi web dari ide-ide sederhana.",
        "Berbekal latar belakang Teknik Informatika, saya mulai aktif membuat aplikasi pada 2025 dan mendalaminya lebih serius sejak 2026 melalui project mandiri, dokumentasi, serta AI sebagai partner belajar.",
      ],
      statement:
        "Bagi saya, coding bukan cuma soal teknologi, tetapi tentang membuat sesuatu yang benar-benar berguna.",
    },
    skills: {
      eyebrow: "03 / Skill",
      title: "Teknologi yang saya gunakan.",
      intro:
        "Fondasi dan tools yang saya gunakan untuk membangun, mengelola, dan mempublikasikan aplikasi web.",
      items: [
        { name: "HTML", focus: "Struktur semantik" },
        { name: "Bootstrap", focus: "Antarmuka responsif" },
        { name: "PHP", focus: "Pengembangan backend" },
        { name: "Laravel", focus: "Framework aplikasi web" },
        { name: "MySQL / MariaDB", focus: "Database relasional" },
        { name: "Git", focus: "Version control" },
        { name: "GitHub", focus: "Kolaborasi repository" },
        { name: "Cloudflare", focus: "Pages, DNS, dan platform web" },
      ],
    },
    featuredProjects: {
      eyebrow: "04 / Featured Projects",
      title: "Project pilihan.",
      intro:
        "Dua project utama yang mewakili proses saya dalam membangun produk digital dari kebutuhan, fitur, hingga pengalaman pengguna.",
      featured: "Featured",
      technologiesLabel: "Teknologi",
      newTab: ", buka di tab baru",
    },
    additionalProjects: {
      eyebrow: "05 / Project Lainnya",
      title: "Eksplorasi berikutnya.",
      repositoryLabel: "Buka repository",
      newTab: "di tab baru",
      technologiesLabel: "Teknologi",
    },
    journey: {
      eyebrow: "06 / Perjalanan",
      title: "Belajar lewat proses.",
      intro:
        "Setiap tahap memberi konteks baru tentang teknologi, kebutuhan pengguna, dan cara membangun solusi yang lebih berguna.",
      items: [
        {
          period: "2018—2022",
          title: "Teknik Informatika",
          place: "Universitas Amikom Yogyakarta",
          description:
            "Membangun fondasi pendidikan di bidang teknologi informasi dan pengembangan perangkat lunak.",
        },
        {
          period: "2023—Sekarang",
          title: "IT Support",
          place: "RSU Sakina Idaman Yogyakarta",
          description:
            "Menangani troubleshooting hardware dan software, jaringan, dukungan sistem rumah sakit, maintenance, serta inventaris IT.",
        },
        {
          period: "2025",
          title: "Mulai membangun",
          place: "Project web mandiri",
          description:
            "Mulai aktif mengubah ide dan kebutuhan sederhana menjadi aplikasi web yang dapat digunakan.",
        },
        {
          period: "2026",
          title: "Fokus full-stack",
          place: "Project dan pembelajaran mandiri",
          description:
            "Memperdalam full-stack web development melalui project nyata, dokumentasi, dan AI-assisted learning.",
        },
      ],
    },
    contact: {
      eyebrow: "07 / Kontak",
      title: "Punya ide atau ingin bertukar cerita?",
      intro:
        "Saya terbuka untuk berdiskusi tentang teknologi, project, dan proses membangun solusi web. Mari terhubung melalui email atau LinkedIn.",
      linkedInValue: "Mari terhubung",
      newTab: ", buka di tab baru",
    },
    footer: {
      brandLabel: "DIKA, kembali ke awal halaman",
      tagline: "Full-Stack Developer dari Indonesia.",
      navigationLabel: "Navigasi footer",
      newTab: ", buka di tab baru",
      backToTop: "Kembali ke atas",
    },
  },
  en: {
    meta: {
      description:
        "Portfolio of M Andika Fadhil Eka Putra, a Full-Stack Developer from Indonesia.",
      imageAlt: "DIKA. | Portfolio of M Andika Fadhil Eka Putra",
    },
    navigation: {
      items: [
        { label: "About", href: "#tentang" },
        { label: "Skills", href: "#skill" },
        { label: "Projects", href: "#project" },
        { label: "Journey", href: "#perjalanan" },
        { label: "Contact", href: "#kontak" },
      ],
      skip: "Skip to main content",
      label: "Main navigation",
      brandLabel: "DIKA, back to the top of the page",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      languageLabel: "Language selection",
    },
    theme: {
      activateDark: "Activate dark theme",
      activateLight: "Activate light theme",
    },
    hero: {
      title: ["Learn,", "build,", "grow."],
      description:
        "I am a Full-Stack Developer from Indonesia who learns through real-world projects, documentation, and technology exploration to build useful web solutions.",
      projectsCta: "View Projects",
      contactCta: "Contact Me",
      status: "Open to collaborations and interesting projects",
      imageAlt: "M Andika Fadhil Eka Putra",
    },
    highlights: {
      eyebrow: "01 / Highlights",
      title: "A process of continuous growth.",
      items: [
        {
          value: "05",
          label: "Curated projects",
          description: "Web applications built around real needs and processes.",
        },
        {
          value: "2023",
          label: "Started as IT Support",
          description:
            "Supporting devices, networks, and hospital information systems.",
        },
        {
          value: "2025",
          label: "Started building applications",
          description:
            "Developing independent web projects while expanding my full-stack skills.",
        },
      ],
    },
    about: {
      eyebrow: "02 / About",
      title: "I'm Dika.",
      identity: [
        { label: "Name", value: "M Andika Fadhil Eka Putra" },
        { label: "Role", value: "Full-Stack Developer" },
        { label: "Based in", value: "Indonesia" },
      ],
      paragraphs: [
        "I work as an IT Support professional by day, while outside of work I enjoy learning and building web applications from simple ideas.",
        "With a background in Computer Science, I started actively building applications in 2025 and began exploring full-stack development more seriously in 2026 through independent projects, documentation, and AI-assisted learning.",
      ],
      statement:
        "To me, coding is not just about technology. It is about creating something genuinely useful.",
    },
    skills: {
      eyebrow: "03 / Skills",
      title: "Technologies I work with.",
      intro:
        "The foundations and tools I use to build, manage, and publish web applications.",
      items: [
        { name: "HTML", focus: "Semantic structure" },
        { name: "Bootstrap", focus: "Responsive interfaces" },
        { name: "PHP", focus: "Backend development" },
        { name: "Laravel", focus: "Web application framework" },
        { name: "MySQL / MariaDB", focus: "Relational databases" },
        { name: "Git", focus: "Version control" },
        { name: "GitHub", focus: "Repository collaboration" },
        { name: "Cloudflare", focus: "Pages, DNS, and web platform" },
      ],
    },
    featuredProjects: {
      eyebrow: "04 / Featured Projects",
      title: "Selected projects.",
      intro:
        "Two key projects that represent my process of building digital products, from requirements and features to the user experience.",
      featured: "Featured",
      technologiesLabel: "Technologies",
      newTab: ", opens in a new tab",
    },
    additionalProjects: {
      eyebrow: "05 / More Projects",
      title: "Further explorations.",
      repositoryLabel: "Open the repository for",
      newTab: "in a new tab",
      technologiesLabel: "Technologies",
    },
    journey: {
      eyebrow: "06 / Journey",
      title: "Learning through the process.",
      intro:
        "Each stage has given me new context about technology, user needs, and how to build more useful solutions.",
      items: [
        {
          period: "2018—2022",
          title: "Computer Science",
          place: "Universitas Amikom Yogyakarta",
          description:
            "Built an academic foundation in information technology and software development.",
        },
        {
          period: "2023—Present",
          title: "IT Support",
          place: "RSU Sakina Idaman Yogyakarta",
          description:
            "Handling hardware and software troubleshooting, networking, hospital information system support, maintenance, and IT asset inventory.",
        },
        {
          period: "2025",
          title: "Started building",
          place: "Independent web projects",
          description:
            "Began turning simple ideas and requirements into usable web applications.",
        },
        {
          period: "2026",
          title: "Focused on full-stack",
          place: "Independent projects and learning",
          description:
            "Deepening my full-stack web development skills through real projects, documentation, and AI-assisted learning.",
        },
      ],
    },
    contact: {
      eyebrow: "07 / Contact",
      title: "Have an idea or want to exchange stories?",
      intro:
        "I am open to discussing technology, projects, and the process of building web solutions. Let's connect through email or LinkedIn.",
      linkedInValue: "Let's connect",
      newTab: ", opens in a new tab",
    },
    footer: {
      brandLabel: "DIKA, back to the top of the page",
      tagline: "Full-Stack Developer from Indonesia.",
      navigationLabel: "Footer navigation",
      newTab: ", opens in a new tab",
      backToTop: "Back to top",
    },
  },
} as const;

export const getTranslations = (language: Language) => translations[language];
