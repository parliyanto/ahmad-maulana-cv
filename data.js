// ============================================================
//  SEMUA ISI CV ADA DI SINI. Ganti teksnya, simpan, refresh.
// ============================================================
window.CV = {
  contoh: false,

  nama: "Ahmad Maulana Parliyanto",
  posisi: "Fullstack Developer",
  // Tampil di beranda, di bawah posisi. Cukup 5 yang paling kamu kuasai.
  teknologiUtama: ["React", "Laravel", "Golang", "React Native", "Zoho"],
  // Tulisan di spanduk yang ditarik pesawat di beranda, bergantian. Paling enak di bawah 22 huruf.
  spanduk: ["Halo, salam kenal!", "Klik pesawatku!", "Web, mobile, dan CRM"],
  ringkasan: "Lulusan S1 Sistem Informasi yang membangun aplikasi web, mobile, dan integrasi CRM. Paling suka bekerja dengan tim yang solid.",
  lokasi: "Jakarta Barat",
  status: "", // label kecil di atas nama. Kosong berarti tidak ditampilkan.

  kartu: true, // kartu ID bertali di beranda. Tulis false untuk menyembunyikannya.

  kontak: {
    email: "ahmadmaulanaparliyanto@gmail.com",
    telepon: "+62 877 6723 1577",
    pesanWhatsApp: "Halo Ahmad, saya tertarik dengan CV Anda.",
    linkedin: "linkedin.com/in/parli-y-b194a2287",
    github: "github.com/parliyanto"
  },

  // Surat isian di bagian Kontak. "tombol" adalah pilihannya, "isi" adalah kalimat lanjutannya.
  // [posisi] menjadi kotak yang bisa diubah pengunjung. Hapus semua barisnya untuk menyembunyikan surat.
  surat: [
    { tombol: "Undang interview", isi: "Saya ingin mengundang Anda interview untuk posisi [posisi]. Kapan Anda bisa?" },
    { tombol: "Ajak proyek", isi: "Saya punya proyek yang ingin saya diskusikan dengan Anda. Kapan kita bisa mengobrol?" },
    { tombol: "Tanya-tanya", isi: "Saya sudah melihat CV Anda dan ingin bertanya beberapa hal. Apakah Anda punya waktu?" }
  ],

  // Tiga angka terkuat. Pakai angka yang bisa kamu jelaskan saat interview.
  angka: [
    { nilai: "5+ tahun", ket: "pengalaman sebagai developer" },
    { nilai: "13", ket: "side project web, mobile, dan AI" },
    { nilai: "3,92", ket: "IPK, lulus cumlaude" }
  ],

  // Urutkan dari yang terbaru. Koper 3D menampilkan 5 teratas.
  // hasil: satu kalimat dampak nyata, tampil di kotak kuning dan ikut di PDF. Kosong berarti tidak ditampilkan.
  //        Polanya: apa yang dibuat, siapa yang memakai, apa yang jadi lebih baik.
  pengalaman: [
    {
      tahun: "01/2025 – sekarang",
      posisi: "Fullstack & CRM Developer",
      tempat: "PT Saasten Technologies, Jakarta Barat",
      teknologi: "React Native, PHP Native, Kotlin, Golang, Python, Zoho, Zendesk",
      hasil: "Aplikasi project management buatan saya dipakai 30 orang, dan CRM kini terhubung dengan Microsoft 365.",
      poin: [
        "Membuat aplikasi untuk kebutuhan internal kantor.",
        "Membuat API dan integrasi antara CRM dengan aplikasi pihak ketiga.",
        "Merancang dan mengembangkan aplikasi yang scalable dan responsif.",
        "Melakukan testing dan debugging setelah tahap development.",
        "Menulis clean code agar mudah dirawat oleh tim.",
        "Berkolaborasi dengan desainer dan project manager untuk menyelesaikan proyek."
      ]
    },
    {
      tahun: "11/2023 – 12/2024",
      posisi: "WordPress & PHP Developer",
      tempat: "PT Rakhasa Artha Wisesa, Jakarta Barat",
      teknologi: "WordPress, Laravel, CodeIgniter, MySQL",
      hasil: "Menangani 5 website selama bekerja di sini.",
      poin: [
        "Mendesain, mengembangkan, dan mengelola situs WordPress yang responsif.",
        "Menyesuaikan serta menulis tema dan plugin dengan kode yang bersih dan efisien.",
        "Merancang dan memelihara logika sisi server dan basis data MySQL.",
        "Mengembangkan API untuk komunikasi antar sistem dan layanan.",
        "Mengoptimalkan kinerja dan keamanan situs, serta menguji dan memecahkan masalahnya.",
        "Melatih pembuat konten menggunakan CMS WordPress.",
        "Berkolaborasi dengan tim front-end dan tim lintas fungsi."
      ]
    },
    {
      tahun: "02/2022 – 01/2023",
      posisi: "Web Developer",
      tempat: "PT ST Logistic, Tangerang",
      teknologi: "React, Next.js, Angular, Vue.js, Server Side Rendering",
      hasil: "",
      poin: [
        "Mengembangkan dan memelihara situs web, dari desain UI/UX menjadi kode fungsional.",
        "Mengintegrasikan API dan layanan pihak ketiga sesuai kebutuhan perusahaan.",
        "Mengoptimalkan kecepatan, skalabilitas, dan SEO situs web.",
        "Menjaga keamanan situs web sesuai standar terbaik.",
        "Membuat virtual machine sesuai spesifikasi yang dibutuhkan.",
        "Memastikan website tetap responsif di berbagai ukuran perangkat."
      ]
    },
    {
      tahun: "05/2020 – 03/2021",
      posisi: "Front End Developer",
      tempat: "PT Infra Solusi Indonesia, Tangerang",
      teknologi: "React, Vue.js, Laravel, GSAP, Three.js",
      hasil: "",
      poin: [
        "Mengubah desain UI/UX menjadi kode fungsional dengan framework modern.",
        "Menciptakan tampilan yang menarik, konsisten, dan mudah digunakan.",
        "Memastikan website cepat dimuat dan tampil baik di semua layar.",
        "Menulis clean code agar mudah dirawat."
      ]
    },
    {
      tahun: "03/2019 – 12/2019",
      posisi: "WordPress Developer",
      tempat: "PT Solusi Mitra Tama, Jakarta Utara",
      teknologi: "WordPress, SEO",
      hasil: "",
      poin: [
        "Mengelola dan merawat website perusahaan berbasis WordPress.",
        "Membuat custom theme, plugin, dan page builder sesuai permintaan perusahaan.",
        "Mengerjakan SEO on-page dan off-page.",
        "Meningkatkan kecepatan dan performa website di semua perangkat.",
        "Memantau analisis website dan membuat laporan performa."
      ]
    }
  ],

  // Keahlian yang jadi balok 3D (paling banyak 12). Tulisannya harus sama dengan daftar di bawah.
  keahlianUtama: ["React", "Next.js", "Vue.js", "Laravel", "PHP", "Golang", "Python", "React Native", "Tailwind CSS", "PostgreSQL", "AWS", "Zoho"],
  keahlian: [
    { grup: "Front-end dan mobile", isi: ["React", "Next.js", "Vue.js", "React Native", "JavaScript", "Tailwind CSS", "Bootstrap 5"] },
    { grup: "Back-end dan API", isi: ["Laravel", "PHP", "Golang", "Python", "API", "Microservice", "JWT", "OAuth", "Postman"] },
    { grup: "Data dan cloud", isi: ["MySQL", "PostgreSQL", "Supabase", "Firebase", "AWS"] },
    { grup: "CRM, CMS, dan otomasi", isi: ["Zoho", "Zendesk", "n8n", "CMS WordPress", "SEO", "Google Workspace"] }
  ],

  // gambar: "undangan", "konveksi", "kasir", "wisata", "jadwal", "gudang", "chatbot", "sawit",
  //         "server", "bantuan", "dasbor", "peta", "pintu", "uang", "json", "listrik", atau "aset".
  // Semua yang di bawah ini boleh kosong, dan yang kosong tidak ditampilkan:
  // foto: tangkapan layar aslinya, misalnya ["foto/kasir-1.png", "foto/kasir-2.png"]. Simpan filenya di folder "foto".
  // hasil: siapa yang memakai atau apa manfaatnya.  link: alamat demo.  kode: alamat GitHub.
  proyek: [
    { nama: "AssetFlow", gambar: "aset", ket: "Aplikasi untuk mencatat aset kantor, dari serah terima ke karyawan sampai kembali. Akun demonya sudah terisi, tinggal klik Sign in.", teknologi: "Next.js, TypeScript, Supabase, PostgreSQL", foto: ["foto/aset-1.jpg", "foto/aset-2.jpg", "foto/aset-3.jpg"], hasil: "", link: "assetflow-parli.vercel.app", kode: "github.com/parliyanto/asset" },
    { nama: "Centro Automatic Door", gambar: "pintu", ket: "Website perusahaan pintu otomatis, dengan peragaan produk interaktif dan mode gelap.", teknologi: "Next.js, TypeScript, Framer Motion", foto: ["foto/centro-1.jpg", "foto/centro-2.jpg", "foto/centro-3.jpg"], hasil: "", link: "centro-auto.vercel.app", kode: "github.com/parliyanto/centro-auto" },
    { nama: "Manajemen Aset Gudang", gambar: "gudang", ket: "Sistem untuk mengelola aset di warehouse, lengkap dengan barcode, export CSV, dan hak akses pengguna.", teknologi: "Vue.js, Golang, MySQL", foto: ["foto/gudang-1.jpg", "foto/gudang-2.jpg", "foto/gudang-3.jpg"], hasil: "", link: "", kode: "github.com/parliyanto/warehouse-system" },
    { nama: "Website Konveksi", gambar: "konveksi", ket: "Landing page untuk usaha konveksi.", teknologi: "Next.js, Tailwind CSS, Framer Motion", foto: ["foto/konveksi-1.jpg", "foto/konveksi-2.jpg"], hasil: "", link: "landing-page-konveksi-website.vercel.app", kode: "github.com/parliyanto/Web-Konveksi-" },
    { nama: "Cash Tracker", gambar: "uang", ket: "Dashboard keuangan pribadi: pemasukan, pengeluaran, arus kas, dan rasio tabungan. Demonya memakai login.", teknologi: "React, Tailwind CSS, Supabase", foto: ["foto/cash-1.jpg"], hasil: "", link: "management-cash-money.vercel.app", kode: "github.com/parliyanto/Cash-Tracker-" },
    { nama: "JSON Viewer", gambar: "json", ket: "Editor JSON dengan tampilan kode dan struktur pohon berdampingan.", teknologi: "React, JavaScript", foto: ["foto/json-1.jpg", "foto/json-2.jpg"], hasil: "", link: "jsonblob.vercel.app", kode: "github.com/parliyanto/jsonblob" },
    { nama: "ElectroStore", gambar: "listrik", ket: "Tampilan toko online untuk komponen listrik.", teknologi: "Vue.js, Tailwind CSS", foto: ["foto/toko-1.jpg"], hasil: "", link: "e-commerce-nine-sigma-41.vercel.app", kode: "github.com/parliyanto/e-commerce" }
  ],

  // Proyek yang belum punya demo atau tangkapan layar. Tampil sebagai daftar ringkas di bawah kartu.
  // Begitu demonya ada, pindahkan ke "proyek" di atas dan tambahkan gambar, foto, serta link.
  proyekLain: [
    { nama: "Chatbot AI", ket: "Chatbot yang ditenagai model AI dari Ollama.", teknologi: "n8n, Next.js (TypeScript), Supabase" },
    { nama: "Travel Tour App", ket: "Aplikasi mobile travel dan tur dengan pembayaran Midtrans.", teknologi: "React Native, Tailwind CSS, PostgreSQL, Midtrans" },
    { nama: "Sistem POS", ket: "Aplikasi kasir (point of sales) dengan pembayaran Midtrans.", teknologi: "Laravel, MySQL, Tailwind CSS, Midtrans" },
    { nama: "Manajemen Kebun Sawit", ket: "Aplikasi manajemen perkebunan kelapa sawit dengan pembaca NFC.", teknologi: "Python, NFC Reader" },
    { nama: "Undangan Pernikahan", ket: "Website undangan pernikahan dengan konfirmasi kehadiran (RSVP).", teknologi: "React, Tailwind CSS, Supabase" },
    { nama: "Absensi Karyawan", ket: "Sistem absensi karyawan.", teknologi: "CodeIgniter, MySQL" }
  ],

  pendidikan: [
    { tahun: "02/2021 – 12/2024", nama: "S1 Sistem Informasi", tempat: "Fakultas Teknik Informatika, Universitas Bina Sarana Informatika, Jakarta", ket: "IPK 3,92, lulus cumlaude" }
  ],
  kampus: [
    { tahun: "07/2022 – 11/2023", nama: "Asisten Dosen", tempat: "Universitas Bina Sarana Informatika", poin: ["Membantu dosen mengelola tugas mahasiswa.", "Menggantikan dosen mengajar saat berhalangan hadir."] },
    { tahun: "01/2022 – 01/2024", nama: "Badan Eksekutif Mahasiswa (BEM)", tempat: "Universitas Bina Sarana Informatika", poin: ["Menyampaikan aspirasi mahasiswa kepada pihak kampus.", "Menjaga ketertiban dan toleransi antar mahasiswa.", "Menangani dan menaungi unit kegiatan mahasiswa."] }
  ],
  bahasa: ["Indonesia (bahasa ibu)", "Inggris (advanced)"],
  minat: ["Menulis artikel", "Ngoding", "Bermain musik", "Game"],

  // Tanya jawab dengan robot. "bukti" harus sama persis dengan judul kartu di atas,
  // atau judul bagian ("Keahlian", "Mari bicara"). Halaman akan bergulir ke sana.
  tanya: [
    { tanya: "Berapa lama pengalamannya?", jawab: "Total 5+ tahun sebagai developer di 5 perusahaan, sejak 2019. Sekarang Ahmad bekerja di PT Saasten Technologies.", bukti: "Fullstack & CRM Developer" },
    { tanya: "Bisa bikin app mobile?", jawab: "Bisa! Ahmad memakai React Native dan Kotlin di pekerjaannya sekarang, dan membuat Travel Tour App dengan React Native.", bukti: "Travel Tour App" },
    { tanya: "Pernah pegang CRM?", jawab: "Pernah, Zoho dan Zendesk. Ahmad membuat API dan integrasi antara CRM dengan aplikasi lain, salah satunya Microsoft 365.", bukti: "Fullstack & CRM Developer" },
    { tanya: "Bisa pasang pembayaran?", jawab: "Bisa, pakai Midtrans. Ada di Sistem POS dan Travel Tour App.", bukti: "Sistem POS" },
    { tanya: "Pernah bikin proyek AI?", jawab: "Pernah. Ahmad membuat chatbot dengan model AI dari Ollama, n8n, dan Next.js.", bukti: "Chatbot AI" },
    { tanya: "Backend-nya apa?", jawab: "Laravel, PHP, Golang, dan Python, dengan database MySQL dan PostgreSQL.", bukti: "Back-end dan API" },
    { tanya: "Lulusan mana?", jawab: "S1 Sistem Informasi, Universitas Bina Sarana Informatika. IPK 3,92 dan lulus cumlaude!", bukti: "S1 Sistem Informasi" },
    { tanya: "Cara menghubunginya?", jawab: "Paling gampang lewat WhatsApp atau email. Ini kontaknya!", bukti: "Mari bicara" }
  ]
};
