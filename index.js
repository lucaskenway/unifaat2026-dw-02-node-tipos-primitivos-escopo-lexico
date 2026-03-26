const fs = require("fs");
const path = require("path");
const chalk = require("chalk");

const pasta = path.join(__dirname, "storage");
const arquivo = path.join(pasta, "aula05.txt");

const conteudo = `Aula 05 - Manipulação de arquivos com Node.js.

Arquivo criado com sucesso durante a atividade final.`;

// criar pasta
if (!fs.existsSync(pasta)) {
    fs.mkdirSync(pasta);
    console.log(chalk.yellow("Pasta storage criada."));
}

// criar arquivo
fs.writeFileSync(arquivo, conteudo);
console.log(chalk.green("Arquivo criado com sucesso!"));

// ler arquivo
const leitura = fs.readFileSync(arquivo, "utf8");

console.log(chalk.blue("\nConteúdo do arquivo:\n"));
console.log(leitura);
