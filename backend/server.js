const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// POST - Tambah User
app.post("/users", (req, res) => {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password) {
        return res.status(400).json({ message: "Data tidak lengkap" });
    }

    db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
        if (result.length > 0) {
            return res.status(400).json({ message: "Email sudah digunakan" });
        }

        db.query(
            "INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)",
            [fullname, email, password],
            (err, result) => {
                if (err) throw err;
                res.status(201).json({ message: "Pendaftaran berhasil!" });
            }
        );
    });
});

// GET - Semua User
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        res.json(result);
    });
});

// GET - User by ID
app.get("/users/:id", (req, res) => {
    db.query("SELECT * FROM users WHERE id = ?", [req.params.id], (err, result) => {
        if (result.length === 0) return res.status(404).json({ message: "User tidak ditemukan" });
        res.json(result[0]);
    });
});

// DELETE - User by ID
app.delete("/users/:id", (req, res) => {
    db.query("DELETE FROM users WHERE id = ?", [req.params.id], (err, result) => {
        if (result.affectedRows === 0) return res.status(404).json({ message: "User tidak ditemukan" });
        res.json({ message: "User berhasil dihapus" });
    });
});

app.listen(5000, () => console.log("Server berjalan di http://localhost:5000"));
