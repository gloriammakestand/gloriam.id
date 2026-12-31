# Toko Gloriam

Toko ini dibangun dari toko FvcktheRules (sistemnya sama), database dan isinya milik Gloriam.

- `node sumber/bangun.mjs <folder toko FvcktheRules>` membangun ulang berkas di folder ini. Jangan ubah `script.js`, `style.css`, `index.html` langsung.
- Tampilan hitam putih: `sumber/hitamputih.css`.
- `sumber/firestore.rules`: ditempel di Firebase Console proyek `gloriam-store`.
- `sumber/Code.gs`: spreadsheet dan email pesanan (boleh menyusul). Alamat web app-nya diisi di `GLORIAM_GAS_URL` (`payment-worker/wrangler.toml`, repo toko FvcktheRules) dan `gas` di `web-toko.js` (repo admin); sandinya di secret Worker `GAS_SECRET_GLORIAM`.
- Pembayaran dan ongkir: server `payment-worker` di repo toko FvcktheRules, kode pesanan Gloriam selalu diawali `GLRM-`.
- Admin lama ada di `/lama/admin.html`.
