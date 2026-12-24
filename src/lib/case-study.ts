import type { Todo } from "./draft";
import { paths, type Lang } from "./paths";

export type { Lang };
type Text = string | Todo;

export interface CaseStudy {
  lang: Lang;
  path: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: [string, string];
  lead: string;
  facts: { label: string; value: Text }[];
  sections: {
    problem: { label: string; title: string; body: Text[] };
    solution: { label: string; title: string; body: Text[] };
    features: { label: string; title: string; items: { name: string; text: string }[] };
    decisions: { label: string; title: string; items: { name: string; text: string }[] };
    stack: { label: string; title: string; items: { name: string; text: string }[] };
    result: { label: string; title: string; body: Text[] };
  };
  openApp: string;
  otherLang: { label: string; path: string; lang: Lang };
  cta: { title: string; button: string; message: string };
}

const id: CaseStudy = {
  lang: "id",
  path: paths.caseStudy.id,
  metaTitle: "Studi kasus aoivest",
  metaDescription:
    "Bagaimana aoivest menggabungkan catatan uang jajan dan IPK mahasiswa di satu aplikasi web, dengan asisten yang hanya menyiapkan draf.",
  kicker: "Studi kasus",
  title: ["Uang jajan dan IPK,", "di satu tempat"],
  lead: "aoivest adalah aplikasi web gratis untuk mahasiswa Indonesia. Pengeluaran dicatat dengan bahasa sehari-hari, IPK dihitung dari SKS, dan asisten tidak pernah menyimpan apa pun tanpa persetujuan pemilik akun.",
  facts: [
    { label: "Jenis", value: "Produk sendiri, sudah live" },
    { label: "Dibangun sejak", value: "November 2025" },
    { label: "Peran", value: { todo: "peran Anda, dan apakah dikerjakan sendiri" } },
    { label: "Platform", value: "Web, bisa dipasang di Android dan iPhone" },
  ],
  sections: {
    problem: {
      label: "Masalah",
      title: "Dua angka penting, tersebar di banyak tempat",
      body: [
        "Mahasiswa memantau dua angka: sisa uang bulan ini dan IPK. Kalau pengeluaran ada di catatan ponsel dan nilai ada di spreadsheet, tidak ada satu tempat untuk melihat keduanya.",
        "Mencatat pengeluaran juga punya banyak langkah kecil: pilih akun, pilih kategori, ketik nominal, isi tanggal. Makin panjang langkahnya, makin mudah catatan terlewat.",
        "Menghitung IPK dengan tangan rawan keliru, karena setiap mata kuliah punya SKS sendiri dan bobot nilai bisa berbeda antar kampus.",
        { todo: "pemicu pribadi: kejadian apa yang membuat Anda mulai membangun aoivest" },
      ],
    },
    solution: {
      label: "Solusi",
      title: "Ketik seperti chat, periksa, lalu simpan",
      body: [
        "Pengguna cukup mengetik “kopi 25rb dari BCA”. Asisten mengubahnya menjadi draf yang lengkap dengan nominal, akun, dan kategori. Saldo baru berubah setelah pengguna menekan Simpan.",
        "Nilai kuliah ada di aplikasi yang sama. IP dan IPK dihitung dari SKS, dengan bobot nilai yang bisa disesuaikan. Kalkulator IPK juga bisa dipakai tanpa akun, jadi orang bisa mencoba sebelum mendaftar.",
      ],
    },
    features: {
      label: "Fitur",
      title: "Yang bisa dilakukan hari ini",
      items: [
        { name: "Asisten pencatat", text: "Menyiapkan draf pemasukan, pengeluaran, dan transfer, serta menjawab pertanyaan tentang pengeluaran dan nilai." },
        { name: "Anggaran per kategori", text: "Batas bulanan dengan tanda saat sebuah kategori hampir habis." },
        { name: "Banyak akun", text: "Tunai, bank, dan e-wallet, termasuk transfer antar akun." },
        { name: "IP dan IPK", text: "Dihitung dari SKS, dengan bobot nilai yang bisa diubah." },
        { name: "Jadwal kuliah", text: "Catatan sesi, pengingat tenggat, dan latihan UAS dari PDF atau DOCX milik sendiri." },
        { name: "Transaksi berulang dan target tabungan", text: "Untuk biaya rutin seperti kos dan rencana jangka panjang." },
        { name: "Data milik pengguna", text: "Ekspor Excel bulanan dan cadangan data yang bisa diunduh." },
        { name: "Bahasa Indonesia dan Inggris", text: "Terjemahan tersedia di dalam aplikasi." },
      ],
    },
    decisions: {
      label: "Keputusan desain",
      title: "Pilihan yang membentuk produknya",
      items: [
        { name: "AI tidak pernah menyimpan sendiri", text: "Semua usulan AI masuk sebagai draf, lalu pengguna menyetujui atau membuangnya. Salah tafsir hanya menjadi draf yang keliru, bukan saldo yang keliru." },
        { name: "Tampilan buku besar", text: "Garis tipis dan angka rata kanan, supaya nominal mudah dibandingkan. Draf memakai garis putus-putus yang menjadi garis penuh setelah disetujui." },
        { name: "Warna bukan satu-satunya petunjuk", text: "Pemasukan dan pengeluaran dibedakan dengan tanda plus, minus, dan label. Merah hanya untuk anggaran lewat batas, error, dan hapus." },
        { name: "Ponsel lebih dulu", text: "Tombol tambah dan asisten berada dalam jangkauan ibu jari, area sentuh minimal 44 piksel, dan tata letak tetap rapi mulai lebar 320 piksel." },
        { name: "Mulai dari yang perlu saja", text: "Keuangan aktif sejak awal. Modul kuliah dan jurnal trading dinyalakan hanya kalau dibutuhkan." },
        { name: "Uang disimpan sebagai desimal", text: "Kolom uang dipindahkan dari angka pecahan biner ke desimal dua angka di belakang koma, supaya selisih kecil tidak menumpuk di saldo." },
      ],
    },
    stack: {
      label: "Stack",
      title: "Dibangun dengan",
      items: [
        { name: "Antarmuka", text: "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Recharts" },
        { name: "Data", text: "PostgreSQL di Supabase, Prisma 7, validasi dengan Zod" },
        { name: "Akun", text: "NextAuth dengan login Google atau email, verifikasi dua langkah, sesi yang bisa dicabut per perangkat" },
        { name: "AI", text: "Beberapa penyedia model dengan cadangan otomatis, tool calling untuk membuat draf, dan server MCP" },
        { name: "Notifikasi dan file", text: "Web Push, email lewat Resend, ekspor Excel, dan PWA" },
        { name: "Kualitas dan rilis", text: "Vitest, Playwright, GitHub Actions, dan Docker" },
      ],
    },
    result: {
      label: "Hasil",
      title: "Sudah live dan bisa dicoba",
      body: [
        "aoivest berjalan di aoivest.app, gratis dan tanpa iklan. Versi pertamanya dirilis pada Desember 2025, dan pengembangannya berlanjut sampai versi 3.14 pada Desember 2026.",
        { todo: "angka yang bisa Anda buktikan, misalnya jumlah pengguna aktif atau transaksi tercatat" },
        { todo: "kutipan pengguna, dengan izin orangnya" },
      ],
    },
  },
  openApp: "Buka aoivest.app",
  otherLang: { label: "Read in English", path: paths.caseStudy.en, lang: "en" },
  cta: {
    title: "Punya proses yang masih dicatat di chat dan spreadsheet?",
    button: "Bahas lewat WhatsApp",
    message: "Halo Flexsy, saya membaca studi kasus aoivest dan ingin membahas sebuah proyek.",
  },
};

const en: CaseStudy = {
  lang: "en",
  path: paths.caseStudy.en,
  metaTitle: "aoivest case study",
  metaDescription:
    "How aoivest brings student spending and GPA into one web app, with an assistant that only ever prepares drafts.",
  kicker: "Case study",
  title: ["Pocket money and GPA,", "in one place"],
  lead: "aoivest is a free web app for Indonesian university students. Spending is logged in everyday language, GPA is calculated from course credits, and the assistant never saves anything without the account owner's approval.",
  facts: [
    { label: "Type", value: "My own product, live" },
    { label: "In development since", value: "November 2025" },
    { label: "Role", value: { todo: "your role, and whether you built it alone" } },
    { label: "Platform", value: "Web, installable on Android and iPhone" },
  ],
  sections: {
    problem: {
      label: "Problem",
      title: "Two important numbers, scattered around",
      body: [
        "Students keep an eye on two numbers: the money left this month and their GPA. When spending sits in a phone note and grades sit in a spreadsheet, there is no single place to see both.",
        "Logging an expense also takes many small steps: pick an account, pick a category, type the amount, set the date. The longer that takes, the easier it is to skip.",
        "Working out a GPA by hand invites mistakes, because every course carries its own credits and grade weights can differ between universities.",
        { todo: "personal trigger: what made you start building aoivest" },
      ],
    },
    solution: {
      label: "Solution",
      title: "Type it like a chat, check it, save it",
      body: [
        "A user types “kopi 25rb dari BCA” (coffee, 25 thousand rupiah, from my BCA account). The assistant turns it into a draft with the amount, account and category filled in. The balance changes only after the user presses Save.",
        "Grades live in the same app. Term and cumulative GPA are calculated from credits, with adjustable grade weights. The GPA calculator also works without an account, so people can try it before signing up.",
      ],
    },
    features: {
      label: "Features",
      title: "What it does today",
      items: [
        { name: "Logging assistant", text: "Drafts income, expenses and transfers, and answers questions about spending and grades." },
        { name: "Category budgets", text: "Monthly limits, with a flag when a category is almost used up." },
        { name: "Multiple accounts", text: "Cash, bank and e-wallet, including transfers between them." },
        { name: "Term and cumulative GPA", text: "Calculated from credits, with grade weights you can change." },
        { name: "Course schedule", text: "Session notes, deadline reminders, and exam practice made from your own PDF or DOCX files." },
        { name: "Recurring transactions and savings goals", text: "For regular costs such as rent, and for longer plans." },
        { name: "Data you can take with you", text: "Monthly Excel export and a downloadable backup." },
        { name: "Indonesian and English", text: "Both languages are available inside the app." },
      ],
    },
    decisions: {
      label: "Design decisions",
      title: "The choices that shaped it",
      items: [
        { name: "The AI never saves on its own", text: "Every AI suggestion arrives as a draft that the user approves or discards. A misreading becomes a wrong draft, not a wrong balance." },
        { name: "A ledger, not a dashboard of cards", text: "Thin rules and right-aligned figures make amounts easy to compare. Drafts have a dashed border that turns solid once approved." },
        { name: "Colour is never the only signal", text: "Income and expenses are told apart by plus and minus signs and labels. Red is kept for overspent budgets, errors and deleting." },
        { name: "Phone first", text: "The add and assistant buttons sit within thumb reach, touch targets are at least 44 pixels, and layouts hold from 320 pixels wide." },
        { name: "Start with only what you need", text: "Finance is on from the start. Courses and the trading journal are switched on only when wanted." },
        { name: "Money stored as decimals", text: "Money columns moved from binary floating point to two-place decimals, so tiny rounding errors cannot build up in a balance." },
      ],
    },
    stack: {
      label: "Stack",
      title: "Built with",
      items: [
        { name: "Interface", text: "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Recharts" },
        { name: "Data", text: "PostgreSQL on Supabase, Prisma 7, validation with Zod" },
        { name: "Accounts", text: "NextAuth with Google or email sign-in, two-step verification, sessions that can be revoked per device" },
        { name: "AI", text: "Several model providers with automatic fallback, tool calling to create drafts, and an MCP server" },
        { name: "Notifications and files", text: "Web Push, email through Resend, Excel export, and PWA" },
        { name: "Quality and releases", text: "Vitest, Playwright, GitHub Actions, and Docker" },
      ],
    },
    result: {
      label: "Result",
      title: "Live, and open to try",
      body: [
        "aoivest runs at aoivest.app, free and without ads. The first version was released in December 2025, and work has continued through version 3.14 in December 2026.",
        { todo: "numbers you can back up, such as active users or logged transactions" },
        { todo: "a user quote, with that person's permission" },
      ],
    },
  },
  openApp: "Open aoivest.app",
  otherLang: { label: "Baca dalam bahasa Indonesia", path: paths.caseStudy.id, lang: "id" },
  cta: {
    title: "Still running a process on chats and spreadsheets?",
    button: "Talk on WhatsApp",
    message: "Hi Flexsy, I read the aoivest case study and would like to talk about a project.",
  },
};

export const aoivestCaseStudy: Record<Lang, CaseStudy> = { id, en };
