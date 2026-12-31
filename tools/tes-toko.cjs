// Tes sebelum fitur dari induk dipasang: sintaks, tes coba-foto, dan toko benar-benar tampil dengan produknya. Butuh playwright-core dan Chrome (CHROME = letaknya).
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync, spawn } = require('child_process'), { chromium } = require('playwright-core');
process.chdir(path.join(__dirname, '..'));
(async () => {
    const coba = fs.readdirSync('coba-foto').map(f => 'coba-foto/' + f), cek = path.join(os.tmpdir(), 'cek.mjs');
    for (const f of ['script.js', 'firebase.js', 'gerak.js', 'ukuran.js', ...coba.filter(f => f.endsWith('.js'))]) { fs.copyFileSync(f, cek); try { execFileSync('node', ['--check', cek], { stdio: 'pipe' }); } catch (e) { throw new Error(`Salah tulis di ${f}\n${e.stderr}`); } }
    for (const f of coba.filter(f => f.endsWith('.test.mjs'))) execFileSync('node', [f], { stdio: 'inherit' });
    const server = spawn('python3', ['-m', 'http.server', '8931'], { stdio: 'ignore' }), b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' });
    try {
        await new Promise(ok => setTimeout(ok, 1000));
        const p = await b.newPage({ viewport: { width: 390, height: 844 } }), galat = []; p.on('pageerror', e => galat.push(e.message));
        await p.goto('http://localhost:8931/', { waitUntil: 'domcontentloaded' });
        const tampil = await p.waitForSelector('#home .card-media', { timeout: 40000 }).catch(() => null); await p.waitForTimeout(2000);
        if (galat.length) throw new Error('Galat di halaman: ' + galat.join(' | ')); if (!tampil) throw new Error('Produk tidak muncul di beranda');
        console.log('Toko tampil.');
    } finally { await b.close(); server.kill(); }
})().catch(e => { console.log(e.message); process.exit(1); });
