import type { Lang } from "./case-study";

/**
 * Copy for the services page, in Indonesian (/jasa) and English (/services).
 * Every price, time and term lives once in `terms`, so the two languages
 * cannot drift apart.
 */
const terms = {
  onePage: { price: 750_000, days: [3, 5] },
  fivePages: { price: 1_500_000, days: [5, 10] },
  webApp: { price: 3_500_000, weeks: [2, 4] },
  mobileApp: { price: 4_000_000, weeks: [3, 5] },
  careSite: { price: 150_000, hours: 1 },
  careApp: { price: 300_000, hours: 2 },
  warrantyDays: 30,
} as const;

const rp = {
  id: (n: number) => `Rp${n.toLocaleString("id-ID")}`,
  en: (n: number) => `Rp${n.toLocaleString("en-US")}`,
};
const span = {
  id: ([a, b]: readonly [number, number], unit: string) => `${a} sampai ${b} ${unit}`,
  en: ([a, b]: readonly [number, number], unit: string) => `${a} to ${b} ${unit}`,
};

type Named = { name: string; text: string };

export type ServiceId = "website" | "webapp" | "mobile";

export interface ServicesCopy {
  path: string;
  metaTitle: string;
  metaDescription: string;
  nav: { work: string; caseStudy: string; caseStudyHref: string };
  languageLabel: string;
  hero: {
    kicker: string;
    title: string;
    /** Set in the serif italic, kept on one line. */
    titleAccent: string;
    titleEnd: string;
    lead: string;
    button: string;
    pricesLink: string;
    facts: { label: string; value: string }[];
  };
  needs: { label: string; title: string; from: string; to: string; items: { from: string; to: string }[] };
  services: {
    label: string;
    title: string;
    ask: string;
    items: {
      id: ServiceId;
      name: string;
      forWho: string;
      includes: string[];
      from: string;
      time: string;
      note: string;
      message: string;
    }[];
  };
  proof: { label: string; title: string; openApp: string; readCase: string };
  prices: {
    label: string;
    title: string;
    from: string;
    rows: { time: string; payment: string; care: string };
    items: {
      name: string;
      price: string;
      text: string;
      time: string;
      payment: string;
      care: string;
    }[];
    everyLabel: string;
    every: Named[];
  };
  process: { label: string; title: string; you: string; steps: (Named & { you: string })[] };
  faq: { label: string; title: string; items: { question: string; answer: string }[] };
  cta: { title: string; button: string; message: string };
}

const id: ServicesCopy = {
  path: "/jasa",
  metaTitle: "Jasa Pembuatan Website dan Aplikasi",
  metaDescription:
    "Flexsy Bilbis membuat website usaha, aplikasi web, dan aplikasi mobile Flutter. Harga mulai tertulis jelas, konsultasi langsung lewat WhatsApp.",
  nav: { work: "Proyek", caseStudy: "Studi kasus", caseStudyHref: "/studi-kasus/aoivest" },
  languageLabel: "Pilih bahasa",
  hero: {
    kicker: "Jasa website dan aplikasi",
    title: "Website dan aplikasi yang",
    titleAccent: "benar-benar",
    titleEnd: "dipakai",
    lead: "Saya Flexsy Bilbis, full-stack developer di Jawa Timur. Saya mengerjakan tampilan, server, dan database, jadi Anda cukup bicara dengan satu orang.",
    button: "Chat lewat WhatsApp",
    pricesLink: "Lihat harga",
    facts: [
      { label: "Harga mulai", value: rp.id(terms.onePage.price) },
      { label: "Paling cepat", value: `${span.id(terms.onePage.days, "hari kerja")}` },
      { label: "Revisi", value: "Tiga putaran" },
      { label: "Garansi perbaikan", value: `${terms.warrantyDays} hari` },
    ],
  },
  needs: {
    label: "Kebutuhan",
    title: "Mulai dari masalahnya, bukan dari teknologinya",
    from: "Keadaan sekarang",
    to: "Yang bisa saya buat",
    items: [
      { from: "Calon pelanggan bertanya hal yang sama berulang kali di chat.", to: "Satu halaman resmi berisi layanan, lokasi, dan tombol WhatsApp." },
      { from: "Pesanan dan jadwal tercecer di chat, kertas, atau spreadsheet.", to: "Aplikasi web dengan login, panel admin, dan laporan yang bisa diekspor." },
      { from: "Pelanggan atau tim lebih sering memakai ponsel daripada laptop.", to: "Aplikasi Flutter yang dibuka langsung dari ponsel mereka." },
    ],
  },
  services: {
    label: "Layanan",
    title: "Yang bisa saya kerjakan",
    ask: "Tanya soal ini",
    items: [
      {
        id: "website",
        name: "Website usaha dan landing page",
        forWho: "Untuk usaha yang butuh halaman resmi untuk ditunjukkan ke calon pelanggan.",
        includes: [
          "Desain yang rapi di ponsel dan komputer",
          "Tombol WhatsApp dan formulir kontak",
          "Dasar SEO supaya halaman bisa ditemukan di Google",
        ],
        from: `Mulai ${rp.id(terms.onePage.price)}`,
        time: span.id(terms.onePage.days, "hari kerja"),
        note: "Contoh: portofolio saya, situs yang sedang Anda buka",
        message: "Halo Flexsy, saya tertarik dengan jasa website usaha di aoixsy.tech dan ingin membahas kebutuhan saya.",
      },
      {
        id: "webapp",
        name: "Aplikasi web dan dashboard",
        forWho: "Untuk proses yang sekarang masih berjalan di chat, kertas, atau spreadsheet.",
        includes: [
          "Login, hak akses, dan panel admin",
          "Database, API, serta laporan yang bisa diekspor",
          "Asisten AI kalau memang membantu pekerjaan",
        ],
        from: `Mulai ${rp.id(terms.webApp.price)}`,
        time: span.id(terms.webApp.weeks, "minggu"),
        note: "Contoh: TravelLink, aplikasi pemesanan tiket",
        message: "Halo Flexsy, saya tertarik dengan jasa aplikasi web di aoixsy.tech dan ingin membahas kebutuhan saya.",
      },
      {
        id: "mobile",
        name: "Aplikasi mobile Flutter",
        forWho: "Untuk layanan yang dipakai pelanggan atau tim langsung dari ponsel.",
        includes: [
          "Satu kode untuk Android dan iPhone",
          "Login, katalog, dan keranjang sesuai kebutuhan",
          "Terhubung ke API yang sudah ada atau yang saya buat",
        ],
        from: `Mulai ${rp.id(terms.mobileApp.price)}`,
        time: span.id(terms.mobileApp.weeks, "minggu"),
        note: "Contoh: Peripheral, aplikasi toko dengan Flutter",
        message: "Halo Flexsy, saya tertarik dengan jasa aplikasi mobile di aoixsy.tech dan ingin membahas kebutuhan saya.",
      },
    ],
  },
  proof: {
    label: "Bukti kerja",
    title: "Aplikasi keuangan dan nilai kuliah buatan saya, aoivest, sudah live dan bisa Anda coba hari ini.",
    openApp: "Buka aoivest.app",
    readCase: "Baca studi kasusnya",
  },
  prices: {
    label: "Harga",
    title: "Harga mulai, waktu, dan cara bayar",
    from: "Mulai",
    rows: { time: "Pengerjaan", payment: "Pembayaran", care: "Perawatan, opsional" },
    items: [
      {
        name: "Website satu halaman",
        price: rp.id(terms.onePage.price),
        text: "Satu halaman lengkap dengan tombol WhatsApp dan formulir kontak.",
        time: span.id(terms.onePage.days, "hari kerja"),
        payment: "50% di awal, 50% sebelum rilis",
        care: `Mulai ${rp.id(terms.careSite.price)} per bulan`,
      },
      {
        name: "Website sampai lima halaman",
        price: rp.id(terms.fivePages.price),
        text: "Untuk usaha yang butuh halaman terpisah, misalnya layanan, profil, dan kontak.",
        time: span.id(terms.fivePages.days, "hari kerja"),
        payment: "50% di awal, 50% sebelum rilis",
        care: `Mulai ${rp.id(terms.careSite.price)} per bulan`,
      },
      {
        name: "Aplikasi web",
        price: rp.id(terms.webApp.price),
        text: "Satu alur kerja utama dengan login dan panel admin.",
        time: `${span.id(terms.webApp.weeks, "minggu")} untuk versi pertama`,
        payment: "40% di awal, 30% saat versi uji pertama bisa dicoba, 30% sebelum rilis",
        care: `Mulai ${rp.id(terms.careApp.price)} per bulan`,
      },
      {
        name: "Aplikasi mobile Android",
        price: rp.id(terms.mobileApp.price),
        text: "Satu alur utama. Rilis iPhone dan API baru dihitung terpisah.",
        time: `${span.id(terms.mobileApp.weeks, "minggu")} untuk versi pertama, di luar masa uji dan pemeriksaan toko aplikasi`,
        payment: "40% di awal, 30% saat versi uji pertama bisa dicoba, 30% sebelum rilis",
        care: `Mulai ${rp.id(terms.careApp.price)} per bulan`,
      },
    ],
    everyLabel: "Berlaku untuk semua pilihan",
    every: [
      { name: "Tertulis di awal", text: "Daftar pekerjaan, jadwal, dan harga Anda terima sebelum pengerjaan dimulai." },
      { name: "Tiga putaran revisi", text: "Selama masih dalam lingkup yang disepakati." },
      { name: `Garansi ${terms.warrantyDays} hari`, text: "Kesalahan pada hasil kerja saya diperbaiki gratis setelah rilis." },
    ],
  },
  process: {
    label: "Cara kerja",
    title: "Dari chat pertama sampai rilis",
    you: "Dari Anda",
    steps: [
      { name: "Ceritakan kebutuhannya", text: "Kirim pesan WhatsApp tentang usaha Anda dan masalah yang ingin diselesaikan. Tidak perlu istilah teknis.", you: "Cerita singkat, dan contoh yang Anda suka kalau ada" },
      { name: "Terima lingkup dan harga", text: "Anda mendapat daftar pekerjaan, jadwal, dan harga secara tertulis sebelum pengerjaan dimulai.", you: "Persetujuan, uang muka, serta teks, foto, dan logo" },
      { name: "Lihat hasilnya sejak awal", text: "Saya kirim tautan pratinjau selama pengerjaan, jadi masukan Anda bisa masuk sebelum semuanya selesai.", you: "Masukan, sampai tiga putaran revisi" },
      { name: "Rilis dan serah terima", text: `Setelah Anda setuju, hasilnya dipasang di domain Anda dan garansi ${terms.warrantyDays} hari dimulai.`, you: "Persetujuan akhir dan pelunasan" },
    ],
  },
  faq: {
    label: "Pertanyaan",
    title: "Yang sering ditanyakan",
    items: [
      { question: "Saya belum punya domain. Bisa dibantu?", answer: "Bisa. Saya bantu memilih dan memasangnya. Domain didaftarkan atas nama Anda." },
      { question: "Berapa lama pengerjaannya?", answer: `Website satu halaman ${span.id(terms.onePage.days, "hari kerja")}, dan sampai lima halaman ${span.id(terms.fivePages.days, "hari kerja")}. Versi pertama aplikasi web ${span.id(terms.webApp.weeks, "minggu")}, dan aplikasi mobile ${span.id(terms.mobileApp.weeks, "minggu")}. Waktu dihitung sejak uang muka dan bahan seperti teks, foto, dan logo saya terima, dan berhenti sementara saat saya menunggu masukan Anda.` },
      { question: "Apa yang belum termasuk harga?", answer: "Domain, hosting, akun toko aplikasi, dan layanan berbayar lain seperti AI atau pembayaran online. Semuanya atas nama Anda dan dibayar langsung ke penyedianya. Perkiraan biayanya saya tulis di penawaran." },
      { question: "Bagaimana pembayarannya?", answer: "Lewat transfer bank. Untuk website, 50% di awal dan 50% sebelum rilis. Untuk aplikasi, 40% di awal, 30% saat versi uji pertama bisa dicoba, dan 30% sebelum rilis." },
      { question: "Berapa kali revisi?", answer: "Tiga putaran revisi sudah termasuk, selama masih dalam lingkup yang disepakati. Fitur atau halaman tambahan saya beri harga dulu sebelum dikerjakan." },
      { question: "Ada dukungan setelah rilis?", answer: `Ada. Kesalahan pada hasil kerja saya diperbaiki gratis selama ${terms.warrantyDays} hari setelah rilis. Setelah itu, perawatan bulanan bersifat pilihan dan mencakup pembaruan, cadangan data, serta perbaikan kecil: mulai ${rp.id(terms.careSite.price)} untuk website (perbaikan sampai ${terms.careSite.hours} jam per bulan) dan ${rp.id(terms.careApp.price)} untuk aplikasi (sampai ${terms.careApp.hours} jam per bulan).` },
    ],
  },
  cta: {
    title: "Ceritakan kebutuhan Anda",
    button: "Chat lewat WhatsApp",
    message: "Halo Flexsy, saya melihat halaman jasa di aoixsy.tech dan ingin membahas sebuah proyek.",
  },
};

const en: ServicesCopy = {
  path: "/services",
  metaTitle: "Website and App Development Services",
  metaDescription:
    "Flexsy Bilbis builds business websites, web apps and Flutter mobile apps. Starting prices in plain sight, and you can talk directly on WhatsApp.",
  nav: { work: "Work", caseStudy: "Case study", caseStudyHref: "/case-study/aoivest" },
  languageLabel: "Choose a language",
  hero: {
    kicker: "Website and app services",
    title: "Websites and apps that",
    titleAccent: "actually",
    titleEnd: "get used",
    lead: "I'm Flexsy Bilbis, a full-stack developer in East Java, Indonesia. I build the interface, the server and the database, so you only need to talk to one person.",
    button: "Chat on WhatsApp",
    pricesLink: "See prices",
    facts: [
      { label: "Prices from", value: rp.en(terms.onePage.price) },
      { label: "Fastest delivery", value: span.en(terms.onePage.days, "working days") },
      { label: "Revisions", value: "Three rounds" },
      { label: "Free fixes", value: `${terms.warrantyDays} days` },
    ],
  },
  needs: {
    label: "Needs",
    title: "Start with the problem, not the technology",
    from: "Where you are now",
    to: "What I can build",
    items: [
      { from: "Potential customers keep asking the same questions in chat.", to: "One official page with your services, location and a WhatsApp button." },
      { from: "Orders and schedules are scattered across chats, paper or spreadsheets.", to: "A web app with sign-in, an admin panel and reports you can export." },
      { from: "Your customers or team use a phone more often than a laptop.", to: "A Flutter app they open straight from their phone." },
    ],
  },
  services: {
    label: "Services",
    title: "What I can build for you",
    ask: "Ask about this",
    items: [
      {
        id: "website",
        name: "Business websites and landing pages",
        forWho: "For businesses that need an official page to show potential customers.",
        includes: [
          "A design that works on phones and computers",
          "A WhatsApp button and a contact form",
          "SEO basics so the page can be found on Google",
        ],
        from: `From ${rp.en(terms.onePage.price)}`,
        time: span.en(terms.onePage.days, "working days"),
        note: "Example: my portfolio, the site you are on now",
        message: "Hi Flexsy, I'm interested in a business website from aoixsy.tech and would like to talk about what I need.",
      },
      {
        id: "webapp",
        name: "Web apps and dashboards",
        forWho: "For work that still runs on chats, paper or spreadsheets.",
        includes: [
          "Sign-in, access rights and an admin panel",
          "A database, an API and reports you can export",
          "An AI assistant where it truly helps the work",
        ],
        from: `From ${rp.en(terms.webApp.price)}`,
        time: span.en(terms.webApp.weeks, "weeks"),
        note: "Example: TravelLink, a ticket booking app",
        message: "Hi Flexsy, I'm interested in a web app from aoixsy.tech and would like to talk about what I need.",
      },
      {
        id: "mobile",
        name: "Flutter mobile apps",
        forWho: "For services your customers or team use directly from a phone.",
        includes: [
          "One codebase for Android and iPhone",
          "Sign-in, catalog and cart, as needed",
          "Connected to your existing API or one I build",
        ],
        from: `From ${rp.en(terms.mobileApp.price)}`,
        time: span.en(terms.mobileApp.weeks, "weeks"),
        note: "Example: Peripheral, a store app built with Flutter",
        message: "Hi Flexsy, I'm interested in a mobile app from aoixsy.tech and would like to talk about what I need.",
      },
    ],
  },
  proof: {
    label: "Proof of work",
    title: "aoivest, the money and grades app I built, is live and you can try it today.",
    openApp: "Open aoivest.app",
    readCase: "Read the case study",
  },
  prices: {
    label: "Prices",
    title: "Starting prices, timing and payment",
    from: "From",
    rows: { time: "Timeline", payment: "Payment", care: "Care plan, optional" },
    items: [
      {
        name: "One-page website",
        price: rp.en(terms.onePage.price),
        text: "One complete page with a WhatsApp button and a contact form.",
        time: span.en(terms.onePage.days, "working days"),
        payment: "50% upfront, 50% before launch",
        care: `From ${rp.en(terms.careSite.price)} a month`,
      },
      {
        name: "Website up to five pages",
        price: rp.en(terms.fivePages.price),
        text: "For businesses that need separate pages, such as services, about and contact.",
        time: span.en(terms.fivePages.days, "working days"),
        payment: "50% upfront, 50% before launch",
        care: `From ${rp.en(terms.careSite.price)} a month`,
      },
      {
        name: "Web app",
        price: rp.en(terms.webApp.price),
        text: "One main workflow with sign-in and an admin panel.",
        time: `${span.en(terms.webApp.weeks, "weeks")} for the first version`,
        payment: "40% upfront, 30% when the first test version is ready to try, 30% before launch",
        care: `From ${rp.en(terms.careApp.price)} a month`,
      },
      {
        name: "Android mobile app",
        price: rp.en(terms.mobileApp.price),
        text: "One main flow. An iPhone release and a new API are priced separately.",
        time: `${span.en(terms.mobileApp.weeks, "weeks")} for the first version, not counting app store testing and review`,
        payment: "40% upfront, 30% when the first test version is ready to try, 30% before launch",
        care: `From ${rp.en(terms.careApp.price)} a month`,
      },
    ],
    everyLabel: "Included with every option. Prices are in Indonesian rupiah (IDR)",
    every: [
      { name: "In writing first", text: "You get the scope, schedule and price before any work starts." },
      { name: "Three revision rounds", text: "As long as they stay within the agreed scope." },
      { name: `${terms.warrantyDays}-day warranty`, text: "Faults in my work are fixed for free after launch." },
    ],
  },
  process: {
    label: "How it works",
    title: "From first chat to launch",
    you: "From you",
    steps: [
      { name: "Tell me what you need", text: "Send a WhatsApp message about your business and the problem you want solved. No technical terms needed.", you: "A short description, and examples you like if you have any" },
      { name: "Get the scope and price", text: "You receive the list of work, the schedule and the price in writing before any work starts.", you: "Your approval, the first payment, and your text, photos and logo" },
      { name: "See it take shape early", text: "I send preview links while I work, so your feedback gets in before everything is finished.", you: "Feedback, up to three revision rounds" },
      { name: "Launch and handover", text: `Once you approve, it goes live on your domain and the ${terms.warrantyDays}-day warranty begins.`, you: "Final approval and the last payment" },
    ],
  },
  faq: {
    label: "Questions",
    title: "Frequently asked",
    items: [
      { question: "I don't have a domain yet. Can you help?", answer: "Yes. I help you choose one and set it up. The domain is registered in your name." },
      { question: "How long does it take?", answer: `A one-page website takes ${span.en(terms.onePage.days, "working days")}, and up to five pages takes ${span.en(terms.fivePages.days, "working days")}. The first version of a web app takes ${span.en(terms.webApp.weeks, "weeks")}, and a mobile app ${span.en(terms.mobileApp.weeks, "weeks")}. The clock starts once I have the first payment and materials such as text, photos and your logo, and it pauses while I wait for your feedback.` },
      { question: "What is not included in the price?", answer: "Domain, hosting, app store accounts, and other paid services such as AI or online payments. These are all in your name and paid directly to the provider. I include an estimate in the quote." },
      { question: "How do I pay?", answer: "By bank transfer. For websites, 50% upfront and 50% before launch. For apps, 40% upfront, 30% when the first test version is ready to try, and 30% before launch." },
      { question: "How many revisions do I get?", answer: "Three revision rounds are included, as long as they stay within the agreed scope. I price any extra feature or page before working on it." },
      { question: "Is there support after launch?", answer: `Yes. Faults in my work are fixed for free for ${terms.warrantyDays} days after launch. After that, a monthly care plan is optional and covers updates, data backups and small fixes: from ${rp.en(terms.careSite.price)} for websites (up to ${terms.careSite.hours} hour of fixes a month) and ${rp.en(terms.careApp.price)} for apps (up to ${terms.careApp.hours} hours a month).` },
    ],
  },
  cta: {
    title: "Tell me what you need",
    button: "Chat on WhatsApp",
    message: "Hi Flexsy, I saw your services page at aoixsy.tech and would like to talk about a project.",
  },
};

export const servicesCopy: Record<Lang, ServicesCopy> = { id, en };
