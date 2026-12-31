const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    nome: "CLOWN DATA",
    status: "API funcionando!"
  });
});

app.get("/api/pesquisa", (req, res) => {
  const q = req.query.q;

  if (!q) {
    return res.status(400).json({
      erro: "Digite algo para pesquisar."
    });
  }

  res.json({
    pesquisa: q,
    resultado: "API conectada com sucesso!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`CLOWN DATA rodando na porta ${PORT}`);
});
