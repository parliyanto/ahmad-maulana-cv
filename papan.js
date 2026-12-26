// Papan jadwal ala bandara di atas kartu Pengalaman. Isinya diambil dari "pengalaman" di data.js.
{
  const cv = window.CV, wadah = document.getElementById('isiPengalaman'), daftar = cv.pengalaman || [];
  if (daftar.length > 1) {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
    const sel = s => [...s].map(c => `<i data-h="${e(c)}">${calm ? e(c) : ''}</i>`).join('');
    const kata = s => s.toUpperCase().split(/\s+/).map(k => `<span class="kataJ">${sel(k)}</span>`).join('');
    const tahun = p => String(p.tahun).match(/\d{4}/)?.[0] || '', kini = p => /sekarang|kini|present|now/i.test(p.tahun);
    const el = document.createElement('div'); el.className = 'papanJ';
    el.innerHTML = `<div class="badanJ"><p class="kepalaJ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-1-1-1.700-2.200-1.700h-4.600L9.800 2H7.600l2.600 8.300H5.800L4 8H2.300l1.100 4-1.100 4H4l1.800-2.300h4.400L7.600 22h2.200l5.400-8.300h4.600C21 13.700 22 13 22 12z" fill="currentColor"/></svg><b>Rute karier</b><span class="jamJ" aria-hidden="true"></span></p>
      ${daftar.map((p, i) => `<button type="button" class="ruteJ" data-i="${i}" aria-label="${e(`${tahun(p)}, ${p.posisi}, ${p.tempat}${kini(p) ? ', sekarang' : ''}. Lihat detailnya`)}"><span class="tahunJ" aria-hidden="true">${sel(tahun(p))}</span><span class="tujuJ" aria-hidden="true"><span class="posisiJ">${kata(p.posisi)}</span><small>${e(p.tempat)}${kini(p) ? '<em>Sekarang</em>' : ''}</small></span></button>`).join('')}</div>`;
    wadah.prepend(el);

    // Huruf berputar melewati beberapa huruf acak sebelum berhenti di huruf yang benar
    const ACAK = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', putar = new Map(); let detak = 0;
    const jalan = () => {
      putar.forEach((s, c) => {
        if (s.tunda-- > 0) return;
        if (s.sisa-- > 0) { c.textContent = ACAK[Math.random() * 36 | 0]; c.classList.add('kepak'); }
        else { c.textContent = c.dataset.h; c.classList.remove('kepak'); putar.delete(c); }
      });
      if (!putar.size) { clearInterval(detak); detak = 0; }
    };
    const kocok = (sels, tunda, sisa) => {
      if (calm) return sels.forEach(c => c.textContent = c.dataset.h);
      sels.forEach((c, n) => { if (!putar.has(c)) putar.set(c, { tunda: tunda + Math.floor(n * .6), sisa: sisa + (Math.random() * 4 | 0) }); });
      detak ||= setInterval(jalan, 55);
    };

    // Jam di pojok papan mengikuti jam pengunjung
    const jamJ = el.querySelector('.jamJ'), jam = () => {
      const s = new Date().toTimeString().slice(0, 5).replace(':', '.');
      if (!jamJ.children.length) jamJ.innerHTML = sel(s);
      [...jamJ.children].forEach((c, i) => { if (c.dataset.h !== s[i] || calm) { c.dataset.h = s[i]; kocok([c], 0, 5); } });
    };
    jam(); setInterval(jam, 5000);

    const baris = [...el.querySelectorAll('.ruteJ')];
    const mulai = () => { el.classList.add('turun'); kocok([...jamJ.children], 4, 5); baris.forEach((b, i) => kocok([...b.querySelectorAll('i')], 6 + i * 5, 5)); };
    if (calm) mulai();
    else window.CVMulai.then(() => { const o = new IntersectionObserver(d => { if (d.some(x => x.isIntersecting)) { o.disconnect(); mulai(); } }, { threshold: .25 }); o.observe(el); });

    // Menyentuh satu baris memajukan lembarnya di koper 3D, menekannya membuka kartunya
    const kerja = window.CVKerja, kartu = document.querySelectorAll('.kerja');
    const pegang = i => { if (kerja.kini === i) return; kerja.kini = i; kocok([...baris[i].querySelectorAll('i')], 0, 2); };
    baris.forEach((b, i) => {
      b.onpointerenter = ev => { if (ev.pointerType === 'mouse') pegang(i); }; b.onfocus = () => pegang(i);
      b.onclick = () => window.CVKeKartu(kartu[i], true);
    });
  }
}
