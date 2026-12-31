/* Gloriam: catat pesanan yang SUDAH dibayar ke spreadsheet dan kirim email konfirmasi.
   Pasang di spreadsheet Gloriam (Ekstensi > Apps Script), akun gloriammakestand@gmail.com.
   Setelan Proyek > Properti Skrip: isi SECRET (karangan sendiri, sama dengan GAS_SECRET_GLORIAM di server bayar).
   Isi juga BREVO_KEY (kunci API Brevo) supaya email dikirim lewat Brevo. Tanpa itu, atau kalau Brevo gagal, email lewat Gmail.
   Terapkan > Aplikasi web: jalankan sebagai Saya, akses Siapa saja. */
const TOKO = 'Gloriam', SITUS = 'https://gloriam.id', TAB = 'Pesanan web', PENGIRIM = 'gloriam@fucktherules.my.id';
const KOLOM = ['Waktu', 'ID Pemesanan', 'Status', 'Nama', 'WhatsApp', 'Email', 'Alamat', 'Produk', 'Tambahan', 'Warna', 'Ukuran', 'Harga kaos', 'Ongkir', 'Voucher', 'Total', 'Dibayar', 'Sisa', 'Metode'];
const rp = n => 'Rp' + Number(n || 0).toLocaleString('id-ID');
const aman = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sel = v => { const s = v == null ? '' : v; return typeof s === 'string' && /^[=+\-@]/.test(s) ? "'" + s : s; };   // cegah rumus dari isian pembeli
const jawab = t => ContentService.createTextOutput(t);

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return jawab('GAGAL: isi bukan JSON'); }
  const kunci = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!kunci || d.secret !== kunci) return jawab('GAGAL: kunci salah');
  if (d.event !== 'bayar' || !/^GLRM-/.test(d.kodePelunasan || '')) return jawab('GAGAL: bukan pesanan Gloriam');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { catat(d); } finally { lock.releaseLock(); }
  try { kirimEmail(d); } catch (x) { console.error(x); }   // email gagal tidak membatalkan catatan
  return jawab('OK');
}

function catat(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
  if (!sh.getLastRow()) { sh.appendRow(KOLOM); sh.setFrozenRows(1); }
  const baris = [new Date(), d.kodePelunasan, String(d.status || '').toUpperCase(), d.nama, "'" + (d.wa || ''), d.email, d.alamat, d.produk, d.tambahan, d.warna, d.size, d.hargaKaos, d.ongkir, d.voucherKode, d.totalAkhir, d.dibayar, d.sisa, d.metode].map(sel);
  const n = sh.getLastRow() - 1, ids = n > 0 ? sh.getRange(2, 2, n, 1).getValues().map(r => r[0]) : [], i = ids.indexOf(d.kodePelunasan);
  if (i < 0) sh.appendRow(baris);
  else sh.getRange(i + 2, 1, 1, baris.length).setValues([baris]);      // pelunasan memperbarui baris DP-nya
}

function kirimEmail(d) {
  if (!/^\S+@\S+\.\S+$/.test(d.email || '')) return;
  const dp = Number(d.sisa) > 0, isi = [['ID Pemesanan', d.kodePelunasan], ['Produk', d.produk], ['Warna', d.warna], ['Ukuran', d.size], ['Total', rp(d.totalAkhir)], ['Dibayar', rp(d.dibayar)]].concat(dp ? [['Sisa', rp(d.sisa)]] : []).filter(x => x[1]);
  kirim(d.email, (dp ? 'DP diterima ' : 'Pembayaran diterima ') + d.kodePelunasan + ' | ' + TOKO,
    'Hai ' + d.nama + ',\n\n' + isi.map(x => x[0] + ': ' + x[1]).join('\n') + '\n\nLacak pesanan: ' + SITUS + '/pantau', {
      name: TOKO, replyTo: Session.getEffectiveUser().getEmail(),
      htmlBody: '<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#111"><h2 style="background:#000;color:#fff;padding:18px;margin:0">GLORIAM</h2><p>Hai ' + aman(d.nama) + ', ' + (dp ? 'DP kamu sudah kami terima.' : 'pembayaran kamu sudah kami terima.') + '</p><table style="width:100%;border-collapse:collapse">' + isi.map(x => '<tr><td style="padding:8px 0;border-bottom:1px solid #ddd">' + x[0] + '</td><td style="padding:8px 0;border-bottom:1px solid #ddd;text-align:right"><b>' + aman(x[1]) + '</b></td></tr>').join('') + '</table><p><a href="' + SITUS + '/pantau" style="display:inline-block;background:#000;color:#fff;padding:12px 20px;text-decoration:none">Lacak pesanan</a></p></div>'
    });
}

function kirim(ke, judul, teks, o) {
  const kunci = PropertiesService.getScriptProperties().getProperty('BREVO_KEY');
  if (kunci) try {
    const r = UrlFetchApp.fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'post', contentType: 'application/json', headers: { 'api-key': kunci }, muteHttpExceptions: true,
      payload: JSON.stringify({ sender: { name: o.name, email: PENGIRIM }, to: [{ email: ke }], replyTo: { email: o.replyTo }, subject: judul, textContent: teks, htmlContent: o.htmlBody })
    });
    if (r.getResponseCode() < 300) return;
    console.error('Brevo ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  } catch (x) { console.error(x); }
  GmailApp.sendEmail(ke, judul, teks, o);
}

/* Jalankan sekali dari editor: memberi izin dan mengirim email contoh ke diri sendiri. */
function tesEmail() {
  kirimEmail({ email: Session.getEffectiveUser().getEmail(), nama: 'Tes', kodePelunasan: 'GLRM-TES', produk: 'Contoh', warna: 'Hitam', size: 'L', totalAkhir: 135000, dibayar: 135000, sisa: 0 });
}
