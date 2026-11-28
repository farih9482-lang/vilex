# VilexSMP Store
Java menggunakan play.vilexsmp.xyz. Bedrock menggunakan alamat yang sama dan port 19330. Harga serta produk dikonfigurasi di store.js. Deploy ulang setelah mengubah harga. Pemain memesan lewat keranjang lalu memberikan kode kepada staf dalam game. Pembayaran dan pemberian item diproses manual. Pesanan disimpan di SQLite Durable Object STORE.

## Dari GitHub ke Cloudflare
1. Ekstrak arsip dan unggah isi proyek ke root repo GitHub, termasuk folder .github. Pastikan wrangler.jsonc berada di root.
2. Di Cloudflare Workers & Pages buat Worker dari repositori GitHub tersebut. Pilih branch main (atau branch produksi sendiri), direktori root, nama Worker vilexsmp-store. Gunakan Node 24. Build command: npm test. Deploy command: npm run deploy.
3. Deploy. Konfigurasi Wrangler membuat binding STORE dan migrasi SQLite Durable Object. Tidak perlu database ID.
4. Buka URL Worker, tambahkan produk ke keranjang, masukkan nama pemain dan simpan kode pesanan.
## Pengujian
Gunakan Node 24. Jalankan npm test untuk menjalankan tes API, katalog dan penghapusan rute pengelolaan. Jalankan npm run dev untuk mencoba Worker lokal. Untuk demo React lokal, jalankan npm run preview lalu buka http://localhost:4173/toko. Bundle hasil build disertakan. Pesanan demo disimpan di memori sampai proses berhenti. UI ada di src/App.jsx dan src/style.css. Setelah mengedit UI, jalankan npm ci dan npm run build.
