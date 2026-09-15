import rangkitaInvitations from "../assets/images/projects/rangkita/invitations.png";
import rangkitaLanding from "../assets/images/projects/rangkita/landing.png";
import rangkitaQuizDashboard from "../assets/images/projects/rangkita/quiz-dashboard.png";
import rangkuminDashboard from "../assets/images/projects/rangkumin/dashboard.png";
import rangkuminSavings from "../assets/images/projects/rangkumin/savings.png";
import rangkuminTransactions from "../assets/images/projects/rangkumin/transactions.png";
import carWashDashboard from "../assets/images/projects/car-wash-php/dashboard.png";
import kantinAppDashboard from "../assets/images/projects/kantin-app/dashboard.png";
import kantinLaravelDashboard from "../assets/images/projects/kantin-laravel/dashboard.png";

export const featuredProjects = [
  {
    number: "01",
    slug: "rangkumin",
    name: "Rangkumin",
    description:
      "Rangkumin membantu pasangan mengelola keuangan bersama, mulai dari mencatat pemasukan dan pengeluaran, menabung, menyusun anggaran, hingga membuat pengingat. Aplikasi ini juga bisa dipasang seperti aplikasi mobile dan tetap membantu mencatat saat koneksi sedang terbatas.",
    technologies: ["TypeScript", "Cloudflare Workers", "D1", "PWA"],
    repositoryUrl: "https://github.com/andikafadil28/rangkumin",
    liveUrl: "https://demo.rangkumin.dikadevit.my.id",
    images: [
      {
        src: rangkuminDashboard,
        alt: "Dashboard ringkasan keuangan Rangkumin",
      },
      {
        src: rangkuminTransactions,
        alt: "Halaman transaksi Rangkumin",
      },
      {
        src: rangkuminSavings,
        alt: "Halaman tabungan Rangkumin",
      },
    ],
  },
  {
    number: "02",
    slug: "rangkita",
    name: "Rangkita",
    description:
      "Rangkita adalah platform digital terpadu untuk menjual produk digital, menyediakan latihan soal seperti CPNS, membagikan artikel informatif, dan menghadirkan undangan online. Seluruh layanan dirangkai dalam satu platform agar pengguna bisa belajar, menemukan produk, dan memakai layanan digital dengan lebih praktis.",
    technologies: ["Laravel", "PHP", "Blade", "Bootstrap"],
    repositoryUrl: "https://github.com/andikafadil28/rangkita",
    images: [
      {
        src: rangkitaQuizDashboard,
        alt: "Dashboard latihan soal Rangkita",
      },
      {
        src: rangkitaLanding,
        alt: "Landing page platform Rangkita",
      },
      {
        src: rangkitaInvitations,
        alt: "Katalog undangan online Rangkita",
      },
    ],
  },
] as const;
export const additionalProjects = [
  {
    number: "03",
    slug: "kantin-app",
    name: "KantinApp",
    description:
      "Aplikasi operasional kantin rumah sakit untuk mengelola menu, kios, pesanan, pembayaran, dan laporan keuangan. Dibangun dengan PHP native dan MySQL, lalu disiapkan dalam Docker agar deployment, backup, serta pemulihan datanya lebih terkontrol.",
    technologies: ["PHP", "MySQL", "Docker"],
    repositoryUrl: "https://github.com/andikafadil28/KantinApp",
    image: {
      src: kantinAppDashboard,
      alt: "Dashboard operasional KantinApp dengan data yang telah disanitasi",
    },
  },
  {
    number: "04",
    slug: "kantin-laravel",
    name: "KantinLaravel",
    description:
      "Pengembangan lanjutan KantinApp melalui migrasi bertahap dari PHP native ke Laravel. Fitur autentikasi, menu, kios, pesanan, pembayaran, dan laporan dibangun ulang menggunakan struktur Laravel tanpa langsung memutus alur aplikasi lama.",
    technologies: ["Laravel", "PHP", "Blade", "MySQL"],
    repositoryUrl: "https://github.com/andikafadil28/KantinLaravel",
    image: {
      src: kantinLaravelDashboard,
      alt: "Dashboard KantinLaravel dengan data yang telah disanitasi",
    },
  },
  {
    number: "05",
    slug: "car-wash-php",
    name: "CarWashPHP",
    description:
      "Aplikasi operasional car wash untuk mencatat kendaraan, mengelola layanan dan transaksi, memantau status pengerjaan, serta melihat ringkasan pendapatan dan performa harian maupun mingguan.",
    technologies: ["PHP", "MySQL", "JavaScript"],
    repositoryUrl: "https://github.com/andikafadil28/CarWashPHP",
    image: {
      src: carWashDashboard,
      alt: "Dashboard operasional CarWashPHP dengan data yang telah disanitasi",
    },
  },
] as const;
