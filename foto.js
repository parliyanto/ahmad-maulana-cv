// Jendela untuk memperbesar tangkapan layar proyek. Fotonya diisi lewat "foto" di data.js.
{
  const semua = [...document.querySelectorAll('.fotoP')];
  if (semua.length) {
    const j = document.createElement('dialog'); j.className = 'jendelaF';
    j.innerHTML = '<header><strong></strong><button type="button" class="tutupF">Tutup</button></header><img alt=""><div class="kakiF"><button type="button">Sebelumnya</button><span aria-live="polite"></span><button type="button">Berikutnya</button></div>';
    document.body.append(j);
    const gbr = j.querySelector('img'), kaki = j.querySelector('.kakiF'), [mundur, maju] = kaki.querySelectorAll('button');
    let daftar = [], i = 0, nama = '';
    const tampil = n => {
      i = (n + daftar.length) % daftar.length; gbr.src = daftar[i].src; gbr.alt = `Tampilan ${nama}, gambar ${i + 1}`;
      kaki.hidden = daftar.length < 2; kaki.querySelector('span').textContent = `${i + 1} dari ${daftar.length}`;
    };
    mundur.onclick = () => tampil(i - 1); maju.onclick = () => tampil(i + 1); j.querySelector('.tutupF').onclick = () => j.close();
    j.onclick = e => { if (e.target === j) j.close(); }; // klik di luar jendela
    j.onkeydown = e => { if (daftar.length > 1 && e.key === 'ArrowRight') tampil(i + 1); if (daftar.length > 1 && e.key === 'ArrowLeft') tampil(i - 1); };
    semua.forEach(f => {
      f.querySelectorAll('img').forEach(g => {
        const hilang = () => { console.warn('Foto proyek tidak ditemukan:', g.getAttribute('src')); g.parentElement.remove(); if (!f.children.length) f.remove(); };
        g.onerror = hilang; g.src = g.src; // dimuat ulang supaya nama file yang salah pasti ketahuan
      });
      f.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        nama = f.closest('.kartu').querySelector('h3').textContent; daftar = [...f.querySelectorAll('img')];
        j.querySelector('strong').textContent = nama; tampil(daftar.indexOf(b.firstElementChild)); j.showModal();
      };
    });
  }
}
