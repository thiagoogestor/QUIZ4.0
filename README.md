# QuizVerso (QUIZ4.0)

Versão de evolução do [QUIZMULTIJOGADOR](https://github.com/thiagoogestor/QUIZMULTIJOGADOR), criada para comparar versões lado a lado. O repositório original fica intacto como referência; este aqui recebe as correções e funcionalidades novas. Mesmo projeto Firebase (login Google, salas e recordes continuam funcionando).

**Jogar:** https://thiagoogestor.github.io/QUIZ4.0/

## O que mudou em relação ao original (23/12/2026)

### Correções da auditoria
- Quiz **Ciência e Tecnologia** (20 perguntas) de volta — uma chave duplicada fazia um demo de 2 perguntas sobrescrevê-lo. São 57 temas e 1.140 perguntas jogáveis.
- **Barra de tempo** agora aparece na tela de jogo (antes o JSX estava fora do `return` e nunca renderizava), com sequência de acertos (🔥 streak) e sons de acerto/erro/vitória funcionando.
- **Replay limpo**: iniciar uma partida apaga as respostas antigas, desliga listeners de perguntas anteriores e ignora respostas com timestamp antigo.
- **Sala validada**: código errado mostra erro na tela (antes era espera infinita numa sala fantasma); partida já começada avisa; código de sala nova é gerado sem colisão. Erros aparecem na tela, sem `alert()`.
- Título de produto, meta description, Open Graph (prévia no WhatsApp), favicon e theme-color.
- React **production** (antes era development) e versões fixadas nos CDNs.

### Leva inspirada no Kahoot (mecânica recriada, identidade própria)
- **PIN grande + QR code** na sala de espera, com link direto `?sala=CÓDIGO` que já entra na sala.
- **Formas e cores nas alternativas** (▲ triângulo, ◆ losango, ● círculo, ■ quadrado) para responder pela forma/cor.
- **Pontuação por velocidade**: acertar vale de 500 a 1.000 pontos conforme a rapidez, mais bônus de até 250 por sequência de acertos.
- **Contagem regressiva** 3-2-1 antes de cada pergunta e **ranking parcial** entre perguntas, com setas de quem subiu/desceu e a resposta certa revelada. Quando todos respondem, o ranking abre sozinho.
- **Modo times** opcional: Time Azul x Time Verde, com placar somado por time no ranking parcial e no pódio.
- Pódio com medalhas 🥇🥈🥉, confete e som de vitória.

## Ajustes após o primeiro teste (23/12/2026, noite)
- **Sair da sala** em todas as telas (sala de espera, contagem, pergunta, ranking e pódio). Quem sai é removido da sala; se o anfitrião sair, a sala é encerrada e os demais veem um aviso com botão para voltar ao início (se ninguém ficar, a sala é apagada).
- **Atualizar a página não perde a partida**: sessão salva no navegador (sala, nome, papel de anfitrião/jogador, time e pontos) + `?sala=CÓDIGO` na URL. Ao recarregar, reconecta automaticamente — inclusive no meio de uma pergunta, mantendo a resposta já marcada e o tempo restante real, sem duplicar jogador (id persistente para quem joga sem login) e sem pontuar respostas duas vezes.
- **Feedback com tempo de leitura**: depois de responder, nada avança sozinho. Aparece se acertou/errou, quantos pontos ganhou, a resposta certa destacada e a explicação quando a pergunta tiver o campo `why`/`explanation` (hoje **0 das 1.140 perguntas** têm explicação cadastrada — o suporte está pronto, falta preencher os dados). O anfitrião avança manualmente ("Ver ranking parcial", mostrando quantos já responderam; depois "Próxima pergunta"); os demais veem "Aguardando o anfitrião avançar…".
- **Sem o "farol" girando**: removida a animação conic-gradient giratória do card inicial (e qualquer animação contínua na tela inicial; movimento só pontual no feedback/confete, respeitando `prefers-reduced-motion`).
- **Tela inicial redesenhada**: hierarquia clara e mobile-first — nome, conta Google, time (Sem time/Azul/Verde), código ao entrar e ação principal (Criar jogo/Entrar na sala), com labels e foco visível.
- **Login Google com estado**: já conectado, o botão "Entrar com o Google" some e aparece nome/foto/e-mail com "Sair da conta"; enquanto verifica o login, mostra "Verificando login…" sem piscar o botão errado; fechar o popup não cai mais para redirect.

## Limitações conhecidas (próximos passos)
- As respostas certas ainda estão no código do cliente e a validação é feita pelo navegador do anfitrião — anti-trapaça de verdade pede regras do Realtime Database versionadas e validação fora do cliente.
- Ainda é um arquivo único com Babel compilando no navegador; separar os dados dos quizzes e adotar build (Vite) cortaria a maior parte do peso inicial.
- Se o anfitrião fechar a aba no meio (sem clicar em Sair), a partida pausa para os demais até ele voltar — ao reabrir/atualizar, ele reconecta e retoma o controle. Sair pelo botão encerra a sala com aviso.
- Nenhuma pergunta tem explicação (`why`) cadastrada ainda; preencher é trabalho editorial nos dados.

## Segurança (Firebase)
- A `apiKey` no `index.html` é o identificador público do app web do Firebase, não uma senha — ela precisa estar no navegador. O que protege os dados são as **regras do Realtime Database** e a restrição da chave aos domínios do site no Google Cloud.
- [`database.rules.json`](database.rules.json) traz as regras propostas, versionadas aqui para revisão. **Elas só valem depois de publicadas manualmente** no console do Firebase (Build → Realtime Database → Regras) — o arquivo no repositório, sozinho, não muda nada no banco. Antes de publicar, compare com as regras atuais e teste uma partida completa (criar sala, entrar sem login, responder, ranking, pódio, recorde com login Google).
- O que as regras fazem: ninguém lista as salas (só lê quem sabe o código); resposta só entra na pergunta atual, com alternativa 0–3, e não muda depois de pontuada; pontos só sobem no máximo 1.250 por vez (o teto de uma pergunta) ou zeram no início da rodada; histórico (`users/{uid}/results`) e recorde (`leaderboards/{tema}/{uid}`) só o próprio usuário logado lê/escreve, e o recorde nunca diminui; sala só é apagada vazia ou com mais de 24h.
- Limite honesto: quem joga **sem login** é identificado só por um id local no navegador (não há login anônimo do Firebase), então as regras não conseguem provar quem é dono de cada jogador/resposta dentro da sala — quem sabe o código da sala ainda pode, com esforço técnico, mexer em jogadores e respostas daquela sala dentro dos limites acima, e as respostas certas continuam no código do cliente com a validação no navegador do anfitrião. Fechar isso de vez pede login anônimo do Firebase (cada jogador ganha um uid de verdade, sem tela de login) e/ou validação no servidor (Cloud Functions). As regras também foram desenhadas para não quebrar o QUIZMULTIJOGADOR original, que usa o mesmo projeto Firebase.

## Temas kids, filtro por idade e novos modos (27–28/12/2026)
- **69 temas e 1.380 perguntas**: entraram 6 temas para 10 a 14 anos e 6 para 8 a 12 anos (20 perguntas cada, todas com explicação), filtro por idade na escolha do tema (Todos / 8 a 12 / 10 a 14 / Geral) e botão de começar logo abaixo do tema selecionado, sem rolar até o fim da lista.
- **Desistir da partida (anfitrião)**: encerra a partida para todos e devolve todo mundo à sala de espera, com a sala aberta para nova rodada — diferente de "Sair da sala", que fecha a sala.
- **Modo Solo**: treinar sozinho sem sala e sem login, com o mesmo filtro por idade, feedback com explicação no ritmo do jogador e recorde pessoal por tema (salvo no aparelho e, com login Google, em `leaderboards/{tema}/{uid}`).
- **Maratona pass-and-play**: 2 a 8 jogadores por nome no mesmo aparelho, tabuleiro de 20 casas, vez alternada passando o aparelho. Acerto avança 2 casas (3 se responder em até 5 segundos); quem chegar à casa 20 vence. Nomes lembrados entre partidas. A escolha é por **categoria** (Geral, 8 a 12 ou 10 a 14 anos): as perguntas são sorteadas de todos os jogos da faixa misturados (Geral: 57 jogos/1.140 perguntas; cada faixa kids: 6 jogos/120 perguntas), sem repetir na mesma partida enquanto houver pergunta nova no bolo, e a tela da pergunta mostra de qual tema ela veio. Tempo por pergunta configurável na Maratona: **15s, 30s ou sem tempo** (sem contagem regressiva nem timeout; acerto vale 750 pts fixos + bônus de sequência e avança 2 casas), escolha lembrada ao jogar de novo.
- **Desafios curados com recorde**: 6 pacotes fechados de 15 perguntas usando temas existentes (2 para 8 a 12 anos, 2 para 10 a 14, 2 geral), vitrine cinematográfica estilo catálogo de streaming, no padrão do QuizVerso original: ocupa a tela inteira de ponta a ponta (sem o fundo roxo do app nas bordas; cabeçalho/conta e botão Início sobre o hero), fundo azul-marinho quase preto, hero em tela cheia com foto do desafio em destaque do dia, selo vermelho "Quiz em Destaque", título enorme, descrição, metadados e botão branco "▶ JOGAR AGORA"; fileiras por faixa etária com rolagem lateral e cards 16:9 com foto de capa (Unsplash), degradê escuro, selo colorido da faixa etária, título, nº de perguntas/tempo e recorde — tocar na capa joga, recorde pessoal por desafio salvo no aparelho e, com login Google, em `leaderboards/desafio-{id}/{uid}` — mesmo padrão de recorde já coberto pelas regras propostas, sem caminho novo no banco.
- **Abandonar jogo (28/12/2026)**: botão "🏳️ Abandonar jogo" visível durante a partida em todos os modos, sempre com confirmação. No multiplayer (contagem, pergunta/feedback e ranking parcial), o jogador comum abandona e sai da sala sem travar a partida dos outros; o anfitrião abandonar fecha a sala para todos — diferente de "Desistir da partida", que só encerra a rodada e volta todo mundo à sala de espera. No Solo, abandona e volta para a escolha de tema; na Maratona, descarta a partida inteira e volta ao início (diferente de "Encerrar e ver o resultado"); nos Desafios, volta para a vitrine. Abandonar nunca grava recorde parcial, desliga timers/listeners e atualizar a página depois não restaura a partida abandonada.
- **Card de informações do desafio (28/12/2026)**: tocar numa capa ou no botão do hero não inicia direto — abre primeiro um card/modal com capa, selo da faixa, título, metadados (perguntas, tempo por pergunta, faixa etária), descrição, estatísticas (perguntas, duração estimada e recorde pessoal) e botão grande "▶ COMEÇAR DESAFIO". Fecha no X, tocando fora ou com Esc, para quem clicou sem querer ou ainda está decidindo.
