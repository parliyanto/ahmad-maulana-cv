// TV proyek: tiap proyek punya adegan kecil yang bisa dimainkan. Tampil di layar robot 3D (scene.js) dan di kartu proyek pada HP.
// Ini ilustrasi, bukan tangkapan layar aplikasinya. Adegan dipilih dari "gambar" di data.js.
{
  const kartu = [...document.querySelectorAll('.kartu')], proyek = window.CV.proyek;
  if (kartu.length) {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const tv = document.createElement('canvas'), x = tv.getContext('2d'); tv.width = 668; tv.height = 440;
    const K = '#111', C = { kuning: '#ffc900', biru: '#2f5bff', pink: '#ff9be0', merah: '#ff5a3c', langit: '#8fd3ff', hijau: '#3fae5a', putih: '#fff' };

    // ---- pembantu gambar, ruang gambarnya 400 x 220
    const isi = (f, g = 4) => { if (f) { x.fillStyle = f; x.fill(); } if (g) { x.lineWidth = g; x.strokeStyle = K; x.stroke(); } };
    const kotak = (a, b, w, h, f, r = 0, g) => { x.beginPath(); r ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); isi(f, g); };
    const bulat = (a, b, r, f, g) => { x.beginPath(); x.arc(a, b, r, 0, 7); isi(f, g); };
    const garis = (p, f, g) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); if (f) x.closePath(); isi(f, g); };
    const teks = (s, a, b, n = 14, w = K, rata = 'left', tebal = 800) => { x.font = `${tebal} ${n}px Archivo, Arial, sans-serif`; x.textAlign = rata; x.textBaseline = 'middle'; x.fillStyle = w; x.fillText(s, a, b); };
    const di = (a, b, sk, rot, f) => { x.save(); x.translate(a, b); x.rotate(rot); x.scale(sk, sk); f(); x.restore(); };
    const jepit = v => Math.min(1, Math.max(0, v)), halus = v => (v = jepit(v), v * v * (3 - 2 * v));
    const pegas = v => (v = jepit(v), 1 + 2.4 * (v - 1) ** 3 + 1.4 * (v - 1) ** 2);
    const centang = (a, b, s, w = K, g = 6) => { x.beginPath(); x.moveTo(a - s, b); x.lineTo(a - s * .25, b + s * .7); x.lineTo(a + s, b - s * .75); x.lineWidth = g; x.strokeStyle = w; x.stroke(); };
    const hati = (a, b, s, f, g = 4) => di(a, b, s, 0, () => { x.beginPath(); x.moveTo(0, 14); x.bezierCurveTo(-30, -6, -16, -26, 0, -11); x.bezierCurveTo(16, -26, 30, -6, 0, 14); isi(f, g / s); });
    const rupiah = v => 'Rp' + Math.round(v).toLocaleString('id-ID');

    // ---- adegan: n = sudah berapa kali dimainkan, u = detik sejak terakhir dimainkan, t = waktu berjalan
    const OBROLAN = ['Halo! Mau tanya apa?', 'Kamu bisa apa saja?', 'Menjawab pertanyaan.', 'Wah, cepat ya!', 'Selalu siap, 24 jam.', 'Terima kasih!'];
    const BELANJA = [['Kopi susu', 18000], ['Roti bakar', 15000], ['Es teh', 8000], ['Nasi goreng', 25000]];
    const TUJUAN = [[74, 146, 'Jakarta'], [206, 160, 'Yogyakarta'], [330, 138, 'Bali']];
    const adegan = {
      aset: { latar: C.pink, main(n, u, t) { // laptop berpindah tangan, papan di atasnya mencatat siapa yang memegang
        const ORANG = [['Andi', 70, C.biru], ['Rina', 200, C.kuning], ['Dimas', 330, C.merah]], dari = ORANG[(n + 2) % 3], ke = ORANG[n % 3], p = halus((u - .1) / .8), tiba = p >= 1, l = tiba ? Math.sin(jepit((u - .9) / .3) * Math.PI) * 7 : 0;
        x.fillStyle = C.kuning; x.fillRect(-9, 206, 420, 60); garis([[-9, 206], [409, 206]]);
        ORANG.forEach(o => { const [s, a, w] = o, pegang = o === ke && tiba, y = pegang ? -l : 0; x.beginPath(); x.roundRect(a - 32, 128 + y, 64, 90, [24, 24, 0, 0]); isi(w); bulat(a, 104 + y, 20, C.putih); bulat(a - 7, 102 + y, 2.6, K, 0); bulat(a + 7, 102 + y, 2.6, K, 0); x.beginPath(); if (pegang) x.arc(a, 107 + y, 7, .2, 2.94); else { x.moveTo(a - 5, 112); x.lineTo(a + 5, 112); } x.lineWidth = 3; x.strokeStyle = K; x.stroke(); kotak(a - 30, 194, 60, 22, C.putih, 5, 3); teks(s, a, 206, 14, K, 'center', 900); });
        di(dari[1] + (ke[1] - dari[1]) * p, 158 - Math.sin(p * Math.PI) * 34 - l, 1, Math.sin(p * Math.PI) * .12, () => { kotak(-29, -22, 58, 38, K, 5); kotak(-22, -16, 44, 26, C.langit, 2, 0); [0, 1, 2, 4, 6, 8].forEach(i => { x.fillStyle = K; x.fillRect(-7 + i % 3 * 5, -11 + (i / 3 | 0) * 5, 4, 4); }); kotak(-38, 16, 76, 9, C.putih, 4); });
        kotak(40, 12, 320, 42, K, 8); teks('Laptop 01', 56, 34, 17, C.kuning, 'left', 900); teks(tiba ? 'Dipegang ' + ke[0] : 'Serah terima' + '.'.repeat(1 + (t * 5 | 0) % 3), tiba ? 322 : 344, 34, 16, C.putih, 'right', 900); if (tiba) { bulat(341, 33, 11 * pegas((u - .9) / .25), C.hijau, 0); if (u > 1) centang(341, 33, 5, C.putih, 3); }
      } },
      pintu: { latar: C.langit, main(n, u, t) {
        const buka = u < .35 ? halus(u / .35) : u < 1.55 ? 1 : 1 - halus((u - 1.55) / .4), w = [C.kuning, C.pink, C.putih][n % 3];
        kotak(-9, 188, 420, 90, C.biru); kotak(70, 14, 260, 176, C.putih); kotak(80, 52, 240, 138, '#2b3566', 0, 0); bulat(290, 88, 15, C.kuning, 0);
        const p = jepit((u - .3) / 1.3), px = 200, py = 232 - p * 62, sk = 1.25 - p * .5; // orangnya berjalan masuk
        if (u > .1 && u < 1.75) di(px, py + Math.abs(Math.sin(t * 9)) * -4, sk, 0, () => { garis([[-10, 0], [-10 + Math.sin(t * 9) * 5, 18]], 0, 7); garis([[10, 0], [10 - Math.sin(t * 9) * 5, 18]], 0, 7); kotak(-20, -46, 40, 48, C.merah, 10); bulat(0, -62, 16, w); });
        [-1, 1].forEach(s => { const a = 200 + s * buka * 66 + (s < 0 ? -62 : 0); kotak(a, 52, 62, 138, '#9fc4ffcc'); x.beginPath(); x.moveTo(a + 14, 86); x.lineTo(a + 42, 64); x.lineWidth = 5; x.strokeStyle = C.putih; x.stroke(); });
        kotak(70, 14, 260, 38, K); bulat(200, 33, 7, buka > .1 ? C.hijau : C.merah, 0); teks(buka > .1 ? 'Terbuka' : 'Otomatis', 310, 34, 14, C.kuning, 'right', 900); kotak(-9, 188, 79, 30, C.biru, 0, 0); kotak(330, 188, 79, 30, C.biru, 0, 0);
      } },
      uang: { latar: C.hijau, main(n, u) {
        const riw = Array.from({ length: 6 }, (_, i) => n - 5 + i), nilai = k => [320, 90, 260, 140, 410, 180][((k % 6) + 6) % 6], masuk = k => ((k % 2) + 2) % 2 === 0, a = pegas(u / .5), ya = masuk(n);
        kotak(20, 18, 236, 184, C.putih, 8); kotak(20, 18, 236, 38, K, 8); teks('Arus kas', 34, 38, 16, C.putih, 'left', 900); teks((ya ? '+' : '-') + nilai(n) + ' rb', 242, 38, 16, ya ? '#7dffa0' : '#ff9d88', 'right', 900);
        garis([[34, 186], [242, 186]]); riw.forEach((k, i) => { const h = nilai(k) * .27 * (i === 5 ? a : 1); kotak(38 + i * 35, 186 - h, 25, h, masuk(k) ? C.hijau : C.merah, 0, 3); });
        kotak(276, 112, 108, 82, C.pink, 10); kotak(338, 136, 50, 32, C.kuning, 6); bulat(354, 152, 5, K, 0); kotak(276, 104, 92, 16, C.pink, 5);
        const p = jepit(u / .7), yy = ya ? 24 + p * p * 86 : 110 - halus(p) * 120; if (p < 1) { x.save(); x.beginPath(); x.rect(262, -30, 140, 134); x.clip(); bulat(322, yy, 21, C.kuning); teks('Rp', 322, yy + 1, 17, K, 'center', 900); x.restore(); }
        teks(ya ? 'Pemasukan' : 'Pengeluaran', 330, 208, 14, C.putih, 'center', 900);
      } },
      json: { latar: C.kuning, main(n, u, t) {
        const DATA = [['nama', '"Ahmad"', C.kuning], ['posisi', '"Fullstack"', C.pink], ['aktif', 'true', '#7dffa0'], ['suka', '"Ngoding"', C.langit]], k = n % 5;
        kotak(16, 16, 190, 188, K, 8); teks('{', 30, 38, 20, C.pink); DATA.slice(0, k).forEach(([a, v, w], i) => { const baru = i === k - 1, s = `${a}: ${v}`, q = baru ? Math.ceil(s.length * jepit(u / .5)) : 99, y = 66 + i * 28; teks(s.slice(0, q), 46, y, 15, w, 'left', 700); if (baru && t % .6 < .35) { x.font = '700 15px Archivo, Arial, sans-serif'; kotak(48 + x.measureText(s.slice(0, q)).width, y - 9, 8, 17, C.putih, 0, 0); } }); teks('}', 30, 66 + k * 28, 20, C.pink);
        kotak(222, 16, 164, 188, C.putih, 8); kotak(236, 28, 66, 30, C.merah, 6); teks('data', 269, 44, 15, C.putih, 'center', 900);
        DATA.slice(0, k).forEach(([a], i) => { const p = i === k - 1 ? pegas((u - .35) / .35) : 1, y = 84 + i * 32; if (p <= 0) return; garis([[252, 58], [252, y], [252 + 24 * Math.min(1, p), y]]); di(276, y, p, 0, () => { kotak(0, -12, 84, 24, C.langit, 6, 3); teks(a, 42, 1, 14, K, 'center'); }); });
      } },
      listrik: { latar: '', main(n, u, t) {
        const on = n % 2 === 1, a = pegas(u / .25); x.fillStyle = on ? C.biru : '#1b2370'; x.fillRect(-10, -40, 420, 320);
        kotak(34, 22, 120, 176, C.putih, 8); teks('MCB', 94, 44, 18, K, 'center', 900); kotak(66, 60, 56, 104, K, 6); kotak(72, on ? 112 - 46 * a : 66 + 46 * a, 44, 46, on ? C.hijau : C.merah, 5); teks(on ? 'ON' : 'OFF', 94, 182, 16, K, 'center', 900);
        garis([[154, 110], [204, 110], [204, 196], [286, 196], [286, 170]], 0, 7); if (on) for (let i = 0; i < 4; i++) { const p = (t * .8 + i / 4) % 1, d = p * 254; const [px, py] = d < 50 ? [154 + d, 110] : d < 136 ? [204, 110 + d - 50] : d < 218 ? [204 + d - 136, 196] : [286, 196 - (d - 218)]; bulat(px, py, 5, C.kuning, 2); }
        if (on) for (let i = 0; i < 10; i++) { const r = i * Math.PI / 5 + t * .4, r1 = 66, r2 = 80 + Math.sin(t * 6 + i) * 5; x.beginPath(); x.moveTo(286 + Math.cos(r) * r1, 88 + Math.sin(r) * r1); x.lineTo(286 + Math.cos(r) * r2, 88 + Math.sin(r) * r2); x.lineWidth = 7; x.strokeStyle = C.kuning; x.stroke(); }
        bulat(286, 88, 50, on ? C.kuning : '#8d95b8', 5); kotak(264, 132, 44, 38, '#d5d8e6', 4); garis([[292, 62], [274, 90], [298, 90], [284, 116]], 0, 6); 
      } },
      chatbot: { latar: C.pink, main(n, u, t) {
        const bot = n % 2 === 0, ngomong = bot && u < 1.1, y = Math.sin(t * 3) * 2;
        garis([[82, 42 + y], [82, 24 + y]], 0, 6); bulat(82, 20 + y, 8, ngomong ? C.kuning : C.merah);
        kotak(30, 42 + y, 104, 86, C.biru, 8); kotak(42, 56 + y, 80, 46, K, 4);
        const kd = t % 3 < .12 ? 2 : 16; x.fillStyle = C.kuning; x.fillRect(60, 79 + y - kd / 2, 10, kd); x.fillRect(94, 79 + y - kd / 2, 10, kd);
        const m = ngomong ? 3 + Math.abs(Math.sin(t * 14)) * 9 : 4; kotak(68, 115 + y - m / 2, 28, m, C.putih, 0, 3); kotak(50, 128 + y, 64, 50, C.putih, 6); hati(82, 152 + y, .5 + (ngomong ? .08 * Math.sin(t * 12) : 0), C.merah, 3);
        const geser = 1 - pegas(u / .35);
        for (let i = 3; i >= 0; i--) {
          const k = n - i; if (k < 0) continue; const s = OBROLAN[k % 6], kiri = k % 2 === 0; x.font = '800 14px Archivo, Arial, sans-serif';
          const ketik = i === 0 && kiri && u < .7, w = ketik ? 62 : x.measureText(s).width + 26, yy = 158 - i * 48 + geser * 48, xx = kiri ? 158 : 384 - w;
          if (yy < -40) continue;
          di(kiri ? xx : xx + w, yy + 18, i ? 1 : pegas(u / .3), 0, () => { const a = kiri ? 0 : -w; kotak(a, -18, w, 36, kiri ? C.putih : C.kuning, 8); if (ketik) [0, 1, 2].forEach(d => bulat(16 + d * 15, Math.sin(t * 12 - d) * 3, 4, K, 0)); else teks(s, a + 13, 1); });
        }
      } },
      sawit: { latar: C.langit, main(n, u, t) {
        bulat(350, 36, 20 + Math.sin(t * 2) * 1.5, C.kuning); x.beginPath(); x.moveTo(-9, 172); x.quadraticCurveTo(140, 128, 409, 168); x.lineTo(409, 260); x.lineTo(-9, 260); x.closePath(); isi(C.hijau);
        garis([[92, 178], [100, 92], [118, 92], [122, 178]], '#c9814a');
        for (let i = 0; i < 6; i++) di(109, 92, 1, -2.95 + i * .55 + Math.sin(t * 1.6 + i) * .05, () => { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(38, -26, 82, 6); x.quadraticCurveTo(38, 4, 0, 0); isi(i % 2 ? '#2c8f48' : C.hijau); });
        const buah = n % 4; [[98, 100], [112, 106], [125, 98]].forEach(([a, b], i) => { if (i >= buah) bulat(a, b, 8, C.merah); });
        for (let i = 0; i < buah; i++) { const j = i === buah - 1 ? jepit(u / .45) : 1; bulat(98 + i * 20 + (i ? 0 : -8), 100 + (178 - 100) * j * j, 8, C.merah); }
        kotak(222, 62, 84, 124, C.putih, 8); const ok = u > .45 && u < 1.6; kotak(232, 74, 64, 52, ok ? C.hijau : C.kuning, 4);
        if (ok) centang(264, 100, 14 * pegas((u - .45) / .25), C.putih, 8); else teks('NFC', 264, 101, 20, K, 'center', 900);
        teks('Pohon ' + String(n % 99 + 1).padStart(2, '0'), 264, 145, 15, K, 'center', 900); teks(ok ? 'Tercatat' : 'Tempel kartu', 264, 166, 12, K, 'center');
        const d = u < .4 ? halus(u / .4) : u < .9 ? 1 : 1 - halus((u - .9) / .4), kx = 352 - d * 34;
        if (d > .7) for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(312, 112, 12 + i * 12 + (t * 30) % 12, -.8, .8); x.lineWidth = 4; x.strokeStyle = K; x.stroke(); }
        di(kx, 122, 1, .15 - d * .15, () => { kotak(-16, -24, 60, 42, C.pink, 6); kotak(-8, -14, 14, 12, C.kuning, 2, 3); });
      } },
      wisata: { latar: C.kuning, main(n, u, t) {
        x.beginPath(); x.moveTo(-9, 206); x.quadraticCurveTo(100, 180, 200, 204); x.quadraticCurveTo(300, 226, 409, 188); x.lineTo(409, 260); x.lineTo(-9, 260); x.closePath(); isi(C.langit);
        [[60, 40], [250, 28], [350, 62]].forEach(([a, b], i) => { const c = (a + t * (7 + i * 3)) % 460 - 30; x.beginPath(); x.arc(c, b, 13, 2.6, 6.8); x.arc(c + 18, b - 8, 15, 3.4, 6.6); x.arc(c + 38, b, 12, 4.4, 1.2); x.closePath(); isi(C.putih); });
        x.setLineDash([9, 9]); for (let i = 0; i < 2; i++) { const [a, b] = TUJUAN[i], [c, d] = TUJUAN[i + 1]; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2, 60, c, d); isi(0); } x.setLineDash([]);
        const rute = [0, 1, 2, 1], dari = TUJUAN[rute[(n + 3) % 4]], ke = TUJUAN[rute[n % 4]], p = halus(u / 1.1), bz = q => [(1 - q) ** 2 * dari[0] + 2 * q * (1 - q) * (dari[0] + ke[0]) / 2 + q * q * ke[0], (1 - q) ** 2 * dari[1] + 2 * q * (1 - q) * 60 + q * q * ke[1]];
        TUJUAN.forEach(([a, b, s], i) => { const tiba = i === rute[n % 4] && p >= 1, l = tiba ? pegas((u - 1.1) / .3) : 0; di(a, b, 1 + l * .25, 0, () => { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-26, -28, -14, -46, 0, -46); x.bezierCurveTo(14, -46, 26, -28, 0, 0); isi(tiba ? C.merah : C.pink); bulat(0, -28, 6, C.putih, 3); }); teks(s, a, b + 16, 14, K, 'center', 900); });
        const [a, b] = bz(p), [c, d] = bz(Math.min(1, p + .02)), arah = p < .98 ? Math.atan2(d - b, c - a) : ke[0] > dari[0] ? .2 : Math.PI - .2;
        if (p < 1) di(a, b - 10, 1.1, arah, () => { garis([[28, 0], [-22, -19], [-12, 0], [-22, 19]], C.putih); garis([[28, 0], [-12, 0]], 0, 3); });
        else di(ke[0] > 280 ? 262 : ke[0] + 74, 92, pegas((u - 1.1) / .35), -.06, () => { kotak(-56, -20, 112, 40, C.putih, 6); teks('Dibayar', -38, 1, 15, K, 'left', 900); centang(38, 0, 8, C.hijau, 5); });
      } },
      kasir: { latar: C.biru, main(n, u, t) {
        const k = n % 6, item = Math.min(k, 4), lunas = k === 5, total = (m) => BELANJA.slice(0, m).reduce((s, b) => s + b[1], 0), tot = total(item - (k && !lunas ? 1 : 0)) + (k && !lunas ? BELANJA[item - 1][1] * halus(u / .35) : 0);
        const tk = !lunas && u < .15 ? 3 : 0; kotak(36, 60, 150, 104, C.pink, 8); kotak(50, 72, 122, 32, K, 3); teks(rupiah(tot), 164, 89, 18, C.kuning, 'right', 900);
        for (let i = 0; i < 6; i++) { const tekan = i === n % 6 ? tk : 0; kotak(52 + i % 3 * 42, 114 + (i / 3 | 0) * 23 + tekan, 34, 16, i === 5 ? C.merah : C.putih, 3, 3); }
        const laci = lunas ? 16 * pegas(u / .3) : 0; kotak(24, 164, 174, 44 + laci, C.kuning, 4); kotak(94, 178 + laci, 34, 10, K, 3, 0);
        const tinggi = 46 + item * 26 + (item ? 34 : 0) - (k && !lunas ? 26 * (1 - pegas(u / .3)) : 0); garis([[232, 14], [380, 14], [380, 14 + tinggi], ...Array.from({ length: 11 }, (_, i) => [380 - (i + .5) * 13.45, 14 + tinggi + (i % 2 ? 0 : 8)]), [232, 14 + tinggi]], C.putih);
        teks('STRUK', 306, 32, 16, K, 'center', 900); for (let i = 0; i < item; i++) { if (i === item - 1 && !lunas && u < .12) continue; teks(BELANJA[i][0], 244, 58 + i * 26, 13); teks(BELANJA[i][1].toLocaleString('id-ID'), 370, 58 + i * 26, 13, K, 'right'); }
        if (item) { garis([[244, 46 + item * 26], [370, 46 + item * 26]], 0, 3); teks('Total', 244, 62 + item * 26, 15, K, 'left', 900); teks(rupiah(tot), 370, 62 + item * 26, 15, K, 'right', 900); }
        if (lunas) di(306, 108, 2.4 - 1.4 * jepit(u / .18), -.22, () => { x.globalAlpha = jepit(u / .12); kotak(-62, -23, 124, 46, '#fff', 8, 0); x.beginPath(); x.roundRect(-62, -23, 124, 46, 8); x.lineWidth = 6; x.strokeStyle = C.merah; x.stroke(); teks('LUNAS', 0, 2, 32, C.merah, 'center', 900); x.globalAlpha = 1; });
      } },
      gudang: { latar: C.merah, main(n, u) {
        const isiRak = n % 9, w = [C.kuning, C.biru, C.pink, C.langit]; garis([[36, 14], [36, 214]], 0, 12); garis([[288, 14], [288, 214]], 0, 12);
        for (let i = 0; i < isiRak; i++) {
          const a = 50 + i % 4 * 58, dasar = i < 4 ? 192 : 104, baru = i === isiRak - 1, h = [50, 40, 54, 44][(i * 3) % 4], q = baru ? jepit(u / .4) : 1, y = dasar - h - (1 - q * q) * 220, sq = baru && u > .4 ? Math.sin(jepit((u - .4) / .25) * Math.PI) * 5 : 0;
          kotak(a - sq / 2, y + sq, 50 + sq, h - sq, w[(i * 3 + (i >> 2)) % 4]); if (i % 2) { x.fillStyle = K; [8, 15, 20, 28, 33, 39].forEach((g, j) => x.fillRect(a + g, y + 12, j % 2 ? 2 : 4, 20)); } else kotak(a + 18, y, 14, 14, C.putih, 0, 3);
        }
        kotak(28, 104, 268, 12, C.putih); kotak(28, 192, 268, 12, C.putih);
        kotak(312, 48, 74, 112, C.putih, 8); teks('Aset', 349, 70, 16, K, 'center', 900); teks(String(isiRak), 349, 102, 40 + (u < .3 ? 8 * (1 - u / .3) : 0), C.biru, 'center', 900); teks('dari 8', 349, 134, 13, K, 'center');
        if (isiRak === 8) { bulat(382, 46, 17 * pegas((u - .4) / .3), C.hijau); if (u > .5) centang(382, 46, 8, C.putih, 5); }
      } },
      undangan: { latar: C.langit, main(n, u, t) {
        kotak(48, 66, 188, 138, C.pink); const naik = Math.min(1, t / .7), y = 70 - pegas(naik) * 52; kotak(64, y, 156, 128, C.putih, 4); hati(142, y + 36, 1.35 + Math.max(0, Math.sin(t * 6)) * .14 + (u < .3 ? .4 * (1 - u / .3) : 0), C.merah); teks('Kami menikah!', 142, y + 71, 17, K, 'center', 900); teks('Mohon konfirmasi hadir', 142, y + 88, 11, K, 'center');
        garis([[48, 100], [142, 164], [236, 100], [236, 204], [48, 204]], C.pink);
        const tk = u < .16 ? 5 : 0; kotak(262, 142, 118, 48, K, 8, 0); kotak(262, 134 + tk, 118, 48, C.kuning, 8); teks('Hadir', 321, 159 + tk, 21, K, 'center', 900);
        kotak(262, 38, 118, 78, C.putih, 8); teks('Tamu hadir', 321, 57, 14, K, 'center'); teks(String(24 + n), 321, 89, 38 + (u < .25 ? 8 * (1 - u / .25) : 0), C.biru, 'center', 900);
        if (u < 1.3) for (let i = 0; i < 7; i++) { const p = u / 1.3; hati(321 + Math.sin(i * 2.3 + p * 5) * (14 + i * 7), 140 - p * (90 + i * 18), .55 * (1 - p), i % 2 ? C.merah : C.pink, 3); }
      } },
      konveksi: { latar: C.biru, main(n, u, t) {
        const w = [C.pink, C.kuning, C.merah, C.langit, C.hijau], i = n % 5, s = u < .4 ? 1 + Math.sin(jepit(u / .4) * Math.PI) * .12 : 1; kotak(30, 16, 208, 192, C.putih, 8);
        const baju = f => { x.beginPath(); x.moveTo(-28, -72); x.quadraticCurveTo(0, -48, 28, -72); x.lineTo(52, -62); x.lineTo(84, -22); x.lineTo(56, -2); x.lineTo(48, -12); x.lineTo(48, 74); x.lineTo(-48, 74); x.lineTo(-48, -12); x.lineTo(-56, -2); x.lineTo(-84, -22); x.lineTo(-52, -62); x.closePath(); isi(f, 0); };
        di(134, 114, s, Math.sin(t * 2) * .03, () => { baju(w[(i + 4) % 5]); x.save(); x.beginPath(); x.rect(-90, 80 - 165 * jepit(u / .35), 180, 170); x.clip(); baju(w[i]); x.restore(); baju(null); x.lineWidth = 5; x.strokeStyle = K; x.stroke();
          const m = n % 3; if (m === 0) garis([[8, -22], [-18, 14], [-2, 14], [-8, 42], [20, 4], [3, 4]], C.putih); else if (m === 1) { bulat(0, 10, 24, C.putih); bulat(-8, 5, 3, K, 0); bulat(8, 5, 3, K, 0); x.beginPath(); x.arc(0, 11, 12, .3, 2.84); isi(0); } else garis(Array.from({ length: 10 }, (_, j) => { const r = j % 2 ? 11 : 27, a = j * Math.PI / 5 - Math.PI / 2; return [Math.cos(a) * r, 10 + Math.sin(a) * r]; }), C.putih); });
        teks('Pilih warna', 318, 42, 17, C.putih, 'center', 900); w.forEach((c, j) => { const a = 282 + j % 3 * 36 + (j > 2 ? 18 : 0), b = 78 + (j / 3 | 0) * 38; bulat(a, b, j === i ? 16 : 12, c, j === i ? 6 : 4); });
        kotak(258, 152, 120, 42, C.kuning, 8); teks('Pesan', 318, 174, 20, K, 'center', 900);
      } },
      jadwal: { latar: C.merah, main(n, u) {
        const k = n % 11; kotak(28, 26, 236, 184, C.putih, 6); kotak(28, 26, 236, 36, K, 6); [74, 218].forEach(a => kotak(a - 5, 12, 10, 28, C.kuning, 4)); ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].forEach((s, i) => teks(s, 54 + i * 46, 46, 14, C.putih, 'center'));
        for (let i = 0; i < 10; i++) { const a = 36 + i % 5 * 45, b = 72 + (i / 5 | 0) * 66, ada = i < k, baru = i === k - 1; kotak(a, b, 40, 58, ada ? C.kuning : '#eceff8', 4, 3); teks(String(i + 1), a + 7, b + 11, 11); if (ada) centang(a + 20, b + 34, 11 * (baru ? pegas(u / .3) : 1), K, 6); }
        kotak(284, 44, 98, 138, C.biru, 10); const masuk = u < 1.1; bulat(333, 88, 27, masuk ? C.hijau : C.putih); if (masuk) centang(333, 88, 12 * pegas(u / .25), C.putih, 7); else { bulat(333, 80, 8, K, 0); x.beginPath(); x.arc(333, 104, 14, Math.PI, 0); x.fillStyle = K; x.fill(); }
        teks(masuk ? 'Berhasil' : 'Absen', 333, 134, 17, C.putih, 'center', 900); teks(`${k} hari hadir`, 333, 158, 13, C.putih, 'center');
      } }
    };
    // proyek dengan gambar lain memakai ilustrasi diam dari app.js
    const diam = proyek.map((p, i) => { if (adegan[p.gambar]) return null; const g = new Image(); g.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="668" height="367" viewBox="0 0 400 220">${window.CVGambar[i]}</svg>`); return g; });

    // ---- pemutar
    const status = proyek.map(() => ({ n: 1, u: calm ? 9 : 0, t: calm ? 9 : 0, f: 0, fu: 0 })), hp = document.createElement('canvas'), hx = hp.getContext('2d'); hp.width = 668; hp.height = 367; hp.className = 'mainkan';
    const semut = document.createElement('canvas'), sx = semut.getContext('2d'); semut.width = 84; semut.height = 55; const bintik = sx.createImageData(84, 55);
    let kini = -1, sorot = -1, pindah = 9, dimainkan = false, last = 0, lalu = 0;
    // tampilan asli: tangkapan layar proyek memenuhi layar dan bergeser pelan
    const asliKini = () => TV.asli && TV.foto[kini]?.length ? TV.foto[kini] : null;
    const lukisFoto = (f, s) => {
      const g = f[s.f % f.length], k = Math.max(400 / g.width, 264 / g.height), w = g.width * k, h = g.height * k, p = calm ? 0 : halus((s.fu - .6) / 4.2);
      x.drawImage(g, (400 - w) * p, (264 - h) * p, w, h);
    };
    const lukis = () => {
      const s = status[kini], a = adegan[proyek[kini].gambar]; x.setTransform(1.67, 0, 0, 1.67, 0, 0); x.lineJoin = x.lineCap = 'round';
      const asli = asliKini();
      x.fillStyle = a?.latar || K; x.fillRect(0, 0, 400, 264); if (asli) lukisFoto(asli, s); else { x.save(); x.translate(0, 21.6); if (a) a.main(s.n, s.u, s.t); else if (diam[kini].complete) x.drawImage(diam[kini], 0, 0, 400, 220); x.restore(); }
      hx.drawImage(tv, 0, 36, 668, 367, 0, 0, 668, 367);
      kotak(-4, -4, 84, 30, K, 0, 0); teks(`CH ${kini + 1}/${proyek.length}`, 10, 13, 15, C.kuning, 'left', 900);
      if (asli) { kotak(-4, 238, 190, 30, K, 0, 0); bulat(14, 252, 5, C.merah, 0); teks(`Tampilan asli ${s.f % asli.length + 1}/${asli.length}`, 26, 251, 15, C.kuning, 'left', 900); }
      else if (!dimainkan && a) { kotak(268, 238, 140, 30, K, 0, 0); teks('Klik layar ini!', 390, 251, 15, C.kuning, 'right', 900); }
      if (pindah < .32) { const d = new Uint32Array(bintik.data.buffer); for (let i = 0; i < d.length; i++) { const g = Math.random() * 255 | 0; d[i] = 0xff000000 | g << 16 | g << 8 | g; } sx.putImageData(bintik, 0, 0); x.imageSmoothingEnabled = false; x.drawImage(semut, 0, 0, 400, 264); x.imageSmoothingEnabled = true; kotak(-4, 80 + pindah * 300, 420, 26, '#ffffff88', 0, 0); }
      TV.baru = true;
    };
    const main = () => { if (kini < 0) return; const s = status[kini]; if (asliKini()) { s.f++; s.fu = 0; pindah = calm ? 9 : .16; if (calm) { lukis(); TV.saatGanti?.(); } return; } s.n++; s.u = calm ? 9 : 0; dimainkan = true; if (calm) { lukis(); TV.saatGanti?.(); } };
    const pilih = i => { if (i === kini) return; kini = i; pindah = calm ? 9 : 0; status[i].t = calm ? 9 : 0; kartu.forEach((k, n) => k.classList.toggle('on', n === i)); kartu[i].querySelector('.gbr').append(hp); lukis(); TV.saatPilih?.(i); };
    const TV = window.CVLayar = { kanvas: tv, baru: false, main, asli: false, foto: [], get kini() { return kini; },
      ke: i => window.CVKeKartu(kartu[i]), aslikan: v => { TV.asli = v; status[kini].fu = 0; pindah = calm ? 9 : 0; lukis(); if (calm) TV.saatGanti?.(); },
      ganti: d => window.CVKeKartu(kartu[(kini + d + kartu.length) % kartu.length]) };
    const cari = () => {
      let i = sorot; if (i < 0) { let b = 1e9; kartu.forEach((c, n) => { const r = c.getBoundingClientRect(), q = Math.abs((r.top + r.bottom) / 2 - innerHeight * .5); if (q < b) { b = q; i = n; } }); }
      pilih(i);
    };
    kartu.forEach((k, i) => {
      k.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { sorot = i; if (calm) { cari(); TV.saatGanti?.(); } } }); k.addEventListener('pointerleave', () => sorot = -1);
      k.addEventListener('click', e => { if (e.target.closest('a,button')) return; pilih(i); main(); });
    });
    const jalan = now => {
      requestAnimationFrame(jalan); if (now - lalu < 30 || Math.abs(window.CVPosisi() - 3) > .6) return; lalu = now;
      const dt = Math.min(.1, (now - last) / 1000); last = now; cari(); const s = status[kini]; pindah += dt; s.t += dt; s.u += dt; if (asliKini() && (s.fu += dt) > 5.4) { s.f++; s.fu = 0; }
      if (s.u > 2.3) { s.n++; s.u = 0; } // main sendiri bila didiamkan
      lukis();
    };
    pilih(0); document.fonts?.ready.then(lukis);
    if (calm) addEventListener('scroll', () => { if (Math.abs(window.CVPosisi() - 3) < .6) cari(); }, { passive: true }); else requestAnimationFrame(jalan);
  }
}
