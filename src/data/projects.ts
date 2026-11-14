import rangkitaInvitations from "../assets/images/projects/rangkita/invitations.png";
import rangkitaLanding from "../assets/images/projects/rangkita/landing.png";
import rangkitaQuizDashboard from "../assets/images/projects/rangkita/quiz-dashboard.png";
import rangkuminDashboard from "../assets/images/projects/rangkumin/dashboard.png";
import rangkuminSavings from "../assets/images/projects/rangkumin/savings.png";
import rangkuminTransactions from "../assets/images/projects/rangkumin/transactions.png";
import carWashDashboard from "../assets/images/projects/car-wash-php/dashboard.png";
import kantinAppDashboard from "../assets/images/projects/kantin-app/dashboard.png";
import kantinLaravelDashboard from "../assets/images/projects/kantin-laravel/dashboard.png";
import laundryKitaHome from "../assets/images/projects/laundry-kita/customer-home.jpg";

export const featuredProjects = [
  {
    number: "01",
    slug: "rangkumin",
    name: "Rangkumin",
    description: {
      id: "Rangkumin membantu pasangan mengelola keuangan bersama, mulai dari mencatat pemasukan dan pengeluaran, menabung, menyusun anggaran, hingga membuat pengingat. Aplikasi ini juga bisa dipasang seperti aplikasi mobile dan tetap membantu mencatat saat koneksi sedang terbatas.",
      en: "Rangkumin helps couples manage their finances together, from tracking income and expenses to saving, budgeting, and creating reminders. It can also be installed like a mobile app and continue supporting record-keeping when connectivity is limited.",
    },
    technologies: ["TypeScript", "Cloudflare Workers", "D1", "PWA"],
    repositoryUrl: "https://github.com/andikafadil28/rangkumin",
    liveUrl: "https://demo.rangkumin.dikadevit.my.id",
    images: [
      {
        src: rangkuminDashboard,
        caption: { id: "Dashboard Rangkumin", en: "Rangkumin dashboard" },
        alt: {
          id: "Dashboard ringkasan keuangan Rangkumin",
          en: "Rangkumin financial summary dashboard",
        },
      },
      {
        src: rangkuminTransactions,
        caption: { id: "Pencatatan transaksi", en: "Transaction tracking" },
        alt: {
          id: "Halaman transaksi Rangkumin",
          en: "Rangkumin transactions page",
        },
      },
      {
        src: rangkuminSavings,
        caption: { id: "Tabungan bersama", en: "Shared savings" },
        alt: {
          id: "Halaman tabungan Rangkumin",
          en: "Rangkumin savings page",
        },
      },
    ],
  },
  {
    number: "02",
    slug: "rangkita",
    name: "Rangkita",
    description: {
      id: "Rangkita adalah platform digital terpadu untuk menjual produk digital, menyediakan latihan soal seperti CPNS, membagikan artikel informatif, dan menghadirkan undangan online. Seluruh layanan dirangkai dalam satu platform agar pengguna bisa belajar, menemukan produk, dan memakai layanan digital dengan lebih praktis.",
      en: "Rangkita is an integrated digital platform for selling digital products, providing practice tests such as civil service exam preparation, publishing informative articles, and offering online invitations. These services are brought together so users can learn, discover products, and access digital services more conveniently.",
    },
    technologies: ["Laravel", "PHP", "Blade", "Bootstrap"],
    repositoryUrl: "https://github.com/andikafadil28/rangkita",
    images: [
      {
        src: rangkitaQuizDashboard,
        caption: { id: "Latihan soal Rangkita", en: "Rangkita practice tests" },
        alt: {
          id: "Dashboard latihan soal Rangkita",
          en: "Rangkita practice test dashboard",
        },
      },
      {
        src: rangkitaLanding,
        caption: { id: "Halaman utama", en: "Home page" },
        alt: {
          id: "Landing page platform Rangkita",
          en: "Rangkita platform landing page",
        },
      },
      {
        src: rangkitaInvitations,
        caption: { id: "Katalog undangan", en: "Invitation catalog" },
        alt: {
          id: "Katalog undangan online Rangkita",
          en: "Rangkita online invitation catalog",
        },
      },
    ],
  },
] as const;
export const additionalProjects = [
  {
    number: "03",
    slug: "laundry-kita",
    name: "Laundry Kita",
    description: {
      id: "Aplikasi Android untuk mengelola layanan laundry dari sisi pelanggan dan operasional. Pelanggan dapat melihat katalog, membuat booking, serta memantau progres pesanan, sementara kasir dapat mengelola pesanan, transaksi, layanan, dan laporan pendapatan.",
      en: "An Android application for managing laundry services across customer and operations workflows. Customers can browse the catalog, create bookings, and track orders, while cashiers can manage orders, transactions, services, and revenue reports.",
    },
    technologies: ["Flutter", "Dart", "Firebase", "Cloud Firestore"],
    image: {
      src: laundryKitaHome,
      alt: {
        id: "Beranda pelanggan aplikasi Laundry Kita dengan katalog layanan laundry",
        en: "Laundry Kita customer home screen with a laundry service catalog",
      },
    },
  },
  {
    number: "04",
    slug: "kantin-app",
    name: "KantinApp",
    description: {
      id: "Aplikasi operasional kantin rumah sakit untuk mengelola menu, kios, pesanan, pembayaran, dan laporan keuangan. Dibangun dengan PHP native dan MySQL, lalu disiapkan dalam Docker agar deployment, backup, serta pemulihan datanya lebih terkontrol.",
      en: "A hospital cafeteria operations application for managing menus, stalls, orders, payments, and financial reports. It was built with native PHP and MySQL, then containerized with Docker for more controlled deployment, backup, and data recovery.",
    },
    technologies: ["PHP", "MySQL", "Docker"],
    repositoryUrl: "https://github.com/andikafadil28/KantinApp",
    image: {
      src: kantinAppDashboard,
      alt: {
        id: "Dashboard operasional KantinApp dengan data yang telah disanitasi",
        en: "KantinApp operations dashboard with sanitized data",
      },
    },
  },
  {
    number: "05",
    slug: "kantin-laravel",
    name: "KantinLaravel",
    description: {
      id: "Pengembangan lanjutan KantinApp melalui migrasi bertahap dari PHP native ke Laravel. Fitur autentikasi, menu, kios, pesanan, pembayaran, dan laporan dibangun ulang menggunakan struktur Laravel tanpa langsung memutus alur aplikasi lama.",
      en: "An evolution of KantinApp through a gradual migration from native PHP to Laravel. Authentication, menus, stalls, orders, payments, and reporting were rebuilt using Laravel's structure without immediately disrupting the existing application workflow.",
    },
    technologies: ["Laravel", "PHP", "Blade", "MySQL"],
    repositoryUrl: "https://github.com/andikafadil28/KantinLaravel",
    image: {
      src: kantinLaravelDashboard,
      alt: {
        id: "Dashboard KantinLaravel dengan data yang telah disanitasi",
        en: "KantinLaravel dashboard with sanitized data",
      },
    },
  },
  {
    number: "06",
    slug: "car-wash-php",
    name: "CarWashPHP",
    description: {
      id: "Aplikasi operasional car wash untuk mencatat kendaraan, mengelola layanan dan transaksi, memantau status pengerjaan, serta melihat ringkasan pendapatan dan performa harian maupun mingguan.",
      en: "A car wash operations application for recording vehicles, managing services and transactions, tracking work status, and viewing daily and weekly revenue and performance summaries.",
    },
    technologies: ["PHP", "MySQL", "JavaScript"],
    repositoryUrl: "https://github.com/andikafadil28/CarWashPHP",
    image: {
      src: carWashDashboard,
      alt: {
        id: "Dashboard operasional CarWashPHP dengan data yang telah disanitasi",
        en: "CarWashPHP operations dashboard with sanitized data",
      },
    },
  },
] as const;
