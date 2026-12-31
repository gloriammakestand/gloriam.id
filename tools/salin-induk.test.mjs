// node tools/salin-induk.test.mjs. Dua toko tiruan di folder sementara, tanpa jaringan.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { hitamPutih } from './salin-induk.mjs';
const alat = fileURLToPath(new URL('salin-induk.mjs', import.meta.url)), d = fs.mkdtempSync(path.join(os.tmpdir(), 'salin-')), F = path.join(d, 'f'), G = path.join(d, 'g');
const git = (di, ...a) => execFileSync('git', ['-C', di, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a]).toString().trim();
const tulis = (di, o) => { for (const [f, s] of Object.entries(o)) { fs.mkdirSync(path.dirname(path.join(di, f)), { recursive: true }); fs.writeFileSync(path.join(di, f), s); } };
const simpan = (di, pesan, o) => { tulis(di, o); git(di, 'add', '-A'); git(di, 'commit', '-qm', pesan); return git(di, 'rev-parse', 'HEAD'); };
const baca = f => fs.readFileSync(path.join(G, f), 'utf8'), salin = () => { const r = spawnSync('node', [alat, F], { cwd: G, encoding: 'utf8', env: { ...process.env, LAPORAN: path.join(d, 'lapor') } }); assert.ok(r.status === 0 || r.status === 2, r.stderr); return r.status; };
const js = (nama, b = '') => `const TOKO = '${nama}';\nconst a = 1;\nconst b = 2;\nconst c = 3;\nimport('./coba-foto/x.js?v=${nama === 'Gloriam' ? 'g2' : 5}');\n${b}`;
try {
    for (const x of [F, G]) { fs.mkdirSync(x); git(x, 'init', '-q'); }
    const awal = simpan(F, 'awal', { 'script.js': js('FvcktheRules'), 'coba-foto/x.js': 'x1\n', 'index.html': '<script src="/script.js?v=100">\n', 'admin.js': 'a\n' });
    simpan(G, 'awal', { 'script.js': js('Gloriam'), 'coba-foto/x.js': 'x1\n', 'index.html': '<script src="/script.js?v=g2">\n', '.induk-frls': awal + '\n' });

    // fitur baru ikut, nama toko tetap, versi naik berantai, admin tidak ikut
    const c1 = simpan(F, 'fitur', { 'script.js': js('FvcktheRules', 'fitur();\n').replace('v=5', 'v=6'), 'coba-foto/x.js': 'x2\n', 'coba-foto/y.js': 'y\n', 'index.html': '<script src="/script.js?v=101">\n', 'admin.js': 'b\n' }), cap = c1.slice(0, 7);
    assert.equal(salin(), 0); assert.match(baca('script.js'), /'Gloriam'[^]*fitur\(\);/); assert.ok(baca('script.js').includes(`x.js?v=${cap}`)); assert.ok(baca('index.html').includes(`script.js?v=${cap}`));
    assert.equal(baca('coba-foto/x.js'), 'x2\n'); assert.equal(baca('coba-foto/y.js'), 'y\n'); assert.ok(!fs.existsSync(path.join(G, 'admin.js'))); assert.equal(baca('.induk-frls').trim(), c1);
    git(G, 'add', '-A'); git(G, 'commit', '-qm', 's'); assert.equal(salin(), 0); assert.equal(git(G, 'status', '--porcelain'), '');

    // [khusus frls] dilewati
    simpan(F, 'promo [khusus frls]', { 'coba-foto/y.js': 'promo\n' }); assert.equal(salin(), 0); assert.equal(baca('coba-foto/y.js'), 'y\n'); assert.equal(git(G, 'status', '--porcelain'), '');

    // yang aman sebelum masalah tetap masuk; identitas toko induk ditahan
    const c3 = simpan(F, 'aman', { 'coba-foto/x.js': 'x3\n' }); simpan(F, 'bocor', { 'coba-foto/z.js': 'fetch("https://fucktherules.my.id")\n' });
    assert.equal(salin(), 2); assert.equal(baca('coba-foto/x.js'), 'x3\n'); assert.ok(!fs.existsSync(path.join(G, 'coba-foto/z.js'))); assert.equal(baca('.induk-frls').trim(), c3);

    // bagian yang memang berbeda di kedua toko = bentrok, file tidak disentuh
    fs.writeFileSync(path.join(G, '.induk-frls'), git(F, 'rev-parse', 'HEAD')); const lama = baca('script.js');
    simpan(F, 'ganti nama', { 'script.js': js('Toko Baru', 'fitur();\n') }); assert.equal(salin(), 2); assert.equal(baca('script.js'), lama);

    // Gloriam hitam putih: gaya abu-abu ikut, gaya berwarna dijadikan abu-abu
    fs.writeFileSync(path.join(G, '.induk-frls'), git(F, 'rev-parse', 'HEAD'));
    simpan(F, 'abu', { 'coba-foto/w.css': 'a{color:#111;background:rgba(20, 20, 20, .5)}\n' }); assert.equal(salin(), 0); assert.ok(baca('coba-foto/w.css').includes('#111')); git(G, 'add', '-A'); git(G, 'commit', '-qm', 's');
    simpan(F, 'kuning', { 'coba-foto/w.css': 'a{color:#111;background:rgba(20, 20, 20, .5)}\nb{color:#ffd21f}\n' }); assert.equal(salin(), 0); assert.ok(baca('coba-foto/w.css').includes('b{color:#cbcbcb}'), baca('coba-foto/w.css'));
    git(G, 'add', '-A'); git(G, 'commit', '-qm', 's');   // baris yang sudah dihitamputihkan bisa diubah lagi
    simpan(F, 'kuning lagi', { 'coba-foto/w.css': 'a{color:#111;background:rgba(20, 20, 20, .5)}\nb{color:#ffd21f;border:1px solid rgba(255, 0, 0, .4)}\n' }); assert.equal(salin(), 0); assert.ok(baca('coba-foto/w.css').includes('b{color:#cbcbcb;border:1px solid rgba(76, 76, 76, .4)}'));
    assert.equal(hitamPutih('a.css', '#add:hover{background:url(#fade) red;fill:%23f008}'), '#add:hover{background:url(#fade) #4c4c4c;fill:%234c4c4c88}');
    assert.equal(hitamPutih('a.css', '  radial-gradient(circle, rgba(255, 0, 0, .2) 0),'), '  radial-gradient(circle, rgba(76, 76, 76, .2) 0),');
    assert.equal(hitamPutih('a.js', "const W = { merah: '#c82828' }; h = `<b style=\"color:#c82828\">`;"), "const W = { merah: '#c82828' }; h = `<b style=\"color:#585858\">`;");
    console.log('salin-induk: lulus');
} finally { fs.rmSync(d, { recursive: true, force: true }); }
