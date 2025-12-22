const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    port: 3306,
    database: 'dbbiblioteca',
    multipleStatements: true
});

db.connect(function(erro) {
    if (erro) {
        throw erro;
    }

    console.log('Conectando ao banco de dados');
    console.log('Rodando em: http://localhost:3000');
});

global.db = db;
module.exports = db;