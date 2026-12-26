// Layar pembuka: tombol merah yang "tidak boleh" ditekan.
// Tidak pernah pindah sendiri. CV baru terbuka setelah tombolnya ditekan.
{
  const JUDUL = 'Jangan tekan tombol ini.';
  const ALASAN = 'Kecuali Anda sedang mencari Fullstack Developer.';
  // Bisikan yang berganti selama tombol belum ditekan
  const BISIKAN = ['Penasaran?', 'Tutup kacanya bisa dibuka, lho.', 'Satu klik saja, tidak ada yang rusak.', 'Tombol merah pasti ada gunanya.', 'Tenang, tidak akan kami laporkan.', 'Masih di sini? Berarti penasaran.', 'Garis kuningnya cuma pajangan.'];

  // Tulisan di garis kuning yang melintang
  const GARIS = ['AREA TERLARANG', 'JANGAN DITEKAN', 'SERIUS, JANGAN'];

  const cv = window.CV, el = document.getElementById('muat'), root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = s => el.querySelector(s);
  let selesai, siap = false, ditekan = false, tamat = false, n = 0;
  window.CVMulai = new Promise(r => selesai = r);
  const tunggu = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 60) : ms));

  el.hidden = false; root.classList.add('memuat');
  $('.judul').textContent = JUDUL; $('.alasan').textContent = ALASAN;
  const bisik = $('.bisik'), alat = $('.alat'), merah = $('#merah');
  bisik.textContent = BISIKAN[0];
  $('.cakram').innerHTML = Array.from({ length: 15 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
  addEventListener('load', () => siap = true);
  document.addEventListener('DOMContentLoaded', () => { if (!tamat) document.querySelectorAll('main,nav,footer,.panggung').forEach(x => x.inert = true); });

  const ucap = s => { bisik.textContent = s; if (!calm) bisik.animate([{ transform: 'scale(.7) rotate(-9deg)' }, { transform: 'scale(1.08) rotate(3deg)', offset: .6 }, { transform: 'rotate(-3deg)' }], { duration: 320 }); };
  const ganti = setInterval(() => { if (!ditekan) ucap(BISIKAN[n = (n + 1) % BISIKAN.length]); }, 3600);
  // Layar sentuh tidak punya hover, jadi kacanya mengintip terbuka sendiri
  const intip = setTimeout(() => alat.classList.add('intip'), 1800);

  // Garis kuning: tiap helai terdiri dari dua potong yang menyatu, supaya bisa putus saat tombol ditekan
  el.querySelectorAll('.awas').forEach(g => { const t = `<b>${(GARIS.map(x => `<u>${x}</u>`).join('')).repeat(6)}</b>`; g.innerHTML = `<i>${t}</i><i>${t}</i>`; });
  // Sirene: sorotnya berputar pelan, lalu memerah dan ngebut saat kursor di atas tombol atau tombol ditekan
  el.querySelectorAll('.siren').forEach(s => s.innerHTML = '<svg viewBox="0 0 120 120"><g class="kilau" stroke="#111" stroke-width="7" stroke-linecap="round"><path d="M60 14V4M22 28l-8-8M98 28l8-8M9 62H1M111 62h8"/></g><g stroke="#111" stroke-width="6" stroke-linejoin="round"><path d="M26 90V60a34 34 0 0 1 68 0v30z" fill="#ff5a3c"/><path class="bohlamS" d="M48 90V64a12 12 0 0 1 24 0v26z" fill="#ffc900"/><path d="M14 90h92v27H14z" fill="#fff"/></g><path d="M38 72V60q1-12 11-17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>');
  const waspada = (ya, laju = 3) => { el.classList.toggle('waspada', ya); el.querySelectorAll('.sinar').forEach(s => s.getAnimations().forEach(a => a.playbackRate = ya ? laju : 1)); };

  // Wajah mengintip dari balik kotak: berkedip, melirik kursor, dan bereaksi pada tombol
  const intai = $('.ngintip'), rupa = c => intai.className = 'ngintip ' + c;
  intai.innerHTML = window.CVWajah ? `<svg viewBox="340 90 1040 1990">${window.CVWajah}</svg>` : '';
  const mata = intai.querySelector('.mata'), bola = intai.querySelector('.bola'), mulut = intai.querySelector('.mulut'), senyum = intai.querySelector('.senyum');
  const lirik = (x, y) => { if (bola) bola.style.transform = `translate(${x}px,${y}px)`; };
  lirik(-30, 16); setTimeout(() => { if (!ditekan) rupa('naik'); }, calm ? 0 : 900);
  const kedip = calm ? 0 : setInterval(() => { mata?.classList.add('kedip'); setTimeout(() => mata?.classList.remove('kedip'), 110); }, 2900);

  // Logo keahlian menyembur dari tombol, melambung, lalu jatuh
  const sembur = () => {
    if (calm || !window.CVLogo) return;
    const m = merah.getBoundingClientRect(), x0 = m.x + m.width / 2, y0 = m.y + m.height / 2, W = innerWidth, H = innerHeight;
    Object.values(window.CVLogo).slice(0, W > 820 ? 27 : 18).forEach((l, i, semua) => {
      const d = document.createElement('i'); d.className = 'lontar'; d.style.background = l.bg; d.innerHTML = `<svg viewBox="-4 -4 32 32">${l.isi}</svg>`; $('.isiMuat').append(d);
      const acak = Math.random, arah = ((i * 11) % semua.length + acak()) / semua.length; // sebar merata selebar layar
      const T = 1.5 + acak() * .5, vx = (W * (arah * 1.1 - .05) - x0) / T, puncak = y0 - H * (.05 + acak() * .3), g = 2 * (Math.sqrt(puncak) + Math.sqrt(puncak + H - y0 + 90)) ** 2 / T ** 2, vy = -Math.sqrt(2 * g * puncak);
      const putar = (acak() - .5) * 900, besar = .75 + acak() * .7;
      d.animate(Array.from({ length: 25 }, (_, k) => { const t = k / 24 * T; return { transform: `translate(${x0 + vx * t}px,${y0 + vy * t + g * t * t / 2}px) rotate(${putar * t / T}deg) scale(${Math.min(besar, .2 + t * 5)})` }; }), { duration: T * 1000, delay: acak() * 160, fill: 'both' }).onfinish = () => d.remove();
    });
  };

  const miring = e => { el.style.setProperty('--my', (e.clientX / innerWidth - .5) * 24 + 'deg'); el.style.setProperty('--mx', (.5 - e.clientY / innerHeight) * 16 + 'deg'); const r = intai.getBoundingClientRect(), a = Math.atan2(e.clientY - r.y - r.height * .7, e.clientX - r.x - r.width / 2); lirik(Math.cos(a) * 34, Math.sin(a) * 20); };
  if (!calm) addEventListener('pointermove', miring);
  merah.addEventListener('pointerenter', e => { if (!ditekan && e.pointerType === 'mouse') { alat.classList.add('buka'); waspada(true); rupa('kaget'); ucap('Eh, hampir ditekan!'); } });
  merah.addEventListener('pointerleave', () => { if (!ditekan) { alat.classList.remove('buka'); waspada(false); rupa('naik'); } });
  merah.addEventListener('focus', () => alat.classList.add('buka'));

  merah.addEventListener('click', async () => {
    if (ditekan) return; ditekan = true; clearInterval(ganti); clearTimeout(intip);
    alat.classList.add('buka'); await tunggu(120);
    alat.classList.add('tekan'); el.classList.add('alarm', 'putus'); waspada(true, 5); ucap('Nah, ketahuan!'); rupa('girang'); mulut?.setAttribute('visibility', 'hidden'); senyum?.setAttribute('visibility', 'visible'); sembur();
    if (!calm) $('.isiMuat').animate([0, -14, 12, -9, 7, -4, 0].map((x, i) => ({ transform: `translate(${x}px,${i % 2 ? 6 : -4}px)` })), { duration: 420 });
    await tunggu(950);
    const layar = $('.terminal'), isi = $('.baris-t'); layar.hidden = false;
    const baris = ['Mencari Fullstack Developer', `${cv.angka[0].nilai} ${cv.angka[0].ket}`, `Ditemukan: ${cv.nama}`];
    for (const b of baris) { const p = document.createElement('p'); p.textContent = b; isi.append(p); await tunggu(520); }
    const t0 = performance.now(); // mesin 3D belum selesai dimuat: tunggu, paling lama 9 detik
    if (!siap) { const p = document.createElement('p'); p.textContent = 'Menyiapkan meja kerjanya'; isi.append(p); }
    while (!siap && performance.now() - t0 < 9000) await new Promise(r => setTimeout(r, 100));
    await tunggu(350); tutup();
  });

  // Ubin menutup layar, lalu berputar pergi dan memperlihatkan CV
  function tutup() {
    if (tamat) return; tamat = true; ditekan = true; clearInterval(ganti); clearTimeout(intip); clearInterval(kedip); removeEventListener('pointermove', miring);
    const masuk = () => { document.querySelectorAll('[inert]').forEach(x => x.inert = false); root.classList.remove('memuat'); selesai(); };
    if (calm) { el.remove(); return masuk(); }
    const kol = innerWidth > 820 ? 8 : 4, bar = innerWidth > 820 ? 5 : 7, u = $('.ubin'), warna = ['#ffc900', '#ff5a3c', '#8fd3ff', '#fff', '#2f5bff'];
    u.style.gridTemplate = `repeat(${bar},1fr)/repeat(${kol},1fr)`;
    u.innerHTML = Array.from({ length: kol * bar }, (_, i) => `<i style="background:${warna[(i * 3 + Math.floor(i / kol)) % 5]}"></i>`).join('');
    [...u.children].forEach((x, i) => {
      const jeda = Math.hypot(i % kol - (kol - 1) / 2, Math.floor(i / kol) - (bar - 1) / 2) * 55;
      x.animate([{ transform: 'scale(0) rotate(-90deg)' }, { transform: 'scale(1.02)' }], { duration: 260, delay: jeda, easing: 'ease-out', fill: 'both' });
      x.animate([{ transform: 'scale(1.02)' }, { transform: 'perspective(700px) rotateY(100deg) rotateX(40deg) scale(.4)' }], { duration: 420, delay: 620 + jeda, easing: 'ease-in', fill: 'forwards' });
    });
    setTimeout(() => { $('.isiMuat').remove(); el.style.background = 'none'; masuk(); }, 560);
    setTimeout(() => el.remove(), 1400);
  }
}
