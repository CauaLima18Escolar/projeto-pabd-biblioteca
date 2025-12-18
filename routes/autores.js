var express = require("express");
var router = express.Router();
var db = require("../utils/db");

/* GET users listing. */
router.get("/listar", function (req, res) {
  let cmd = 'SELECT IdAutor, NoAutor, NoNacionalidade';
  cmd += ' FROM TbAutor AS a INNER JOIN TbNacionalidade AS n';
  cmd += ' ON a.IdNacionalidade = n.IdNacionalidade ORDER BY NoAutor';
  db.query(cmd, [], function (erro, listagem) {
    if (erro) {
      res.send(erro);
    }
    /* Criaremos a view autores-lista no próximo slide*/
    res.render("autores-lista", { resultado: listagem });
  });
});

router.get("/adicionar", (req, res) => {
  res.render("autores-adicionar.ejs");
});

router.post("/adicionar", (req, res) => {
  let nome = req.body.nome;
  let nacionalidade = req.body.nacionalidade;

  let cmd = "INSERT INTO TbAutor (NoAutor, IdNacionalidade) VALUES (?, ?);"
  db.query(cmd, [nome, nacionalidade], (erro) => {
    if (erro) {
      res.send(erro)
    }
    res.redirect("/autores/listar")
  });
});

module.exports = router;
