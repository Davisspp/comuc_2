const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5500", // URL do seu frontend
  methods: ["GET", "POST", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json());

// Conexão MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "inscricoes_db"
});

db.connect(err => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err);
    return;
  }
  console.log("MySQL conectado!");
});

// ======================
// POST: Criar inscrição
// ======================
app.post("/api/inscricoes", (req, res) => {
  const { fullName, email, phone, church, category, observations } = req.body;

  const sql = `
    INSERT INTO inscricoes (fullName, email, phone, church, category, observations)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [fullName, email, phone, church, category, observations], (err, result) => {
    if (err) {
      console.error("Erro ao salvar no banco:", err);
      return res.status(500).json({ error: "Erro ao salvar inscrição" });
    }

    const qrLink = "https://seu-site.com/"; // colocar o link do QR Code real

    res.json({
      message: "Inscrição salva com sucesso!",
      qrCodeUrl: qrLink,
      inscricaoId: result.insertId // <---- retornando o ID da inscrição
    });
  });
});

// ======================
// PATCH: Atualizar status de pagamento
// ======================
app.patch("/api/inscricoes/:id/pagamento", (req, res) => {
  const { id } = req.params;
  const { status_pagamento } = req.body;

  if (typeof status_pagamento !== "number") {
    return res.status(400).json({ error: "status_pagamento deve ser um número (0 ou 1)" });
  }

  const sql = `UPDATE inscricoes SET status_pagamento = ? WHERE id = ?`;

  db.query(sql, [status_pagamento, id], (err, result) => {
    if (err) {
      console.error("Erro ao atualizar pagamento:", err);
      return res.status(500).json({ error: "Erro ao atualizar pagamento" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Inscrição não encontrada" });
    }

    res.json({ message: "Status de pagamento atualizado com sucesso!" });
  });
});

// ======================
// Responder preflight OPTIONS
// ======================
app.options("/api/inscricoes", cors());
app.options("/api/inscricoes/:id/pagamento", cors());

// ======================
// Rodar servidor
// ======================
app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
