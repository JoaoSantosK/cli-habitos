const fs = require('fs');

const conteudo = "Estudando node.js!";

fs.writeFileSync('arquivo.txt', conteudo);

console.log('Arquivo criado com sucesso!');