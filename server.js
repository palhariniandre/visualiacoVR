const express = require('express');
const https = require('https');
const fs = require('fs');
const os = require('os');

const app = express();
const port = 3000;

// Carregar os arquivos de certificado e chave
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

// Servir arquivos estáticos da pasta 'public'
app.use(express.static('public'));

// Página inicial redireciona para vrindex.html
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/vrindex.html');
});

// Criar servidor
const server = https.createServer(options, app);

// Quando o servidor começar a escutar
server.listen(port, () => {
  console.log(`Servidor HTTPS rodando:`);
  console.log(` - https://localhost:${port}`);

  // Se usuário passou o IP real via variável de ambiente
  const hostIP = process.env.HOST_IP;
  if (hostIP) {
    console.log(` - https://${hostIP}:${port}`);
  } else {
    // Caso contrário, pega todos os IPs que o container enxerga
    const interfaces = os.networkInterfaces();
    for (let name in interfaces) {
      for (let net of interfaces[name]) {
        if (net.family === 'IPv4' && !net.internal) {
          console.log(` - https://${net.address}:${port}`);
        }
      }
    }
  }
});
