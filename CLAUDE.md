# Cadangan web FvcktheRules lama

FvcktheRules sudah digabung ke Gloriam. Web yang dipakai pembeli sekarang adalah **gloriam.id**, kodenya di repo `diasadhityap-del/fcktherules`.
Repo ini hanya menyimpan web FvcktheRules lama secara utuh (commit `7871d8d` repo tersebut) dengan alamat fucktherules.my.id.

- Pengunjung fucktherules.my.id langsung dialihkan Cloudflare ke gloriam.id, jadi isi repo ini tidak terlihat.
- **Membuka lagi web lama:** Cloudflare > fucktherules.my.id > Rules > Redirect Rules > matikan aturan pengalihannya. Nyalakan lagi untuk kembali ke Gloriam.
- Web lama ini masih memakai database dan server bayar yang sama dengan gloriam.id, jadi pesanannya tetap masuk ke admin yang sama.
- **Web Gloriam hitam putih yang lama** ada di riwayat repo ini, commit `e124df5fd00348ae9e78a9ddbca2b51c302c4640`.
- Jangan menambah fitur di sini. Penyalin otomatis dari repo fcktherules sudah dihapus.
