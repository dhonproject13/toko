/* ============================================================
   TOKO GEOMETRIKA — Katalog Produk
   ============================================================
   File ini adalah SATU-SATUNYA tempat data produk.
   Dipakai bersama oleh index.html (toko) dan admin.html (dashboard).

   CARA EDIT PRODUK:
   - Ubah harga      → ganti angka di `price`
   - Ubah diskon     → ganti angka di `disc` (0 = tanpa diskon)
   - Ubah status     → 'ready' | 'preorder' | 'sold_out' | 'soon'
   - Tambah produk   → copy satu blok { ... } lalu sesuaikan
   - Ganti foto      → taruh file di folder img/, tulis namanya di `img`

   Setelah edit, simpan file ini. Toko & dashboard langsung ikut berubah.
   ============================================================ */

const TOKO = {
  nama: 'Geometrika',
  waTujuan: '6281333835463',   // 62 + nomor tanpa 0 di depan
  tagline: 'Apparel | Gear | Stationery'
};

const CATS = [
  { id: 'all',        n: 'Semua' },
  { id: 'apparel',    n: 'Apparel' },
  { id: 'workwear',   n: 'Workwear Lapangan' },
  { id: 'tumbler',    n: 'Tumbler' },
  { id: 'aksesoris',  n: 'Alat Tulis & Aksesori' },
  { id: 'modul',      n: 'Modul & Materi Belajar' }
];

const UK = ['S', 'M', 'L', 'XL', 'XXL'];

const PRODUCTS = [
  /* ---------- APPAREL ---------- */
  { id:'kaos-gms01', cat:'apparel', code:'GMS-BIM 01', name:'T-Shirt',
    price:150000, disc:15, status:'sold_out', physical:true,
    img:'k-gms01.jpg',
    desc:'Infrastructure BIM Pathway, hitam, ilustrasi surveyor & drone.',
    axes:[{ n:'Ukuran', o:UK }] },

  { id:'kaos-gms02', cat:'apparel', code:'GMS-BIM 02', name:'T-Shirt',
    price:150000, disc:15, status:'sold_out', physical:true,
    img:'k-gms02.jpg',
    desc:'Geometry Geomatika, hitam, ilustrasi dua surveyor.',
    axes:[{ n:'Ukuran', o:UK }] },

  { id:'kaos-gms03', cat:'apparel', code:'GMS-BIM 03', name:'T-Shirt',
    price:150000, disc:15, status:'ready', physical:true,
    img:'k-gms03-biru.jpg',
    desc:'Jombang Geo-Spatial, collage alat ukur.',
    axes:[{ n:'Warna', o:['Biru','Putih'] }, { n:'Ukuran', o:UK }],
    vimg:{ 'Biru':'k-gms03-biru.jpg', 'Putih':'k-gms03-putih.jpg' } },

  { id:'kaos-gms04', cat:'apparel', code:'GMS-BIM 04', name:'T-Shirt',
    price:150000, disc:15, status:'ready', physical:true,
    img:'k-gms04.jpg',
    desc:'Topografi Geometrika Studio, hitam, print punggung.',
    axes:[{ n:'Ukuran', o:UK }] },

  /* ---------- WORKWEAR LAPANGAN ---------- */
  { id:'vest', cat:'workwear', code:'GMS-VST 01', name:'Vest Rompi',
    price:0, disc:0, status:'preorder', physical:true,
    img:'vest-navy.jpg',
    desc:'Rompi lapangan navy, scotchlite, logo bordir.',
    axes:[{ n:'Ukuran', o:UK }] },

  { id:'buckethat', cat:'workwear', code:'GMS-HAT 01', name:'Bucket Hat',
    price:190000, disc:20, status:'ready', physical:true,
    img:'buckethat-grey.jpg',
    desc:'Topi bucket, logo bordir.',
    axes:[{ n:'Warna', o:['Abu','Hijau'] }],
    vimg:{ 'Abu':'buckethat-grey.jpg', 'Hijau':'buckethat-green.jpg' } },

  { id:'workshirt', cat:'workwear', code:'GMS-WRK 01', name:'Workshirt Surveyor',
    price:0, disc:0, status:'preorder', physical:true,
    img:'workshirt.jpg', fit:'contain',
    desc:'Kemeja kerja lapangan navy-abu, print maskot di punggung.',
    axes:[{ n:'Ukuran', o:UK }] },

  /* ---------- TUMBLER — GRAFIR (Desain A: astronot helm, drone, satelit) ---------- */
  { id:'t-g01', cat:'tumbler', code:'GMS-TGR 01', name:'Tumbler Grafir - 01',
    price:125000, disc:10, status:'preorder', physical:true,
    img:'t-geo-Grafir (7).png',
    desc:'Desain A: astronot helm kuning, drone, satelit.',
    axes:[{ n:'Warna', o:['Merah'] }],
    vimg:{ 'Merah':'t-geo-Grafir (7).png' } },

  { id:'t-g02', cat:'tumbler', code:'GMS-TGR 02', name:'Tumbler Grafir - 02',
    price:125000, disc:10, status:'preorder', physical:true,
    img:'t-geo-Grafir (6).png',
    desc:'Desain A: astronot helm kuning, drone, satelit.',
    axes:[{ n:'Warna', o:['Biru'] }],
    vimg:{ 'Biru':'t-geo-Grafir (6).png' } },

  { id:'t-g03', cat:'tumbler', code:'GMS-TGR 03', name:'Tumbler Grafir - 03',
    price:125000, disc:10, status:'preorder', physical:true,
    img:'t-geo-Grafir (2).png',
    desc:'Desain A: astronot helm kuning, drone, satelit.',
    axes:[{ n:'Warna', o:['Hitam'] }],
    vimg:{ 'Hitam':'t-geo-Grafir (2).png' } },

  /* ---------- TUMBLER — PRINTING (Desain B: astronot surveyor di bulan) ---------- */
  { id:'t-p01', cat:'tumbler', code:'GMS-TPR 01', name:'Tumbler Printing - 01',
    price:125000, disc:10, status:'preorder', physical:true,
    img:'t-geo-Sablon (7).png',
    desc:'Desain B: astronot surveyor di bulan, total station.',
    axes:[{ n:'Warna', o:['Putih'] }],
    vimg:{ 'Putih':'t-geo-Sablon (7).png' } },

  { id:'t-p02', cat:'tumbler', code:'GMS-TPR 02', name:'Tumbler Printing - 02',
    price:125000, disc:10, status:'preorder', physical:true,
    img:'t-geo-Sablon (6).png',
    desc:'Desain B: astronot surveyor di bulan, total station.',
    axes:[{ n:'Warna', o:['Silver'] }],
    vimg:{ 'Silver':'t-geo-Sablon (6).png' } },

  /* ---------- ALAT TULIS & AKSESORI ---------- */
  { id:'buku', cat:'aksesoris', code:'GMS-BOK 01', name:'Buku Catatan',
    price:75000, disc:40, status:'ready', physical:true,
    img:'buku-navy.jpg',
    desc:'Agenda cover kulit navy, tali pena.',
    axes:[] },

  { id:'pena', cat:'aksesoris', code:'GMS-PEN 01', name:'Pena',
    price:22500, disc:40, status:'ready', physical:true,
    img:'pena.jpg',
    desc:'Pulpen logo, isi hitam.',
    axes:[{ n:'Warna', o:['Hitam','Putih'] }] },

  { id:'keychain-webbing', cat:'aksesoris', code:'GMS-KCW 01', name:'Keychain Webing',
    price:50000, disc:25, status:'ready', physical:true,
    img:'keychain-webbing.jpg',
    desc:'Gantungan kunci webbing + kaitan, biru.',
    axes:[] },

  { id:'keychain-tag', cat:'aksesoris', code:'GMS-KCT 01', name:'Keychain Tag',
    price:50000, disc:25, status:'ready', physical:true,
    img:'keychain-tag.jpg',
    desc:'Gantungan kunci tag logo.',
    axes:[{ n:'Warna', o:['Navy','Hitam','Putih'] }] },

  { id:'sticker-pack', cat:'aksesoris', code:'GMS-STK 01', name:'Sticker Pack',
    price:50000, disc:50, status:'ready', physical:true,
    img:'sticker-pack.jpg', fit:'contain',
    desc:'Kumpulan stiker logo, seal & maskot Geometrika.',
    axes:[] },

  /* ---------- MODUL & MATERI BELAJAR ---------- */
  { id:'modul-fisik', cat:'modul', code:'GMS-MDL 01', name:'Modul Civil 3D - Cetak',
    price:300000, disc:25, status:'ready', physical:true,
    img:'modul-cetak.jpg', fit:'contain',
    desc:'Buku cetak "Master Civil 3D", full colour. Dikirim via ekspedisi.',
    axes:[] },

  { id:'modul-ebook', cat:'modul', code:'GMS-MDL 02', name:'Modul Civil 3D - E-Book',
    price:300000, disc:10, status:'ready', physical:false,
    img:'modul-ebook.jpg', fit:'contain',
    desc:'PDF "Master Civil 3D". Link dikirim setelah transfer dikonfirmasi.',
    axes:[] },

  { id:'modul-next', cat:'modul', code:'GMS-MDL 03', name:'Modul BIM Selanjutnya',
    price:0, disc:0, status:'soon', physical:true,
    img:'modul-next.jpg',
    desc:'Modul BIM berikutnya sedang digarap.',
    axes:[] }
];

/* ============================================================
   HELPER — dipakai index.html & admin.html
   ============================================================ */

const STATUS_LABEL = {
  ready:    { t:'Ready',                     c:'ok'    },
  preorder: { t:'Pre-Order',                 c:'warn'  },
  sold_out: { t:'Sold Out',                  c:'coral' },
  soon:     { t:'On Progress — segera hadir', c:'warn'  }
};

const ORDER_LABEL = {
  menunggu: 'Menunggu transfer',
  lunas:    'Lunas',
  dikirim:  'Dikirim',
  selesai:  'Selesai'
};

/** Semua kombinasi varian sebuah produk. Produk tanpa varian → ['-'] */
function combos(p) {
  if (!p.axes || !p.axes.length) return ['-'];
  return p.axes.reduce(
    (acc, ax) => acc.flatMap(pre => ax.o.map(o => pre ? pre + ' / ' + o : o)),
    ['']
  );
}

const prod       = id => PRODUCTS.find(p => p.id === id);
const salePrice  = p  => p.price > 0 ? Math.round(p.price * (100 - (p.disc || 0)) / 100) : 0;
const canOrder   = p  => p.status === 'ready' || p.status === 'preorder';
const rp         = n  => 'Rp ' + new Intl.NumberFormat('id-ID').format(n);
const esc        = s  => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

/** Produk yang stoknya perlu dikelola (fisik + ready) */
const stockedProducts = () => PRODUCTS.filter(p => p.physical && p.status === 'ready');
