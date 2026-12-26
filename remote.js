// Remote TV proyek: pindah saluran, dan memutar tampilan asli proyek di layar robot (layar.js).
{
  const TV = window.CVLayar, proyek = window.CV.proyek, tempat = document.querySelector('#isiProyek .petunjuk');
  if (TV && tempat && proyek.length > 1) {
    const e = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
    const el = document.createElement('div'); el.id = 'remote'; el.role = 'group'; el.ariaLabel = 'Remote TV proyek';
    el.innerHTML = `<div class="badanR"><svg class="sinyal" viewBox="0 0 100 60" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M38 52q12-12 24 0"/><path d="M26 38q24-24 48 0"/><path d="M14 24q36-36 72 0"/></g></svg>
      <div class="atasR"><div class="lcdR" aria-hidden="true"><i></i><b></b><span></span></div><button class="asliR" type="button" aria-pressed="false" hidden>Lihat aslinya</button></div>
      <div class="tutsR">${proyek.map((p, i) => `<button type="button"><b>${i + 1}</b><span>${e(p.nama)}</span></button>`).join('')}</div></div>`;
    tempat.after(el);
    const badan = el.firstElementChild, [ch, nama] = el.querySelectorAll('.lcdR b,.lcdR span'), asli = el.querySelector('.asliR'), tuts = [...el.querySelectorAll('.tutsR button')];
    const lcd = i => { ch.textContent = `CH ${i + 1}`; nama.textContent = proyek[i].nama; };
    const segar = () => {
      const i = TV.kini; if (i < 0) return; lcd(i);
      tuts.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
      asli.hidden = !TV.foto[i]?.length; asli.setAttribute('aria-pressed', TV.asli); asli.textContent = TV.asli ? 'Lihat kartunnya' : 'Lihat aslinya';
    };
    const kirim = () => { badan.classList.remove('pancar'); badan.offsetWidth; badan.classList.add('pancar'); }; // sinyal ke robot
    TV.saatPilih = segar; segar();
    tuts.forEach((b, i) => {
      b.onclick = () => { kirim(); TV.ke(i); };
      b.onpointerenter = ev => { if (ev.pointerType === 'mouse') lcd(i); }; b.onfocus = () => lcd(i); b.onpointerleave = b.onblur = segar;
    });
    asli.onclick = () => { kirim(); TV.aslikan(!TV.asli); segar(); };

    // Di laptop remotenya muncul dari bawah layar selama bagian proyek dibaca. Tombol angka di keyboard ikut berfungsi.
    let ada = null;
    const lihat = () => { const v = Math.abs(window.CVPosisi() - 3) < .5; if (v === ada) return; ada = v; el.classList.toggle('ada', v); if (v) muat(); };
    addEventListener('keydown', ev => {
      const i = +ev.key - 1; if (!ada || !tuts[i] || ev.ctrlKey || ev.altKey || ev.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName) || document.querySelector('dialog[open]')) return;
      tuts[i].click();
    });

    // Foto dimuat baru saat dibutuhkan
    let dimuat = false;
    const muat = () => {
      if (dimuat || !proyek.some(p => [].concat(p.foto || []).length)) return; dimuat = true;
      const uji = document.createElement('canvas').getContext('2d');
      const ambil = src => new Promise(ok => {
        const g = new Image(); g.onerror = () => ok(null); g.src = window.CVFotoTV?.[src] || src;
        g.onload = () => { try { uji.drawImage(g, 0, 0, 1, 1); uji.getImageData(0, 0, 1, 1); ok(g); } catch { uji.canvas.width = 1; ok(null); } }; // foto yang tidak boleh dipakai 3D dilewati
      });
      const pasang = () => proyek.forEach(async (p, i) => { TV.foto[i] = (await Promise.all([].concat(p.foto || []).filter(Boolean).map(ambil))).filter(Boolean); segar(); });
      const s = document.createElement('script'); s.src = 'foto-tv.js'; s.onload = s.onerror = pasang; document.head.append(s);
    };
    addEventListener('scroll', lihat, { passive: true }); addEventListener('resize', lihat); window.CVMulai.then(lihat);
  }
}
