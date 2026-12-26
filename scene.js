// Perjalanan 3D di atas meja kerja (Three.js). Kamera mengikuti posisi scroll.
{
  const canvas = document.getElementById('meja'), stage = document.getElementById('panggung'), labels = document.getElementById('label');
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch { document.body.classList.add('tanpa3d'); }
  if (renderer) {
    const T = THREE, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const C = { ink: 0x111111, kuning: 0xffc900, biru: 0x2f5bff, pink: 0xff9be0, merah: 0xff5a3c, putih: 0xffffff, kopi: 0x5a2f1c };
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.BasicShadowMap; // bayangan keras
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 1, 160), world = new T.Group();
    const langit = new T.AmbientLight(0xffffff, .66); scene.add(world, langit);
    const sun = new T.DirectionalLight(0xffffff, .46);
    sun.position.set(-5, 10, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
    sun.shadow.bias = -.002; scene.add(sun);

    // ---- pembantu: setiap bentuk mendapat garis tinta tebal di tepinya
    const mats = {}, mat = c => mats[c] ??= new T.MeshLambertMaterial({ color: c });
    const inkMat = new T.MeshBasicMaterial({ color: C.ink }), hullMat = new T.MeshBasicMaterial({ color: C.ink, side: T.BackSide });
    const inkGeo = (geo, t, sudut = 30) => {
      const p = new T.EdgesGeometry(geo, sudut).attributes.position, out = [];
      const a = new T.Vector3(), b = new T.Vector3(), m = new T.Matrix4(), q = new T.Quaternion(), z = new T.Vector3(0, 0, 1), one = new T.Vector3(1, 1, 1);
      for (let i = 0; i < p.count; i += 2) {
        a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1);
        const d = b.clone().sub(a), len = d.length();
        q.setFromUnitVectors(z, d.normalize());
        m.compose(a.add(b).multiplyScalar(.5), q, one);
        out.push(...new T.BoxGeometry(t, t, len + t * .95).toNonIndexed().applyMatrix4(m).attributes.position.array);
      }
      return new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(out, 3));
    };
    const add = (parent, geo, color, x = 0, y = 0, z = 0, t = .07, hull) => {
      const m = new T.Mesh(geo, mat(color));
      m.castShadow = m.receiveShadow = true; m.position.set(x, y, z);
      if (t) m.add(new T.Mesh(inkGeo(geo, t), inkMat));
      if (hull) m.add(new T.Mesh(hull, hullMat));
      parent.add(m); return m;
    };
    const box = (p, w, h, d, c, x, y, z, t) => add(p, new T.BoxGeometry(w, h, d), c, x, y, z, t);
    const cyl = (p, r, h, c, x, y, z, t = .07) => add(p, new T.CylinderGeometry(r, r, h, 40), c, x, y, z, t, new T.CylinderGeometry(r + t / 2, r + t / 2, h + t, 40));
    const ring = (p, r, tube, arc, c, x, y, z) => add(p, new T.TorusGeometry(r, tube, 12, 32, arc), c, x, y, z, 0, new T.TorusGeometry(r, tube + .04, 12, 32, arc));

    // ---- tulisan sebagai tekstur
    const tulis = [], papan = (w, h, gambar) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const tex = new T.CanvasTexture(c), x = c.getContext('2d'); tex.anisotropy = 4;
      const jadi = () => { x.clearRect(0, 0, w, h); gambar(x, w, h); tex.needsUpdate = true; };
      jadi(); tulis.push(jadi); return new T.MeshBasicMaterial({ map: tex });
    };
    const huruf = (x, s, w, max, tebal = 900) => { let n = max; do x.font = `${tebal} ${n}px Archivo, Arial, sans-serif`; while (x.measureText(s).width > w && --n > 10); };
    document.fonts?.load('900 60px Archivo').then(() => { tulis.forEach(f => f()); if (calm) draw(0); }).catch(() => {});
    // papan bertulisan di sisi depan sebuah kotak
    const kotakTeks = (p, w, h, d, sisi, depan, t) => {
      const g = new T.BoxGeometry(w, h, d), s = mat(sisi), m = new T.Mesh(g, [s, s, s, s, depan, s]);
      m.castShadow = true; m.add(new T.Mesh(inkGeo(g, t), inkMat)); p.add(m); return m;
    };

    // ---- alas
    box(world, 8.8, .5, 6.2, C.biru, 0, -.25, 0, .1);

    const items = [];
    const item = (x, z, ry, tag, href, top, front = 0) => {
      const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
      const o = { g, ry, hop: 0, delay: items.length * .11, top, front };
      if (tag) {
        const a = document.createElement('a'); a.href = href; a.textContent = tag;
        a.onpointerenter = () => hop(o); a.onfocus = () => hop(o);
        labels.append(a); o.a = a;
      }
      g.userData.o = o; items.push(o); return g;
    };
    const hop = o => { if (!calm && o.hop <= 0) o.hop = 1; };

    // ---- robot komputer
    const mon = item(-.2, -1.35, 0, 'Proyek', '#proyek', 3.35);
    box(mon, 1.7, .3, 1.2, C.putih, 0, .15, 0);
    box(mon, 3.1, 2.4, 1.8, C.pink, 0, 1.5, 0, .09);
    box(mon, 2.5, 1.65, .1, C.ink, 0, 1.66, .92, 0);
    const face = new T.Group(); face.position.set(0, 1.72, .99); mon.add(face);
    const faceMat = new T.MeshBasicMaterial({ color: C.kuning });
    const eyes = [-.48, .48].map(x => { const m = new T.Mesh(new T.BoxGeometry(.3, .5, .04), faceMat); m.position.set(x, .12, 0); face.add(m); return m; });
    const smile = new T.Mesh(new T.TorusGeometry(.32, .055, 8, 24, Math.PI), faceMat); smile.rotation.z = Math.PI; smile.position.y = -.22; face.add(smile);
    const arms = [-1, 1].map(s => {
      const g = new T.Group(); g.position.set(s * 1.58, 1.35, .1); mon.add(g);
      const a = add(g, new T.CylinderGeometry(.09, .09, .8, 12), C.ink, 0, -.4, 0, 0); a.castShadow = true;
      add(g, new T.SphereGeometry(.23, 24, 16), C.putih, 0, -.9, 0, 0, new T.SphereGeometry(.285, 24, 16));
      return g;
    });
    // layar proyek
    const TV = window.CVLayar, layarTex = new T.CanvasTexture(TV?.kanvas || document.createElement('canvas')), layar = new T.Mesh(new T.PlaneGeometry(2.36, 1.55), new T.MeshBasicMaterial({ map: layarTex }));
    layar.position.set(0, 1.66, .985); layar.visible = false; layar.userData.kerja = 'layar'; mon.add(layar);
    if (TV) TV.saatGanti = () => { if (calm) draw(0); };
    // dua tombol di badan robot: channel sebelumnya dan berikutnya
    const tombolTV = [-1, 1].map(s => {
      const m = kotakTeks(mon, .46, .25, .1, s < 0 ? C.kuning : C.merah, papan(184, 100, (x, w, h) => { x.fillStyle = s < 0 ? '#ffc900' : '#ff5a3c'; x.fillRect(0, 0, w, h); x.fillStyle = '#111'; x.beginPath(); x.moveTo(w / 2 + s * 30, h / 2); x.lineTo(w / 2 - s * 22, h / 2 - 32); x.lineTo(w / 2 - s * 22, h / 2 + 32); x.fill(); }), .045);
      m.position.set(s < 0 ? .46 : 1.04, .57, .93); m.userData.kerja = s < 0 ? 'mundur' : 'maju'; m.userData.p = 0; return m;
    });
    let nyala = 0;

    // ---- keyboard, dan tombol keahlian yang terbang keluar
    const kb = item(-.2, 1.5, 0, 'Keahlian', '#keahlian', 0, 1.15);
    box(kb, 3.7, .24, 1.5, C.putih, 0, .12, 0, .08);
    const kg = new T.BoxGeometry(.34, .2, .34), ki = inkGeo(kg, .045), keys = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
      const m = new T.Mesh(kg, mat(r === 2 && c === 7 ? C.merah : (r * 3 + c) % 5 === 0 ? C.kuning : C.putih));
      m.add(new T.Mesh(ki, inkMat)); m.position.set(-1.54 + c * .44, .34, -.44 + r * .44); m.castShadow = true;
      kb.add(m); keys.push({ m, p: 0 });
    }
    const semua = [...document.querySelectorAll('.tuts [data-x]')], utama = window.CV?.keahlianUtama;
    const chips = (utama ? utama.map(u => semua.find(li => li.textContent === u)).filter(Boolean) : semua).slice(0, 12), baris = Math.ceil(chips.length / 3);
    const warna = ['#ffffff', '#ffc900', '#ff9be0', '#8fd3ff'], sisiW = [0xd9d9d9, 0xd9a900, 0xe06fbd, 0x5fb0e3];
    const muatLogo = [];
    const skills = chips.map((li, i) => {
      const k = (i + Math.floor(i / 3)) % 4;
      const nama = li.textContent, l = window.CVLogo?.[nama], gbr = l && new Image();
      if (gbr) { gbr.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24">${l.isi}</svg>`); muatLogo.push(gbr.decode().catch(() => {})); }
      const ada = () => gbr?.complete && gbr.naturalWidth;
      const m = kotakTeks(kb, 1.32, .82, .5, sisiW[k], papan(396, 246, (x, w, h) => {
        x.fillStyle = warna[k]; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle';
        if (ada()) { x.fillStyle = '#111'; x.fillRect(w / 2 - 66, 18, 132, 132); x.fillStyle = l.bg; x.fillRect(w / 2 - 59, 25, 118, 118); x.drawImage(gbr, w / 2 - 47, 37, 94, 94); }
        x.fillStyle = '#111'; huruf(x, nama, w - 56, ada() ? 54 : 72); x.fillText(nama, w / 2, ada() ? 194 : h / 2 + 4);
      }), .06);
      // sisi belakang: logo besar dengan warna mereknya
      if (l) m.material[5] = papan(396, 246, (x, w, h) => { x.fillStyle = l.bg; x.fillRect(0, 0, w, h); if (ada()) x.drawImage(gbr, w / 2 - 84, h / 2 - 84, 168, 168); });
      const s = { m, li, tekan: 0, dari: keys[(i * 7) % 24].m.position, ke: new T.Vector3((i % 3 - 1) * 1.52, 1.05 + (baris - 1 - Math.floor(i / 3)) * 1.0, .2) };
      m.userData.skill = s; m.visible = false; li.onpointerenter = () => s.tekan ||= 1; li.onclick = () => s.tekan ||= 1; return s;
    });
    // balok besar untuk keahlian yang dipilih (semua keahlian bisa, bukan hanya yang jadi balok kecil)
    let pilihan = null, tampilAhli = '', besarImg = null, fokus = 0, putarB = 0;
    const besar = kotakTeks(kb, 2.5, 1.95, .8, C.putih, papan(640, 500, (x, w, h) => {
      const l = window.CVLogo?.[tampilAhli]; x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); if (!tampilAhli) return;
      x.fillStyle = l?.bg || '#ffc900'; x.fillRect(0, 0, w, 306); x.fillStyle = '#111'; x.fillRect(0, 300, w, 12);
      if (besarImg?.complete && besarImg.naturalWidth) x.drawImage(besarImg, w / 2 - 115, 36, 230, 230);
      const info = window.CVKeahlian.info(tampilAhli); x.textAlign = 'center'; x.textBaseline = 'middle';
      huruf(x, tampilAhli, w - 60, info ? 78 : 96); x.fillText(tampilAhli, w / 2, info ? 372 : 408); if (info) { huruf(x, info, w - 80, 42, 700); x.fillText(info, w / 2, 446); }
    }), .09), gambarBesar = tulis.at(-1);
    besar.visible = false; besar.userData.besar = true;
    if (window.CVKeahlian) window.CVKeahlian.saatGanti = x => {
      pilihan = x;
      if (x) {
        tampilAhli = x; const l = window.CVLogo?.[x], g = besarImg = l && new Image(); gambarBesar(); putarB = 1; ledak(-.2, 2.6, 2.4, 34);
        if (g) { g.onload = () => { if (g === besarImg) { gambarBesar(); if (calm) draw(0); } }; g.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 24 24">${l.isi}</svg>`); }
      }
      if (calm) draw(0);
    };
    Promise.all(muatLogo).then(() => { tulis.forEach(f => f()); if (calm) draw(0); });

    // ---- koper yang terbuka, dengan lembar riwayat kerja
    const bag = item(3.05, -.95, -.35, 'Pengalaman', '#pengalaman', 2.3);
    box(bag, 2, .86, .7, C.merah, 0, .43, 0, .08);
    box(bag, 1.86, .02, .56, C.ink, 0, .87, 0, 0);
    const lid = new T.Group(); lid.position.set(0, .88, -.35); bag.add(lid);
    box(lid, 2, .5, .7, C.merah, 0, .27, .35, .08);
    box(lid, .36, .34, .1, C.kuning, 0, .02, .74, .05);
    ring(lid, .34, .075, Math.PI, C.putih, 0, .54, .35);
    const kerja = (window.CV?.pengalaman || []).slice(0, 5), lembar = kerja.map((p, i) => {
      const m = kotakTeks(bag, 1.15, 1.45, .05, C.putih, papan(368, 464, (x, w, h) => {
        x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = ['#ffc900', '#8fd3ff', '#ff9be0', '#ff5a3c'][i % 4]; x.fillRect(0, 0, w, 178);
        const th = String(p.tahun).match(/\d{4}/)?.[0] || ''; x.fillStyle = '#111'; x.textBaseline = 'middle'; huruf(x, th, w - 60, 130); x.fillText(th, 28, 96); x.fillRect(0, 174, w, 9);
        huruf(x, p.posisi, w - 56, 42); x.fillText(p.posisi, 28, 236);
        for (let k = 0; k < 4; k++) x.fillRect(28, 288 + k * 38, [300, 250, 280, 170][k], 12);
        if (window.CVKerja?.dicap[i]) { // bekas stempel yang sama dengan di kartu
          x.save(); x.translate(w - 98, h - 98); x.rotate(-.25); x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 0, 84, 0, 7); x.fill(); x.strokeStyle = x.fillStyle = ['#d8391c', '#2f5bff', '#0c7a4d'][i % 3]; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 76, 0, 7); x.stroke(); x.lineWidth = 4; x.beginPath(); x.arc(0, 0, 63, 0, 7); x.stroke();
          x.textAlign = 'center'; const kota = String(p.tempat).split(',').pop().trim().split(' '); kota.forEach((s, n) => { huruf(x, s.toUpperCase(), 104, 34); x.fillText(s.toUpperCase(), 0, (n - (kota.length - 1) / 2) * 32); }); x.restore(); x.textAlign = 'start';
        }
      }), .05);
      m.visible = false; m.userData.kerja = i; m.userData.gambar = tulis.at(-1); return m;
    });

    const maju = lembar.map(() => 0), dicap = lembar.map(() => false);

    // ---- buku dan topi wisuda
    const buku = item(-3.15, -1.15, .3, 'Pendidikan', '#pendidikan', 2.45);
    [[1.75, C.kuning, 0], [1.6, C.putih, .18], [1.65, C.merah, -.12]].forEach(([w, c, r], i) => { box(buku, w, .34, 1.25, c, 0, .17 + i * .37, 0).rotation.y = r; });
    const topi = new T.Group(); topi.position.y = 1.3; topi.rotation.y = .6; buku.add(topi);
    cyl(topi, .4, .34, C.ink, 0, 0, 0, .02);
    box(topi, 1.25, .1, 1.25, C.biru, 0, .22, 0);
    box(topi, .05, .5, .05, C.kuning, .6, -.03, .6, .03);

    // ---- buku pop-up: gambarnya berdiri dari halaman, berganti mengikuti kartu pendidikan yang sedang dibaca
    const L = (x, f, g = 9) => { if (f) { x.fillStyle = f; x.fill(); } if (g) { x.lineWidth = g; x.strokeStyle = '#111'; x.stroke(); } };
    const kot = (x, a, b, w, h, f, r = 0, g) => { x.beginPath(); x.roundRect(a, b, w, h, r); L(x, f, g); }, bul = (x, a, b, r, f, g) => { x.beginPath(); x.arc(a, b, r, 0, 7); L(x, f, g); };
    const pol = (x, p, f, g) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); L(x, f, g); };
    const tul = (x, s, a, b, w, n, c = '#111') => { x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = c; huruf(x, s, w, n); x.fillText(s, a, b); };
    const sinar = (x, a, b, r1, r2, n, f) => pol(x, Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? r1 : r2, q = i * Math.PI / n - Math.PI / 2; return [a + Math.cos(q) * r, b + Math.sin(q) * r]; }), f);
    const orang = (x, a, b, f) => { x.beginPath(); x.moveTo(a - 52, 440); x.quadraticCurveTo(a - 52, b + 48, a, b + 44); x.quadraticCurveTo(a + 52, b + 48, a + 52, 440); L(x, f); bul(x, a, b, 38, '#dfa274'); x.beginPath(); x.arc(a, b - 4, 39, Math.PI, 0); x.closePath(); L(x, '#17131a', 6); };
    const S1 = window.CV?.pendidikan?.[0] || {}, ipk = String(S1.ket).match(/[\d.,]*\d/)?.[0] || '';
    // tiap halaman punya dua lapis: belakang dan depan (kanvas 560 x 440, alasnya di bawah)
    const POP = {
      ijazah: [x => sinar(x, 280, 230, 150, 214, 16, '#ff9be0'), x => { kot(x, 92, 96, 376, 270, '#fff', 8); kot(x, 110, 114, 340, 234, null, 4, 5); tul(x, 'LULUS', 280, 162, 260, 58); tul(x, S1.nama || '', 280, 214, 300, 34); x.fillStyle = '#111'; x.fillRect(150, 242, 260, 6); tul(x, ipk && 'IPK ' + ipk, 236, 296, 200, 48, '#2f5bff'); pol(x, [[372, 300], [360, 392], [390, 374], [420, 392], [408, 300]], '#ff5a3c', 7); sinar(x, 390, 296, 36, 46, 12, '#ffc900'); kot(x, 262, 362, 36, 78, '#ffc900'); }],
      kelas: [x => { kot(x, 50, 40, 460, 270, '#c9814a', 10); kot(x, 74, 64, 412, 222, '#1f6b4a', 4, 7); tul(x, 'Halo, kelas!', 280, 134, 340, 60, '#fff'); x.lineWidth = 7; x.strokeStyle = '#ffc900'; x.beginPath(); x.moveTo(150, 186); x.lineTo(410, 186); x.stroke(); tul(x, '{ belajar: true }', 280, 230, 320, 38, '#8fd3ff'); kot(x, 120, 310, 26, 130, '#c9814a'); kot(x, 414, 310, 26, 130, '#c9814a'); }, x => { orang(x, 120, 334, '#ff5a3c'); orang(x, 280, 318, '#ffc900'); orang(x, 440, 334, '#ff9be0'); }],
      toa: [x => { [[70, 120, '#ff5a3c'], [240, 60, '#8fd3ff'], [420, 110, '#ff9be0']].forEach(([a, b, f]) => { kot(x, a, b, 12, 330, '#fff', 0, 6); pol(x, [[a + 12, b], [a + 112, b + 34], [a + 12, b + 72]], f); }); }, x => { orang(x, 130, 330, '#2f5bff'); pol(x, [[196, 268], [250, 246], [392, 176], [392, 372], [250, 312], [196, 296]], '#ff5a3c'); kot(x, 384, 164, 26, 220, '#fff', 10); x.lineWidth = 13; x.lineCap = 'round'; x.strokeStyle = '#111'; [[440, 220, 492, 188], [448, 274, 512, 274], [440, 328, 492, 360]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }); kot(x, 270, 306, 34, 134, '#fff', 6); }],
      bahasa: [x => { pol(x, [[40, 60], [330, 60], [330, 230], [170, 230], [110, 292], [110, 230], [40, 230]], '#fff'); tul(x, 'Halo!', 185, 148, 240, 88); kot(x, 60, 230, 26, 210, '#ff5a3c'); }, x => { pol(x, [[230, 190], [524, 190], [524, 360], [460, 360], [460, 420], [396, 360], [230, 360]], '#ffc900'); tul(x, 'Hello!', 377, 278, 250, 84); kot(x, 290, 360, 26, 80, '#fff'); }],
      minat: [x => { x.save(); x.translate(180, 270); x.rotate(-.35); kot(x, -17, -230, 34, 190, '#c9814a', 4); kot(x, -27, -262, 54, 52, '#17131a', 6); bul(x, 0, -14, 58, '#ff5a3c'); bul(x, 0, 74, 78, '#ff5a3c'); x.fillStyle = '#ff5a3c'; x.fillRect(-40, 0, 80, 46); bul(x, 0, 28, 27, '#17131a', 6); kot(x, -34, 92, 68, 15, '#17131a', 3, 0); x.restore(); kot(x, 340, 40, 190, 130, '#17131a', 10); tul(x, '</>', 435, 106, 150, 78, '#ffc900'); kot(x, 420, 170, 28, 270, '#fff'); }, x => { x.beginPath(); x.moveTo(300, 262); x.lineTo(460, 262); x.bezierCurveTo(540, 262, 552, 420, 502, 424); x.bezierCurveTo(462, 426, 458, 372, 420, 372); x.lineTo(340, 372); x.bezierCurveTo(302, 372, 298, 426, 258, 424); x.bezierCurveTo(208, 420, 220, 262, 300, 262); L(x, '#2f5bff'); kot(x, 284, 302, 58, 18, '#fff', 3, 5); kot(x, 304, 282, 18, 58, '#fff', 3, 5); bul(x, 440, 296, 13, '#ffc900', 6); bul(x, 472, 322, 13, '#ff9be0', 6); kot(x, 366, 372, 30, 68, '#ffc900'); x.save(); x.translate(90, 330); x.rotate(.3); kot(x, -18, -120, 36, 170, '#ffc900', 0, 8); pol(x, [[-18, 50], [18, 50], [0, 92]], '#fff', 8); kot(x, -18, -146, 36, 28, '#ff9be0', 4, 8); x.restore(); }],
      bintang: [x => sinar(x, 280, 230, 150, 210, 14, '#8fd3ff'), x => { sinar(x, 280, 230, 68, 160, 5, '#ffc900'); kot(x, 264, 350, 32, 90, '#fff'); }]
    };
    const pop = new T.Group(); pop.visible = false; buku.add(pop); pop.userData.kerja = 'pop';
    for (const s of [-1, 1]) {
      const h = new T.Group(); h.rotation.z = s * .13; pop.add(h);
      box(h, 1.62, .09, 1.7, C.biru, s * .81, 0, 0, .07); box(h, 1.5, .1, 1.56, C.putih, s * .77, .09, 0, .035);
      for (let i = 0; i < 4; i++) box(h, i === 3 ? .6 : 1, .012, .05, C.ink, s * .8 - (i === 3 ? .2 : 0), .146, .2 + i * .15, 0);
    }
    const lipat = new T.Group(); lipat.position.y = .15; pop.add(lipat); box(lipat, 1.46, .025, 1.5, C.putih, .74, 0, 0, .035); lipat.visible = false;
    const lapis = [0, 1].map(n => {
      const c = document.createElement('canvas'); c.width = 560; c.height = 440; const tex = new T.CanvasTexture(c); tex.anisotropy = 4;
      const engsel = new T.Group(), g = new T.PlaneGeometry(2.55, 2).translate(0, 1, 0), m = new T.Mesh(g, new T.MeshBasicMaterial({ map: tex, alphaTest: .5, side: T.DoubleSide }));
      engsel.position.set(0, .16, n ? .12 : -.42); engsel.add(m); pop.add(engsel); return { c, tex, engsel };
    });
    const kartuS = window.CVSekolah?.kartu || []; let halKini = -1, tegak = 0, balikH = 0;
    const gambarHal = () => { const p = POP[kartuS[halKini]?.dataset.hal] || POP.bintang; lapis.forEach((l, n) => { const x = l.c.getContext('2d'); x.clearRect(0, 0, 560, 440); x.save(); x.lineJoin = 'round'; p[n](x); x.restore(); l.tex.needsUpdate = true; }); };
    tulis.push(() => { if (halKini >= 0) gambarHal(); });
    // hujan topi saat topinya ditekan
    topi.userData.kerja = 'topi'; let lontar = 0;
    const hujan = calm ? [] : Array.from({ length: 9 }, () => { const m = topi.clone(); m.visible = false; m.userData = {}; m.traverse(o => o.raycast = () => {}); buku.add(m); return { m, v: new T.Vector3(), w: new T.Vector3(), l: 0 }; });
    const lemparTopi = () => {
      lontar = 1; ledak(-3, 3.2, -1, 60);
      hujan.forEach((h, i) => { const a = i / hujan.length * 6.28; h.l = 2.4; h.m.visible = true; h.m.position.set(0, 2.4, 0); h.v.set(Math.cos(a) * (1.1 + Math.random() * 1.2), 2.6 + Math.random() * 2, Math.sin(a) * 1.2); h.w.set(Math.random() * 7 - 3.5, Math.random() * 9 - 4.5, Math.random() * 7 - 3.5); });
    };

    // ---- amplop yang terbuka
    const surat = item(3, 1.75, -.3, 'Kontak', '#kontak', 0, 1);
    const amp = new T.Group(); amp.position.y = .95; surat.add(amp);
    box(amp, 1.7, 1.1, .16, C.putih);
    box(amp, .62, .05, .02, C.ink, -.4, -.27, .085, 0); box(amp, .4, .05, .02, C.ink, -.51, -.39, .085, 0);
    const potret = window.CVWajah && new Image();
    if (potret) { potret.onload = () => { tulis.forEach(f => f()); if (calm) draw(0); }; potret.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="568" viewBox="230 90 1280 1454">${window.CVWajah}</svg>`); }
    let pulang = false;
    const isi = kotakTeks(amp, 1.42, .92, .04, C.putih, papan(568, 368, (x, w, h) => { x.fillStyle = '#ffc900'; x.fillRect(0, 0, w, h); x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle'; const f = potret?.complete && potret.naturalWidth; if (f) { x.fillStyle = '#8fd3ff'; x.fillRect(0, 0, 250, h); x.drawImage(potret, 0, 8, 250, 284); x.fillStyle = '#111'; x.fillRect(250, 0, 9, h); } const s = window.CVSurat, n = s?.isi.nama.trim(), kt = s?.isi.kantor.trim();
      if (pulang) { huruf(x, 'Sampai', f ? 260 : w - 120, 84); x.fillText('Sampai', f ? 414 : w / 2, h * .34); x.fillText('jumpa!', f ? 414 : w / 2, h * .6); return; }
      if (!n && !kt) { huruf(x, 'Halo!', f ? 260 : w - 120, 170); x.fillText('Halo!', f ? 414 : w / 2, h * .4); return; }
      // sudah ada yang diisi: kartu pos menampilkan tulisan pengunjung
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc900'; x.fillRect(0, 0, w, 78); x.fillStyle = '#111'; x.fillRect(0, 74, w, 8); huruf(x, `Untuk ${s.panggilan}`, w - 60, 46); x.fillText(`Untuk ${s.panggilan}`, w / 2, 39);
      const b = [n, kt].filter(Boolean); b.forEach((q, i) => { huruf(x, q, w - 60, b.length > 1 ? (i ? 56 : 84) : 92, i ? 700 : 900); x.fillText(q, w / 2, b.length > 1 ? (i ? 224 : 146) : 180); });
      x.fillStyle = '#2f5bff'; x.fillRect(0, 280, w, h - 280); x.fillStyle = '#111'; x.fillRect(0, 274, w, 8); x.fillStyle = '#fff'; huruf(x, s.maksud, w - 80, 48); x.fillText(s.maksud, w / 2, 326); }), .04), gambarSurat = tulis.at(-1);
    const tutup = new T.Group(); tutup.position.set(0, .53, .09); amp.add(tutup);
    const fs = new T.Shape(); fs.moveTo(-.83, 0); fs.lineTo(.83, 0); fs.lineTo(0, -.65); fs.closePath();
    add(tutup, new T.ExtrudeGeometry(fs, { depth: .04, bevelEnabled: false }), C.kuning, 0, 0, 0, .05);
    const segel = cyl(tutup, .17, .08, C.merah, 0, -.6, .07, .05); segel.rotation.x = Math.PI / 2;
    // surat yang ditulis pengunjung: ikut bergoyang saat diketik, dan terbang jadi pesawat kertas saat dikirim
    let kirimT = -1, datang = 1, ketik = 0, jalurS = null, selesaiKirim = null;
    if (window.CVSurat) {
      window.CVSurat.saatUbah = () => { if (kirimT < 0) pulang = false; ketik = 1; gambarSurat(); if (calm) draw(0); };
      if (!calm) window.CVSurat.terbang = () => new Promise(r => { pulang = false; gambarSurat(); kirimT = 0; jalurS = null; selesaiKirim = r; setTimeout(() => { if (selesaiKirim === r) { selesaiKirim = null; r(); } }, 4000); });
    }

    // ---- cangkir kopi berasap
    const mug = item(-3.2, 1.55, .5, '', '', 0);
    cyl(mug, .52, .95, C.pink, 0, .475, 0, .08);
    cyl(mug, .42, .03, C.kopi, 0, .97, 0, .03);
    ring(mug, .27, .08, Math.PI, C.pink, .5, .48, 0).rotation.z = -Math.PI / 2;
    const asap = calm ? [] : [0, 1, 2].map(() => add(mug, new T.SphereGeometry(.17, 20, 14), C.putih, 0, 1, 0, 0, new T.SphereGeometry(.215, 20, 14)));

    // ---- lampu meja: ditekan untuk berganti mode siang dan malam (warna latarnya diatur app.js)
    const lampu = item(-1.75, -.2, 0, '', '', 4.55), oL = lampu.userData.o; oL.lampu = true;
    const batang = (a, b) => { const p = new T.Vector3(...a), q = new T.Vector3(...b), d = q.clone().sub(p), m = add(lampu, new T.CylinderGeometry(.075, .075, d.length(), 12), C.putih, 0, 0, 0, 0, new T.CylinderGeometry(.115, .115, d.length(), 12)); m.position.copy(p.add(q).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
    cyl(lampu, .42, .2, C.merah, -.5, .1, -2.3);
    batang([-.5, .2, -2.3], [-.75, 2.7, -2.4]); batang([-.75, 2.7, -2.4], [0, 4, -.2]);
    add(lampu, new T.SphereGeometry(.15, 20, 14), C.kuning, -.75, 2.7, -2.4, 0, new T.SphereGeometry(.195, 20, 14));
    const kap = new T.Group(), arahL = new T.Vector3(1.45, -4, 1.7); kap.position.set(0, 4, -.2); kap.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), arahL.clone().normalize()); lampu.add(kap);
    add(kap, new T.CylinderGeometry(.2, .6, .62, 40), C.merah, 0, -.1, 0, .06, new T.CylinderGeometry(.235, .645, .67, 40));
    const kapMat = kap.children[0].material = mat(C.merah).clone(); kapMat.emissive.setHex(C.merah);
    const bohlam = new T.Mesh(new T.SphereGeometry(.3, 24, 16), new T.MeshBasicMaterial({ color: C.putih })); bohlam.position.y = -.36; kap.add(bohlam);
    const sorotan = new T.Mesh(new T.ConeGeometry(2.75, arahL.length(), 48, 1, true), new T.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }));
    sorotan.position.y = -arahL.length() / 2; sorotan.raycast = () => {}; sorotan.visible = false; kap.add(sorotan);
    const spot = new T.SpotLight(0xffe2a0, 0, 0, .56, .04); spot.position.copy(kap.position); spot.target.position.copy(kap.position).add(arahL); lampu.add(spot, spot.target);
    const saklar = document.createElement('button'); saklar.type = 'button'; labels.append(saklar); oL.a = saklar;
    saklar.onpointerenter = saklar.onfocus = () => hop(oL);
    let malam = false, gelap = 0;
    const namai = () => { saklar.textContent = `Mode ${malam ? 'siang' : 'malam'}`; saklar.ariaLabel = `Lampu meja: ganti ke mode ${malam ? 'siang' : 'malam'}`; };
    const cSiang = new T.Color(0xffffff), cMalam = new T.Color(0x8f9dff), cKuning = new T.Color(0xfff0b0);
    saklar.onclick = () => {
      const r = saklar.getBoundingClientRect(); malam = window.CVLampu(r.x + r.width / 2, r.y + r.height + 20);
      namai(); hop(oL); if (calm) draw(0);
    };

    // ---- pesawat kertas mengitari meja
    const pg = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0, .75, -.55, .14, -.5, 0, .04, -.5, 0, 0, .75, 0, .04, -.5, .55, .14, -.5, 0, 0, .75, 0, .04, -.5, 0, -.24, -.5], 3)); pg.computeVertexNormals();
    const pm = new T.MeshLambertMaterial({ color: C.putih, side: T.DoubleSide }), pi = inkGeo(pg, .05, 1);
    const pesawat = calm ? [] : [0, 1, 2].map(i => { const m = new T.Mesh(pg, pm); m.add(new T.Mesh(pi, inkMat)); m.castShadow = true; world.add(m); return { m, f: i * 2.1, v: .42 + i * .07, y: 4.5 + i * .4 }; });
    const jalur = (p, t, v) => { const a = t * p.v + p.f; return v.set(Math.cos(a) * 5.6, p.y + Math.sin(a * 3) * .45, Math.sin(a) * 2.4 - 1.9); };

    const pos5 = calm ? null : new T.Mesh(pg, pm), jejak = [];
    if (pos5) { pos5.add(new T.Mesh(pi, inkMat)); pos5.visible = false; world.add(pos5); const g = new T.BoxGeometry(.05, .05, .15); for (let i = 0; i < 22; i++) { const m = new T.Mesh(g, inkMat); m.visible = false; world.add(m); jejak.push(m); } }

    // ---- pesawat iklan di beranda: pilotnya pemilik CV, menarik spanduk dan menjatuhkan kotak teknologi
    const iklan = new T.Group(), badan = new T.Group(), pilotG = new T.Group(); iklan.add(badan); world.add(iklan); iklan.visible = false; iklan.userData.o = { luar: true }; iklan.userData.kerja = 'pesawat';
    const badanG = new T.CylinderGeometry(.36, .15, 1.7, 24).rotateX(Math.PI / 2), badanH = new T.CylinderGeometry(.405, .195, 1.76, 24).rotateX(Math.PI / 2);
    add(badan, badanG, C.biru, 0, 0, 0, 0, badanH);
    add(badan, new T.CylinderGeometry(.28, .37, .24, 24).rotateX(Math.PI / 2), C.merah, 0, 0, .97, 0, new T.CylinderGeometry(.325, .415, .3, 24).rotateX(Math.PI / 2));
    box(badan, 2.9, .09, .62, C.putih, 0, -.16, .32, .06);
    for (const s of [-1, 1]) { box(badan, .5, .1, .63, C.merah, s * 1.12, -.16, .32, .05); cyl(badan, .15, .1, C.ink, s * .34, -.52, .4, .02).rotation.z = Math.PI / 2; box(badan, .05, .32, .05, C.ink, s * .3, -.36, .4, 0); }
    box(badan, 1.05, .07, .36, C.putih, 0, .06, -.74, .05); box(badan, .07, .5, .36, C.merah, 0, .3, -.76, .05);
    const baling = new T.Group(); baling.position.z = 1.13; badan.add(baling); box(baling, .12, 1.25, .05, C.kuning, 0, 0, 0, .04); add(baling, new T.SphereGeometry(.1, 12, 8), C.ink, 0, 0, .03, 0);
    const lampuSayap = [-1, 1].map(s => { const m = new T.Mesh(new T.SphereGeometry(.09, 12, 8), new T.MeshBasicMaterial({ color: s < 0 ? 0xff5a3c : 0x7dff9a })); m.position.set(s * 1.47, -.1, .32); badan.add(m); return m; });
    pilotG.position.set(0, .24, -.06); badan.add(pilotG);
    const pilotM = papan(500, 568, (x, w, h) => {
      if (!(potret?.complete && potret.naturalWidth)) return; x.drawImage(potret, 0, 0, w, h);
      // kacamata penerbang di dahi
      x.strokeStyle = '#111'; x.lineWidth = 56; x.beginPath(); x.moveTo(70, 190); x.quadraticCurveTo(250, 120, 436, 190); x.stroke(); x.strokeStyle = '#ff5a3c'; x.lineWidth = 30; x.stroke();
      for (const a of [180, 322]) { x.beginPath(); x.arc(a, 164, 60, 0, 7); x.fillStyle = '#ffc900'; x.fill(); x.lineWidth = 18; x.strokeStyle = '#111'; x.stroke(); x.beginPath(); x.arc(a, 164, 38, 0, 7); x.fillStyle = '#8fd3ff'; x.fill(); x.lineWidth = 10; x.stroke(); x.beginPath(); x.moveTo(a - 18, 172); x.lineTo(a + 4, 146); x.strokeStyle = '#fff'; x.lineWidth = 11; x.stroke(); }
    }); pilotM.alphaTest = .5; pilotM.side = T.DoubleSide;
    const pilot = new T.Mesh(new T.PlaneGeometry(.95, 1.08).translate(0, .42, 0), pilotM); pilotG.add(pilot);
    const sentuh = new T.Mesh(new T.SphereGeometry(1.15, 10, 8), new T.MeshBasicMaterial({ visible: false })); badan.add(sentuh);
    // spanduk: dua sisi, supaya tulisannya terbaca saat terbang ke kiri maupun ke kanan
    const kata5 = window.CV?.spanduk?.length ? window.CV.spanduk : [window.CV?.posisi || ''], KS = 26, PS = 4.3, TS = .92; let kataKe = 0;
    const kain = sisi => papan(1120, 240, (x, w, h) => {
      const p = sisi ? [[8, 8], [w - 14, 8], [w - 82, h / 2], [w - 14, h - 8], [8, h - 8]] : [[w - 8, 8], [14, 8], [82, h / 2], [14, h - 8], [w - 8, h - 8]];
      x.lineJoin = 'round'; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 16; x.strokeStyle = '#111'; x.stroke();
      const s = kata5[kataKe % kata5.length]; x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle'; huruf(x, s, w - 170, 126); x.fillText(s, w / 2 + (sisi ? -32 : 32), h / 2 + 6);
    });
    const kainP = new T.Float32BufferAttribute(new Float32Array((KS + 1) * 2 * 3), 3), gambarKain = [], kainM = [1, 0].map(sisi => {
      const g = new T.BufferGeometry(), uv = [], ix = []; g.setAttribute('position', kainP);
      for (let i = 0; i <= KS; i++) { const u = sisi ? i / KS : 1 - i / KS; uv.push(u, 1, u, 0); if (i < KS) { const a = i * 2; ix.push(...(sisi ? [a, a + 1, a + 2, a + 1, a + 3, a + 2] : [a, a + 2, a + 1, a + 1, a + 2, a + 3])); } }
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.boundingSphere = new T.Sphere(new T.Vector3(), 50);
      const mt = kain(sisi); gambarKain.push(tulis.at(-1)); mt.alphaTest = .5; const m = new T.Mesh(g, mt); m.frustumCulled = false; iklan.add(m); return mt;
    });
    const tiang = box(iklan, .07, TS + .12, .07, C.ink, 0, 0, 0, 0), tali5 = [0, 1].map(() => { const m = new T.Mesh(new T.BoxGeometry(.04, .04, 1), inkMat); iklan.add(m); return m; });
    // jalur melingkar di atas meja: rendah di belakang, tinggi di depan, jadi di layar selalu melintas di atas semua label
    const orb = (t, v) => { const a = -t * .44 + .9, m = Math.max(0, 3 - t); return v.set(.35 + Math.cos(a) * 3.9 + m * m * 1.6, (W > 820 ? 5.5 : 4.95) + Math.sin(a) * (W > 820 ? .95 : 1.2) + Math.sin(t * 1.1) * .08 + m * .4, Math.sin(a) * 2.7); };
    // kotak berparasut: isinya teknologi utama, mendarat di tempat kosong di meja
    const tek5 = window.CV?.teknologiUtama || [], logo5 = tek5.map(n => { const l = window.CVLogo?.[n]; if (!l) return null; const g = new Image(); g.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24">${l.isi}</svg>`); return g; });
    const LANDAS = [[1.75, .15], [-2, .5], [1.35, 2.62], [-1.9, 2.62]]; let kotakKe = 0, jatuhLagi = 4.6, putar5 = 0, tujuAhli = null;
    const kotak5 = calm || !tek5.length ? [] : [0, 1, 2].map(i => {
      const g = new T.Group(), d = { g, u: -1, n: 0, dari: new T.Vector3(), ke: new T.Vector3() }; g.visible = false; world.add(g); g.userData.o = { luar: true }; g.userData.kerja = 'kotak'; g.userData.kotak = d;
      const muka = papan(256, 256, (x, w, h) => { const n = tek5[d.n], l = window.CVLogo?.[n], im = logo5[d.n]; x.fillStyle = l?.bg || '#ffc900'; x.fillRect(0, 0, w, h); if (im?.complete && im.naturalWidth) x.drawImage(im, 38, 38, 180, 180); else { x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle'; huruf(x, n || '', 220, 80); x.fillText(n || '', w / 2, h / 2); } });
      d.gambar = tulis.at(-1); d.kotak = new T.Mesh(new T.BoxGeometry(.86, .86, .86).translate(0, .43, 0), muka); d.kotak.castShadow = true; d.kotak.add(new T.Mesh(inkGeo(d.kotak.geometry, .08), inkMat)); g.add(d.kotak);
      d.payung = new T.Group(); d.payung.position.y = .86; g.add(d.payung);
      add(d.payung, new T.SphereGeometry(.92, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .8, 1), [C.merah, C.pink, C.putih][i], 0, .95, 0, 0, new T.SphereGeometry(.98, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .8, 1).translate(0, -.02, 0));
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .78, p = new T.Vector3(Math.cos(a) * .92, .95, Math.sin(a) * .92), q = new T.Vector3(Math.cos(a) * .45, 0, Math.sin(a) * .45), s = p.clone().sub(q), m = new T.Mesh(new T.BoxGeometry(.035, .035, s.length()), inkMat); m.position.copy(p).add(q).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), s.normalize()); d.payung.add(m); }
      return d;
    });
    const jatuhkan = () => { const d = kotak5.find(d => d.u < 0); if (!d) return; d.n = kotakKe % tek5.length; const [x, z] = LANDAS[kotakKe++ % LANDAS.length]; d.gambar(); d.u = 0; d.dari.copy(iklan.userData.p).y -= 1; d.ke.set(x, 0, z); };
    iklan.userData.p = new T.Vector3();

    // ---- konfeti
    const N = 150, konf = new T.InstancedMesh(new T.BoxGeometry(.17, .17, .03), new T.MeshBasicMaterial(), N), bits = [], dum = new T.Object3D(), col = new T.Color();
    konf.frustumCulled = false; world.add(konf); let kn = 0, hidup = false;
    for (let i = 0; i < N; i++) { bits.push({ p: new T.Vector3(), v: new T.Vector3(), r: Math.random() * 6, l: 0 }); konf.setColorAt(i, col.setHex([C.kuning, C.pink, C.merah, C.biru, C.putih, C.ink][i % 6])); dum.scale.setScalar(0); dum.updateMatrix(); konf.setMatrixAt(i, dum.matrix); }
    const ledak = (x, y, z, n = 50) => {
      if (calm) return; hidup = true;
      while (n--) { const b = bits[kn = (kn + 1) % N], a = Math.random() * 6.28, s = 1 + Math.random() * 2.4; b.p.set(x, y, z); b.v.set(Math.cos(a) * s, 3.5 + Math.random() * 4, Math.sin(a) * s); b.l = 1.9; }
    };

    // ---- pengambilan gambar per babak: sasaran, jari-jari, arah, tinggi, sisi layar
    const shots = [
      { t: [0, .95, 0], r: 4.75, az: .32, el: .5, s: 1, m: -.285 },
      { t: [2.95, 1.75, -.9], r: 2.3, az: -.62, el: .3, s: -1, m: .22 },
      { t: [-.2, 2.25, 1.6], r: 2.75, az: .22, el: .22, s: 1, m: .22 },
      { t: [-.2, 1.65, -1.3], r: 1.95, az: -.3, el: .16, s: -1, m: .22 },
      { t: [-3.1, 2.3, -.9], r: 2.45, az: -.2, el: .24, s: 1, m: .22 },
      { t: [3, 1.55, 1.75], r: 1.85, az: -.4, el: .16, s: -1, m: .22 }
    ].map(o => [...o.t, o.r, o.az, o.el, o.s, o.m]);
    const now = shots[0].slice(), act = shots.map(() => 0);
    const clamp = x => Math.min(1, Math.max(0, x)), halus = x => x * x * (3 - 2 * x);
    const pegas = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
    const tahap = (a, i, n) => pegas(clamp(a * 1.7 - i / n * .7));

    let W = 1, H = 1, bingkai = 0, berat = 0;
    // Di HP, meja mengisi ruang kosong di bawah tombol beranda
    const aksi = document.querySelector('.aksi');
    const ruangHero = () => {
      if (W > 820) { shots[0][3] = 5.1; return; }
      const atas = Math.min(.8, (aksi.getBoundingClientRect().bottom + scrollY) / H), sisa = 1 - 84 / H - atas; // 84 = tinggi menu bawah
      shots[0][7] = -(atas + sisa / 2 - .5); shots[0][3] = 4.75 * Math.min(1.6, Math.max(1, .72 * W / (sisa * H)));
    };
    document.fonts?.ready.then(() => { ruangHero(); if (calm) draw(0); });
    const fit = () => {
      W = stage.clientWidth || 1; H = stage.clientHeight || 1;
      renderer.setPixelRatio(Math.min(devicePixelRatio, berat < 0 ? 1 : 1.75)); renderer.setSize(W, H, false);
      cam.aspect = W / H; ruangHero(); namai(); if (calm) draw(0);
    };

    // ---- interaksi
    const ptr = { x: 0, y: 0 }, ray = new T.Raycaster(); let drag = 0, vel = 0, down = null, moved = 0, over = null, overS = null;
    addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; });
    const pick = e => {
      ray.setFromCamera(new T.Vector2(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2), cam);
      const hit = ray.intersectObjects([...items.map(i => i.g), iklan, ...kotak5.map(d => d.g)], true).find(h => { let n = h.object; while (n) { if (!n.visible) return false; n = n.parent; } return true; });
      let n = hit?.object, s = null, k = null, d = null;
      while (n && !n.userData.o) { s ??= n.userData.skill; k ??= n.userData.kerja; if (n.userData.besar) k = 'besar'; n = n.parent; }
      if (n?.userData.o?.luar) { k = n.userData.kerja; d = n.userData.kotak; }
      return { o: n?.userData.o || null, s: s || null, k, d, p: hit?.point };
    };
    const setOver = ({ o, s }) => {
      if (s !== overS) { overS?.li.classList.remove('on'); overS = s; if (s) { s.li.classList.add('on'); s.tekan ||= 1; } }
      if (o === over) return; over?.a?.classList.remove('on'); over = o; o?.a?.classList.add('on');
      if (o && !o.luar && aktif === 0) hop(o); canvas.classList.toggle('klik', !!o);
    };
    canvas.addEventListener('pointerdown', e => { down = e.clientX; moved = 0; canvas.setPointerCapture(e.pointerId); canvas.classList.add('tarik'); });
    canvas.addEventListener('pointermove', e => {
      if (down === null) return setOver(pick(e));
      const dx = e.clientX - down; down = e.clientX; moved += Math.abs(dx); drag -= dx * .006; if (calm) draw(0);
    });
    const up = e => {
      if (down === null) return; down = null; canvas.classList.remove('tarik');
      if (e.type !== 'pointerup' || moved > 6) return;
      const { o, s, k, d, p } = pick(e); if (!o) return;
      if (o.luar) { // pesawat berguling dan menjatuhkan kotak; kotaknya membuka keahlian itu
        ledak(p.x, p.y, p.z, 26); if (k === 'pesawat') { if (!putar5) putar5 = 1; return jatuhkan(); }
        tujuAhli = tek5[d.n]; d.u = Math.max(d.u, 6.2); return document.getElementById('keahlian').scrollIntoView();
      }
      if (TV && aktif === 3 && o.g === mon && k) { // TV proyek
        if (k === 'layar') return TV.main();
        tombolTV[k === 'maju' ? 1 : 0].userData.p = 1; return TV.ganti(k === 'maju' ? 1 : -1);
      }
      if (aktif === 5 && o.g === surat && window.CVSurat) { ledak(p.x, p.y, p.z, 26); return window.CVSurat.fokus(); }
      if (aktif === 4 && k === 'topi') return lemparTopi();
      if (aktif === 4 && k === 'pop') return window.CVSekolah.lanjut();
      ledak(p.x, p.y, p.z, 26); if (s || k === 'besar') { if (s) s.tekan ||= 1; window.CVKeahlian.pilih(s ? s.li.dataset.x : pilihan); return; }
      if (k >= 0 && aktif === 1) return window.CVKerja.ke(k);
      hop(o); if (o.g === mon && window.CVTanya) return window.CVTanya();
      if (o.lampu) { if (aktif === 0) saklar.click(); return; }
      if (o.a && aktif === 0) setTimeout(() => o.a.click(), calm ? 0 : 420);
    };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', () => setOver({ o: null, s: null }));
    addEventListener('keydown', () => { keys[Math.random() * keys.length | 0].p = 1; });

    // ---- gambar tiap bingkai
    const v = new T.Vector3(), v2 = new T.Vector3(), qB = new T.Quaternion(), mulai = { t: Infinity }; let px = 0, py = 0, last = performance.now(), aktif = 0, sapa = 0, tSkill = 0;
    const bounce = t => { const n = 7.5625, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984375; };
    function draw(dt) {
      const t = calm ? 9 : Math.max(0, (performance.now() - mulai.t) / 1000), lunak = r => calm ? 1 : 1 - Math.exp(-dt * r);
      const pos = window.CVPosisi(), i0 = Math.min(shots.length - 1, Math.floor(pos)), i1 = Math.min(shots.length - 1, i0 + 1), f = pos - i0;
      const baru = Math.round(pos);
      if (baru !== aktif) { aktif = baru; if (aktif === 2) tSkill = t; if (aktif === 4) ledak(-3.1, 2, -1.1, 60); if (aktif === 5) setTimeout(() => ledak(3, 1.8, 1.75, 70), 450); }
      act.forEach((a, i) => { act[i] = calm ? +(i === aktif) : clamp(a + (i === aktif ? dt / 1.1 : -dt / .6)); });

      // kamera
      const k = lunak(5), lebar = W > 820;
      for (let i = 0; i < 8; i++) now[i] += (shots[i0][i] + (shots[i1][i] - shots[i0][i]) * f - now[i]) * k;
      if (down === null) { vel += (-drag * 14 - vel * 5) * dt; drag += vel * dt; } else vel = 0;
      if (calm && down === null) drag = 0;
      px += (ptr.x - px) * lunak(5); py += (ptr.y - py) * lunak(5);
      const half = Math.tan(cam.fov * Math.PI / 360), ruang = Math.min(lebar ? .88 : .46, (lebar ? .54 : 1) * cam.aspect / 1.18);
      const d = now[3] * (lebar ? 1 : 1 + .22 * act[2]) * (1 + Math.sin(f * Math.PI) * .45) / half / ruang;
      const az = now[4] + drag - px * .2 + (calm ? 0 : Math.sin(t * .55) * .09), el = Math.min(1.2, Math.max(.05, now[5] + py * .07));
      v.set(now[0], now[1], now[2]);
      cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(v); cam.lookAt(v);
      cam.setViewOffset(W, H, lebar ? -now[6] * .235 * W : 0, lebar ? (.045 + (.08 + Math.max(0, 768 - H) / 2200) * act[3]) * H : now[7] * H, W, H);
      world.position.y = calm ? 0 : Math.sin(t * 1.3) * .07;

      // benda jatuh ke meja, lalu melompat bila disentuh
      for (const o of items) {
        const p = clamp((t - .2 - o.delay) / .9); o.hop = Math.max(0, o.hop - dt * 1.7);
        const u = 1 - o.hop, h = Math.sin(o.hop * Math.PI);
        o.g.position.y = (1 - bounce(p)) * 7 + h * .75; o.g.rotation.y = o.ry + (o.hop && !o.lampu ? halus(u) * Math.PI * 2 : 0);
        o.g.scale.set(1 + h * -.08, 1 + h * .14, 1 + h * -.08);
      }

      // malam hanya berlaku di beranda; begitu pindah babak, mejanya terang lagi
      gelap += (+malam - gelap) * lunak(7); const g = gelap * (1 - clamp(pos * 1.6));
      langit.intensity = .66 - g * .2; langit.color.lerpColors(cSiang, cMalam, g); sun.intensity = .46 * (1 - g * .75);
      spot.intensity = g * .95; sorotan.visible = g > .01; sorotan.material.opacity = g * .13; kapMat.emissiveIntensity = g * .45; bohlam.material.color.lerpColors(cSiang, cKuning, g);

      // robot: menyapa, berkedip, pusing kalau diputar, bersorak di akhir
      const pusing = Math.abs(drag) > .7, sorak = Math.max(act[5], act[4]);
      sapa += ((aktif === 0 && !malam && t % 7 < 3.4 ? 1 : 0) - sapa) * lunak(6);
      arms[1].rotation.z = .2 + Math.max(sapa * (2.35 + Math.sin(t * 9) * .35), sorak * (2.5 + Math.sin(t * 8) * .3));
      arms[0].rotation.z = -.2 - act[5] * (2.5 + Math.cos(t * 8) * .3) - act[3] * .5 * (1 + Math.sin(t * 3));
      mon.rotation.z = calm ? 0 : Math.sin(t * 2.2) * .025 * (1 + sorak * 2);
      face.position.x = px * .22; face.position.y = 1.72 - py * .12;
      const blink = !calm && t % 3.4 < .13 ? .12 : 1; eyes.forEach((m, i) => { m.scale.y = blink * (1 - g * .68); m.rotation.z = pusing ? t * 9 * (i ? 1 : -1) : 0; });
      smile.rotation.z = pusing ? 0 : Math.PI; smile.position.y = pusing ? -.45 : -.22;

      // mulut bergerak saat menjawab pertanyaan
      smile.scale.y = window.CVBicara && !calm ? .35 + Math.abs(Math.sin(t * 13)) * 1.1 : 1;

      // layar proyek
      if (act[3] < .02) nyala = 0;
      if (TV?.baru && (act[3] > 0 || calm)) { TV.baru = false; layarTex.needsUpdate = true; }
      tombolTV.forEach(m => { m.userData.p = Math.max(0, m.userData.p - dt * 3); m.position.z = .93 - Math.sin(m.userData.p * Math.PI) * .07; });
      nyala = calm ? 1 : clamp(nyala + dt * 3.2);
      const l = clamp(act[3] * 3 - 1); layar.visible = l > .01; face.visible = l < .5; layar.scale.set(clamp(l * nyala * 2.5), Math.max(.02, l * halus(nyala)), 1);

      // keyboard dan tombol keahlian
      if (!calm && Math.random() < dt * 5) keys[Math.random() * keys.length | 0].p = 1;
      for (const q of keys) { q.p = Math.max(0, q.p - dt * 5); q.m.position.y = .34 - Math.sin(q.p * Math.PI) * .12; }
      if (aktif !== 2 && pilihan && act[2] < .02) window.CVKeahlian.pilih(pilihan); // tutup setelah pindah bagian
      fokus += (+(!!pilihan && aktif === 2) - fokus) * lunak(6); putarB = Math.max(0, putarB - dt * 1.3);
      besar.visible = fokus > .02; besar.scale.setScalar(Math.max(.01, fokus * (1 + Math.sin(putarB * Math.PI) * .12)));
      besar.position.set(0, 2.55 + (calm ? 0 : Math.sin(t * 1.9) * .07), .95); besar.rotation.set(calm ? 0 : Math.sin(t * 1.2) * .06, .15 + (calm ? 0 : Math.sin(t * .9) * .16 - halus(putarB) * Math.PI * 2), 0);
      skills.forEach((s, i) => {
        const a = tahap(act[2], i, skills.length); s.m.visible = act[2] > .01 && a > .01; if (!s.m.visible) return;
        s.tekan = Math.max(0, s.tekan - dt * 1.8); const j = Math.sin(s.tekan * Math.PI), w = calm ? 0 : t;
        s.m.position.lerpVectors(s.dari, s.ke, a); s.m.position.y += Math.sin(w * 1.8 + i * .9) * .06 * a; s.m.position.z += j * .8;
        // saat ada yang dipilih, balok kecil mengorbit di sekeliling balok besar
        const sudutO = i / skills.length * Math.PI * 2 + (calm ? 0 : t * .4); v2.set(Math.cos(sudutO) * (lebar ? 2.35 : 1.95), 2.55 + Math.sin(sudutO) * 1.75, .1 + Math.sin(sudutO * 2) * .15); s.m.position.lerp(v2, fokus * a);
        s.m.scale.setScalar((.25 + .75 * a + j * .15) * (1 - fokus * .42));
        // gelombang: tiap balok berbalik memamerkan logo besar, lalu kembali
        const f = calm ? 0 : t - tSkill - 2.2 - i * .16, u = f > 0 ? f % 7.5 : 0;
        const balik = (halus(clamp(u / .6)) + halus(clamp((u - 1.7) / .6))) * Math.PI + (s.tekan ? halus(1 - s.tekan) * Math.PI * 2 : 0), tenang = 1 - fokus;
        s.m.rotation.set((1 - a) * -4 + Math.sin(w * 1.3 + i) * .06, .15 + (1 - a) * 3 + Math.sin(w + i * 2) * .1 + balik * tenang, 0);
      });

      // koper
      const buka = pegas(clamp(act[1] * 1.8)); lid.rotation.x = -1.95 * buka;
      lembar.forEach((m, i) => {
        // lembar pekerjaan yang sedang dibaca maju sambil berputar, sisanya mengecil
        const kk = window.CVKerja, mj = maju[i] += ((aktif === 1 && kk?.kini === i ? 1 : 0) - maju[i]) * lunak(5), sepi = kk?.kini >= 0 ? 1 - mj : 0;
        if (kk?.dicap[i] && !dicap[i]) { dicap[i] = true; setTimeout(m.userData.gambar, calm ? 0 : 280); }
        const a = tahap(clamp(act[1] * 1.4 - .4), i, lembar.length), ramai = lembar.length > 3, atas = ramai ? 2 : 0, diAtas = i < atas, n = ramai ? (diAtas ? atas : lembar.length - atas) : lembar.length, c = (diAtas ? i : i - atas) - (n - 1) / 2; m.visible = a > .01;
        m.position.set((c * (ramai ? 1.08 : n > 2 ? .85 : 1.25) + (ramai ? .55 : 0)) * a, .4 + a * ((diAtas ? 2.75 : ramai ? 1.4 : 1.75) - Math.abs(c) * .12) + (calm ? 0 : Math.sin(t * 1.7 + i * 2) * .07 * a), .05 + i * .07 + a * .25);
        m.position.x += (.15 - m.position.x) * mj * .55; m.position.y += (2.35 - m.position.y) * mj * .55; m.position.z += mj * 1.1 * a;
        m.rotation.set(0, (1 - a) * 3 + Math.sin(t * 1.1 + i) * .12 + (calm ? 0 : (1 - halus(mj)) * (kk?.kini === i ? Math.PI * 2 : 0)), -c * (ramai ? .07 : .16) * a * (1 - mj)); m.scale.setScalar((.35 + (ramai ? .5 : .65) * a) * (1 + mj * .5 - sepi * .12));
      });

      // topi wisuda dilempar berulang
      const lt = 1 - lontar, tinggi = act[4] * (2.42 + (calm ? 0 : Math.sin(t * 2.2) * .05) + Math.sin(lt * Math.PI) * 1.5);
      // saat buku pop-up terbuka, topinya bertengger di atas gambar dan baru terbang bila ditekan
      const bp = act[4]; lontar = Math.max(0, lontar - dt / 1.5);
      pop.visible = bp > .02; if (pop.visible) {
        const s = pegas(clamp(bp * 1.5)); pop.scale.setScalar(Math.max(.01, s)); pop.position.set(0, 1.12 + s * .28 + (calm ? 0 : Math.sin(t * 1.5) * .04), .35); pop.rotation.set(.2, -.42, 0); lampu.position.x = -1.75 + bp * 1.1;
        const mau = window.CVSekolah?.kini ?? 0;
        if (mau !== halKini && (tegak < .06 || halKini < 0 || calm)) { halKini = mau; gambarHal(); balikH = calm ? 0 : 1; }
        const naik = mau === halKini && balikH < .35 && bp > .5; tegak = calm ? 1 : clamp(tegak + (naik ? dt * 2 : -dt * 4.5)); balikH = Math.max(0, balikH - dt * 1.9);
        lipat.visible = balikH > .01; lipat.rotation.z = halus(1 - balikH) * Math.PI;
        lapis.forEach((l, n) => { const q = clamp(tegak * 1.35 - (n ? .35 : 0)); l.engsel.visible = q > .01; l.engsel.rotation.x = -(1 - pegas(q)) * Math.PI / 2 * (n ? -1 : 1) + (calm ? 0 : Math.sin(t * 1.7 + n) * .025); });
      } else { lampu.position.x = -1.75; if (!calm) { tegak = 0; halKini = -1; } }
      hujan.forEach(h => { if (h.l <= 0) return; h.l -= dt; h.v.y -= 6.5 * dt; h.m.position.addScaledVector(h.v, dt); h.m.rotation.x += h.w.x * dt; h.m.rotation.y += h.w.y * dt; h.m.rotation.z += h.w.z * dt; h.m.scale.setScalar(clamp(h.l * 2) * .72); h.m.visible = h.l > 0; });
      topi.position.y = 1.3 + tinggi; topi.rotation.set(act[4] * (Math.sin(lt * Math.PI * 2) * .5 + .12), .6 + act[4] * halus(lt) * Math.PI * 4, act[4] * (Math.sin(lt * Math.PI * 2) * .3 - .1)); topi.position.x = act[4] * .1; topi.position.z = act[4] * .2; topi.scale.setScalar(1 - act[4] * .22);

      // amplop
      const b5 = halus(clamp(act[5] * 2)), s5 = pegas(clamp(act[5] * 2 - .9));
      // urutan kirim: surat masuk, tutup menutup, disegel, amplop berputar jadi pesawat, lalu terbang ke arah layar
      if (kirimT >= 0) kirimT += dt; const u5 = kirimT, dk = u5 < 0; datang = Math.min(1, datang + dt / 1.5);
      const masuk5 = dk ? halus(clamp((datang - .6) / .4)) : 1 - halus(clamp(u5 / .45)), tutup5 = dk ? halus(clamp((datang - .4) / .3)) : 1 - halus(clamp((u5 - .4) / .28)), capS = dk ? 0 : Math.sin(clamp((u5 - .68) / .22) * Math.PI), ubah = dk ? 0 : halus(clamp((u5 - .98) / .4));
      const bb = b5 * tutup5, ss = s5 * masuk5, dpn = halus(clamp((ss - .55) / .45)); ketik = Math.max(0, ketik - dt * 3.5); const gk = Math.sin(ketik * Math.PI);
      tutup.rotation.x = -3.45 * bb; tutup.position.z = .09 - .17 * bb; segel.scale.setScalar(1 + capS * 1.1);
      isi.position.y = ss * .78 + dpn * .28; isi.position.z = .01 + dpn * .3; isi.scale.setScalar(1 + dpn * .32 + gk * .04); isi.rotation.z = calm ? 0 : gk * .07 * (Math.sin(t * 40) > 0 ? 1 : -1) - dpn * .03;
      amp.position.y = .95 + (calm ? 0 : Math.sin(t * 2.1) * .13) - capS * .12 + (1 - bounce(clamp(datang / .7))) * 5; amp.rotation.set(-.25 + act[5] * .2, ubah * Math.PI * 3, calm ? 0 : Math.sin(t * 1.6) * .08);
      amp.scale.setScalar(Math.max(.001, 1 - ubah)); amp.visible = ubah < .99;
      if (pos5) {
        const m5 = !dk && u5 > 1.15; pos5.visible = m5;
        if (m5) {
          if (!jalurS) { // jalur dihitung dari arah kamera, jadi selalu terlihat dari sudut mana pun
            const a = surat.localToWorld(new T.Vector3(0, 1, 0)).sub(world.position), kn = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), at = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 1), ke = cam.position.clone().sub(a);
            const ttk = (x, y, z) => a.clone().addScaledVector(kn, x).addScaledVector(at, y).addScaledVector(ke, z);
            jalurS = new T.CatmullRomCurve3([ttk(0, 0, 0), ttk(.75, .25, .04), ttk(.95, 1.15, .08), ttk(.1, 1.75, .1), ttk(-.85, 1.2, .14), ttk(-.6, .35, .22), ttk(.1, .35, .5), ttk(.25, .5, .96)]); ledak(a.x, a.y + .3, a.z, 60);
          }
          const q = clamp((u5 - 1.3) / 1.5), qq = q * q * .45 + q * .55; jalurS.getPointAt(qq, pos5.position); jalurS.getPointAt(Math.min(1, qq + .02), v2); v2.y += world.position.y;
          if (qq < .98) pos5.lookAt(v2); pos5.rotateZ(Math.sin(q * 7) * .5); pos5.scale.setScalar(Math.max(.01, pegas(clamp((u5 - 1.15) / .3))) * 1.15);
          jejak.forEach((m, i) => { const tq = i / jejak.length * .8 + .03; m.visible = qq > tq + .05; if (!m.visible) return; jalurS.getPointAt(tq, m.position); jalurS.getPointAt(tq + .02, v2); v2.y += world.position.y; m.lookAt(v2); m.scale.setScalar(clamp(1.5 - (qq - tq) * 2.6)); });
          if (u5 > 2.8) { kirimT = -1; datang = 0; pulang = true; gambarSurat(); pos5.visible = false; jejak.forEach(m => m.visible = false); selesaiKirim?.(); selesaiKirim = null; }
        }
      }

      asap.forEach((m, i) => { const a = (t * .45 + i / 3) % 1; m.position.set(Math.sin(a * 5 + i) * .16, 1.05 + a * 1.3, 0); m.scale.setScalar(Math.sin(a * Math.PI) * .95 * (1 - act[4]) + .001); });
      // pesawat iklan hanya terbang di beranda, lalu naik keluar layar
      iklan.visible = pos < .8 && (t > 0 || calm); if (iklan.visible) {
        const ti = calm ? 7.05 : t, sk = lebar ? 1 : 1.04, naik5 = pos * pos * 9, dekat = sk * 1.02, laju = .44 * 3.5, p5 = iklan.userData.p;
        putar5 = Math.max(0, putar5 - dt / 1.15); const lp = putar5 ? halus(1 - putar5) : 0;
        orb(ti, p5).y += naik5; badan.position.copy(p5); badan.position.y += Math.sin(lp * Math.PI) * .7; badan.scale.setScalar(sk); badan.rotation.set(0, 0, 0);
        orb(ti + .12, v2).y += naik5 + world.position.y; badan.lookAt(v2); badan.rotateZ(.22 + Math.sin(ti * 1.7) * .07 + lp * Math.PI * 4); baling.rotation.z = ti * 34;
        badan.updateWorldMatrix(true, false); badan.getWorldQuaternion(qB); pilotG.quaternion.copy(qB).invert().multiply(cam.quaternion); if (lp) pilotG.rotateZ(lp * Math.PI * 4);
        lampuSayap.forEach((m, i) => m.scale.setScalar(!calm && (t * 1.6 + i * .5) % 1 < .5 ? 1.5 : .8));
        for (let i = 0; i <= KS; i++) {
          const s = i / KS; orb(ti - (dekat + .75 * sk + s * PS * sk) / laju, v2); const w = calm ? s * 5 : s * 7 - t * 6.5, y = v2.y + naik5 + Math.sin(w) * .13 * (.25 + s), k2 = Math.cos(w) * .1 * s, h2 = TS * sk / 2;
          kainP.setXYZ(i * 2, v2.x * (1 + k2 * .3), y + h2, v2.z + k2); kainP.setXYZ(i * 2 + 1, v2.x * (1 + k2 * .3), y - h2, v2.z + k2);
        }
        kainP.needsUpdate = true; kainM.forEach(m => m.color.setScalar(1 - g * .22));
        v2.fromBufferAttribute(kainP, 0); tiang.scale.setScalar(sk); tiang.position.set(v2.x, v2.y - TS * sk / 2, v2.z);
        tali5.forEach((m, i) => { v2.fromBufferAttribute(kainP, i); v.set(0, .08, -.9).applyMatrix4(badan.matrixWorld); v.y -= world.position.y; m.scale.z = v.distanceTo(v2); m.position.copy(v).add(v2).multiplyScalar(.5); v2.y += world.position.y; m.lookAt(v2); });
        // tulisan berganti saat spanduknya berbelok di ujung, jadi pergantiannya tidak terlihat
        const giliran5 = Math.max(0, Math.floor((ti * .44 - 2.1) / Math.PI)); if (giliran5 !== kataKe) { kataKe = giliran5; gambarKain.forEach(f => f()); }
        if (t > jatuhLagi && pos < .2) { jatuhkan(); jatuhLagi = t + 9; }
      }
      kotak5.forEach(d => {
        d.g.visible = d.u >= 0; if (d.u < 0) return; d.u += dt; if (pos > .5 && d.u < 6.2) d.u = 6.2;
        const f = clamp(d.u / 2.7), diam5 = d.u - 2.7, tk = clamp(diam5 / .35), ayun = Math.sin(d.u * 4) * .22 * (1 - f * .6) * +(f < 1);
        d.g.position.lerpVectors(d.dari, d.ke, halus(f)); d.g.position.y = d.dari.y * (1 - f); d.g.rotation.set(0, .5 + (1 - f) * 2, ayun);
        d.payung.scale.set(1 + tk * .3, Math.max(.01, clamp(d.u * 3) * (1 - tk)), 1 + tk * .3); d.payung.visible = tk < 1;
        const gep = diam5 > 0 ? Math.exp(-diam5 * 5) * Math.sin(diam5 * 18) * .3 : 0, habis = clamp((d.u - 6.2) / .22); d.kotak.scale.set(1 + gep, Math.max(.01, 1 - gep), 1 + gep); d.g.scale.setScalar(Math.max(.01, 1 - halus(habis)));
        if (habis >= 1) { d.u = -1; if (aktif === 0) ledak(d.ke.x, .6, d.ke.z, 24); }
      });
      if (tujuAhli && aktif === 2 && act[2] > .35) { if (window.CVKeahlian.kini !== tujuAhli) window.CVKeahlian.pilih(tujuAhli); tujuAhli = null; }
      pesawat.forEach((p, i) => { p.m.visible = pos > .4 || (lebar && !i); p.m.position.copy(jalur(p, t, v)); jalur(p, t + .1, v2); v2.y += world.position.y; p.m.lookAt(v2); p.m.rotateZ(.35); });

      if (hidup) {
        hidup = false;
        bits.forEach((b, i) => {
          if (b.l > 0) { hidup = true; b.l -= dt; b.v.y -= 9 * dt; b.v.multiplyScalar(1 - dt * .7); b.p.addScaledVector(b.v, dt); if (b.p.y < .05) { b.p.y = .05; b.v.set(0, 0, 0); } }
          dum.position.copy(b.p); dum.rotation.set(b.r + b.l * 7, b.r * 2 + b.l * 5, 0); dum.scale.setScalar(clamp(b.l * 3)); dum.updateMatrix(); konf.setMatrixAt(i, dum.matrix);
        });
        konf.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, cam);
      const awal = pos < .25; stage.classList.toggle('awal', awal);
      if (awal) for (const o of items) if (o.a) {
        v.set(o.g.position.x, o.top, o.g.position.z + o.front).applyMatrix4(world.matrixWorld).project(cam);
        const w = o.a.offsetWidth, x = Math.min(W - w - 6, Math.max(6, (v.x + 1) / 2 * W - w / 2));
        o.a.style.transform = `translate(${x.toFixed(1)}px,${((1 - v.y) / 2 * H - 16).toFixed(1)}px)`;
      }
    }
    // laptop lambat: turunkan ketajaman agar gerak tetap mulus
    const ukur = ms => { if (berat < 0 || ms > 250) return; berat += ms; if (++bingkai === 60) { if (berat / 60 > 26) { renderer.setPixelRatio(Math.min(devicePixelRatio, 1)); renderer.setSize(W, H, false); berat = -1; } else bingkai = berat = 0; } };
    window.CVMulai.then(() => mulai.t = performance.now()); // benda jatuh setelah layar pembuka selesai
    let siapkan = 0; // selama tertutup layar pembuka cukup 3 bingkai pemanasan, supaya layar pembukanya mulus
    const loop = n => { if (mulai.t === Infinity && ++siapkan > 3) { last = n; return requestAnimationFrame(loop); } ukur(n - last); const dt = Math.min(.1, Math.max(0, (n - last) / 1000)); last = n; draw(dt); requestAnimationFrame(loop); };
    const ro = new ResizeObserver(fit); ro.observe(stage); fit();
    if (calm) addEventListener('scroll', () => requestAnimationFrame(() => draw(0)), { passive: true });
    else requestAnimationFrame(loop);
  }
}
