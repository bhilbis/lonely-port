import type { Todo } from "./draft";

type Text = string | Todo;

/** Copy for /jasa. Indonesian only. */
export const services: {
  name: string;
  forWho: string;
  includes: string[];
  duration: Text;
  price: Text;
}[] = [
  {
    name: "Website usaha dan landing page",
    forWho: "Untuk usaha yang butuh halaman resmi untuk ditunjukkan ke calon pelanggan.",
    includes: [
      "Desain yang rapi di ponsel dan komputer",
      "Tombol WhatsApp dan formulir kontak",
      "Dasar SEO supaya halaman bisa ditemukan di Google",
    ],
    duration: "1 sampai 2 minggu",
    price: { todo: "harga mulai untuk website" },
  },
  {
    name: "Aplikasi web dan dashboard",
    forWho: "Untuk proses yang sekarang masih berjalan di chat, kertas, atau spreadsheet.",
    includes: [
      "Login, hak akses, dan panel admin",
      "Database, API, serta laporan yang bisa diekspor",
      "Asisten AI kalau memang membantu pekerjaan",
    ],
    duration: "3 sampai 6 minggu untuk versi pertama",
    price: { todo: "harga mulai untuk aplikasi web" },
  },
  {
    name: "Aplikasi mobile Flutter",
    forWho: "Untuk layanan yang dipakai pelanggan atau tim langsung dari ponsel.",
    includes: [
      "Satu kode untuk Android dan iPhone",
      "Login, katalog, dan keranjang sesuai kebutuhan",
      "Terhubung ke API yang sudah ada atau yang saya buat",
    ],
    duration: "3 sampai 6 minggu untuk versi pertama",
    price: { todo: "harga mulai untuk aplikasi mobile" },
  },
];

export const steps: { name: string; text: Text }[] = [
  { name: "Ceritakan kebutuhannya", text: "Kirim pesan WhatsApp tentang usaha Anda dan masalah yang ingin diselesaikan. Tidak perlu istilah teknis." },
  { name: "Terima lingkup dan harga", text: "Anda mendapat daftar pekerjaan, jadwal, dan harga secara tertulis sebelum pengerjaan dimulai." },
  { name: "Lihat hasilnya sejak awal", text: "Saya kirim tautan pratinjau selama pengerjaan, jadi masukan Anda bisa masuk sebelum semuanya selesai." },
  { name: "Rilis dan serah terima", text: "Setelah Anda setuju, hasilnya dipasang di domain Anda." },
];

export const faq: { question: string; answer: Text }[] = [
  { question: "Saya belum punya domain. Bisa dibantu?", answer: "Bisa. Saya bantu memilih dan memasangnya. Domain didaftarkan atas nama Anda." },
  { question: "Berapa lama pengerjaannya?", answer: "Landing page biasanya 1 sampai 2 minggu. Aplikasi web atau mobile versi pertama biasanya 3 sampai 6 minggu, tergantung lingkupnya." },
  { question: "Bagaimana pembayarannya?", answer: { todo: "uang muka, termin, dan cara pembayaran" } },
  { question: "Berapa kali revisi?", answer: { todo: "jumlah revisi yang termasuk" } },
  { question: "Ada dukungan setelah rilis?", answer: { todo: "lama garansi perbaikan dan biaya perawatan" } },
];
