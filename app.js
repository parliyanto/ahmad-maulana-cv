// Mengisi halaman dari data.js
{
  const cv = window.CV, $ = i => document.getElementById(i);
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  document.querySelectorAll('[data-t]').forEach(n => n.textContent = cv[n.dataset.t] || '');
  if (!cv.status) document.querySelector('.status').remove();
  document.title = `${cv.nama}, ${cv.posisi}`;
  let n = 0;
  $('nama').ariaLabel = cv.nama;
  $('nama').innerHTML = cv.nama.split(/\s+/).map(w => `<span class="kata">${[...w].map(c => `<i style="--i:${n++}">${e(c)}</i>`).join('')}</span>`).join(' ');
  $('nama').classList.toggle('panjang', cv.nama.split(/\s+/).length > 2);
  const pita = [cv.posisi, ...(cv.keahlianUtama || cv.keahlian.flatMap(g => g.isi))].map(x => `<b>${e(x)}</b>`).join('');
  $('pita').innerHTML = `<div><span>${pita.repeat(4)}</span></div>`.repeat(2);
  $('contoh').hidden = !cv.contoh;
  const web = s => /^https?:/i.test(s) ? s : 'https://' + s;

  $('angka').innerHTML = cv.angka.map(a => `<div><span class="nilai">${e(a.nilai)}</span>${e(a.ket)}</div>`).join('');

  // Stempel paspor: kota diambil dari tulisan setelah koma terakhir di "tempat", tahun dari tahun mulai
  const kota = p => String(p.tempat || '').split(',').pop().trim(), tahunMulai = p => String(p.tahun).match(/\d{4}/)?.[0] || '';
  const bentuk = ['<circle cx="75" cy="75" r="68"/><circle cx="75" cy="75" r="59" stroke-width="2.5"/>', '<rect x="6" y="24" width="138" height="102" rx="14"/><rect x="14" y="32" width="122" height="86" rx="8" stroke-width="2.5"/>', '<path d="M40 14h70l34 61-34 61H40L6 75z"/><path d="M45 23h60l29 52-29 52H45L16 75z" stroke-width="2.5"/>'];
  const stempel = (p, i) => `<span class="cap" aria-hidden="true" style="--c:${['#d8391c', '#2f5bff', '#0c7a4d'][i % 3]};--r:${[-13, 9, -8][i % 3]}deg"><svg class="tinta" viewBox="0 0 150 150"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round">${bentuk[i % 3]}</g><g fill="currentColor" text-anchor="middle"><path transform="translate(22.5 9) scale(.7)" d="M75 34l7 15 19 8v5l-19-3-2 9 5 5v3l-10-2-10 2v-3l5-5-2-9-19 3v-5l19-8z"/><text x="75" y="91" font-size="29" font-weight="900">${e(tahunMulai(p))}</text><text x="75" y="106" font-size="13" font-weight="800"${kota(p).length > 7 ? ' textLength="78" lengthAdjust="spacingAndGlyphs"' : ''}>${e(kota(p).toUpperCase())}</text></g></svg><svg class="alatCap" viewBox="0 0 120 150"><g stroke="#111" stroke-width="6" stroke-linejoin="round"><circle cx="60" cy="32" r="27" fill="#ff5a3c"/><path d="M47 56h26l7 48H40z" fill="#ffc900"/><path d="M10 104h100v26H10z" fill="#fff"/><path d="M16 130h88v14H16z" fill="var(--c)"/></g></svg></span>`;
  // Kotak kuning "Hasilnya" dan foto proyek hanya muncul bila diisi di data.js
  const hasil = p => p.hasil ? `<p class="hasil"><b>Hasilnya</b> <span>${e(p.hasil)}</span></p>` : '';
  $('isiPengalaman').innerHTML = cv.pengalaman.map((p, i) => `<article class="kerja">${stempel(p, i)}<p class="tahun"><span>${e(p.tahun)}</span></p><div><h3>${e(p.posisi)}</h3><p class="tempat">${e(p.tempat)}</p>${p.teknologi ? `<p class="tek">${e(p.teknologi)}</p>` : ''}${hasil(p)}<ul>${p.poin.map(x => `<li>${e(x)}</li>`).join('')}</ul></div></article>`).join('');

  let nl = 0;
  const logo = x => { const l = window.CVLogo?.[x]; return l ? `<span class="logo${/^React/.test(x) ? ' atom' : ''}" style="--l:${nl++};background:${l.bg}" aria-hidden="true"><svg viewBox="-3 -3 30 30">${l.isi}</svg></span>` : ''; };
  // Bukti keahlian: dicari otomatis di posisi, teknologi, dan poin pekerjaan, serta teknologi proyek
  const semuaProyek = [...cv.proyek, ...(cv.proyekLain || [])]; // urutannya sama dengan .kartu lalu .lain di halaman
  const semuaAhli = cv.keahlian.flatMap(g => g.isi), pola = x => {
    const aman = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), inti = x.replace(/^CMS /, '');
    const panjang = semuaAhli.filter(y => y.startsWith(x + ' ')).map(y => aman(y.slice(x.length))); // "React" tidak ikut menghitung "React Native"
    return new RegExp(`(?<![\\w.])${aman(inti)}${panjang.length ? `(?!${panjang.join('|')})` : ''}(?!\\w)`);
  };
  const bukti = Object.fromEntries(semuaAhli.map(x => { const r = pola(x); return [x, {
    kerja: cv.pengalaman.flatMap((p, i) => r.test([p.posisi, p.teknologi, ...p.poin].join(' | ')) ? i : []),
    proyek: semuaProyek.flatMap((p, i) => r.test([p.teknologi, p.ket].join(' | ')) ? i : [])
  }]; }));
  const jumlah = x => bukti[x].kerja.length + bukti[x].proyek.length;
  $('isiKeahlian').innerHTML = '<p class="petunjuk">Tekan keahlian yang bernomor untuk melihat di mana saya memakainya.</p>' + cv.keahlian.map(g => `<div class="grup"><h3>${e(g.grup)}</h3><ul class="tuts">${g.isi.map((x, i) => `<li data-x="${e(x)}"${jumlah(x) ? ` data-n="${jumlah(x)}"` : ''} class="${window.CVLogo?.[x] ? 'berlogo' : ''}${i === g.isi.length - 1 ? ' akhir' : ''}"><button type="button" aria-expanded="false">${logo(x)}${e(x)}</button></li>`).join('')}<li class="dipakai" aria-live="polite"><div></div></li></ul></div>`).join('');

  const G = 'stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const gambar = {
    chatbot: `<rect width="400" height="220" fill="#ff9be0"/><g ${G}><path d="M118 40V20" stroke-width="6"/><circle cx="118" cy="18" r="8" fill="#ff5a3c"/><path d="M62 42h112v92H62z" fill="#2f5bff"/><path d="M76 58h84v46H76z" fill="#111"/><path d="M96 74v14M140 74v14" stroke="#ffc900" stroke-width="9"/><path d="M106 119h24" fill="none"/><path d="M84 134h68v40H84z" fill="#fff"/><path d="M206 36h132v54H234l-28 24z" fill="#fff"/><path d="M226 56h92M226 72h58" fill="none"/><path d="M212 128h126v70l-24-20H212z" fill="#ffc900"/><circle cx="246" cy="153" r="5" fill="#111"/><circle cx="274" cy="153" r="5" fill="#111"/><circle cx="302" cy="153" r="5" fill="#111"/></g>`,
    sawit: `<rect width="400" height="220" fill="#8fd3ff"/><circle cx="316" cy="50" r="26" fill="#ffc900" stroke="#111" stroke-width="4"/><g ${G}><path d="M-10 186c90-34 180-30 420-6v60H-10z" fill="#3fae5a"/><path d="M122 186c6-40 4-66-4-92h24c4 30 6 60 10 92z" fill="#c9814a"/><path d="M130 96C104 60 70 62 48 92c30-10 54-6 82 4zM130 96c-8-44-40-58-72-50 30 8 50 24 72 50zM130 96c-2-46 24-68 60-66-26 14-44 34-60 66zM130 96c22-34 58-36 84-8-32-8-56-4-84 8z" fill="#2c8f48"/><circle cx="118" cy="104" r="9" fill="#ff5a3c"/><circle cx="134" cy="108" r="9" fill="#ff5a3c"/><circle cx="148" cy="102" r="9" fill="#ff5a3c"/><path d="M250 92h62v104h-62z" fill="#fff"/><path d="M260 104h42v44h-42z" fill="#ffc900"/><path d="M262 166h38M262 180h24" fill="none"/><path d="M326 112c12 14 12 34 0 48M342 100c18 22 18 50 0 72" fill="none" stroke-width="6"/></g>`,
    wisata: `<rect width="400" height="220" fill="#ffc900"/><g ${G}><path d="M66 176C110 70 230 210 330 62" fill="none" stroke-dasharray="10 12"/><path d="M140 16h112v190H140z" fill="#fff"/><path d="M150 36h92v88h-92z" fill="#8fd3ff"/><path d="M150 124l28-44 20 26 16-20 28 38z" fill="#2f5bff"/><path d="M152 138h60" fill="none"/><path d="M152 158h88v26h-88z" fill="#ff5a3c"/><path d="M66 176c-24-28-20-54 0-54s24 26 0 54z" fill="#ff9be0"/><path d="M286 88l78-52-24 84-20-22z" fill="#fff"/><path d="M364 36l-44 62" fill="none"/></g>`,
    gudang: `<rect width="400" height="220" fill="#ff5a3c"/><g ${G}><path d="M60 24v180M340 24v180" stroke-width="12"/><path d="M54 108h292v12H54zM54 192h292v12H54z" fill="#fff"/><path d="M82 48h72v60H82z" fill="#ffc900"/><path d="M110 48h16v22h-16z" fill="#fff"/><path d="M166 66h54v42h-54z" fill="#8fd3ff"/><path d="M234 40h82v68h-82z" fill="#ff9be0"/><path d="M266 40h18v24h-18z" fill="#fff"/><path d="M82 138h54v54H82z" fill="#2f5bff"/><path d="M150 128h92v64h-92z" fill="#ffc900"/><path d="M164 144v32M176 144v32M186 144v32M200 144v32M212 144v32M226 144v32" stroke-width="5"/><path d="M258 146h58v46h-58z" fill="#fff"/></g>`,
    undangan: `<rect width="400" height="220" fill="#8fd3ff"/><g ${G}><path d="M124 18h152v130H124z" fill="#fff"/><path d="M200 104c-50-30-36-62-14-62 8 0 14 8 14 14 0-6 6-14 14-14 22 0 36 32-14 62z" fill="#ff5a3c"/><path d="M88 96l112 74 112-74v108H88z" fill="#ff9be0"/><path d="M88 204l84-52M312 204l-84-52" fill="none"/><path d="M330 34l14 14 26-30" fill="none" stroke-width="9"/><circle cx="54" cy="58" r="16" fill="none" stroke="#111" stroke-width="7"/><circle cx="74" cy="70" r="16" fill="none" stroke="#111" stroke-width="7"/></g>`,
    konveksi: `<rect width="400" height="220" fill="#2f5bff"/><g ${G}><path d="M58 24h284v176H58z" fill="#fff"/><path d="M58 24h284v28H58z" fill="#ffc900"/><circle cx="76" cy="38" r="5" fill="#ff5a3c"/><circle cx="94" cy="38" r="5" fill="#fff"/><path d="M116 76l28-10c8 14 28 14 36 0l28 10 18 34-24 12-6-10v72h-68v-72l-6 10-24-12z" fill="#ff9be0"/><path d="M150 122h24v24h-24z" fill="#ffc900"/><path d="M246 80h74M246 100h74M246 120h44" fill="none"/><path d="M246 144h70v28h-70z" fill="#ff5a3c"/></g>`,
    server: `<rect width="400" height="220" fill="#ffc900"/><g ${G}><path d="M90 24h150v172H90z" fill="#111"/>${[36, 88, 140].map((y, i) => `<path d="M102 ${y}h126v42H102z" fill="${['#ff9be0', '#8fd3ff', '#fff'][i]}"/><circle cx="120" cy="${y + 21}" r="7" fill="#2f5bff"/><circle cx="142" cy="${y + 21}" r="7" fill="${i === 1 ? '#ff5a3c' : '#ffc900'}"/><path d="M166 ${y + 14}h48M166 ${y + 28}h48" fill="none"/>`).join('')}<path d="M296 58l46 16v38c0 30-20 48-46 58-26-10-46-28-46-58V74z" fill="#2f5bff"/><path d="M274 112l16 17 30-34" fill="none" stroke="#fff" stroke-width="10"/></g>`,
    bantuan: `<rect width="400" height="220" fill="#ff9be0"/><g ${G}><path d="M66 34h180v86H126l-30 28v-28H66z" fill="#fff"/><path d="M88 62h134M88 88h90" fill="none"/><path d="M178 102h158v72h-24v28l-30-28H178z" fill="#ffc900"/><path d="M206 138l18 18 34-38" fill="none" stroke-width="10"/><path d="M276 138h36" fill="none"/></g>`,
    dasbor: `<rect width="400" height="220" fill="#2f5bff"/><g ${G}><path d="M66 28h268v166H66z" fill="#fff"/><path d="M66 28h268v26H66z" fill="#ffc900"/><path d="M88 130h24v44H88zM122 104h24v70h-24zM156 78h24v96h-24z" fill="#ff5a3c"/><circle cx="256" cy="112" r="38" fill="#8fd3ff"/><path d="M256 112V74a38 38 0 0 1 36 50z" fill="#ff9be0"/><path d="M214 172h92" fill="none"/></g>`,
    peta: `<rect width="400" height="220" fill="#ffc900"/><path d="M-10 150C80 90 120 210 220 130S330 40 420 70" fill="none" stroke="#111" stroke-width="34"/><path d="M-10 150C80 90 120 210 220 130S330 40 420 70" fill="none" stroke="#fff" stroke-width="26"/><path d="M-10 150C80 90 120 210 220 130S330 40 420 70" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="12 12"/><g ${G}><path d="M300 78c-30-34-24-64 0-64s30 30 0 64z" fill="#ff5a3c"/><circle cx="300" cy="36" r="8" fill="#fff"/><path d="M92 96h66v46H92z" fill="#2f5bff"/><path d="M158 110h22l14 16v16h-36z" fill="#fff"/><circle cx="112" cy="144" r="10" fill="#111"/><circle cx="172" cy="144" r="10" fill="#111"/></g>`,
    aset: `<rect width="400" height="220" fill="#ff9be0"/><g ${G}><path d="M38 214v-50q0-24 24-24h16q24 0 24 24v50z" fill="#2f5bff"/><circle cx="70" cy="112" r="20" fill="#fff"/><path d="M168 214v-50q0-24 24-24h16q24 0 24 24v50z" fill="#ffc900"/><circle cx="200" cy="112" r="20" fill="#fff"/><path d="M298 214v-50q0-24 24-24h16q24 0 24 24v50z" fill="#ff5a3c"/><circle cx="330" cy="112" r="20" fill="#fff"/><path d="M56 16h288v40H56z" fill="#111"/><path d="M76 36h90M250 36h70" fill="none" stroke="#ffc900" stroke-width="7"/><path d="M172 146h56v38h-56z" fill="#111"/><path d="M180 153h40v23h-40z" fill="#8fd3ff" stroke="none"/><path d="M162 184h76v10h-76z" fill="#fff"/></g>`,
    pintu: `<rect width="400" height="220" fill="#8fd3ff"/><g ${G}><path d="M-10 190h420v40H-10z" fill="#2f5bff"/><path d="M90 26h220v164H90z" fill="#fff"/><path d="M90 26h220v26H90z" fill="#111"/><circle cx="200" cy="39" r="6" fill="#ff5a3c"/><path d="M100 60h46v130h-46zM254 60h46v130h-46z" fill="#2f5bff"/><path d="M112 80l20-12M266 80l20-12" fill="none" stroke="#fff"/><circle cx="200" cy="104" r="17" fill="#ffc900"/><path d="M178 190v-46q22-28 44 0v46z" fill="#ff5a3c"/></g>`,
    uang: `<rect width="400" height="220" fill="#3fae5a"/><g ${G}><path d="M34 30h210v160H34z" fill="#fff"/><path d="M34 30h210v34H34z" fill="#111"/><path d="M58 146h26v28H58zM98 120h26v54H98zM138 132h26v42h-26zM178 88h26v86h-26z" fill="#ffc900"/><path d="M264 104h112v82H264z" fill="#ff5a3c"/><path d="M330 130h46v30h-46z" fill="#ffc900"/><circle cx="312" cy="62" r="26" fill="#ffc900"/><path d="M312 48v28" stroke-width="7"/></g>`,
    json: `<rect width="400" height="220" fill="#ffc900"/><g ${G}><path d="M24 24h170v172H24z" fill="#111"/><path d="M58 52q-14 0-14 16v24q0 14-10 14 10 0 10 14v30q0 16 14 16" fill="none" stroke="#ff9be0" stroke-width="7"/><path d="M78 72h76M78 98h52M78 124h88M78 150h40" stroke="#8fd3ff" stroke-width="8"/><path d="M212 24h164v172H212z" fill="#fff"/><path d="M244 62v104M244 98h34M244 132h34M244 166h34" fill="none"/><path d="M232 46h58v26h-58z" fill="#ff5a3c"/><path d="M278 86h70v24h-70zM278 120h52v24h-52zM278 154h80v24h-80z" fill="#8fd3ff"/></g>`,
    listrik: `<rect width="400" height="220" fill="#2f5bff"/><g ${G}><path d="M46 34h112v152H46z" fill="#fff"/><path d="M78 66h48v88H78z" fill="#111"/><path d="M84 72h36v38H84z" fill="#3fae5a"/><path d="M158 110h56V52" fill="none" stroke-width="7"/><circle cx="292" cy="92" r="54" fill="#ffc900"/><path d="M268 142h48v36h-48z" fill="#d5d8e6"/><path d="M296 62l-20 34h28l-14 32" fill="none" stroke-width="7"/></g>`,
    kasir: `<rect width="400" height="220" fill="#2f5bff"/><g ${G}><path d="M218 40h92v180h-92z" fill="#fff"/><path d="M234 66h60M234 86h42M234 106h60M234 126h34" fill="none"/><path d="M234 156h60v26h-60z" fill="#ffc900"/><path d="M84 84h110v96H84z" fill="#ff9be0"/><path d="M98 98h82v28H98z" fill="#111"/><path d="M98 140h20v12H98zM129 140h20v12h-20zM160 140h20v12h-20zM98 160h20v12H98zM129 160h20v12h-20z" fill="#fff"/><path d="M160 160h20v12h-20z" fill="#ff5a3c"/><path d="M64 180h150v40H64z" fill="#ffc900"/></g>`,
    jadwal: `<rect width="400" height="220" fill="#ff5a3c"/><g ${G}><path d="M70 44h260v190H70z" fill="#fff"/><path d="M70 44h260v34H70z" fill="#111"/><path d="M135 78v150M200 78v150M265 78v150M70 128h260M70 178h260" fill="none" stroke-width="3"/><path d="M76 84h53v88H76z" fill="#ffc900"/><path d="M141 134h53v38h-53z" fill="#2f5bff"/><path d="M206 84h53v38h-53z" fill="#ff9be0"/><path d="M271 134h53v82h-53z" fill="#ffc900"/><path d="M206 184h53v32h-53z" fill="#2f5bff"/><path d="M110 30v26M290 30v26" stroke-width="10"/></g>`
  };
  window.CVGambar = cv.proyek.map(p => gambar[p.gambar] || gambar.server); // dipakai layar komputer 3D
  const foto = p => { const f = [].concat(p.foto || []).filter(Boolean); return f.length ? `<div class="fotoP">${f.map((x, i) => `<button type="button" aria-label="Perbesar tampilan ${e(p.nama)}${f.length > 1 ? `, gambar ${i + 1} dari ${f.length}` : ''}"><img src="${e(x)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''; };
  const taut = p => { const t = [[p.link, 'Coba demonya'], [p.kode, 'Lihat kodenya']].filter(x => x[0]); return t.length ? `<p class="tautP">${t.map(([u, n]) => `<a class="btn" href="${e(web(u))}" target="_blank" rel="noopener" data-cetak="${n === 'Coba demonya' ? 'Demo' : 'Kode'}: ${e(u.replace(/^https?:\/\//, ''))}"><span>${n}</span></a>`).join('')}</p>` : ''; };
  $('isiProyek').innerHTML = '<p class="petunjuk"><span class="lap">Klik layar robotnya untuk memainkan tiap proyek.</span><span class="hp">Ketuk gambarnya untuk memainkan tiap proyek.</span></p>' + cv.proyek.map(p => `<article class="kartu"><figure class="gbr"><svg viewBox="0 0 400 220" aria-hidden="true">${gambar[p.gambar] || gambar.server}</svg></figure><div><h3>${e(p.nama)}</h3><p>${e(p.ket)}</p><p class="tek">${e(p.teknologi)}</p>${hasil(p)}${foto(p)}${taut(p)}</div></article>`).join('')
    + (cv.proyekLain?.length ? `<div class="lainW"><h3>Proyek lainnya</h3><ul>${cv.proyekLain.map(p => `<li class="lain"><h4>${e(p.nama)}</h4><p>${e(p.ket)}</p><p class="tek">${e(p.teknologi)}</p></li>`).join('')}</ul></div>` : '');

  // Medali IPK, angkanya diambil dari "ket". Buku pop-up di scene.js memakai data-hal untuk memilih gambarnya.
  const medali = p => { const ipk = String(p.ket).match(/IPK\s*([\d.,]*\d)/i)?.[1], pujian = String(p.ket).match(/cum\s?laude/i)?.[0]; return ipk ? `<svg class="medali" viewBox="0 0 150 176" aria-hidden="true"><g stroke="#111" stroke-width="5" stroke-linejoin="round"><path d="M48 104L30 170l24-10 16 14 10-52zM102 104l18 66-24-10-16 14-10-52z" fill="#ff5a3c"/><path class="gerigi" d="${Array.from({ length: 32 }, (_, i) => { const r = i % 2 ? 59 : 69, a = i * Math.PI / 16; return `${i ? 'L' : 'M'}${(75 + Math.cos(a) * r).toFixed(1)} ${(72 + Math.sin(a) * r).toFixed(1)}`; }).join('')}Z" fill="#2f5bff"/><circle cx="75" cy="72" r="47" fill="#fff"/></g><g text-anchor="middle" fill="#111" font-weight="900"><text x="75" y="76" font-size="34">${e(ipk)}</text><text x="75" y="95" font-size="13">dari 4,00</text><text x="75" y="48" font-size="13">IPK</text></g>${pujian ? `<g><path d="M8 112h134l-10 14 10 14H8l10-14z" fill="#ffc900" stroke="#111" stroke-width="5" stroke-linejoin="round"/><text x="75" y="132" font-size="17" font-weight="900" text-anchor="middle" fill="#111">${e(pujian.toUpperCase())}</text></g>` : ''}</svg>` : ''; };
  const halaman = s => /dosen|guru|mengajar/i.test(s) ? 'kelas' : /BEM|eksekutif|himpunan|organisasi|ketua/i.test(s) ? 'toa' : 'bintang';
  $('isiPendidikan').innerHTML = '<p class="petunjuk"><span class="lap">Klik topi wisudanya, lalu lihat apa yang terjadi.</span></p>' + cv.pendidikan.map(p => `<article class="sekolah" data-hal="ijazah">${medali(p)}<p class="tahun"><span>${e(p.tahun)}</span></p><div><h3>${e(p.nama)}</h3><p class="tempat">${e(p.tempat)}</p><p>${e(p.ket)}</p></div></article>`).join('')
    + (cv.kampus || []).map(p => `<article class="sekolah" data-hal="${halaman(p.nama)}"><p class="tahun"><span>${e(p.tahun)}</span></p><div><h3>${e(p.nama)}</h3><p class="tempat">${e(p.tempat)}</p><ul>${p.poin.map(x => `<li>${e(x)}</li>`).join('')}</ul></div></article>`).join('')
    + (cv.bahasa?.length ? `<article class="sekolah" data-hal="bahasa"><h3>Bahasa</h3><p>${cv.bahasa.map(e).join(', ')}</p></article>` : '')
    + (cv.minat?.length ? `<article class="sekolah" data-hal="minat"><h3>Minat</h3><p>${cv.minat.map(e).join(', ')}</p></article>` : '');

  $('inti').innerHTML = (cv.teknologiUtama || []).map(x => `<li>${e(x)}</li>`).join('');
  const k = cv.kontak;
  const nomor = String(k.telepon || '').replace(/\D/g, '').replace(/^0/, '62');
  if (nomor) $('wa').href = `https://wa.me/${nomor}?text=${encodeURIComponent(k.pesanWhatsApp || '')}`;
  else { $('wa').removeAttribute('target'); $('wa').textContent = 'Hubungi saya'; }
  const kontak = [['Email', k.email, 'mailto:' + k.email], ['Telepon / WhatsApp', k.telepon, 'tel:' + String(k.telepon || '').replace(/[^\d+]/g, '')], ['LinkedIn', k.linkedin, web(k.linkedin || '')], ['GitHub', k.github, web(k.github || '')]].filter(r => r[1]);
  $('isiKontak').innerHTML = kontak.map(([n, v, h]) => `<div class="baris"><div><small>${n}</small><a href="${e(h)}">${e(v)}</a></div><button class="salin" type="button" data-v="${e(v)}" aria-label="Salin ${n}">Salin</button></div>`).join('');
  $('isiKontak').onclick = async ev => {
    const b = ev.target.closest('.salin'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.v); b.textContent = 'Tersalin'; } catch { b.textContent = 'Gagal'; }
    setTimeout(() => b.textContent = 'Salin', 1600);
  };
  $('kontakCetak').innerHTML = [cv.lokasi, ...kontak.map(r => r[1])].map(x => `<span>${e(x)}</span>`).join(' | ');

  // Tombol PDF hanya muncul bila browser mengizinkan cetak (bukan di dalam iframe)
  if (window.self === window.top) { $('pdf').hidden = false; $('pdf').onclick = () => print(); }

  // Hentikan efek 3D kartu sebelum mencetak, supaya urutan teks di PDF benar untuk ATS
  const kartuCetak = gaya => document.querySelectorAll('.kartu').forEach(c => { c.style.transition = c.style.transform = gaya; c.offsetWidth; });
  addEventListener('beforeprint', () => kartuCetak('none'));
  addEventListener('afterprint', () => kartuCetak(''));

  // Kartu proyek miring 3D mengikuti kursor
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches && matchMedia('(hover:hover)').matches)
    document.querySelectorAll('.kartu').forEach(c => {
      c.onpointermove = ev => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--ry', ((ev.clientX - r.left) / r.width - .5) * 16 + 'deg');
        c.style.setProperty('--rx', (.5 - (ev.clientY - r.top) / r.height) * 12 + 'deg');
      };
      c.onpointerleave = () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); };
    });

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Logo keahlian menggambar dirinya sendiri saat kelompoknya masuk layar
  if (!calm) {
    const lihat = new IntersectionObserver(daftar => daftar.forEach(d => { if (d.isIntersecting) { d.target.classList.add('lukis'); lihat.unobserve(d.target); } }), { threshold: .35 });
    document.querySelectorAll('.grup').forEach(g => { [...g.querySelectorAll('.logo')].forEach((l, i) => l.style.setProperty('--g', i)); lihat.observe(g); });
  }

  // Pekerjaan yang sedang dibaca: dicap sekali, dan lembarnya di koper 3D ikut maju (dibaca scene.js)
  const kerja = [...document.querySelectorAll('.kerja')];
  window.CVKerja = { kini: -1, dicap: kerja.map(() => calm), ke: i => keKartu(kerja[i]) };
  window.CVKeKartu = keKartu;
  function keKartu(k, tandai) {
    if (!k) return; let y = 0, n = k; while (n) { y += n.offsetTop; n = n.offsetParent; }
    scrollTo({ top: y - (innerWidth > 820 ? Math.max(48, (innerHeight - 92 - k.offsetHeight) / 2) : k.matches('.kartu,.lain') ? Math.max(24, (innerHeight - 82 - k.offsetHeight) / 2) : 44) });
    if (tandai) { document.querySelectorAll('.bukti').forEach(b => b.classList.remove('bukti')); k.classList.add('bukti'); setTimeout(() => k.classList.remove('bukti'), 3500); }
  }

  // Tekan satu keahlian: baloknya membesar di meja 3D (scene.js) dan daftar buktinya terbuka di kartunya
  const ahli = window.CVKeahlian = { kini: null, info: x => { const b = bukti[x]; return [b.kerja.length && `${b.kerja.length} pekerjaan`, b.proyek.length && `${b.proyek.length} proyek`].filter(Boolean).join(', '); }, pilih: x => {
    ahli.kini = x === ahli.kini ? null : x;
    document.querySelectorAll('.tuts [data-x]').forEach(li => { const ya = li.dataset.x === ahli.kini; li.classList.toggle('terpilih', ya); li.firstElementChild.setAttribute('aria-expanded', ya && !!li.dataset.n); });
    document.querySelectorAll('.grup').forEach((g, i) => {
      const d = g.querySelector('.dipakai'), x = ahli.kini, buka = !!x && cv.keahlian[i].isi.includes(x) && jumlah(x) > 0; d.classList.toggle('buka', buka); d.inert = !buka;
      // di HP daftarnya terbuka tepat di bawah baris yang ditekan, di laptop di dasar kartu
      if (buka) { const s = [...g.querySelectorAll('[data-x]')], t = s.find(li => li.dataset.x === x).offsetTop; (innerWidth > 820 ? s.at(-1) : s.findLast(li => Math.abs(li.offsetTop - t) < 12)).after(d); }
      if (buka) d.firstElementChild.innerHTML = `<p>${e(x)} saya pakai di:</p><ul>${bukti[x].kerja.map((n, u) => `<li style="--u:${u}"><button type="button" data-kerja="${n}"><b>${e(tahunMulai(cv.pengalaman[n]))}</b><span>${e(cv.pengalaman[n].posisi)}<small>${e(cv.pengalaman[n].tempat.split(',')[0])}</small></span></button></li>`).join('')}${bukti[x].proyek.map((n, u) => `<li style="--u:${u + bukti[x].kerja.length}"><button type="button" data-proyek="${n}"><b class="pr">Proyek</b><span>${e(semuaProyek[n].nama)}</span></button></li>`).join('')}</ul>`;
    });
    ahli.saatGanti?.(ahli.kini);
  } };
  document.querySelectorAll('.dipakai').forEach(d => d.inert = true);
  $('isiKeahlian').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.kerja) return keKartu(kerja[b.dataset.kerja], true);
    if (b.dataset.proyek) return keKartu(document.querySelectorAll('.kartu,.lain')[b.dataset.proyek], true);
    ahli.pilih(b.parentElement.dataset.x);
  });
  const sekolah = [...document.querySelectorAll('.sekolah')];
  window.CVSekolah = { kini: 0, kartu: sekolah, lanjut: () => keKartu(sekolah[(window.CVSekolah.kini + 1) % sekolah.length]) };
  const baca = () => {
    let sd = Infinity, si = 0; sekolah.forEach((k, i) => { const r = k.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - innerHeight * .5); if (d < sd) { sd = d; si = i; } if (r.top < innerHeight * .7) k.classList.add('tampil'); });
    window.CVSekolah.kini = si; sekolah.forEach((k, i) => k.classList.toggle('dibaca', i === si));
    const t = innerHeight * .5; let kini = -1, dekat = innerHeight * .45;
    kerja.forEach((k, i) => { const r = k.getBoundingClientRect(), d = r.top > t ? r.top - t : r.bottom < t ? t - r.bottom : 0; if (d < dekat) { dekat = d; kini = i; } });
    window.CVKerja.kini = kini;
    // kartu dicap setelah berdiri tegak dan bagian atasnya terlihat
    if (!calm) kerja.forEach((k, i) => {
      const r = k.getBoundingClientRect(); if (window.CVKerja.dicap[i] || r.top > innerHeight * .6 || r.bottom < 60) return;
      window.CVKerja.dicap[i] = true; k.classList.add('dicap');
      setTimeout(() => k.animate([0, 7, -4, 2, 0].map((y, n) => ({ translate: `${n % 2 ? -3 : 2}px ${y}px`, rotate: `${[0, .7, -.5, .2, 0][n]}deg` })), { duration: 300 }), 270);
    });
  };
  addEventListener('scroll', baca, { passive: true }); addEventListener('resize', baca); window.CVMulai.then(baca);

  // Angka utama menghitung naik sekali
  if (!calm) document.querySelectorAll('.nilai').forEach(el => {
    const teks = el.textContent, m = teks.match(/^\D*(\d+)(?![.,]?\d)/); if (!m) return;
    const akhir = +m[1]; let t0 = 0;
    const naik = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1100));
      el.textContent = p < 1 ? teks.replace(m[1], Math.round(akhir * p * (2 - p))) : teks;
      if (p < 1) requestAnimationFrame(naik);
    };
    window.CVMulai.then(() => { t0 = performance.now() + 500; requestAnimationFrame(naik); });
  });

  // Posisi cerita: 0 = hero, 1 = pengalaman, dst. Pecahan berarti sedang berpindah.
  const babak = [...document.querySelectorAll('.babak')], menu = [...document.querySelectorAll('nav a')];
  const sapu = $('sapu'), ink = $('sapuInk'); let aktif = 0;
  window.CVPosisi = () => {
    const vh = innerHeight, c = vh * .55, tops = babak.map(b => b.getBoundingClientRect().top);
    let i = tops.findLastIndex(t => t <= c); if (i < 0) i = 0;
    const sisa = i + 1 < tops.length ? tops[i + 1] - c : Infinity;
    const f = Math.min(1, Math.max(0, 1 - sisa / (vh * .45)));
    return i + f * f * (3 - 2 * f);
  };
  // Mode malam beranda: dinyalakan dari lampu meja di scene.js. Warnanya memancar dari lampu.
  const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  // bintang di belakang tulisan dibuat redup; bintang terang hanya di sisi kanan laptop
  const siang = babak[0].dataset.c, MALAM = () => [ // di HP bulannya di bawah tombol, karena pojok atas dipakai kartu ID
    svg('<svg xmlns="http://www.w3.org/2000/svg" width="520" height="300"><g fill="#fff"><path d="M60 40l5 14 14 5-14 5-5 14-5-14-14-5 14-5zM420 200l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M250 20l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM486 90l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#ffc900"/></g></svg>') + ' no-repeat right 1vw top 60px/' + (innerWidth > 820 ? '38vw' : '0') + ' auto',
    svg('<svg xmlns="http://www.w3.org/2000/svg" width="130" height="130" viewBox="-6 -6 112 112"><path d="M62 4A48 48 0 1 0 96 70 40 40 0 0 1 62 4Z" fill="#ffc900" stroke="#111" stroke-width="6" stroke-linejoin="round"/></svg>') + ` no-repeat right 5vw top ${innerWidth > 820 ? 86 : document.querySelector('.aksi').getBoundingClientRect().bottom + scrollY + 14}px/clamp(64px,8vw,120px) auto`,
    svg('<svg xmlns="http://www.w3.org/2000/svg" width="460" height="380"><g fill="#4d5ac4"><path d="M70 40l5 14 14 5-14 5-5 14-5-14-14-5 14-5zM330 90l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM210 250l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M415 300l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/><circle cx="160" cy="130" r="3"/><circle cx="260" cy="30" r="3"/><circle cx="420" cy="180" r="3"/><circle cx="40" cy="220" r="3"/><circle cx="110" cy="330" r="3"/><circle cx="320" cy="210" r="3"/></g></svg>'),
    '#1b2370'].join(',');
  let malam = false;
  const rupaMalam = () => document.body.classList.toggle('malam', malam && aktif === 0);
  const sapukan = pusat => {
    if (calm) return;
    const bingkai = [{ clipPath: `circle(0 at ${pusat})` }, { clipPath: `circle(150% at ${pusat})` }];
    for (const [el, delay] of [[ink, 0], [sapu, 90]]) { el.getAnimations().forEach(a => a.cancel()); el.animate(bingkai, { duration: 750, delay, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'backwards' }); }
  };
  window.CVLampu = (x, y) => {
    const lama = babak[0].dataset.c; malam = !malam; babak[0].dataset.c = malam ? MALAM() : siang;
    if (aktif === 0) { document.body.style.background = lama; sapu.style.background = babak[0].dataset.c; ink.style.background = '#111'; sapukan(`${x}px ${y}px`); }
    rupaMalam(); return malam;
  };
  const ganti = () => {
    const i = Math.round(window.CVPosisi()); if (i === aktif) return;
    document.body.style.background = babak[aktif].dataset.c;
    aktif = i; sapu.style.background = babak[i].dataset.c; ink.style.background = '#111';
    menu.forEach((a, k) => a.classList.toggle('on', k === i - 1)); rupaMalam();
    sapukan(innerWidth > 820 ? (i % 2 ? '27% 50%' : '73% 50%') : '50% 28%');
  };
  // Menu bawah sembunyi saat pengunjung menggulir ke bawah dan muncul lagi saat ke atas.
  // Gulir yang berasal dari klik (menu, remote, robot) tidak menyembunyikannya. Di awal dan akhir halaman menunya selalu ada.
  let yLalu = scrollY, jarak = 0, dariKlik = false, diamnya = 0;
  const sembunyi = v => { jarak = 0; document.body.classList.toggle('sembunyi', v); };
  const lepasKlik = () => { dariKlik = false; };
  document.addEventListener('click', () => { dariKlik = true; clearTimeout(diamnya); diamnya = setTimeout(lepasKlik, 400); }, true);
  for (const j of ['wheel', 'touchmove']) addEventListener(j, lepasKlik, { passive: true });
  addEventListener('scroll', () => {
    const akhir = document.documentElement.scrollHeight - innerHeight, y = Math.min(akhir, Math.max(0, scrollY)), d = y - yLalu; yLalu = y;
    if (dariKlik) { clearTimeout(diamnya); diamnya = setTimeout(lepasKlik, 200); return sembunyi(false); }
    if (y < 40 || y > akhir - 40) return sembunyi(false);
    if (d * jarak < 0) jarak = 0; jarak += d;
    if (jarak > 30) sembunyi(true); else if (jarak < -14) sembunyi(false);
  }, { passive: true });
  addEventListener('scroll', ganti, { passive: true }); addEventListener('resize', ganti); ganti();
}
