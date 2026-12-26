// Kartu ID bertali di beranda: bisa ditarik, berayun, dan dibalik (di laptop) untuk melihat kode QR WhatsApp.
{
  const cv = window.CV, el = document.getElementById('gantung');
  if (!window.CVWajah || cv.kartu === false) el.remove();
  else {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = s => el.querySelector(s);
    const ayun = $('.ayun'), tali = $('.tali'), kartuId = $('#kartuId'), badan = $('.badan');
    const nomor = String(cv.kontak.telepon || '').replace(/\D/g, '').replace(/^0/, '62');
    $('.fotoId').innerHTML = `<svg viewBox="130 90 1480 1460" aria-hidden="true">${window.CVWajah}</svg>`;
    $('.namaId').textContent = cv.nama; $('.peranId').textContent = cv.posisi;
    el.hidden = false; el.inert = true;

    // Kode QR dibuat saat pertama kali dibalik, dari nomor di data.js
    let qrSiap = false;
    const qr = () => {
      if (qrSiap || !nomor) return; qrSiap = true;
      const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
      s.onload = () => { const q = qrcode(0, 'M'); q.addData('https://wa.me/' + nomor); q.make(); $('.qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); };
      s.onerror = () => { $('.qr').textContent = cv.kontak.telepon; }; document.head.append(s);
    };

    // Fisika sederhana: bandul (sudut), tali elastis (pulur), dan putaran kartu
    let sudut = .5, vs = 0, pulur = calm ? 0 : -460, vp = 0, putar = 0, vr = 0, tujuan = 0, pegang = null, gerak = 0, last = 0, raf = 0, senyum = 0;
    const lebar = () => innerWidth > 820;
    const pasang = () => {
      const dasar = tali.offsetHeight;
      ayun.style.transform = `rotate(${sudut}rad)`; tali.style.transform = `scaleY(${Math.max(.02, (dasar + pulur) / dasar)})`;
      kartuId.style.transform = `translateY(${pulur}px) rotate(${-vs * .05}rad)`;
      badan.style.transform = `rotateY(${putar + Math.max(-28, Math.min(28, vs * 9))}deg)`;
    };
    const langkah = now => {
      const dt = Math.min(.032, (now - last) / 1000 || .016); last = now;
      if (!pegang) {
        vs += (-22 * Math.sin(sudut) - vs * 1.1 + Math.sin(now / 900) * .22) * dt; sudut += vs * dt;
        vp += (-190 * pulur - vp * 9) * dt; pulur += vp * dt;
      }
      vr += ((tujuan - putar) * 90 - vr * 11) * dt; putar += vr * dt;
      pasang(); raf = scrollY < innerHeight ? requestAnimationFrame(langkah) : 0;
    };
    const jalan = () => { if (!calm && !raf) { last = performance.now(); raf = requestAnimationFrame(langkah); } };
    window.CVMulai.then(() => { el.inert = false; if (calm) { sudut = 0; pasang(); } else setTimeout(() => { jalan(); el.classList.add('siap'); }, 500); if (calm) el.classList.add('siap'); });
    let sy = scrollY;
    addEventListener('scroll', () => { if (!pegang) vs += Math.max(-.5, Math.min(.5, (scrollY - sy) * .006)); sy = scrollY; if (el.classList.contains('siap')) jalan(); }, { passive: true });

    const balik = () => {
      senyumkan(true); setTimeout(() => senyumkan(false), 2200);
      if (lebar()) { tujuan += 180; qr(); kartuId.setAttribute('aria-pressed', tujuan / 180 % 2 === 1); }
      else tujuan += 360; // di HP kode QR tidak berguna, jadi kartunya berputar penuh
      if (calm) { putar = tujuan; pasang(); } else jalan();
    };
    const poros = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, Math.max(20, e.clientY - r.top)]; };
    kartuId.addEventListener('pointerdown', e => { if (e.button) return; const [x, y] = poros(e); pegang = { j: Math.hypot(x, y) - pulur, s: sudut + Math.atan2(x, y) }; gerak = 0; kartuId.setPointerCapture(e.pointerId); });
    kartuId.addEventListener('pointermove', e => {
      if (!pegang) return; gerak += Math.abs(e.movementX) + Math.abs(e.movementY); if (gerak < 6 || calm) return;
      const [x, y] = poros(e), baru = Math.max(-1.25, Math.min(1.25, pegang.s - Math.atan2(x, y)));
      vs = vs * .7 + (baru - sudut) * 60 * .3; sudut = baru; pulur = Math.max(-50, Math.min(130, Math.hypot(x, y) - pegang.j));
    });
    for (const t of ['pointerup', 'pointercancel']) kartuId.addEventListener(t, () => { pegang = null; vs = Math.max(-9, Math.min(9, vs)); });
    kartuId.addEventListener('click', e => { if (e.detail === 0 || gerak < 6) balik(); });

    // Wajah: melirik ke kursor, berkedip, dan tersenyum
    const bola = $('.bola'), mata = $('.mata'), mulut = $('.mulut'), gigi = $('.senyum');
    const senyumkan = ya => { mulut.setAttribute('visibility', ya ? 'hidden' : 'visible'); gigi.setAttribute('visibility', ya ? 'visible' : 'hidden'); };
    kartuId.addEventListener('pointerenter', () => senyumkan(true)); kartuId.addEventListener('pointerleave', () => senyumkan(false));
    if (!calm) {
      addEventListener('pointermove', e => {
        if (scrollY > innerHeight) return; const r = kartuId.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 3, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 200);
        bola.setAttribute('transform', `translate(${dx / d * k * 30} ${dy / d * k * 12})`);
      }, { passive: true });
      setInterval(() => { mata.classList.add('kedip'); setTimeout(() => mata.classList.remove('kedip'), 130); }, 3300);
    }
  }
}
