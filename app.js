const mysql = require('mysql2');
const mqtt = require('mqtt');
const fs = require('fs');

// 🔗 Conexão com MySQL (RDS)
const connection = mysql.createConnection({
  host: 'database-1.cbuiwowogex6.us-east-2.rds.amazonaws.com',
  user: 'admin',
  password: '12345678',
  database: 'meu_banco'
});

connection.connect((err) => {
  if (err) {
    console.error('Erro ao conectar:', err.message);
    return;
  }
  console.log('Conectado ao MySQL!');
});

// 📡 Conexão com MQTT (IoT Core)
const client = mqtt.connect({
  host: 'a2my6ew1bfxhdb-ats.iot.sa-east-1.amazonaws.com',
  port: 8883,
  protocol: 'mqtts',
  key: fs.readFileSync('./certs/private.key'),
  cert: fs.readFileSync('./certs/certificate.pem'),
  ca: fs.readFileSync('./certs/AmazonRootCA1.pem')
});

client.on('connect', () => {
  console.log('Conectado ao MQTT!');
  client.subscribe('sensor/dados');
});

// 📥 Receber dados do MQTT e salvar no banco
client.on('message', (topic, message) => {
  const dados = JSON.parse(message.toString());

  const temperatura = dados.temperatura;
  const umidade = dados.umidade;

  connection.query(
    'INSERT INTO dados (temperatura, umidade) VALUES (?, ?)',
    [temperatura, umidade],
    (err) => {
      if (err) {
        console.error('Erro ao salvar:', err);
      } else {
        console.log('Dados salvos no banco!');
      }
    }
  );
});
