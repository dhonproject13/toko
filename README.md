# Toko Geometrika

Isi folder ini:

- `index.html`  : halaman toko untuk pembeli (buka lewat link)
- `admin.html`  : dashboard tim untuk pesanan & stok (buka lewat link, di HP)
- `catalog.js`  : daftar produk, harga, diskon, status. Satu-satunya file yang perlu diedit untuk produk
- `storage.js`  : penyimpanan stok & pesanan di browser admin
- `img/`        : foto produk. Nama file harus sama dengan yang tertulis di `catalog.js`

## Cara upload ke GitHub Pages

1. Buat akun di github.com (gratis), lalu buat repository baru, misalnya `toko`. Pilih **Public**.
2. Klik **Add file > Upload files**, lalu seret semua isi folder ini (termasuk folder `img/`). Klik **Commit changes**.
3. Buka **Settings > Pages**. Di bagian Source pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Link toko: `https://NAMAMU.github.io/toko/`
5. Link admin: `https://NAMAMU.github.io/toko/admin.html` (buka di HP).

## Mengubah harga, status, atau produk

Buka `catalog.js` di GitHub, klik ikon pensil (Edit), ubah angkanya, lalu **Commit changes**. Perubahan tayang dalam beberapa menit.

- Harga: ubah `price`
- Diskon: ubah `disc` (0 = tanpa diskon)
- Status: `ready`, `preorder`, `sold_out`, atau `soon`

## Alur pesanan

1. Pembeli memilih produk di `index.html`, lalu klik **Pesan via WhatsApp**.
2. Pesan berisi detail pesanan terkirim ke WhatsApp toko.
3. Admin membuka `admin.html`, pilih **Tambah dari WA**, salin seluruh pesan, lalu tempel dan simpan.
4. Di tab **Pesanan**, admin mengubah status (Menunggu → Lunas → Dikirim → Selesai). Stok otomatis terpotong saat status Lunas.

## Catatan

- Stok dan pesanan tersimpan di browser HP admin. Kalau pakai dua HP admin, gunakan **Data > Export** di satu HP lalu **Import** di HP lainnya.
- Pembeli tidak melihat jumlah stok secara langsung, karena data stok hanya ada di HP admin. Admin mengecek stok saat mengonfirmasi pesanan.
