// Surat isian di bagian Kontak. Pilihan kalimatnya ada di data.js, bagian "surat".
// Tidak ada yang dikirim dari halaman ini: tombolnya membuka WhatsApp atau email pengunjung dengan pesan yang sudah jadi.
{
  const cv = window.CV, wadah = document.getElementById('isiSurat'), pilihan = cv.surat || [], k = cv.kontak;
  const nomor = String(k.telepon || '').replace(/\D/g, '').replace(/^0/, '62');
  if (!pilihan.length || !(nomor || k.email)) wadah.remove();
  else {
    const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), $ = s => wadah.querySelector(s);
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, panggilan = cv.nama.split(' ')[0];
    const isi = { nama: '', kantor: '', posisi: cv.posisi }; let pilih = 0, sibuk = false;
    const kolom = (id, label, contoh, auto) => `<span class="isian"><input data-id="${id}" size="1" maxlength="40" aria-label="${label}" placeholder="${contoh}" autocomplete="${auto}" spellcheck="false"></span>`;
    wadah.innerHTML = `<div class="surat">
      <span class="prangko" aria-hidden="true">${window.CVWajah ? `<svg viewBox="230 90 1280 1454">${window.CVWajah}</svg>` : ''}</span>
      <svg class="capPos" viewBox="0 0 190 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="34" stroke-width="3"/><path d="M98 26q12-9 23 0t23 0 23 0 20 0M100 42q12-9 23 0t23 0 23 0 20 0M100 58q12-9 23 0t23 0 23 0 20 0M98 74q12-9 23 0t23 0 23 0 20 0"/></g><text x="50" y="58" text-anchor="middle" font-size="23" font-weight="900" fill="currentColor"></text></svg>
      <h3>Tulis surat dalam 10 detik</h3>
      <div class="maksud" role="group" aria-label="Maksud surat">${pilihan.map((p, i) => `<button type="button" data-i="${i}">${e(p.tombol)}</button>`).join('')}</div>
      <p class="tulisan">Halo ${e(panggilan)}, saya ${kolom('nama', 'Nama Anda', 'nama Anda', 'name')} dari ${kolom('kantor', 'Nama perusahaan', 'perusahaan', 'organization')}. <span class="lanjutan"></span></p>
      <div class="kirim">${nomor ? '<a class="btn utama" data-lewat="WhatsApp" target="_blank" rel="noopener">Kirim via WhatsApp</a>' : ''}${k.email ? '<a class="btn" data-lewat="email">Kirim via email</a>' : ''}</div>
      <p class="kabar" aria-live="polite"></p>
    </div>`;
    const kartu = $('.surat'), kabar = $('.kabar'), tombol = [...wadah.querySelectorAll('.maksud button')], hari = new Date();
    $('.capPos text').textContent = `${hari.getDate()}/${hari.getMonth() + 1}`;

    // Bagian kosong yang tidak diisi dilewati, jadi pesannya tetap enak dibaca
    const pesan = () => {
      const n = isi.nama.trim(), p = isi.kantor.trim();
      const kenal = n || p ? `, saya${n ? ' ' + n : ''}${p ? ' dari ' + p : ''}. ` : '! ';
      return `Halo ${panggilan}${kenal}${pilihan[pilih].isi.replace('[posisi]', isi.posisi.trim() || cv.posisi)}`;
    };
    const alamat = lewat => lewat === 'email' ? `mailto:${k.email}?subject=${encodeURIComponent(pilihan[pilih].tombol + (isi.kantor.trim() ? ' dari ' + isi.kantor.trim() : ''))}&body=${encodeURIComponent(pesan())}` : `https://wa.me/${nomor}?text=${encodeURIComponent(pesan())}`;
    const segarkan = () => {
      wadah.querySelectorAll('.isian input').forEach(n => { n.parentElement.dataset.v = n.value || n.placeholder; n.parentElement.classList.toggle('terisi', !!n.value.trim()); });
      wadah.querySelectorAll('.kirim a').forEach(a => a.href = alamat(a.dataset.lewat));
      api.saatUbah?.();
    };
    const api = window.CVSurat = {
      isi, get maksud() { return pilihan[pilih].tombol; }, panggilan,
      fokus: () => { const n = [...wadah.querySelectorAll('.isian input')].find(x => !x.value) || $('.isian input'); if (innerWidth <= 820) kartu.scrollIntoView({ block: 'center' }); n.focus({ preventScroll: true }); }
    };
    const ganti = i => {
      pilih = i; tombol.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
      const [awal, akhir] = pilihan[i].isi.split('[posisi]');
      $('.lanjutan').innerHTML = e(awal) + (akhir === undefined ? '' : kolom('posisi', 'Posisi yang ditawarkan', 'posisi', 'off') + e(akhir));
      const n = $('.lanjutan input'); if (n) n.value = isi.posisi;
      segarkan();
    };
    $('.maksud').onclick = ev => { const b = ev.target.closest('button'); if (b) ganti(+b.dataset.i); };
    wadah.addEventListener('input', ev => { if (ev.target.dataset.id) { isi[ev.target.dataset.id] = ev.target.value; segarkan(); } });
    wadah.addEventListener('keydown', ev => { // Enter pindah ke isian berikutnya, lalu ke tombol kirim
      if (ev.key !== 'Enter' || !ev.target.dataset.id) return; ev.preventDefault();
      const n = [...wadah.querySelectorAll('.isian input')]; (n[n.indexOf(ev.target) + 1] || $('.kirim a')).focus();
    });

    // Kirim: suratnya terbang dulu di panggung 3D, baru WhatsApp atau email dibuka.
    // Browser bisa menolak membuka tab setelah jeda, jadi tautan cadangannya selalu ditampilkan.
    $('.kirim').onclick = async ev => {
      const a = ev.target.closest('a'); if (!a) return;
      if (a.dataset.lolos) { delete a.dataset.lolos; return; }
      if (sibuk) return ev.preventDefault();
      const lewat = a.dataset.lewat, cap = () => { kartu.classList.remove('dicapPos'); kartu.offsetWidth; kartu.classList.add('dicapPos'); };
      const cadangan = () => { kabar.innerHTML = `${lewat === 'email' ? 'Email' : 'WhatsApp'} belum terbuka? <a href="${e(alamat(lewat))}"${lewat === 'email' ? '' : ' target="_blank" rel="noopener"'}>Buka di sini</a>`; };
      if (calm || !api.terbang || ev.ctrlKey || ev.metaKey || ev.shiftKey) { cap(); cadangan(); return; }
      ev.preventDefault(); sibuk = true; document.activeElement?.blur(); cap(); kabar.textContent = 'Suratnya sedang terbang…';
      const hp = innerWidth <= 820, bagian = document.getElementById('kontak');
      if (hp) { scrollTo({ top: bagian.getBoundingClientRect().top + scrollY }); await new Promise(r => setTimeout(r, 450)); }
      await api.terbang();
      sibuk = false; cadangan(); a.dataset.lolos = 1; a.click(); delete a.dataset.lolos;
      if (hp) kabar.scrollIntoView({ block: 'center' }); else a.focus({ preventScroll: true });
    };
    ganti(0);
  }
}
