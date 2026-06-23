# Jogo da Forca

Cristyan Véssimo Gomes de Oliveira

## Regras do Jogo

- Adivinhe a palavra escolhendo letras
- Você tem 6 erros para descobrir a palavra
- Se errar uma letra, perde uma tentativa
- Ganhe descobrindo todas as letras antes de errar 6 vezes
- Pontuação: erros restantes × 10

## Como Jogar

1. Execute `npm start` para iniciar o jogo
2. Escolha um modo no menu principal
3. Digite seu nome e escolha uma categoria
4. Digite uma letra por vez
5. Adivinhe a palavra antes de errar 6 vezes

## Como Executar

```bash
npm start
```

## Menu Principal

Ao iniciar o jogo, você terá 4 opções:

1. **Jogar Solo** - Jogue sozinho contra o computador
2. **Modo 2 Jogadores** - Jogue com um amigo
3. **Ver Ranking** - Veja o ranking dos melhores jogadores
4. **Sair** - Feche o jogo

## Modos de Jogo

### Modo Solo
- Jogue sozinho contra o computador
- Tente acertar a palavra em menos de 6 erros
- Sua pontuação é automaticamente salva no ranking
- Opção para jogar mais rodadas

### Modo 2 Jogadores
- Dois jogadores jogam alternadamente
- Cada um tem sua própria rodada com 6 tentativas
- Quem terminar com mais pontos vence
- As pontuações individuais são salvas no ranking

## Sistema de Dicas

- Cada palavra tem uma dica associada relacionada à categoria
- Digite `?` durante o jogo para obter a dica
- Penalidade: Usar a dica custa 1 tentativa
- Você só pode usar a dica uma vez por rodada
- Dicas ajudam, mas reduzem sua pontuação final

### Exemplos de Dicas

- PYTHON → "Linguagem usada em data science"
- GATO → "Animal de estimação, independente"
- MACA → "Fruta vermelha comum"

## Ranking de Melhores Jogadores

- Dados salvos automaticamente em `ranking.json`
- Top 10 exibido ordenado por pontuação
- Cada entrada mostra:
  - Posição
  - Nome do jogador
  - Pontuação
  - Categoria da palavra
  - Data da partida
- Acesse pelo menu principal (opção 3)

## Categorias

- Tecnologia
- Animais
- Frutas

## Estrutura do Projeto

```
jogo-da-forca/
├── game.js          # Arquivo principal do jogo
├── package.json     # Configuração do Node.js
├── ranking.json     # Ranking dos jogadores (gerado automaticamente)
├── .gitignore       # Arquivos ignorados pelo Git
└── README.md        # Este arquivo
```

## Bônus Implementados

✓ Sistema de Dicas - Cada palavra possui uma dica com penalidade de tentativa  
✓ Ranking de Melhores Jogadores - Dados persistentes em JSON  
✓ Modo 2 Jogadores - Jogue com um amigo simultaneamente  

## Créditos

- Desenvolvido como atividade de JavaScript
- Conceito do jogo: Hangman (Jogo da Forca)
- Linguagem: JavaScript (Node.js)
- Referências educacionais: Conceitos de funções, arrays, objetos e persistência de dados em JSON

## Licença

MIT
