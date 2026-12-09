const db = require('../db');

const gagal = (res, error) => {
    console.error(error);
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({ pesan: 'pelanggan_id tidak ditemukan' });
    }
    res.status(500).json({ pesan: 'Kesalahan server' });
};

const tampilkanPemesanan = (req, res) => {
    db.query('SELECT * FROM pemesanan', (error, results) => {
        if (error) return gagal(res, error);
        res.json({ jumlah: results.length, data: results });
    });
};

const cariPemesanan = (req, res) => {
    db.query('SELECT * FROM pemesanan WHERE id = ?', [req.params.id], (error, results) => {
        if (error) return gagal(res, error);
        if (!results.length) return res.status(404).json({ pesan: 'Pemesanan tidak ditemukan' });
        res.json({ data: results[0] });
    });
};

const tambahPemesanan = (req, res) => {
    const { pelanggan_id, fotografer_id, tanggal, lokasi, durasi_hari } = req.body || {};
    const durasi = Number(durasi_hari);

    if (!pelanggan_id || !fotografer_id || !tanggal || !lokasi || !Number.isInteger(durasi) || durasi < 1) {
        return res.status(400).json({ pesan: 'Data belum lengkap atau durasi_hari tidak valid' });
    }

    const sql = `INSERT INTO pemesanan
        (pelanggan_id, fotografer_id, tanggal, lokasi, durasi_hari, total_harga, status)
        SELECT ?, id, ?, ?, ?, harga_per_hari * ?, 'Menunggu' FROM fotografer WHERE id = ?`;

    db.query(sql, [pelanggan_id, tanggal, lokasi, durasi, durasi, fotografer_id], (error, results) => {
        if (error) return gagal(res, error);
        if (!results.affectedRows) return res.status(404).json({ pesan: 'Fotografer tidak ditemukan' });
        res.status(201).json({ pesan: 'Pemesanan berhasil ditambahkan', id: results.insertId });
    });
};

const ubahPemesanan = (req, res) => {
    const { fotografer_id = null, tanggal = null, lokasi = null, durasi_hari = null } = req.body || {};

    if (durasi_hari !== null && !(Number.isInteger(Number(durasi_hari)) && Number(durasi_hari) > 0)) {
        return res.status(400).json({ pesan: 'durasi_hari minimal 1' });
    }

    const sql = `UPDATE pemesanan p
        JOIN fotografer f ON f.id = COALESCE(?, p.fotografer_id)
        SET p.fotografer_id = f.id,
            p.tanggal = COALESCE(?, p.tanggal),
            p.lokasi = COALESCE(?, p.lokasi),
            p.total_harga = f.harga_per_hari * COALESCE(?, p.durasi_hari),
            p.durasi_hari = COALESCE(?, p.durasi_hari)
        WHERE p.id = ?`;

    db.query(sql, [fotografer_id, tanggal, lokasi, durasi_hari, durasi_hari, req.params.id], (error, results) => {
        if (error) return gagal(res, error);
        if (!results.affectedRows) return res.status(404).json({ pesan: 'Pemesanan atau fotografer tidak ditemukan' });
        res.json({ pesan: 'Pemesanan berhasil diperbarui' });
    });
};

const hapusPemesanan = (req, res) => {
    db.query('DELETE FROM pemesanan WHERE id = ?', [req.params.id], (error, results) => {
        if (error) return gagal(res, error);
        if (!results.affectedRows) return res.status(404).json({ pesan: 'Pemesanan tidak ditemukan' });
        res.json({ pesan: 'Pemesanan berhasil dihapus' });
    });
};

module.exports = {
    tampilkanPemesanan,
    tambahPemesanan,
    cariPemesanan,
    ubahPemesanan,
    hapusPemesanan
};