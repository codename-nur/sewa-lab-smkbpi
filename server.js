import express from "express";
import dotenv from "dotenv";
import db from "./db.js";

dotenv.config();
const app = express();
app.use(express.json());

// --- ROUTES --- //

// GET semua data sewa lab
app.get("/sewa", (req, res) => {
  db.query("SELECT * FROM sewa_lab", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// GET data sewa by ID
app.get("/sewa/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM sewa_lab WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result[0]);
  });
});

// POST tambah data sewa baru
app.post("/sewa", (req, res) => {
  const { nama_peminjam, kelas, nama_lab, tanggal, jam_mulai, jam_selesai, keperluan } = req.body;
  db.query(
    "INSERT INTO sewa_lab (nama_peminjam, kelas, nama_lab, tanggal, jam_mulai, jam_selesai, keperluan) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [nama_peminjam, kelas, nama_lab, tanggal, jam_mulai, jam_selesai, keperluan],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Data sewa lab berhasil ditambahkan", id: result.insertId });
    }
  );
});

// PUT ubah data sewa
app.put("/sewa/:id", (req, res) => {
  const { id } = req.params;
  const { nama_peminjam, kelas, nama_lab, tanggal, jam_mulai, jam_selesai, keperluan } = req.body;
  db.query(
    "UPDATE sewa_lab SET nama_peminjam=?, kelas=?, nama_lab=?, tanggal=?, jam_mulai=?, jam_selesai=?, keperluan=? WHERE id=?",
    [nama_peminjam, kelas, nama_lab, tanggal, jam_mulai, jam_selesai, keperluan, id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Data sewa lab berhasil diupdate" });
    }
  );
});

// DELETE hapus data sewa
app.delete("/sewa/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM sewa_lab WHERE id=?", [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Data sewa lab berhasil dihapus" });
  });
});

// Jalankan server
app.listen(process.env.PORT, () => {
  console.log(`Server Sudah Jalan di : http://localhost:${process.env.PORT}`);
});