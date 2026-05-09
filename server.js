const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const db = new sqlite3.Database("banco.db");
db.run(`
    CREATE TABLE IF NOT EXISTS opnioes (
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    nome TEXT,
    comentario TEXT )
`);
app.use(express.static(__dirname));
app.use(express.json());
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});
app.post("/comentarios", (req, res) => {
  const nome = req.body.nome;
  const comentario = req.body.comentario;
  db.run(
    `
        INSERT INTO opnioes (nome, comentario)
        VALUES(?, ?)`,
    [nome, comentario],
    function (err) {
      if (err) {
        return res.json({
          erro: "Erro no banco",
        });
      }
      res.json({
        mensagem: `${nome}: ${comentario}`,
      });
    },
  );
});
app.get("/comentario", (req, res) => {
  db.all(`SELECT * FROM opnioes`, [], (err, rows) => {
    if (err) {
      return res.json({
        erro: "Erro no Banco",
      });
    }
    res.json(rows);
  });
});
app.delete("/delete/:id", (req, res) => {
  const id = req.params.id;
  db.run(`DELETE FROM opnioes WHERE id = ?`, [id], function (err) {
    if (err) {
      return res.json({
        erro: "Erro no Banco",
      });
    }
    res.json({
      mensagem: `Comentário deletado`,
    });
  });
});
app.listen(process.env.PORT || 3000);
