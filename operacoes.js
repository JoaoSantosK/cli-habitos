const fs = require('fs');
const path = require('path');
const CAMINHO_ARQUIVO = path.join(__dirname, 'habitos.json');

function adicionarHabito(nomeDoHabito) {
    try {
        if (!fs.existsSync(CAMINHO_ARQUIVO)) {
            fs.writeFileSync(CAMINHO_ARQUIVO, '[]', 'utf-8');
        }


        const dadosArquivo = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');
        const habitos = JSON.parse(dadosArquivo);
        
        const novoHabito = {
            id: Date.now(),
            nome: nomeDoHabito,
            concluido: false
        };
        habitos.push(novoHabito);

        const jsonFormatado = JSON.stringify(habitos, null, 2);
        fs.writeFileSync(CAMINHO_ARQUIVO, jsonFormatado);

        console.log(`✅ Hábito "${nomeDoHabito}" adicionado com sucesso!\n`);
        console.log('Seus hábitos atuais: ', habitos);
        } catch (error) {
        console.error('Erro durante o processo:', error);
    }
}

function listarHabitos() {
    try {
        if (!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.log('Nenhum hábito encontrado. O banco de dados ainda não existe.');
            return;
        }

        const dadosArquivo = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');
        const habitos = JSON.parse(dadosArquivo);

        if (habitos.length === 0) {
            console.log('Nenhum hábito encontrado. Adicione um hábito primeiro.');
            return;
        }

        console.log('\n Seus hábitos atuais:');
        console.table(habitos);
    } catch (error) {
        console.error('Erro durante o processo:', error);
    }
}

module.exports = {
    adicionarHabito,
    listarHabitos,
};