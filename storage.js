const fs = require('fs');
const path = require('path');

// Caminho do arquivo de dados (pode ser alterado via variável de ambiente DATA_DIR)
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'banco.json');

// Garante que a pasta e o arquivo existam
function init() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ sites: [], uploads: [], dados: {} }, null, 2), 'utf8');
  }
}

// Lê todos os dados salvos
function lerDados() {
  init();
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Erro ao ler banco.json:', err);
    return { sites: [], uploads: [], dados: {} };
  }
}

// Salva os dados de forma segura (grava em arquivo temporário antes de substituir)
function salvarDados(novosDados) {
  init();
  const tempFile = DB_FILE + '.tmp';
  fs.writeFileSync(tempFile, JSON.stringify(novosDados, null, 2), 'utf8');
  fs.renameSync(tempFile, DB_FILE);
}

// Atualiza apenas uma chave específica (ex: 'sites' ou 'usuarios')
function atualizarChave(chave, valor) {
  const atual = lerDados();
  atual[chave] = valor;
  salvarDados(atual);
  return atual;
}

module.exports = {
  lerDados,
  salvarDados,
  atualizarChave,
  DATA_DIR,
  DB_FILE
};