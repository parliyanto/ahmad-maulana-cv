// Tanya jawab dengan robot. Pertanyaan dan jawabannya ada di data.js, bagian "tanya".
{
  const cv = window.CV, daftar = cv.tanya || [], el = document.getElementById('tanya');
  if (!daftar.length) el.remove();
  else {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = s => el.querySelector(s);
    const tombol = $('#bukaTanya'), panel = $('.obrolan'), ucapan = $('.ucapan'), baca = $('.baca'), pilihan = $('.pilihan');
    const sapaan = `Halo! Saya asisten ${cv.nama.split(' ')[0]}. Mau tahu apa?`;
    let giliran = 0; // naik tiap kali bicara, supaya kalimat lama berhenti
    el.hidden = false; el.inert = true; window.CVMulai.then(() => el.inert = false);

    daftar.forEach((d, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = d.tanya; b.dataset.i = i; pilihan.append(b); });

    const bicara = async teks => {
      const g = ++giliran; baca.textContent = teks; ucapan.textContent = '';
      if (calm) { ucapan.textContent = teks; return true; }
      window.CVBicara = true; el.classList.add('bicara');
      for (let i = 1; i <= teks.length; i += 2) {
        ucapan.textContent = teks.slice(0, i + 1);
        await new Promise(r => setTimeout(r, 28)); if (g !== giliran) return false;
      }
      window.CVBicara = false; el.classList.remove('bicara'); return true;
    };
    const diam = () => { giliran++; window.CVBicara = false; el.classList.remove('bicara'); };
    const lepas = () => document.querySelectorAll('.bukti').forEach(n => n.classList.remove('bukti'));

    // Panel pindah ke sisi yang tidak menutupi kartu CV
    const sisi = () => { const i = Math.round(window.CVPosisi()); el.classList.toggle('kiri', i === 0 || i % 2 === 1); el.classList.toggle('kecil', i > 0); };
    addEventListener('scroll', sisi, { passive: true }); addEventListener('resize', sisi); sisi();

    // Cari kartu yang judulnya sama dengan "bukti", lalu gulir ke sana
    const tunjuk = bukti => {
      lepas(); if (!bukti) return;
      const judul = [...document.querySelectorAll('.panel h2,.panel h3,.panel h4')].find(h => h.textContent === bukti);
      const n = judul?.closest('.kerja,.kartu,.lain,.sekolah,.grup') || (judul && judul.parentElement.querySelector('#isiKontak')) || judul;
      if (!n) return;
      let y = 0, p = n; while (p) { y += p.offsetTop; p = p.offsetParent; }
      n.classList.add('bukti');
      scrollTo({ top: y - (innerWidth > 820 ? Math.max(48, (innerHeight - 92 - n.offsetHeight) / 2) : 44) });
    };

    const buka = () => {
      if (!panel.hidden) return; panel.hidden = false; tombol.setAttribute('aria-expanded', 'true'); el.classList.add('buka');
      bicara(sapaan); panel.focus({ preventScroll: true });
    };
    const tutup = () => { diam(); lepas(); panel.hidden = true; tombol.setAttribute('aria-expanded', 'false'); el.classList.remove('buka'); tombol.focus({ preventScroll: true }); };
    window.CVTanya = buka; // dipanggil saat robot 3D diklik
    tombol.onclick = buka; $('.tutupTanya').onclick = tutup;
    panel.addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
    pilihan.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      const d = daftar[b.dataset.i]; lepas();
      [...pilihan.children].forEach(x => x.classList.toggle('kini', x === b)); b.classList.add('sudah');
      if (await bicara(d.jawab)) tunjuk(d.bukti);
    };
  }
}
