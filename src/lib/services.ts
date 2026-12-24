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
    duration: "3 sampai 5 hari kerja untuk satu halaman, 5 sampai 10 hari kerja untuk sampai lima halaman",
    price: "Mulai Rp750.000 untuk satu halaman, atau Rp1.500.000 untuk website sampai lima halaman",
  },
  {
    name: "Aplikasi web dan dashboard",
    forWho: "Untuk proses yang sekarang masih berjalan di chat, kertas, atau spreadsheet.",
    includes: [
      "Login, hak akses, dan panel admin",
      "Database, API, serta laporan yang bisa diekspor",
      "Asisten AI kalau memang membantu pekerjaan",
    ],
    duration: "2 sampai 4 minggu untuk versi pertama",
    price: "Mulai Rp3.500.000 untuk satu alur kerja utama dengan login dan panel admin",
  },
  {
    name: "Aplikasi mobile Flutter",
    forWho: "Untuk layanan yang dipakai pelanggan atau tim langsung dari ponsel.",
    includes: [
      "Satu kode untuk Android dan iPhone",
      "Login, katalog, dan keranjang sesuai kebutuhan",
      "Terhubung ke API yang sudah ada atau yang saya buat",
    ],
    duration: "3 sampai 5 minggu untuk versi pertama, di luar masa uji dan pemeriksaan toko aplikasi",
    price: "Mulai Rp4.000.000 untuk versi Android dengan satu alur utama. Rilis iPhone dan API baru dihitung terpisah",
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
  { question: "Berapa lama pengerjaannya?", answer: "Website satu halaman 3 sampai 5 hari kerja, dan sampai lima halaman 5 sampai 10 hari kerja. Versi pertama aplikasi web 2 sampai 4 minggu, dan aplikasi mobile 3 sampai 5 minggu. Waktu dihitung sejak uang muka dan bahan seperti teks, foto, dan logo saya terima, dan berhenti sementara saat saya menunggu masukan Anda." },
  { question: "Apa yang belum termasuk harga?", answer: "Domain, hosting, akun toko aplikasi, dan layanan berbayar lain seperti AI atau pembayaran online. Semuanya atas nama Anda dan dibayar langsung ke penyedianya. Perkiraan biayanya saya tulis di penawaran." },
  { question: "Bagaimana pembayarannya?", answer: "Lewat transfer bank. Untuk website, 50% di awal dan 50% sebelum rilis. Untuk aplikasi, 40% di awal, 30% saat versi uji pertama bisa dicoba, dan 30% sebelum rilis." },
  { question: "Berapa kali revisi?", answer: "Tiga putaran revisi sudah termasuk, selama masih dalam lingkup yang disepakati. Fitur atau halaman tambahan saya beri harga dulu sebelum dikerjakan." },
  { question: "Ada dukungan setelah rilis?", answer: "Ada. Kesalahan pada hasil kerja saya diperbaiki gratis selama 30 hari setelah rilis. Setelah itu, perawatan bulanan bersifat pilihan dan mencakup pembaruan, cadangan data, serta perbaikan kecil: mulai Rp150.000 untuk website (perbaikan sampai 1 jam per bulan) dan Rp300.000 untuk aplikasi (sampai 2 jam per bulan)." },
];
