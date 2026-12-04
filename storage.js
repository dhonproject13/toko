/* ============================================================
   TOKO GEOMETRIKA — Lapisan Penyimpanan Data
   ============================================================
   File ini mengurus SEMUA baca-tulis data (stok & pesanan).

   Sekarang: data disimpan di browser (localStorage).
   Nanti   : kalau mau pindah ke server (Supabase/dll), CUKUP
             ganti isi file ini saja. index.html & admin.html
             tidak perlu diubah sama sekali.

   Semua fungsi dibuat async (pakai await) supaya nanti bisa
   langsung diganti dengan panggilan ke server tanpa ubah apa-apa.
   ============================================================ */

const DB_KEY = 'toko-geometrika-v1';

/* ---------- Bentuk data ----------
{
  stock:  { 'kaos-gms03': { 'Biru / M': 10, ... }, ... },
  orders: [ { code, at, status, cust:{...}, items:[...], total, deducted, physical }, ... ],
  seq:    12,                    // nomor urut pesanan
  updated:'2026-12-04T07:00:00Z'
}
----------------------------------- */

function emptyDB() {
  return { stock: {}, orders: [], seq: 1, updated: new Date().toISOString() };
}

function readRaw() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return emptyDB();
    const parsed = JSON.parse(raw);
    return Object.assign(emptyDB(), parsed);
  } catch (e) {
    console.warn('Gagal baca data, pakai data kosong:', e);
    return emptyDB();
  }
}

function writeRaw(db) {
  db.updated = new Date().toISOString();
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return true;
  } catch (e) {
    console.error('Gagal simpan data:', e);
    return false;
  }
}

/* ============================================================
   API PUBLIK — dipakai index.html & admin.html
   ============================================================ */

const Store = {

  /* ---------- STOK ---------- */

  /** Ambil seluruh stok: { pid: { variant: qty } } */
  async getStock() {
    return readRaw().stock;
  },

  /** Stok satu varian. Produk digital selalu dianggap tak terbatas. */
  async getQty(pid, variant) {
    const p = prod(pid);
    if (p && !p.physical) return Infinity;
    const stock = readRaw().stock;
    return (stock[pid] || {})[variant || '-'] ?? 0;
  },

  /** Set stok satu varian ke angka tertentu */
  async setQty(pid, variant, qty) {
    const db = readRaw();
    if (!db.stock[pid]) db.stock[pid] = {};
    db.stock[pid][variant || '-'] = Math.max(0, Number(qty) || 0);
    writeRaw(db);
    return db.stock[pid][variant || '-'];
  },

  /** Tambah/kurangi stok (delta boleh negatif) */
  async addQty(pid, variant, delta) {
    const db = readRaw();
    const v = variant || '-';
    if (!db.stock[pid]) db.stock[pid] = {};
    const cur = db.stock[pid][v] ?? 0;
    db.stock[pid][v] = Math.max(0, cur + delta);
    writeRaw(db);
    return db.stock[pid][v];
  },

  /** Isi stok awal untuk semua produk ready yang belum punya baris */
  async seedStock(defaultQty = 0) {
    const db = readRaw();
    stockedProducts().forEach(p => {
      if (!db.stock[p.id]) db.stock[p.id] = {};
      combos(p).forEach(c => {
        if (db.stock[p.id][c] === undefined) db.stock[p.id][c] = defaultQty;
      });
    });
    writeRaw(db);
    return db.stock;
  },

  /* ---------- PESANAN ---------- */

  /** Semua pesanan, terbaru di atas */
  async getOrders() {
    return readRaw().orders;
  },

  async getOrder(code) {
    return readRaw().orders.find(o => o.code === code) || null;
  },

  /** Bikin kode pesanan baru: GEO-45821-03 */
  async nextCode() {
    const db = readRaw();
    const code = 'GEO-' + String(Date.now()).slice(-5) + '-' + String(db.seq).padStart(2, '0');
    db.seq += 1;
    writeRaw(db);
    return code;
  },

  /** Simpan pesanan baru (ditaruh paling atas) */
  async addOrder(order) {
    const db = readRaw();
    db.orders.unshift(order);
    writeRaw(db);
    return order;
  },

  /**
   * Ubah status pesanan + otomatis potong / kembalikan stok.
   * Stok dipotong saat status jadi lunas/dikirim/selesai,
   * dan dikembalikan kalau status diturunkan ke menunggu.
   * Return: { ok:true } atau { ok:false, kurang:[...] }
   */
  async setOrderStatus(code, next) {
    const db = readRaw();
    const o = db.orders.find(x => x.code === code);
    if (!o) return { ok: false, error: 'Pesanan tidak ditemukan' };

    const akanPotong = ['lunas', 'dikirim', 'selesai'].includes(next);
    const fisik = o.items.filter(i => {
      const p = prod(i.pid);
      return p && p.physical;
    });

    if (akanPotong && !o.deducted) {
      // Cek dulu apakah stok cukup
      const kurang = fisik.filter(i => {
        const cur = (db.stock[i.pid] || {})[i.variant] ?? 0;
        return cur < i.qty;
      });
      if (kurang.length) {
        return {
          ok: false,
          kurang: kurang.map(i => ({
            nama: (prod(i.pid) || {}).name || i.pid,
            variant: i.variant,
            diminta: i.qty,
            tersedia: (db.stock[i.pid] || {})[i.variant] ?? 0
          }))
        };
      }
      fisik.forEach(i => {
        if (!db.stock[i.pid]) db.stock[i.pid] = {};
        db.stock[i.pid][i.variant] = Math.max(0, (db.stock[i.pid][i.variant] ?? 0) - i.qty);
      });
      o.deducted = true;

    } else if (!akanPotong && o.deducted) {
      fisik.forEach(i => {
        if (!db.stock[i.pid]) db.stock[i.pid] = {};
        db.stock[i.pid][i.variant] = (db.stock[i.pid][i.variant] ?? 0) + i.qty;
      });
      o.deducted = false;
    }

    o.status = next;
    writeRaw(db);
    return { ok: true };
  },

  async deleteOrder(code) {
    const db = readRaw();
    const o = db.orders.find(x => x.code === code);
    // Kalau stok sudah dipotong, kembalikan dulu
    if (o && o.deducted) {
      o.items.forEach(i => {
        const p = prod(i.pid);
        if (p && p.physical && db.stock[i.pid]) {
          db.stock[i.pid][i.variant] = (db.stock[i.pid][i.variant] ?? 0) + i.qty;
        }
      });
    }
    db.orders = db.orders.filter(x => x.code !== code);
    writeRaw(db);
    return true;
  },

  /* ---------- EXPORT / IMPORT ---------- */

  /** Seluruh data jadi teks JSON — untuk dikirim ke HP lain */
  async exportJSON() {
    return JSON.stringify(readRaw(), null, 2);
  },

  /**
   * Timpa data dengan hasil export dari HP lain.
   * mode 'replace' = ganti total
   * mode 'merge'   = gabung (pesanan digabung, stok pakai yang baru)
   */
  async importJSON(text, mode = 'replace') {
    let incoming;
    try {
      incoming = JSON.parse(text);
    } catch (e) {
      return { ok: false, error: 'Format data tidak dikenali. Pastikan menempel seluruh teks.' };
    }
    if (!incoming || typeof incoming !== 'object' || !('orders' in incoming)) {
      return { ok: false, error: 'Data tidak berisi pesanan. Salah file?' };
    }

    if (mode === 'replace') {
      writeRaw(Object.assign(emptyDB(), incoming));
      return { ok: true, orders: (incoming.orders || []).length };
    }

    // merge
    const db = readRaw();
    const adaKode = new Set(db.orders.map(o => o.code));
    let baru = 0;
    (incoming.orders || []).forEach(o => {
      if (!adaKode.has(o.code)) { db.orders.push(o); baru++; }
    });
    db.orders.sort((a, b) => new Date(b.at) - new Date(a.at));
    Object.keys(incoming.stock || {}).forEach(pid => {
      db.stock[pid] = Object.assign(db.stock[pid] || {}, incoming.stock[pid]);
    });
    db.seq = Math.max(db.seq, incoming.seq || 1);
    writeRaw(db);
    return { ok: true, orders: baru };
  },

  /** Hapus semua data (dengan konfirmasi di sisi pemanggil) */
  async reset() {
    writeRaw(emptyDB());
    return true;
  },

  /** Info ringkas untuk ditampilkan di halaman Data */
  async info() {
    const db = readRaw();
    const bytes = new Blob([JSON.stringify(db)]).size;
    return {
      orders: db.orders.length,
      produkBerstok: Object.keys(db.stock).length,
      updated: db.updated,
      ukuran: bytes < 1024 ? bytes + ' B' : (bytes / 1024).toFixed(1) + ' KB'
    };
  }
};
