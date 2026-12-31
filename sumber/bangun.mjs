/* Membangun toko Gloriam dari kode toko utama (repo fcktherules, tema Default).
   Pakai:  node sumber/bangun.mjs /alamat/salinan/fcktherules
   Yang berbeda dari toko utama hanya: database, nama, logo, teks, kontak, dan warna (sumber/hitamputih.css).
   Setiap penggantian di bawah harus ketemu persis. Kalau toko utama berubah dan ada yang tidak ketemu, skrip berhenti dan bilang yang mana. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ASAL = process.argv[2], SUMBER = path.dirname(fileURLToPath(import.meta.url)), TUJUAN = path.dirname(SUMBER);
if (!ASAL || !fs.existsSync(path.join(ASAL, 'script.js'))) { console.error('Isi alamat salinan repo toko utama.'); process.exit(1); }
const V = '1';   // naikkan setiap kali membangun ulang untuk tayang
const isi = {};
const baca = f => isi[f] ??= fs.readFileSync(path.join(ASAL, f), 'utf8').replace(/\r\n/g, '\n');
function ganti(f, dari, ke, kali = 1) {
  const t = baca(f), n = t.split(dari).length - 1;
  if (n !== kali) throw new Error(`${f}: "${dari.slice(0, 70)}" ketemu ${n}x, harusnya ${kali}x`);
  isi[f] = t.split(dari).join(ke);
}
function potong(f, awal, akhir, ke = '', ikutAkhir = false) {   // buang dari teks awal sampai sebelum (atau termasuk) teks akhir
  const t = baca(f), a = t.indexOf(awal), b = t.indexOf(akhir, a + awal.length);
  if (a < 0 || b < 0) throw new Error(`${f}: potongan "${awal.slice(0, 60)}" tidak ketemu`);
  isi[f] = t.slice(0, a) + ke + t.slice(ikutAkhir ? b + akhir.length : b);
}

const JUDUL = 'Gloriam | Make a Stand with Pride';
const DESK = 'Soccer culture, street attitude. Gloriam is built for those who carry football into everyday life. Make a stand with pride.';
const DESK_OG = 'Where football meets the streets. Built for those who live the game beyond the pitch.';

/* ---------- firebase.js ---------- */
let f = 'firebase.js';
potong(f, 'const firebaseConfig = {', '};', `const firebaseConfig = {
    apiKey: "AIzaSyBkssGDiofEbjyrl2ODOIak9qnFGbQTJBE",
    authDomain: "gloriam-store.firebaseapp.com",
    projectId: "gloriam-store",
    storageBucket: "gloriam-store.firebasestorage.app",
    messagingSenderId: "170877114918",
    appId: "1:170877114918:web:561cc1a634a83a937c24e7"
`);
ganti(f, "'fvckAdminApp'", "'gloriamAdmin'");
potong(f, '// ── JOURNAL APP', '// Cloudinary config');
ganti(f, "    journalShadowSignIn(email, password).catch(() => {});   // sambungkan ke akun Journal (tidak menghalangi login toko)\n", '');
ganti(f, "    await journalShadowSignIn(email, password);   // sambungkan ke akun Journal (tidak pernah gagal keras)\n", '');
ganti(f, "    try { await signOut(journalAuth); } catch {}\n", '');
potong(f, '    try {   // coba sambungkan ke akun Journal', '    return cred.user;');
ganti(f, 'CLOUD  = "dfbxrouwf"', 'CLOUD  = "dekjgqu7q"');
ganti(f, '"underline-bukti"', '"gloriam-bukti"'); ganti(f, '"underline-produk"', '"gloriam-produk"'); ganti(f, '"underline-galeri"', '"gloriam-galeri"');
ganti(f, 'CLOUD = "dfbxrouwf"', 'CLOUD = "dpkmdjfbt"', 2);
// Semua ID order toko ini berawalan GLRM. Server pembayaran memakai awalan itu untuk tahu order ini milik toko mana.
ganti(f, "return (bersihkanPrefix(prefix) || 'FVCK') + '-' + randStr(6);", "return 'GLRM-' + randStr(6);");

ganti(f, 'fallback FVCK', 'selalu GLRM');

/* ---------- script.js ---------- */
f = 'script.js';
ganti(f, "    berita: '/berita',\n    diskusi: '/diskusi',\n", '');
ganti(f, "    'berita': 'berita',\n    'diskusi': 'diskusi',\n", '');
potong(f, 'const META = {', '\n};', `const META = {
    home: { title: '${JUDUL}', desc: '${DESK}' },
    katalog: { title: 'Katalog | Gloriam', desc: 'Koleksi lengkap Gloriam Store.' },
    preorder: { title: 'Pre Order | Gloriam', desc: 'Pre order produk terbaru Gloriam.' },
    arsip: { title: 'Arsip | Gloriam', desc: 'Koleksi arsip Gloriam Store.' },
    galeri: { title: 'Galeri | Gloriam', desc: 'Galeri foto Gloriam Store.' },
    tentang: { title: 'Tentang Kami | Gloriam', desc: '${DESK_OG}' },
    pantau: { title: 'Cek Pesanan | Gloriam', desc: 'Lihat status pesanan, lacak paket, dan lunasi sisa pembayaran dengan ID Order, email, atau nomor HP.' }`);
for (const k of ['keranjang', 'pilihan', 'bayar', 'form_single', 'form_cart', 'badan', 'ongkir']) ganti(f, `'ftr_${k}'`, `'glrm_${k}'`);
potong(f, "const SCRIPT_URL = '", ';', "const SCRIPT_URL = ''");   // toko utama juga mengirim salinan ke Apps Script; Gloriam belum punya
ganti(f, 'fetch(SCRIPT_URL, {', 'if (SCRIPT_URL) fetch(SCRIPT_URL, {', 2);
potong(f, '        // Berita & diskusi Journal', '        listenBannerText(');
ganti(f, 'alt="Galeri FvcktheRules"', 'alt="Galeri Gloriam"');
potong(f, '<img src="https://res.cloudinary.com/dfbxrouwf/', '>', '<img src="/logo-gloriam.webp" width="900" height="306" alt="Gloriam" class="foot-logo"');
ganti(f, '<div class="footer-slogan">BORN TO DISOBEY</div>', '<div class="footer-slogan">MAKE STAND WITH PRIDE</div>');
ganti(f, 'https://www.instagram.com/fucktherules.exe?igsi=cDYyZDRnenR3MTY0', 'https://www.instagram.com/gloriam____');
ganti(f, 'https://shopee.co.id/fvcktherules__', 'https://shopee.co.id/gloriam__');
ganti(f, 'fvcktherules3404@gmail.com', 'gloriammakestand@gmail.com', 2);
ganti(f, 'https://whatsapp.com/channel/0029VbD2hZqEKyZQXCFpkD2p', 'https://whatsapp.com/channel/0029Vb7jjbj8vd1GK8ZiTz0y');
potong(f, '                    <nav aria-label="Journal">', '</nav>\n', '', true);
ganti(f, '© 2026 FVCKTHERULES. All rights reserved.', '© 2026 Gloriam Store. All rights reserved.');
potong(f, '            <a class="foot-powered"', '</a>\n', '', true);
ganti(f, "'galeri', 'berita', 'diskusi'].forEach", "'galeri'].forEach");
ganti(f, "'tentang', 'berita', 'diskusi', 'pantau']", "'tentang', 'pantau']");
ganti(f, 'Tandai menu aktif (masthead + drawer) dan kabari modul Journal', 'Tandai menu aktif (masthead + drawer)');
ganti(f, "    if (window.journalPageShown) window.journalPageShown(id);\n", '');
potong(f, '// ── EASTER EGG', '// ── EXPORT KE WINDOW');

/* ---------- index.html ---------- */
f = 'index.html';
ganti(f, '<title>FvcktheRules | Soccer Culture. Street Attitude. Born to Disobey.</title>', `<title>${JUDUL}</title>`);
potong(f, '<script type="application/ld+json">', '</script>', `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type": "WebSite", "@id": "https://gloriam.id/#website", "name": "Gloriam", "alternateName": ["Gloriam Store", "Gloriam Indonesia"], "url": "https://gloriam.id/", "inLanguage": "id"},
    {"@type": "Organization", "@id": "https://gloriam.id/#org", "name": "Gloriam", "slogan": "Make Stand With Pride", "foundingDate": "2024", "url": "https://gloriam.id/", "email": "gloriammakestand@gmail.com", "logo": "https://gloriam.id/icon-512.png", "sameAs": ["https://www.instagram.com/gloriam____", "https://shopee.co.id/gloriam__"]}
  ]
}
`);
potong(f, '    <meta name="description"', '    <meta name="theme-color"', `    <meta name="description" content="${DESK}">
    <meta name="keywords" content="gloriam, gloriam store, football streetwear, soccer culture, kaos bola, football fashion, streetwear indonesia">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="https://gloriam.id/">
    <meta name="author" content="Gloriam">

    <link rel="icon" type="image/png" href="/favicon.png">
    <link rel="apple-touch-icon" href="/icon-192.png">

    <meta property="og:title" content="${JUDUL}">
    <meta property="og:description" content="${DESK_OG}">
    <meta property="og:image" content="https://gloriam.id/og-default.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="1200">
    <meta property="og:image:alt" content="Gloriam">
    <meta property="og:url" content="https://gloriam.id/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Gloriam">
    <meta property="og:locale" content="id_ID">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${JUDUL}">
    <meta name="twitter:description" content="${DESK_OG}">
    <meta name="twitter:image" content="https://gloriam.id/og-default.jpg">

`);
ganti(f, '<meta name="theme-color" content="#111111">', '<meta name="theme-color" content="#ffffff">');
potong(f, '    <!-- Tema web (Default', '</script>\n', '', true);
ganti(f, 'family=Inter:wght@400;500;600;700&family=Gaegu:wght@400;700&display=swap', 'family=Inter:wght@400;500;600;700;800;900&display=swap');
potong(f, '    <link rel="stylesheet" href="/style.css', '\n', `    <link rel="stylesheet" href="/style.css?v=g${V}">\n    <link rel="stylesheet" href="/hitamputih.css?v=g${V}">`);
ganti(f, '    <!-- akhir gaya bawaan -->\n', '');
ganti(f, 'data-site="web"', 'data-site="gloriam"');
ganti(f, 'FvcktheRules — Soccer culture. Street attitude. Born to Disobey. Aktifkan', 'Gloriam. Make a stand with pride. Aktifkan');
ganti(f, 'aria-label="FvcktheRules beranda">FVCKTHERULES<i>STORE</i>', 'aria-label="Gloriam beranda"><img src="/logo-gloriam.webp" width="900" height="306" alt="Gloriam"><i>STORE</i>');
ganti(f, `        <a class="lain" href="/berita" data-nav="berita" onclick="return navLink(event,'berita')">Berita</a>\n        <a class="lain" href="/diskusi" data-nav="diskusi" onclick="return navLink(event,'diskusi')">Diskusi</a>\n`, '');
ganti(f, '<img src="/logo-menu.webp" width="570" height="91" alt="FvcktheRules">', '<img src="/logo-gloriam.webp" width="900" height="306" alt="Gloriam">');
potong(f, '    <p class="dgroup">Journal</p>', '    <p class="dgroup">Info</p>');
potong(f, '    <img src="https://res.cloudinary.com/dfbxrouwf/', '>', '    <img src="/logo-gloriam.webp" width="900" height="306" alt="Logo Gloriam"');
ganti(f, '<h1 class="sr-only">FvcktheRules</h1>', '<h1 class="sr-only">Gloriam</h1>');
potong(f, '            <!-- Jurnal & Diskusi: hanya cuplikan', '        </section>\n    </main>\n    <div id="footer-home">');
ganti(f, 'Football. Streets. Born to Disobey.', 'Football. Streets. Make Stand With Pride.');
potong(f, '<article class="about">\n        <p class="eyebrow">Tentang kami</p>', '</article>', `<article class="about">
        <p class="eyebrow">Tentang kami</p>
        <h1 class="page-title">Gloriam</h1>
        <p class="lead">Soccer culture, street attitude.</p>
        <p>Gloriam is built for those who carry football into everyday life — not just as a game, but as an identity.</p>
        <p>Founded in 2024, Gloriam represents passion, loyalty, and pride. Every piece is designed to reflect the spirit of the streets and the energy of the game.</p>
        <p class="stack strong">We stand for those who live football beyond the pitch.</p>
        <p class="sign">GLORIAM<br>Make a stand with pride.</p>
    `);
potong(f, '<!-- ================= JOURNAL DI WEB UTAMA', '<!-- ================= KERANJANG');
ganti(f, 'FVCK-A82K91', 'GLRM-A82K91');
potong(f, '<tbody><tr data-ukuran="S">', '</tbody>', '<tbody>' + [['S', 47, 66], ['M', 50, 69], ['L', 53, 71], ['XL', 56, 74], ['XXL', 59, 77]].map(([u, l, p]) => `<tr data-ukuran="${u}"><th scope="row">${u}</th><td>${l}</td><td>${p}</td></tr>`).join(''));
ganti(f, 'Satu akun untuk toko dan Journal: auto-fill checkout, balas &amp; reaksi diskusi.', 'Masuk supaya alamat terisi otomatis dan pesananmu tersimpan.');
potong(f, '/script.js?v=', '"', `/script.js?v=g${V}`); potong(f, '/gerak.js?v=', '"', `/gerak.js?v=g${V}`);

/* ---------- sisanya ---------- */
f = 'style.css';
ganti(f, "content:'born to disobey'", "content:'make stand with pride'");
ganti(f, 'Fvck The Rules', 'Gloriam');
isi[f] = baca(f).replace(/^\/\*[^]*?\*\/\n/, '/* Gaya dasar toko, sama dengan toko utama. Warna Gloriam ada di hitamputih.css */\n');
potong('sw.js', "const CACHE_NAME = '", ';', `const CACHE_NAME = 'gloriam-toko-v${V}'`);
potong('sw.js', 'const ASSETS = [', '];', "const ASSETS = [\n  'index.html',\n  'style.css',\n  'hitamputih.css',\n  'script.js',\n  'firebase.js',\n  'manifest.json'\n");
const mf = JSON.parse(baca('manifest.json'));
Object.assign(mf, { name: 'Gloriam', short_name: 'Gloriam', description: 'Make a stand with pride.', background_color: '#000000', theme_color: '#ffffff', categories: ['shopping', 'sports'] });
isi['manifest.json'] = JSON.stringify(mf, null, 2) + '\n';
isi['robots.txt'] = 'User-agent: *\nAllow: /\nDisallow: /lama/\nDisallow: /sumber/\nSitemap: https://gloriam.id/sitemap.xml\n';
isi['sitemap.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [['', 'daily', '1.0'], ['katalog', 'weekly', '0.8'], ['preorder', 'weekly', '0.8'], ['arsip', 'weekly', '0.6'], ['galeri', 'weekly', '0.8'], ['tentang', 'weekly', '0.8']]
    .map(([u, c, p]) => `    <url><loc>https://gloriam.id/${u}</loc><changefreq>${c}</changefreq><priority>${p}</priority></url>\n`).join('') + '</urlset>\n';
ganti('ftr-track.js', 'cookie milik sendiri di fucktherules.my.id', 'cookie milik sendiri');

f = 'tools/pratinjau-produk.mjs';
ganti(f, "'fvcktherules-store'", "'gloriam-store'");
potong(f, "const API_KEY = '", "'", "const API_KEY = 'AIzaSyBkssGDiofEbjyrl2ODOIak9qnFGbQTJBE");
ganti(f, "'berita', 'diskusi', 'tools', 'assets'", "'berita', 'diskusi', 'tools', 'assets', 'lama', 'sumber', 'coba-foto'");
ganti(f, "const DESKRIPSI = 'Fuck the Rules'", "const DESKRIPSI = 'Make a stand with pride'");
ganti(f, '= "Fuck the Rules" (sama', '= DESKRIPSI (sama');
isi[f] = baca(f).replaceAll('https://fucktherules.my.id/sweet-chaos', 'https://gloriam.id/imortal-terrace').replaceAll('fucktherules.my.id', 'gloriam.id').replaceAll('| FvcktheRules', '| Gloriam');
f = '.github/workflows/pratinjau-produk.yml';
potong(f, '      - name: Buat katalog Meta', '      - name: Simpan jika');
ganti(f, "      - 'tools/katalog-meta*.mjs'\n", '');

for (const x of ['gerak.js', 'ukuran.js', 'ukuran.css', 'payment-config.js', 'coba-foto/coba-foto.js']) baca(x);
isi['coba-foto/coba-foto.js'] = isi['coba-foto/coba-foto.js'].replaceAll('ftr_coba', 'glrm_coba');
isi['hitamputih.css'] = fs.readFileSync(path.join(SUMBER, 'hitamputih.css'), 'utf8');
isi['404.html'] = isi['index.html'].replace('<script defer src="ftr-track.js" data-site="gloriam"></script>', '');
isi['404.html'] = isi['404.html'].replace('</head>', '<script defer src="/ftr-track.js" data-site="gloriam"></script></head>');

/* ---------- pastikan tidak ada sisa toko utama ---------- */
const BOLEH = [/https:\/\/fvck-(pay|coba-foto)\.[a-z.]+/g, /"fvck-pay"/g, /https:\/\/fvck-pay\.namakamu/g, /city-fucktherules/g, /fucktherules\\\.my\\\.id/g, /domain=\.fucktherules\.my\.id/g];
let sisa = 0;
for (const [n, t] of Object.entries(isi)) t.split('\n').forEach((b, i) => {
  let x = b; for (const r of BOLEH) x = x.replace(r, '');
  const m = /fvck|fuck|fckt|dfbxrouwf|disobey|underline-|382347904485|jurnal-/i.exec(x.replace(/text-decoration|underline-offset/g, ''));
  if (m) { sisa++; console.error(`${n}:${i + 1}: ${x.slice(Math.max(0, m.index - 60), m.index + 60)}`); }
});
if (sisa) { console.error(`Masih ada ${sisa} sisa nama toko utama. Tidak ada yang ditulis.`); process.exit(1); }

for (const [n, t] of Object.entries(isi)) { const p = path.join(TUJUAN, n); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); }
for (const n of ['lenis.min.js', 'wilayah.json', 'tekel.svg', 'coba-foto/coba-foto.css', 'coba-foto/gabung.js', 'coba-foto/hitung.js', 'coba-foto/pilih-kaos.js', 'coba-foto/sablon.js']) fs.copyFileSync(path.join(ASAL, n), path.join(TUJUAN, n));
for (const n of fs.readdirSync(path.join(SUMBER, 'berkas'))) fs.copyFileSync(path.join(SUMBER, 'berkas', n), path.join(TUJUAN, n));
console.log(`Selesai: ${Object.keys(isi).length} berkas ditulis.`);
