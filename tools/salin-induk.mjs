/* Menyalin fitur baru dari web induk (FvcktheRules) ke sini. Dijalankan .github/workflows/salin-induk.yml.
   node tools/salin-induk.mjs <folder induk>. Kode keluar 0 = beres, 2 = ada yang harus dicek orang (alasannya di $LAPORAN).
   Yang digabung hanya PERUBAHAN sejak salinan terakhir (.induk-frls), commit demi commit, jadi nama, logo, link, dan warna Gloriam tetap.
   Commit induk yang pesannya memuat [khusus frls] dilewati. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const TANDA = '.induk-frls', TEKS = /\.(m?js|css|html|svg|json)$/;
const TOKO_LAIN = /fucktherules|fvck ?the ?rules|fvcktherules|dfbxrouwf|fvck-journal|born to disobey/i;   // identitas toko induk tidak boleh ikut
const ikut = f => (/^coba-foto\/[^/]+$/.test(f) || f === 'index.html' || f === 'wilayah.json' || f === 'tools/pratinjau-produk.mjs' || /^[^/]+\.(js|css|svg)$/.test(f))
    && !/^(admin|journal|sw\.js)/.test(f);

/* nomor versi (?v=) tiap toko berbeda; disamarkan saat digabung, lalu diisi lagi oleh isiVersi */
const VERSI = /([\w./-]+\.(?:js|css))\?v=[\w.]+/g;
const alamat = (dari, u) => u.startsWith('/') ? u.slice(1) : path.posix.join(path.posix.dirname(dari), u);
const samar = s => s.replace(VERSI, '$1?v=@');

export function gabung(kita, dasar, baru, f = '') {   // null = bentrok
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gabung-'));
    try {
        const ada = new Set(samar(kita).split('\n')), abu = s => samar(s).split('\n').map(b => ada.has(b) ? b : hitamPutih(f, b)).join('\n');   // dasar ikut diubah, supaya baris yang dulu sudah dihitamputihkan tetap dikenali
        [samar(kita), abu(dasar), abu(baru)].forEach((s, i) => fs.writeFileSync(path.join(d, String(i)), s));
        const r = spawnSync('git', ['merge-file', '-p', '0', '1', '2'], { cwd: d, encoding: 'utf8', maxBuffer: 1 << 28 });
        if (r.status < 0 || r.status > 127 || r.error) throw new Error(r.stderr || 'git merge-file gagal');
        return r.status ? null : r.stdout;
    } finally { fs.rmSync(d, { recursive: true, force: true }); }
}
const barisBaru = (lama, baru) => { const ada = new Set(samar(lama).split('\n')); return baru.split('\n').filter(b => !ada.has(b)); };
export const bocor = (lama, baru) => barisBaru(lama, baru).filter(b => TOKO_LAIN.test(b));
/* Gloriam hitam putih: warna dari var(--...) sudah diubah hitamputih.css, warna yang ditulis langsung di gaya baru dijadikan abu-abu yang terang gelapnya sama. */
const WARNA = /(?<!url\(["']?)(#|%23)([\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])|(rgba?\(\s*)(\d+)([\s,]+)(\d+)([\s,]+)(\d+)|(hsla?\(\s*[\d.]+(?:deg)?[\s,]+)([\d.]+)%|(?<![\w-])(red|crimson|tomato|orange|gold|yellow|lime|green|teal|cyan|blue|navy|purple|violet|magenta|pink|brown|maroon)(?![\w-])/gi;
const NAMA = { red: 76, crimson: 74, tomato: 152, orange: 173, gold: 203, yellow: 226, lime: 150, green: 75, teal: 90, cyan: 179, blue: 29, navy: 15, purple: 53, violet: 172, magenta: 105, pink: 202, brown: 73, maroon: 38 };
const angka = h => h.length < 6 ? [...h].map(x => parseInt(x + x, 16)) : h.match(/../g).map(x => parseInt(x, 16)), dua = v => v.toString(16).padStart(2, '0');
const terang = ([r, g, b]) => Math.max(r, g, b) - Math.min(r, g, b) > 4 ? Math.round(.299 * r + .587 * g + .114 * b) : null;
const kelabu = s => s.replace(WARNA, (m, pagar, h, rgb, r, k1, g, k2, b, hsl, jenuh, nama) => {
    if (nama) return '#' + dua(NAMA[nama.toLowerCase()]).repeat(3);
    if (hsl) return +jenuh > 10 ? hsl + '0%' : m;
    const v = h ? angka(h) : [+r, +g, +b], t = terang(v); if (t === null) return m;
    return h ? pagar + dua(t).repeat(3) + (v.length > 3 ? dua(v[3]) : '') : rgb + t + k1 + t + k2 + t;
});
/* hanya di nilai gaya (sesudah titik dua) dan style="...", jadi #id dan daftar warna produk tidak tersentuh */
const NILAI = /:[^;{}]*(?=[;}]|$)/g, sambungan = b => !/[:{]/.test(b) && b.includes('(');   // sambungan: lanjutan gradasi yang ditulis beberapa baris
export const hitamPutih = (f, b) => f.endsWith('.css') ? sambungan(b) ? kelabu(b) : b.replace(NILAI, kelabu) : /\.(js|html)$/.test(f) ? b.replace(/style="[^"]*"/g, kelabu) : b;
export const berwarna = (lama, baru) => barisBaru(lama, baru).filter(b => { const s = b.replace(NILAI, '').replace(/^[^{]*\{/, ''); return kelabu(s) !== s && !/^\s*[#.]/.test(s); });   // sisa yang tidak terbaca

/* isi: Map file -> teks bersamar, versi: Map alamat -> versi lama, ubah: Set file yang isinya berubah. File yang memuat file berubah ikut dinaikkan versinya. */
export function isiVersi(isi, versi, ubah, cap) {
    const naik = new Set(ubah);
    for (let n = -1; n !== naik.size;) { n = naik.size; for (const [f, s] of isi) for (const [, u] of s.matchAll(VERSI2)) if (naik.has(alamat(f, u))) naik.add(f); }
    const hasil = new Map();
    for (const [f, s] of isi) if (naik.has(f)) hasil.set(f, s.replace(VERSI2, (_, u) => { const a = alamat(f, u); return `${u}?v=${naik.has(a) ? cap : versi.get(a) || cap}`; }));
    return hasil;
}
const VERSI2 = /([\w./-]+\.(?:js|css))\?v=@/g;

function jalan(induk) {
    const git = (...a) => execFileSync('git', ['-C', induk, ...a], { maxBuffer: 1 << 28 }), baris = b => b.toString().split('\n').filter(Boolean);
    const punya = (c, f) => { try { return git('show', `${c}:${f}`); } catch { return null; } };
    const isi = new Map(), biner = new Map(), versi = new Map(), hapus = new Set(), ubah = new Set(), asal = f => fs.existsSync(f) ? fs.readFileSync(f) : null;
    for (const f of baris(execFileSync('git', ['ls-files']))) if (ikut(f) && TEKS.test(f)) { const s = fs.readFileSync(f, 'utf8'); for (const [m, u] of s.matchAll(VERSI)) versi.set(alamat(f, u), m.split('?v=')[1]); isi.set(f, samar(s)); }
    const mula = fs.readFileSync(TANDA, 'utf8').trim(), masalah = [], judul = []; let sampai = mula;
    git('merge-base', '--is-ancestor', mula, 'HEAD');

    for (const c of baris(git('rev-list', '--first-parent', '--reverse', `${mula}..HEAD`))) {
        const pesan = git('log', '-1', '--format=%B', c).toString();
        if (/\[khusus frls\]/i.test(pesan)) { sampai = c; continue; }
        const calon = new Map(), calonBiner = new Map(), buang = [];
        for (const f of baris(git('-c', 'core.quotePath=false', 'diff', '--name-only', '--no-renames', `${c}^1`, c)).filter(ikut)) {
            const a = punya(`${c}^1`, f), b = punya(c, f);
            if (!TEKS.test(f)) { const k = biner.get(f) || asal(f); if (!k ? !a : a && k.equals(a)) { if (b) calonBiner.set(f, b); else buang.push(f); } continue; }
            const kita = isi.get(f), A = a && a.toString(), B = b && b.toString();
            if (kita === undefined) { if (!A && B) calon.set(f, samar(B).split('\n').map(b => hitamPutih(f, b)).join('\n')); else continue; }   // file baru disalin; yang memang tidak dipakai di sini dilewati
            else if (B === null) { if (kita === samar(A)) buang.push(f); else masalah.push(`${f}: dihapus di FvcktheRules, tapi di Gloriam isinya berbeda`); continue; }
            else { const g = gabung(kita, A || '', B, f); if (g === null) { masalah.push(`${f}: bagian yang diubah memang berbeda di kedua toko`); continue; } if (g !== kita) calon.set(f, g); }
            if (f.endsWith('.css')) for (const b of berwarna(kita || '', calon.get(f) || '')) masalah.push(`${f}: Gloriam hitam putih, tapi warna di gaya baru ini tidak bisa diubah otomatis: ${b.trim().slice(0, 160)}`);
            for (const b of bocor(kita || '', calon.get(f) || '')) masalah.push(`${f}: baris baru menyebut FvcktheRules: ${b.trim().slice(0, 160)}`);
        }
        if (masalah.length) { masalah.unshift(`Berhenti di perubahan ${c.slice(0, 7)}: ${pesan.split('\n')[0]}`); break; }
        for (const [f, s] of calon) { isi.set(f, s); ubah.add(f); hapus.delete(f); } for (const [f, s] of calonBiner) biner.set(f, s); for (const f of buang) { isi.delete(f); ubah.delete(f); hapus.add(f); }
        if (calon.size || calonBiner.size || buang.length) judul.push(pesan.split('\n')[0]); sampai = c;
    }
    for (const [f, s] of isiVersi(isi, versi, ubah, sampai.slice(0, 7))) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); }
    for (const [f, b] of biner) fs.writeFileSync(f, b);
    for (const f of hapus) fs.rmSync(f, { force: true });
    if (judul.length) fs.writeFileSync(TANDA, sampai + '\n');
    if (process.env.PESAN) fs.writeFileSync(process.env.PESAN, `Dari FvcktheRules: ${judul.length === 1 ? judul[0] : judul.length + ' perubahan'}\n\n${judul.map(j => '- ' + j).join('\n')}\n`);
    if (process.env.LAPORAN && masalah.length) fs.writeFileSync(process.env.LAPORAN, masalah.join('\n') + '\n');
    console.log(judul.join('\n') || 'Tidak ada fitur baru.'); if (masalah.length) console.log(masalah.join('\n'));
    return masalah.length ? 2 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = jalan(path.resolve(process.argv[2]));
