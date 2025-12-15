var express = require("express");
var router = express.Router();
var db = require("../utils/db");

/* GET users listing. */
router.get("/listar", function (req, res) {
  var cmd = "SELECT * FROM TbNacionalidade ORDER ";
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
  console.log("Salvou!")
});

module.exports = router;
