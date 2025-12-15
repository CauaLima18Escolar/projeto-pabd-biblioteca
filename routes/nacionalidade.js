var express = require("express");
var router = express.Router();
var db = require("../utils/db");

/* GET users listing. */
router.get("/listar", function (req, res) {
  var cmd = "SELECT * FROM TbNacionalidade ORDER BY NoNacionalidade";
  db.query(cmd, [], function (erro, listagem) {
    if (erro) {
      res.send(erro);
    }
    
    res.json({ resultado: listagem })
  });
});

module.exports = router;
