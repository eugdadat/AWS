const mysql = require('mysql2');

const connection = mysql.createConnection({
	host: 'database-1.cbuiwowogex6.us-east-2.rds.amazonaws.com',
	user: 'admin',
	password: '12345678',
	database: 'meu_banco'
});

connection.connect((err)=> {
if (err){
	console.error('Erro ao conectar:' + err.message);
	return;
}
	console.log('Conectado ao MySQL!');
});
