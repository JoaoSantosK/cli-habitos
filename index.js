const operacoes = require('./operacoes');

const comando = process.argv[2];
const valor = process.argv[3];

switch (comando) {
    case 'adicionar':
        if (!valor) {
            console.error('Por favor, forneça o nome do hábito a ser adicionado.');
            console.log('Uso: node index.js adicionar "Nome do Hábito"');
            process.exit(1);
        }
        operacoes.adicionarHabito(valor);
        break;
    case 'listar':
        operacoes.listarHabitos();
        break;
    default:
        console.error('Comando inválido.');
        console.log('Comandos disponíveis: adicionar, listar');
        break;
}