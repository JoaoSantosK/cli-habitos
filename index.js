const fs = require('fs');
const path = require('path');

const CAMINHO_ARQUIVO = path.join(__dirname, 'habitos.json');
const nomeDoHabito = process.argv[2];

if (!nomeDoHabito) {
    console.error('Por favor, forneça o nome do hábito como argumento.');
    console.log("Exemplo de uso: node index.js 'Beber 2L de água'");
    
    process.exit(1);
}

try {
    if (!fs.existsSync(CAMINHO_ARQUIVO)) {
        fs.writeFileSync(CAMINHO_ARQUIVO, '[]', 'utf-8');
    }


    const dadosArquivo = fs.readFileSync('habitos.json', 'utf-8');
    const habitos = JSON.parse(dadosArquivo);
    
    const novoHabito = {
        id: Date.now(),
        nome: nomeDoHabito,
        concluido: false
    };
    habitos.push(novoHabito);

    const jsonFormatado = JSON.stringify(habitos, null, 2);
    fs.writeFileSync('habitos.json', jsonFormatado);

    console.log(`✅ Hábito "${nomeDoHabito}" adicionado com sucesso!\n`);
    console.log('Seus hábitos atuais: ', habitos);
} catch (error) {
    console.error('Erro durante o processo:', error);
}
