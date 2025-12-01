const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const app = express();

// Middleware
app.use(cors());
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

// Rota para salvar inscrição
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

    // 🔥 LINK DO QR CODE PARA PAGAMENTO
    const qrLink = "https://seu-site.com/";

    res.json({
      message: "Inscrição salva com sucesso!",
      qrCodeUrl: qrLink
    });
  });
});

// Rodar servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
