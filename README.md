<div align="center">

<a href="https://ahmad-maulana-cv.vercel.app"><img src="readme/demo.gif" width="800" alt="Tombol merah di layar pembuka ditekan, lalu terbuka CV dengan meja kerja 3D"></a>

# Jangan tekan tombol ini.

**Kecuali Anda sedang mencari Fullstack Developer.**<br>
CV interaktif Ahmad Maulana Parliyanto, dalam bentuk meja kerja 3D bergaya neubrutalism.

<a href="https://ahmad-maulana-cv.vercel.app"><img src="readme/tombol.png" height="60" alt="Buka CV-nya sekarang"></a>

[ahmad-maulana-cv.vercel.app](https://ahmad-maulana-cv.vercel.app)

![HTML](https://img.shields.io/badge/HTML-ff5a3c?style=flat-square) ![CSS](https://img.shields.io/badge/CSS-2f5bff?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-ffc900?style=flat-square) ![Three.js r149](https://img.shields.io/badge/Three.js-r149-111111?style=flat-square)

</div>

## Isi mejanya

Setiap benda di meja membuka satu bagian CV.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="readme/pengalaman.jpg" alt="Bagian Pengalaman dengan papan jadwal bandara">
      <p><b>Koper: Pengalaman</b><br>Riwayat kerja tampil di papan jadwal ala bandara yang hurufnya berputar.</p>
    </td>
    <td width="50%" valign="top">
      <img src="readme/keahlian.jpg" alt="Bagian Keahlian dengan balok 3D berlogo">
      <p><b>Keyboard: Keahlian</b><br>Tekan keahlian yang bernomor untuk melihat di pekerjaan dan proyek mana saya memakainya.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="readme/proyek.jpg" alt="Bagian Side project dengan robot TV dan remotenya">
      <p><b>Robot TV: Side project</b><br>Ganti salurannya dengan remote, atau tekan angka 1 sampai 7 di keyboard.</p>
    </td>
    <td width="50%" valign="top">
      <img src="readme/kontak.jpg" alt="Bagian Kontak dengan surat isian">
      <p><b>Amplop: Kontak</b><br>Undangan interview yang tinggal diisi, lalu dikirim lewat WhatsApp atau email.</p>
    </td>
  </tr>
</table>

**Coba juga:**

- Klik lampunya untuk mode malam.
- Di laptop, klik kartu ID untuk melihat kode QR WhatsApp.
- Klik topi wisuda di bagian Pendidikan.
- Tanya robotnya soal pengalaman saya.
- Tekan **Simpan PDF** untuk versi dua halaman yang siap cetak.

## Di balik layar

- **Tanpa framework dan tanpa build.** Hanya HTML, CSS, JavaScript, dan Three.js.
- **Tetap terbaca tanpa 3D.** Kalau browser tidak mendukung WebGL, isi CV tampil sebagai halaman biasa.
- **Menghormati pengaturan perangkat.** Animasi dikurangi untuk pengunjung yang mengaktifkan *reduced motion*.
- **Nyaman di HP dan laptop.** Menu ada di bawah layar dan sembunyi saat halaman digulir ke bawah.

## Menjalankan di komputer sendiri

```bash
git clone https://github.com/parliyanto/ahmad-maulana-cv.git
cd ahmad-maulana-cv
```

Lalu buka `index.html` di browser. Tidak ada yang perlu di-install, cukup koneksi internet untuk memuat Three.js dan font.

## Susunan file

| File | Isinya |
| --- | --- |
| `data.js` | Semua teks CV. Untuk mengubah isi, cukup edit file ini. |
| `index.html`, `style.css`, `app.js` | Kerangka halaman, tampilan, dan pengisi kontennya |
| `scene.js` | Meja kerja 3D |
| `loader.js` | Layar pembuka dengan tombol merah |
| `papan.js` | Papan jadwal di Pengalaman |
| `layar.js`, `remote.js` | Layar robot dan remote TV di Side project |
| `tanya.js` | Tanya jawab dengan robot |
| `surat.js`, `kartu.js` | Surat di Kontak dan kartu ID di beranda |
| `foto.js`, `foto/`, `foto-tv.js` | Tangkapan layar proyek dan penampilnya |
| `logo.js`, `wajah.js` | Logo keahlian dan ilustrasi wajah |

## Mari bicara

Sedang mencari Fullstack Developer? [Buka CV-nya](https://ahmad-maulana-cv.vercel.app) dan kirim undangan interview dari sana, atau sapa saya di [LinkedIn](https://www.linkedin.com/in/parli-y-b194a2287).
