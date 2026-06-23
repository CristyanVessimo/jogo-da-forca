const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const RANKING_FILE = path.join(__dirname, 'ranking.json');

function pergunta(texto) {
  return new Promise((resolve) => {
    rl.question(texto, (resposta) => {
      resolve(resposta.trim().toUpperCase());
    });
  });
}

function perguntaMinuscula(texto) {
  return new Promise((resolve) => {
    rl.question(texto, (resposta) => {
      resolve(resposta.trim());
    });
  });
}

const palavras = {
  'Tecnologia': [
    { palavra: 'JAVASCRIPT', dica: 'Linguagem de programação para web' },
    { palavra: 'PYTHON', dica: 'Linguagem usada em data science' },
    { palavra: 'DATABASE', dica: 'Local onde dados são armazenados' },
    { palavra: 'INTERNET', dica: 'Rede global de computadores' },
    { palavra: 'COMPUTADOR', dica: 'Máquina eletrônica de processamento' },
    { palavra: 'CODIGO', dica: 'Conjunto de instruções programáticas' },
    { palavra: 'PROGRAMACAO', dica: 'Arte de criar software' },
    { palavra: 'GITHUB', dica: 'Plataforma de controle de versão' }
  ],
  'Animais': [
    { palavra: 'GATO', dica: 'Animal de estimação, independente' },
    { palavra: 'ELEFANTE', dica: 'Maior terrestre, memória excelente' },
    { palavra: 'LEAO', dica: 'Rei da selva, felino predador' },
    { palavra: 'PASSARO', dica: 'Animal que voa com asas' },
    { palavra: 'CACHORRO', dica: 'Melhor amigo do homem' },
    { palavra: 'COBRA', dica: 'Réptil alongado, geralmente venenoso' },
    { palavra: 'BORBOLETA', dica: 'Inseto colorido com asas' },
    { palavra: 'TUBARAO', dica: 'Grande predador dos oceanos' }
  ],
  'Frutas': [
    { palavra: 'MACA', dica: 'Fruta vermelha comum' },
    { palavra: 'BANANA', dica: 'Fruta amarela tropical' },
    { palavra: 'MORANGO', dica: 'Fruta vermelha pequena e doce' },
    { palavra: 'LARANJA', dica: 'Fruta cítrica laranja' },
    { palavra: 'MELANCIA', dica: 'Grande fruta verde com sementes' },
    { palavra: 'UVA', dica: 'Fruta pequena, usada em vinho' },
    { palavra: 'MANGA', dica: 'Fruta tropical amarela' },
    { palavra: 'ABACAXI', dica: 'Fruta tropical com coroa' }
  ]
};

// ===== FUNÇÕES RANKING =====
function carregarRanking() {
  try {
    if (fs.existsSync(RANKING_FILE)) {
      const dados = fs.readFileSync(RANKING_FILE, 'utf8');
      return JSON.parse(dados);
    }
  } catch (erro) {
    console.log('Erro ao carregar ranking.');
  }
  return [];
}

function salvarRanking(ranking) {
  try {
    fs.writeFileSync(RANKING_FILE, JSON.stringify(ranking, null, 2));
  } catch (erro) {
    console.log('Erro ao salvar ranking.');
  }
}

function adicionarAoRanking(nome, pontuacao, categoria) {
  const ranking = carregarRanking();
  ranking.push({
    nome,
    pontuacao,
    categoria,
    data: new Date().toLocaleDateString('pt-BR')
  });
  ranking.sort((a, b) => b.pontuacao - a.pontuacao);
  salvarRanking(ranking);
}

function exibirRanking() {
  const ranking = carregarRanking();
  if (ranking.length === 0) {
    console.log('\nNenhum ranking disponível ainda.\n');
    return;
  }

  console.log('\n==============================');
  console.log('RANKING TOP 10');
  console.log('==============================');

  ranking.slice(0, 10).forEach((entrada, idx) => {
    console.log(`${idx + 1}. ${entrada.nome.padEnd(15)} - ${entrada.pontuacao} pts (${entrada.categoria}) - ${entrada.data}`);
  });

  console.log('==============================\n');
}

// ===== FUNÇÕES DICAS =====
function escolherPalavra(categoria) {
  const lista = palavras[categoria];
  return lista[Math.floor(Math.random() * lista.length)];
}

function criarPalavraOculta(palavra) {
  return Array(palavra.length).fill('_');
}

function exibirPalavra(palavraOculta) {
  return palavraOculta.join(' ');
}

function verificarLetra(palavra, letra, palavraOculta) {
  let encontrou = false;
  for (let i = 0; i < palavra.length; i++) {
    if (palavra[i] === letra) {
      palavraOculta[i] = letra;
      encontrou = true;
    }
  }
  return encontrou;
}

function verificarVitoria(palavraOculta) {
  return !palavraOculta.includes('_');
}

async function jogarRodada(nomeJogador, modoDeJogo = '1p') {
  console.log('\n==============================');
  console.log('JOGO DA FORCA');
  console.log('==============================\n');

  const categorias = Object.keys(palavras);
  console.log('Categorias disponíveis:');
  categorias.forEach((cat, idx) => {
    console.log(`${idx + 1} - ${cat}`);
  });

  let categoria;
  let escolhaValida = false;

  while (!escolhaValida) {
    const escolha = await pergunta('\nEscolha uma categoria (1, 2 ou 3): ');
    if (escolha === '1' || escolha === '2' || escolha === '3') {
      categoria = categorias[parseInt(escolha) - 1];
      escolhaValida = true;
    } else {
      console.log('Opção inválida!');
    }
  }

  const objPalavra = escolherPalavra(categoria);
  const palavra = objPalavra.palavra;
  const dica = objPalavra.dica;
  const palavraOculta = criarPalavraOculta(palavra);
  let errosRestantes = 6;
  const letrasTestadas = [];
  let rodadaAcabou = false;
  let ganhou = false;
  let dicaUsada = false;

  console.log(`\nCategoria: ${categoria}\n`);

  while (!rodadaAcabou) {
    console.log('-------------------------------');
    console.log(`Palavra: ${exibirPalavra(palavraOculta)}`);
    console.log(`Letras testadas: ${letrasTestadas.join(', ') || 'Nenhuma'}`);
    console.log(`Erros restantes: ${errosRestantes}`);
    console.log(`Dica disponível: ${dicaUsada ? '[USADA]' : '[SIM - Digite "?" para usar]'}`);
    console.log('-------------------------------');

    let letraValida = false;
    let letra;

    while (!letraValida) {
      letra = await pergunta('\nDigite uma letra (ou "?" para dica): ');

      if (letra === '?') {
        if (dicaUsada) {
          console.log('Você já usou a dica!');
          continue;
        }
        console.log(`Dica: ${dica}`);
        console.log('(Você perdeu uma tentativa por usar a dica!)');
        dicaUsada = true;
        errosRestantes--;
        if (errosRestantes === 0) {
          rodadaAcabou = true;
        }
        letraValida = true;
        continue;
      }

      if (letra.length !== 1) {
        console.log('Digite apenas UMA letra!');
        continue;
      }

      if (letra < 'A' || letra > 'Z') {
        console.log('Letra inválida!');
        continue;
      }

      if (letrasTestadas.includes(letra)) {
        console.log('Você já testou essa letra!');
        continue;
      }

      letraValida = true;
    }

    if (letra === '?') continue;

    letrasTestadas.push(letra);

    if (verificarLetra(palavra, letra, palavraOculta)) {
      console.log(`\nA letra "${letra}" está na palavra!`);
    } else {
      console.log(`\nA letra "${letra}" NÃO está na palavra.`);
      errosRestantes--;
    }

    if (verificarVitoria(palavraOculta)) {
      ganhou = true;
      rodadaAcabou = true;
    } else if (errosRestantes === 0) {
      rodadaAcabou = true;
    }
  }

  let pontuacao = 0;
  console.log('\n==============================');
  if (ganhou) {
    pontuacao = errosRestantes * 10;
    console.log('VOCE VENCEU!');
    console.log(`Jogador: ${nomeJogador}`);
    console.log(`Palavra: ${palavra}`);
    console.log(`Pontuação: ${pontuacao}`);
    adicionarAoRanking(nomeJogador, pontuacao, categoria);
  } else {
    console.log('VOCE PERDEU!');
    console.log(`Jogador: ${nomeJogador}`);
    console.log(`Palavra correta: ${palavra}`);
    console.log('Pontuação: 0');
  }
  console.log('==============================\n');

  return pontuacao;
}

// ===== MODO 2 JOGADORES =====
async function jogar2Jogadores() {
  console.log('\n==============================');
  console.log('MODO 2 JOGADORES - ALTERNADO');
  console.log('==============================\n');

  const nome1 = await perguntaMinuscula('Nome do Jogador 1: ');
  const nome2 = await perguntaMinuscula('Nome do Jogador 2: ');

  let pontuacao1 = 0;
  let pontuacao2 = 0;

  for (let i = 1; i <= 2; i++) {
    const nomeJogador = i === 1 ? nome1 : nome2;
    console.log(`\nVEZ DO JOGADOR ${i}\n`);
    const pontos = await jogarRodada(nomeJogador, '2p');
    if (i === 1) {
      pontuacao1 = pontos;
    } else {
      pontuacao2 = pontos;
    }
  }

  console.log('\n==============================');
  console.log('RESULTADO FINAL');
  console.log('==============================');
  console.log(`${nome1}: ${pontuacao1} pontos`);
  console.log(`${nome2}: ${pontuacao2} pontos`);

  if (pontuacao1 > pontuacao2) {
    console.log(`\n${nome1} VENCEU!`);
  } else if (pontuacao2 > pontuacao1) {
    console.log(`\n${nome2} VENCEU!`);
  } else {
    console.log('\nEMPATE!');
  }
  console.log('==============================\n');
}

// ===== MENU PRINCIPAL =====
async function exibirMenu() {
  console.log('\n==============================');
  console.log('JOGO DA FORCA - MENU PRINCIPAL');
  console.log('==============================');
  console.log('1 - Jogar Solo');
  console.log('2 - Modo 2 Jogadores');
  console.log('3 - Ver Ranking');
  console.log('4 - Sair');
  console.log('==============================\n');

  const escolha = await pergunta('Escolha uma opção (1-4): ');
  return escolha;
}

async function main() {
  console.log('\nBEM-VINDO AO JOGO DA FORCA\n');

  let rodando = true;

  while (rodando) {
    const opcao = await exibirMenu();

    switch (opcao) {
      case '1':
        const nomeJogador = await perguntaMinuscula('Digite seu nome: ');
        let jogarNovamente = true;

        while (jogarNovamente) {
          await jogarRodada(nomeJogador, '1p');

          let respostaValida = false;
          while (!respostaValida) {
            const resposta = await pergunta('Deseja jogar novamente? (S/N): ');
            if (resposta === 'S') {
              jogarNovamente = true;
              respostaValida = true;
            } else if (resposta === 'N') {
              jogarNovamente = false;
              respostaValida = true;
            } else {
              console.log('Digite S ou N!');
            }
          }
        }
        break;

      case '2':
        await jogar2Jogadores();
        break;

      case '3':
        exibirRanking();
        break;

      case '4':
        console.log('\nAte logo!\n');
        rodando = false;
        break;

      default:
        console.log('\nOpção inválida! Tente novamente.\n');
    }
  }

  rl.close();
}

main();
