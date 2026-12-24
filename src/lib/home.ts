import {
  achievements,
  allProjects,
  capabilities,
  experience,
  type ProjectItem,
} from "./data";
import { paths, type Lang } from "./paths";
import { span, terms } from "./services";

export type { Lang };

/** The parts of a project that are written, not measured. */
type ProjectText = Pick<
  ProjectItem,
  "subtitle" | "description" | "highlights" | "role"
>;

export interface HomeCopy {
  metaTitle: string;
  metaDescription: string;
  intro: { name: string; loading: string };
  header: {
    place: string;
    home: string;
    work: string;
    about: string;
    contact: string;
    services: string;
    menu: string;
    close: string;
    socials: string;
    toLight: string;
    toDark: string;
  };
  whatsapp: { button: string; message: string };
  hero: {
    kicker: string;
    open: string;
    openFor: string;
    name: string;
    lead: string;
    leadAccent: string;
    leadEnd: string;
    scroll: string;
  };
  work: {
    kicker: string;
    label: string;
    title: string;
    titleSecond: string;
    titleAccent: string;
    lead: string;
    scroll: string;
    open: string;
    readCase: string;
    source: string;
    more: string;
    moreText: string;
  };
  projects: ProjectItem[];
  about: {
    kicker: string;
    statement: string;
    whatIDo: string;
    experience: string;
    certificates: string;
    tools: string;
  };
  capabilities: { title: string; description: string }[];
  experience: { year: string; title: string; org: string; description: string }[];
  achievements: { title: string; org: string; date: string }[];
  faq: { kicker: string; items: { question: string; answer: string }[] };
  contact: {
    kicker: string;
    openFor: string;
    phrase: string;
    phraseAccent: string;
    direct: string;
    email: string;
    copy: string;
    copied: string;
    copyDone: string;
    copyFailed: string;
    elsewhere: string;
    allLinks: string;
    localTime: string;
    place: string;
    top: string;
  };
}

const en: HomeCopy = {
  metaTitle: "AoiXsy — Flexsy Bilbis | Full-Stack Software Developer",
  metaDescription:
    "Hi, I'm Flexsy Bilbis Triwibowo (AoiXsy), a full-stack software developer from Indonesia crafting fast, kinetic web and mobile experiences with Next.js, Laravel, and Flutter.",
  intro: { name: "Portfolio", loading: "Loading" },
  header: {
    place: "East Java, ID",
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    services: "Services",
    menu: "Menu",
    close: "Close",
    socials: "Socials",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  whatsapp: {
    button: "Chat on WhatsApp",
    message:
      "Hi Flexsy, I saw your portfolio at aoixsy.tech and would like to talk about a project.",
  },
  hero: {
    kicker: "Portfolio",
    open: "Open to work",
    openFor: "Freelance & full-time",
    name: "Flexsy Bilbis, full-stack software developer",
    lead: "I build web apps with Next.js & Laravel and mobile apps with Flutter, from the",
    leadAccent: "first sketch",
    leadEnd: "to the database behind it.",
    scroll: "Scroll to work",
  },
  work: {
    kicker: "Selected work",
    label: "Selected work",
    title: "Things",
    titleSecond: "I\u2019ve",
    titleAccent: "shipped",
    lead: "Three builds shown at work: a live product of my own, a booking web app you can click through, and real screens from a Flutter store.",
    scroll: "Scroll",
    open: "Open",
    readCase: "Read the case study",
    source: "Source on GitHub",
    more: "More builds",
    moreText:
      "Want to see how I write code before we work together? My public repositories are open to read.",
  },
  projects: allProjects,
  about: {
    kicker: "About",
    statement:
      "I started writing code in 2022 and never really stopped. Today I build the whole thing: the interface people touch, the API behind it, and the database that remembers it all. I care about clean code, layouts that hold up on any screen, and backends that keep working when nobody is watching.",
    whatIDo: "What I do",
    experience: "Experience",
    certificates: "Certificates",
    tools: "Daily tools",
  },
  capabilities,
  experience,
  achievements,
  faq: {
    kicker: "Questions",
    items: [
      {
        question: "What kind of work do you take on?",
        answer:
          "Web apps, interactive company/portfolio sites, dashboards, and Flutter mobile apps. I handle both frontend UI/motion and backend integration.",
      },
      {
        question: "Are you available for freelance or full-time roles?",
        answer:
          "Yes, I'm open to freelance projects as well as full-time or remote software developer positions.",
      },
      {
        question: "What is your main tech stack?",
        answer:
          "Next.js, React, TypeScript, Tailwind CSS, Motion/GSAP on the frontend; Laravel, Node.js, MySQL, and Firebase on the backend; Flutter for mobile.",
      },
      {
        question: "How long does a typical project take?",
        answer: `A one-page site takes ${span.en(terms.onePage.days, "working days")}, and a site of up to five pages takes ${span.en(terms.fivePages.days, "working days")}. The first version of a web app usually takes ${span.en(terms.webApp.weeks, "weeks")}, and a mobile app ${span.en(terms.mobileApp.weeks, "weeks")}, depending on scope.`,
      },
    ],
  },
  contact: {
    kicker: "Contact",
    openFor: "Open to freelance & full-time",
    phrase: "Let\u2019s build something",
    phraseAccent: "together",
    direct: "Message me directly",
    email: "Or send an email",
    copy: "Copy address",
    copied: "Copied",
    copyDone: "Email copied",
    copyFailed: "Could not copy, the address is",
    elsewhere: "Elsewhere",
    allLinks: "All links",
    localTime: "Local time",
    place: "East Java, Indonesia",
    top: "Back to top",
  },
};

const idProjects: Record<string, ProjectText> = {
  aoivest: {
    subtitle: "Uang & nilai kuliah mahasiswa · Web",
    description:
      "aoivest adalah produk live milik saya: aplikasi web gratis untuk mahasiswa Indonesia mencatat pengeluaran dan memantau IPK. Ketik transaksi seperti mengirim chat, periksa drafnya, dan saldo baru berubah setelah disimpan.",
    highlights: [
      "Asisten menyiapkan draf pemasukan, pengeluaran, dan transfer; hanya pengguna yang bisa menyimpan",
      "Anggaran per kategori yang memberi tanda sebelum uangnya habis",
      "IPK dihitung dari SKS, dengan bobot nilai yang bisa diubah",
    ],
    role: "Produk sendiri",
  },
  "ticketing-app": {
    subtitle: "Pemesanan kereta & pesawat · Web",
    description:
      "TravelLink adalah aplikasi pemesanan tiket full-stack: tampilan Next.js yang terhubung ke REST API Laravel dengan autentikasi JWT. Penumpang mencari rute, memilih kursi di denah, dan menerima e-tiket dengan barcode; petugas mengelola rute, jadwal, maskapai, dan pesanan.",
    highlights: [
      "Denah kursi gerbong kereta dan kabin pesawat, kursi yang terisi tidak bisa dipilih",
      "E-tiket siap cetak dengan kode booking dan barcode",
      "Dashboard admin untuk penjualan, rute, jadwal, maskapai, dan petugas",
    ],
    role: "Full-Stack Developer",
  },
  peripheral: {
    subtitle: "Toko online di ponsel · Flutter",
    description:
      "Aplikasi toko Flutter untuk perlengkapan kantor dan gaming. Pengguna masuk dengan Firebase Auth, melihat produk populer, membuka halaman produk, serta menyimpan keranjang dan daftar favorit.",
    highlights: [
      "Daftar dan masuk dengan email lewat Firebase Auth",
      "Daftar produk, rating, dan halaman detail dengan pilihan jumlah",
      "Keranjang dengan total otomatis, ditambah daftar favorit",
    ],
    role: "Mobile Developer",
  },
};

const id: HomeCopy = {
  metaTitle: "AoiXsy — Flexsy Bilbis | Pembuat Website dan Aplikasi",
  metaDescription:
    "Saya Flexsy Bilbis Triwibowo (AoiXsy), full-stack software developer dari Indonesia. Saya membuat website, aplikasi web, dan aplikasi mobile dengan Next.js, Laravel, dan Flutter.",
  intro: { name: "Portofolio", loading: "Memuat" },
  header: {
    place: "Jawa Timur, ID",
    home: "Beranda",
    work: "Proyek",
    about: "Tentang",
    contact: "Kontak",
    services: "Jasa",
    menu: "Menu",
    close: "Tutup",
    socials: "Media sosial",
    toLight: "Ganti ke tema terang",
    toDark: "Ganti ke tema gelap",
  },
  whatsapp: {
    button: "Chat lewat WhatsApp",
    message:
      "Halo Flexsy, saya melihat portofolio Anda di aoixsy.tech dan ingin membahas sebuah proyek.",
  },
  hero: {
    kicker: "Portofolio",
    open: "Siap menerima proyek",
    openFor: "Freelance & penuh waktu",
    name: "Flexsy Bilbis, full-stack software developer",
    lead: "Saya membuat aplikasi web dengan Next.js & Laravel dan aplikasi mobile dengan Flutter, dari",
    leadAccent: "sketsa pertama",
    leadEnd: "sampai database di belakangnya.",
    scroll: "Gulir ke proyek",
  },
  work: {
    kicker: "Proyek pilihan",
    label: "Proyek pilihan",
    title: "Hasil",
    titleSecond: "kerja",
    titleAccent: "saya",
    lead: "Tiga karya yang bisa Anda lihat langsung: produk live milik saya, aplikasi pemesanan tiket yang bisa diklik, dan layar asli dari aplikasi toko Flutter.",
    scroll: "Gulir",
    open: "Buka",
    readCase: "Baca studi kasusnya",
    source: "Kode di GitHub",
    more: "Karya lainnya",
    moreText:
      "Ingin melihat cara saya menulis kode sebelum kita bekerja sama? Repositori publik saya terbuka untuk dibaca.",
  },
  projects: allProjects.map((p) => ({
    ...p,
    ...idProjects[p.id],
    caseStudyUrl: p.caseStudyUrl && paths.caseStudy.id,
  })),
  about: {
    kicker: "Tentang",
    statement:
      "Saya mulai menulis kode pada 2022 dan belum berhenti sejak itu. Sekarang saya mengerjakan semuanya: tampilan yang disentuh pengguna, API di belakangnya, dan database yang menyimpan semuanya. Saya mengutamakan kode yang bersih, tampilan yang rapi di layar apa pun, dan backend yang tetap bekerja saat tidak ada yang mengawasi.",
    whatIDo: "Yang saya kerjakan",
    experience: "Pengalaman",
    certificates: "Sertifikat",
    tools: "Alat sehari-hari",
  },
  capabilities: [
    {
      title: "Frontend & Animasi",
      description:
        "Tampilan React dan Next.js yang rapi di semua ukuran layar, dengan animasi seperlunya, teks yang nyaman dibaca, dan waktu muat yang cepat.",
    },
    {
      title: "Backend & API",
      description:
        "REST API dan rancangan database dengan Laravel, Node.js, MySQL, dan Firebase.",
    },
    {
      title: "Aplikasi Mobile",
      description: "Aplikasi Android & iOS dari satu kode, dibuat dengan Flutter dan Dart.",
    },
  ],
  experience: [
    {
      year: "Kini",
      title: "Full-Stack Web & IoT Developer",
      org: "Mayora, lewat outsourcing",
      description:
        "Bekerja di bidang automation: membuat aplikasi web full-stack dan IoT, seperti penarik data dari PLC untuk monitoring.",
    },
    {
      year: "2025 — Kini",
      title: "Full-Stack Developer",
      org: "Freelance",
      description:
        "Membuat aplikasi web dan mobile untuk klien, dari tampilan sampai API backend dan pemasangannya.",
    },
    {
      year: "Jul — Des 2024",
      title: "Magang Frontend Developer",
      org: "3PM Solutions",
      description:
        "Mengerjakan tampilan yang responsif dan mudah diakses di proyek yang dipakai pengguna, bersama desainer dan backend engineer.",
    },
    {
      year: "2022 — 2025",
      title: "Rekayasa Perangkat Lunak",
      org: "SMKN 1 Purwosari",
      description:
        "Mempelajari pengembangan web, database, dan dasar rekayasa perangkat lunak.",
    },
  ],
  achievements: achievements.map((a) => ({
    ...a,
    title: a.title.replace("Certificate of Competence", "Sertifikat Kompetensi"),
    date: a.date.replace(/\bAug\b/g, "Agu"),
  })),
  faq: {
    kicker: "Pertanyaan",
    items: [
      {
        question: "Pekerjaan apa saja yang bisa Anda kerjakan?",
        answer:
          "Aplikasi web, website perusahaan atau portofolio yang interaktif, dashboard, dan aplikasi mobile Flutter. Saya mengerjakan tampilan dan animasinya sekaligus backend-nya.",
      },
      {
        question: "Apakah Anda menerima freelance atau kerja penuh waktu?",
        answer:
          "Ya, saya terbuka untuk proyek freelance maupun posisi software developer penuh waktu atau jarak jauh.",
      },
      {
        question: "Teknologi apa yang paling sering Anda pakai?",
        answer:
          "Next.js, React, TypeScript, Tailwind CSS, dan Motion/GSAP untuk frontend; Laravel, Node.js, MySQL, dan Firebase untuk backend; Flutter untuk mobile.",
      },
      {
        question: "Berapa lama satu proyek biasanya dikerjakan?",
        answer: `Website satu halaman ${span.id(terms.onePage.days, "hari kerja")}, dan sampai lima halaman ${span.id(terms.fivePages.days, "hari kerja")}. Versi pertama aplikasi web biasanya ${span.id(terms.webApp.weeks, "minggu")}, dan aplikasi mobile ${span.id(terms.mobileApp.weeks, "minggu")}, tergantung lingkupnya.`,
      },
    ],
  },
  contact: {
    kicker: "Kontak",
    openFor: "Freelance & penuh waktu",
    phrase: "Mari buat sesuatu",
    phraseAccent: "bersama",
    direct: "Kirim pesan langsung",
    email: "Atau lewat email",
    copy: "Salin alamat",
    copied: "Tersalin",
    copyDone: "Email tersalin",
    copyFailed: "Tidak bisa menyalin, alamatnya",
    elsewhere: "Di tempat lain",
    allLinks: "Semua tautan",
    localTime: "Waktu setempat",
    place: "Jawa Timur, Indonesia",
    top: "Kembali ke atas",
  },
};

export const homeCopy: Record<Lang, HomeCopy> = { en, id };
