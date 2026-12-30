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
- Se o anfitrião fechar a aba no meio (sem clicar em Sair), os convidados veem aviso de desconexão, aguardam alguns segundos pela reconexão dele (atualizar a página volta e retoma o controle) e, se ele não voltar, retornam ao início automaticamente com aviso — ninguém fica esperando para sempre. Sair pelo botão encerra a sala com aviso.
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
- **Home nova em catálogo (28/12/2026)**: a primeira página herdou o padrão da vitrine de Desafios — tela cheia no fundo azul-marinho quase preto, sem o cartão centralizado sobre o fundo roxo. Topo fino com logo e conta; hero do desafio em destaque do dia (mesma capa e mesma regra de rotação da vitrine, via `featuredChallengeOfDay`) com botão branco "▶ Jogar agora" que abre o card de informações do desafio e atalho "Criar sala"; os 4 modos como mundos em cards grandes com foto de capa (Sala com PIN + QR, Solo, Maratona, Desafios); fileiras de temas com rolagem lateral ("Em alta esta semana" em rotação determinística por dia, "Para 8 a 12 anos", "Para 10 a 14 anos", "Para toda a família") com capa por grupo de tema, selo de faixa e recorde — tocar num tema abre card de informações com "Jogar solo" ou "Criar sala com este tema" (tema pré-selecionado sobrevive à criação da sala e já aparece marcado na sala de espera); rodapé "Como jogar" em 3 passos. Nome, conta, time e código da sala saíram da home e ficaram no fluxo de criar/entrar na sala (com botão "← Início" para voltar); quem chega por link `?sala=CÓDIGO` continua caindo direto no fluxo de entrar. A página de Desafios não mudou.
- **Home como página oficial de jogo (28/12/2026)**: a primeira página ganhou as seções de página oficial, adaptadas ao QuizVerso (sem arte/marca de terceiros), mantendo a vitrine de Desafios intacta. Ordem final: topo fino fixo (logo, Modos/Temas/Desafios/Como jogar/Novidades com rolagem para as seções, conta e botão "Jogar agora"); hero principal com nome grande, promessa "Perguntas rápidas. Família inteira jogando.", subtítulo (quiz multiplayer, grátis, sem conta para entrar), botões "Jogar agora" e "Entrar com código" sobre a arte oficial do hero (ver abaixo), com a linha do Quiz em Destaque do dia e acesso ao card do desafio; "Entre na sala!" com demonstração visual leve dos 4 modos em mockups (Sala PIN + QR, Solo, Maratona, Desafios), abas clicáveis e avanço automático pausado para quem prefere menos movimento (`prefers-reduced-motion`), sem arquivo de vídeo; "Novidades" editorial com o destaque do dia e o que entrou de verdade (temas 8–12 e 10–14, Maratona por categoria, Desafios estilo catálogo, abandonar jogo/home nova), cada card levando ao modo correspondente; "Funcionalidades de jogo" em 4 cards; "Modos de jogo" detalhando os 4 modos com botão de entrada; fileiras de temas; chamada final "Vem todo mundo pra cá!"; "Você também pode gostar" com o História de Cantores; rodapé "Fique conectado!" com o Instagram do criador (@thiago.haddad), links úteis, crédito e selo visual "L" de classificação livre para toda a família.

## Logo oficial (28/12/2026)
Logo horizontal escolhida pelo Thiago: os dois cachorros dele de costas no emblema circular + "QuizVerso" estilizado, fundo transparente. Ativos em `assets/`: `logo-quizverso.svg` (logo completa), `emblema-quizverso.svg` (só o emblema, favicon/ícone) e `og-quizverso.svg` (compartilhamento). Aplicada no topo e hero da home, rodapé, tela de criar/entrar na sala, reconexão, favicon e og:image.

## Arte do hero principal (28/12/2026)
Arte personalizada escolhida pelo Thiago ("universo do conhecimento"): os dois cachorros mascotes de costas olhando ilhas de temas (espaço, animais, livros, futebol, música) ligadas por constelações, céu azul-marinho. É o fundo do hero principal da home, no lugar da capa do desafio do dia — a linha "Quiz em Destaque" e o acesso ao card do desafio continuam no hero, com degradê escuro para legibilidade da logo, promessa e botões. Ativo em `assets/hero-universo.svg` (1600×900, WebP otimizado embutido em SVG, mesmo formato dos ativos da logo, porque a rota de publicação aceita arquivos de texto).

## Segurança e grande fluxo (28/12/2026, noite)

Contexto: as regras do Realtime Database foram **publicadas no console em 28/12/2026** (raiz fechada, validações por campo; as duas linhas `".indexOn": []` da proposta foram removidas porque o console recusou). O texto exatamente como publicado está em [`database.rules.publicadas-28dez.json`](database.rules.publicadas-28dez.json). Plano Spark gratuito: 100 conexões simultâneas, 1 GB de armazenamento, 10 GB/mês de download — 500 usuários no total é tranquilo, 100 online ao mesmo tempo é o teto.

O que entrou nesta leva (código no ar, sem publicar regra nova):

- **Login anônimo para convidados**: quem entra sem conta ganha UID de verdade no servidor (`signInAnonymously`), sem tela de login, e o nó do jogador na sala passa a ser esse UID. Criar/entrar numa sala espera a identidade antes de gravar o jogador. Se o provedor anônimo ainda não estiver ativo no console, o código cai para o id local de antes sem quebrar a entrada (fallback gracioso).
- **Vínculo com Google**: entrar com Google sendo convidado anônimo usa `linkWithPopup`/`linkWithRedirect` — mesmo UID, então nome, pontos da partida e recordes continuam da mesma pessoa. Se a conta Google já existir como outra identidade (`auth/credential-already-in-use`), o código captura o jogador anônimo (nome, time, pontos, resposta da pergunta atual, papel de anfitrião), remove o nó anônimo ainda como dono, entra na conta e recria o jogador com os mesmos dados. Recordes só locais maiores que os do servidor sobem no login.
- **Recordes em 1 leitura**: novo espelho `users/{uid}/bests/{tema|desafio-id}`. Ao logar com Google, a home lê só esse nó em vez de 75 leituras (69 temas + 6 desafios). Conta antiga sem espelho faz a leitura legada uma única vez e migra. Com as regras publicadas hoje, gravar o espelho é negado em silêncio (a leitura legada se repete no login seguinte, sem quebrar nada); com as regras novas da proposta, passa a ser 1 leitura por login. Convidado anônimo não lê recorde do servidor — o dele fica no aparelho e entra ao vincular o Google.
- **Limpeza de salas**: o aparelho lembra os códigos de sala já vistos (até 30, em `quizverso_known_rooms`); ao criar uma sala, confere até 5 códigos vistos há mais de 24h e apaga só sala com mais de 24h **e** vazia/encerrada — nunca sala velha ainda em uso, e sem listar o banco (as regras nem permitem). Colisão de código com sala velha vazia/encerrada limpa e reaproveita o código. Limpeza completa de salas abandonadas criadas em outros aparelhos pede função no servidor (Cloud Functions, plano Blaze) — passo futuro, junto da migração de plano antes de divulgação maior.
- **Entrada mais leve**: `preconnect` para Unsplash/gstatic/unpkg, capas das fileiras em `w=640` (eram 800) e `decoding="async"` em tudo que já era `loading="lazy"`; hero continua eager com prioridade. Sair do arquivo único/Babel continua sendo leva própria: é ela que corta o peso grande da primeira visita (compilação no celular), junto de separar os dados dos quizzes do código.

### Ordem de ativação (não inverter)

1. **Código no ar** (esta leva, já publicada na main).
2. **Ativar o provedor anônimo no console**: Firebase Console → projeto `quizmultijogador` → Authentication → Sign-in method → Anônimo → Ativar → Salvar.
3. **Teste com 2 aparelhos**: convidado sem conta cria/entrar em sala e joga; no meio da partida, convidado entra com Google e mantém nome/pontos; Solo/Desafio com recorde logado; atualizar a página no meio da pergunta; anfitrião desistir/abandonar.
4. **Só então publicar as regras novas** de [`database.rules.json`](database.rules.json) (proposta v2: nó do jogador e resposta só do dono, anfitrião só mexe em pontos/`scored`/limpeza de respostas, estado da sala só do anfitrião, espelho `users/{uid}/bests` gravável pelo dono). Publicar antes do passo 2 quebra convidado sem identidade. **Atenção:** a proposta v2 exige identidade em tudo, então publicá-la quebra o multiplayer de convidado do QUIZMULTIJOGADOR original (que não tem login anônimo e usa o mesmo Firebase) — decidir o destino do original (atualizar ou aposentar) antes do passo 4. Rollback: republicar [`database.rules.publicadas-28dez.json`](database.rules.publicadas-28dez.json).

Limites honestos que continuam: quem sabe o código da sala ainda pode tentar assumir o papel de anfitrião pelo caminho de vínculo de identidade; respostas certas continuam no código do cliente e quem pontua é o navegador do anfitrião (anti-trapaça de verdade pede validação no servidor); o anfitrião continua sendo ponto único de falha da partida.


## Confirmações próprias e anfitrião que some (28/12/2026, teste real)

Correções dos dois problemas achados no teste real depois das regras novas e do login anônimo:

- **Sem diálogo nativo do navegador**: "Desistir da partida", "Abandonar jogo" (multiplayer, Solo, Maratona e Desafios), "Sair da sala" no meio da partida, "Sair desta partida" dos modos locais e "Encerrar a Maratona e ver o resultado" agora abrem **modal próprio dentro da página**, no visual do jogo, com título, explicação e botões claros de confirmar/cancelar. Fecha no **X**, tocando **fora** do card e com **Esc** (cancelar). Fora da partida (sala de espera, pódio, sala já encerrada), sair continua direto, sem confirmação — o jogador nunca fica preso sem saída. Nenhum `confirm`/`alert` nativo resta no fluxo do jogador.
- **Anfitrião sumiu, convidado não fica preso**: fechar a aba só removia o nó do anfitrião de `players` (via `onDisconnect`), e o convidado ficava em "Aguardando o anfitrião avançar…" para sempre. Agora o lado do convidado observa a presença do anfitrião (`state.host` × lista de jogadores): se ele some, aparece o aviso "O anfitrião desconectou. Aguardando ele voltar por alguns segundos…" com botão **"Sair agora"**; a tolerância de 6 segundos cobre o anfitrião atualizar a página ou trocar de identidade (anônimo → Google) e voltar. Se não voltar, o convidado sai da sala automaticamente, a sessão salva é limpa (não reconecta na sala morta ao navegar para a home) e ele volta ao início com o aviso de que o anfitrião saiu e a partida foi encerrada. No pódio, só avisa e mantém o resultado na tela. Sala encerrada pelo anfitrião (`closed`/`hostLeftAt`) e estado da sala apagado também devolvem o jogador ao início com aviso, em vez de só mostrar banner sobre a tela da partida.

- **Quiz original aposentado (28/12/2026)**: o QUIZ4.0 é o novo oficial; o card "QuizVerso Original" saiu da seção "Você também pode gostar" da home, que ficou só com o História de Cantores. O repositório original não foi apagado nem alterado.

## Identidade visual — Horizonte Calmo (regra, 28/12/2026)

Identidade oficial aprovada pelo Thiago e padrão para todas as páginas novas. O QUIZ4.0 é o jogo oficial; o QUIZMULTIJOGADOR original está aposentado (não recebe mais nada e não é divulgado na home).

- **Arte-base**: "horizonte calmo" — ilhas distantes em silhueta com janelinhas quentes, constelações finas e os dois cachorros mascotes na colina, sobre azul-marinho profundo. Ativos em `assets/`: `hero-horizonte.svg` (home e chamada final), `arena-horizonte.svg`, `treino-horizonte.svg` e `maratona-horizonte.svg` (recortes/variações da mesma arte; WebP otimizado embutido em SVG, porque a rota de publicação aceita arquivos de texto). Substitui a arte anterior do hero ("universo do conhecimento", `hero-universo.svg`, que permanece no repositório mas não é mais referenciada).
- **Sistema**: fundo azul-marinho quase preto (`#050814`), branco, roxo e ciano só como acento (degradê da logo), constelação fina como assinatura (divisores entre seções e fundos internos), tipografia forte e curta, uma arte contida por página com espaço negativo. Nada espalhafatoso: sem confete decorativo, sem holofote, sem animação contínua girando (movimento só pontual no feedback, respeitando `prefers-reduced-motion`).
- **Home principal**: hero com a arte do Horizonte Calmo, logo, promessa, botões e linha do Quiz em Destaque; divisores de constelação entre as seções; chamada final sobre a mesma arte.
- **Arena** (antes "Sala com PIN + QR"): página própria de mundo com hero contido, promessa curta e o formulário de criar/entrar (nome, Google opcional, time, código, tema pré-selecionado) dentro de card escuro elegante. Fluxos intactos, incluindo link `?sala=CÓDIGO` caindo direto na entrada.
- **Treino** (antes "Modo Solo"): página própria com hero contido, filtro por idade e temas como catálogo elegante em cards com capa, selo de faixa, nº de perguntas e recorde por tema visível; botão de começar logo abaixo do tema selecionado.
- **Maratona**: página própria com hero contido e referência visual ao tabuleiro (trilha de 20 casas), jogadores e tempo por pergunta em painéis elegantes e categorias em cards com contagem de jogos/perguntas. Regras intactas: 2–8 jogadores, 15s/30s/sem tempo, perguntas de toda a categoria.
- **Desafios**: não redesenhada — continua perfeita no modelo catálogo/Netflix, já harmonizada ao fundo azul-marinho da identidade.
- **Telas internas** (sala de espera, pergunta, ranking, pódio): fundo e cards harmonizados ao sistema (azul-marinho + constelação fina, sem o roxo/fúcsia antigo), sem mudança de fluxo.
- **Ideia futura registrada (não implementada)**: vídeo dos cachorros correndo em direção a algum lugar, com boa música e os modos aparecendo — abertura da home quando houver produção para isso.

## Medição de visitas e funil — Google Analytics 4 (28/12/2026)

Tag GA4 instalada no `index.html` (propriedade QuizVerso, código de medição `G-W9FFZPQHWN`, identificador público da página), carregando de forma assíncrona para não travar a entrada. Se a tag for bloqueada ou falhar, o jogo funciona igual. Sinais do Google e personalização de anúncios ficam desligados na configuração.

A visita à home é o `page_view` padrão. Eventos próprios do funil, só com comportamento agregado (modo, tema/categoria, nº de perguntas/jogadores e acertos) — nunca nome, e-mail, código de sala ou outro dado pessoal:

- `abrir_modo` — parâmetro `modo`: `arena`, `treino`, `maratona` ou `desafios` (inclui chegar por link `?sala=` e jogar Treino direto do card de tema da home).
- `comecar_partida` — `modo`, `tema` (chave do tema, id do desafio ou categoria da Maratona) e `perguntas`/`jogadores` quando se aplica. Na Arena, conta uma vez por jogador quando a partida começa (transição do estado da sala), sem recontar ao atualizar a página no meio.
- `terminar_partida` — `modo`, `tema`, `acertos` e `perguntas`/`jogadores`. Na Maratona, `acertos` é a soma dos jogadores do aparelho; na Arena, os acertos do próprio jogador.
- `abandonar_partida` — `modo`. Cobre abandonar/desistir/sair no meio nos quatro modos; sair depois do fim não conta.
- `jogar_de_novo` — `modo` (botões de jogar/tentar de novo e voltar à sala de espera a partir do pódio da Arena).
- `compartilhar` — `modo: arena` (compartilhar resultado e copiar o link de entrada da sala).
- `criar_sala` e `entrar_sala` — Arena, só depois que a sala é criada/entrada com sucesso.

Aviso de privacidade curto no rodapé da home explica a medição agregada sem coleta de dados pessoais.

**Como acompanhar:** no Google Analytics, a tela inicial mostra usuários/visitas por dia; para o funil, use Explorar → Exploração de funil com as etapas `page_view` → `abrir_modo` → `comecar_partida` → `terminar_partida` (e, se quiser, `jogar_de_novo`/`compartilhar` como etapas seguintes), quebrando por `modo` para comparar Arena, Treino, Maratona e Desafios. Parâmetros personalizados (`modo`, `tema`, `acertos`) podem precisar ser registrados como dimensões/métricas personalizadas no GA4 para aparecerem nos relatórios padrão; na exploração de funil eles já servem como filtro/quebra depois do registro.

## Categorias, enumeração e busca de temas (28/12/2026)

Os 69 temas ganharam **categoria de assunto** (uma principal por tema), **número estável no catálogo** (nº 01 a 69, na ordem de `QUIZZES` — dá para referenciar "o quiz 23") e **busca** no Treino e na escolha de tema da Arena, para não precisar rolar a lista inteira.

- **Categorias** (contagem de temas): História (8), Geografia e Bandeiras (9), Ciências, Espaço e Natureza (14), Invenções, Matemática e Lógica (6), Esportes (3), Música (6), Cinema, TV e Cultura Pop (7), Literatura, Mitologia e Cultura (7) e Conhecimentos Gerais e Curiosidades (9). O mapa tema → categoria fica em `THEME_CATEGORIES` no `index.html`; tema novo sem entrada cai em Conhecimentos Gerais e Curiosidades.
- **Agrupamento visual**: no Treino e na sala de espera da Arena, os temas aparecem em seções por categoria, com título e contagem de quizzes; card/linha mostra o nº do tema, selo de idade e recorde como antes, e o botão de começar continua logo abaixo do tema selecionado. Categoria sem tema no filtro/busca não aparece.
- **Busca**: campo de pesquisa filtrando enquanto digita por **nome do tema, categoria ou número** (ex.: `historia`, `música`, `23`, `nº 07`), sem diferenciar acento nem maiúsculas, combinável com o filtro por idade. Busca igual ao nome de uma categoria filtra só aquela categoria. Se o tema selecionado sair da busca, a seleção é limpa. Nada encontrado mostra mensagem clara com botão **Limpar busca e filtro**.
- **Home**: fileiras de temas continuam, agora com o nº no card (e nº + categoria no card de informações do tema); nova seção **Explorar por categoria** com atalhos que abrem o Treino já filtrado pela categoria escolhida.
- Sem mudança em perguntas, respostas, contagens (69 temas/1.380 perguntas), regras de jogo, recordes, identidade Horizonte Calmo, medição GA4 ou Desafios.

## Bancada Mestra, passo 1 — painel de números (28/12/2026)

A medição GA4 já estava instalada; esta leva fecha o **roteiro do painel semanal** para o Thiago acompanhar sem depender de memória. Nenhum número de uso é inventado aqui: os valores aparecem no Analytics conforme as pessoas jogam.

**Métrica principal da semana: partidas concluídas** — contagem do evento `terminar_partida` nos últimos 7 dias. É ela que a Bancada Mestra manda olhar primeiro; visita sem partida concluída é só curiosidade.

**Configuração única no GA4 (propriedade QuizVerso):**
1. **Dimensões personalizadas** (Administrador → Definições personalizadas → Criar dimensão personalizada, escopo Evento): `modo`, `tema`, `missao`, `periodo`, `conquista`.
2. **Métrica personalizada** (mesmo caminho, escopo Evento): `acertos`.
3. Sem esse registro, os parâmetros existem nos eventos, mas não aparecem como quebra nos relatórios padrão.

**Funil salvo (uma vez):** Explorar → Exploração de funil → etapas `page_view` → `abrir_modo` → `comecar_partida` → `terminar_partida`, com quebra por `modo` (Arena, Treino, Maratona, Desafios). Salvar com o nome **Funil QuizVerso**. Etapas opcionais depois do fim: `jogar_de_novo`, `compartilhar`, `missao_concluida`.

**Revisão semanal curta (mesmo dia, 10 minutos):**
1. `terminar_partida` da semana × semana anterior, no total e por `modo`.
2. Funil: onde a queda é maior — visita→modo, modo→começar ou começar→terminar.
3. `abandonar_partida` por `modo` (abandono alto num modo = problema daquele modo).
4. `missao_concluida` e `conquista_desbloqueada`: a progressão está sendo usada ou é enfeite?
5. Uma decisão só, registrada: o que muda na semana seguinte por causa do número.

Eventos novos desta leva, só comportamento agregado: `abrir_jornada`, `missao_concluida` (`missao`, `periodo`) e `conquista_desbloqueada` (`conquista`, `modo`).

## Bancada Mestra, passo 2 — Sua jornada: progressão leve (28/12/2026)

Motivo para voltar amanhã, sem grind e sem punição, no padrão Horizonte Calmo. Acessível pela home (menu **🌱 Jornada**, seção "Sua jornada" logo depois do hero e card em Novidades) e pelo aviso que aparece ao concluir uma partida.

- **Nível e XP:** concluir partida em qualquer modo vale **50 XP + 5 XP por acerto** (teto de 100 XP de acertos; na Maratona, acertos somados do aparelho). **300 XP por nível.** A regra está escrita na página da jornada. Barra de progresso, partidas concluídas, temas no álbum e conquistas em destaque.
- **Missões gentis:** 3 diárias (concluir 1 partida hoje; acertar 10 perguntas hoje; uma rotativa entre tema novo, Arena, Desafio e Maratona) e 2 semanais (5 partidas na semana; 3 temas diferentes). Resgate por toque: **+30 XP** diária, **+80 XP** semanal, uma vez por período. Faltar não tira nada e missão não resgatada não vira dívida.
- **Conquistas:** 9 marcos reais — primeira partida, 10 e 25 partidas, vitória na Arena, recorde em 5 temas, 10 temas explorados, concluir Desafio, concluir Maratona e jogar em 3 dias seguidos. Desbloqueio aparece no aviso de fim de partida e fica na página da jornada.
- **Álbum de temas:** os 69 temas agrupados nas 9 categorias, com nº estável, estado jogado/não jogado (com nº de vezes), selo 🏆 com o recorde quando existe e filtro Todos/Jogados/Faltam. Tocar num tema abre o Treino já filtrado nele.
- **Sequência de dias:** mostrada de forma gentil — dias seguidos quando está ativa, melhor sequência quando pausou, sempre com "volte quando quiser, nada se perde". Nenhum zero com culpa.
- **Onde fica salvo:** no aparelho (`quizverso_profile_v1`) e, logado com Google, espelhado em `users/{uid}/profile` (leitura única no login, fusão com o aparelho sem perder nada, gravação a cada partida/missão). Convidado anônimo joga e progride no aparelho normalmente; ao vincular o Google, a jornada sobe para a conta.
- **Regras do Firebase:** `database.rules.json` ganhou o nó `users/{uid}/profile` (só o dono lê/grava, campos validados, XP com teto). **É preciso publicar esse arquivo atualizado no console** para a sincronização com a conta funcionar; até lá, a escrita é negada em silêncio e a jornada continua completa no aparelho, sem erro na tela. Rollback continua sendo `database.rules.publicadas-28dez.json`.
- Sem caixa de sorte, sem pagar para ganhar, sem chat, sem animação contínua. Recordes, multiplayer, abandonar/desistir, login anônimo/Google e Desafios intactos; perguntas e contagens idênticas (69 temas/1.380 perguntas).

## Auditoria dos temas antigos — leva 01 a 10 aplicada (28/12/2026)

Consertos aprovados pelo Thiago a partir do relatório de auditoria da primeira leva (temas nº 01 a 10), aplicados sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas):

- **Duas respostas certas eliminadas:** ursos polares (Sibéria/Canadá viraram Saara/Amazônia), polvo que também muda de cor (virou girafa), República de Piratini = Rio-Grandense (virou República Juliana), Iluminismo na Inconfidência Carioca (virou Unificação da Alemanha).
- **Fatos corrigidos:** coletivo de cães é matilha (não alcateia); Maria Antonieta não foi a última rainha da França; Jânio não foi o único presidente a renunciar (pergunta datada em 1961); Mandela reescrito como líder anti-apartheid presidente em 1994; Amazonas como maior rio em volume de água; Saara como maior deserto quente.
- **Perguntas que entregavam a resposta:** alternativas Mundo/Lua/Sol no tema do Sistema Solar, Constituição de 1891 repetindo o ano do enunciado, Bruce como nome do tubarão no filme (agora "nos bastidores"), Homem-Formiga datado no filme de 2012, Inconfidência sem classificação discutível e D. Pedro II sem juízo de valor.
- **Português brasileiro:** Vênus, Nova York, Prêmio Nobel, Canberra, Cinza, história em quadrinhos, De Volta para o Futuro, pseudônimo, diretor, Piratas do Caribe, Game of Thrones, O Retorno de Jedi, Touro Indomável, Bons Companheiros, casas de Hogwarts em português, Peste Bubônica, Babilônia e Olmecas.

Estrutura conferida depois dos consertos: 20 perguntas por tema, 4 alternativas, resposta única. A posição concentrada da alternativa correta (achado transversal da auditoria) não foi mexida nesta leva.

## Auditoria dos temas antigos — leva 11 a 20 aplicada + Capas de Disco consertado (28/12/2026)

Consertos aprovados pelo Thiago a partir do relatório da segunda leva (temas nº 11 a 20), sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas):

- **Respostas marcadas erradas corrigidas:** os dois "Qual Veio Primeiro?" — patente do telefone (mar/1876) antes de Little Bighorn (jun/1876), DNA (abr/1953) antes da coroação de Elizabeth II (jun/1953), Versalhes (1661) antes da Grande Peste de Londres (1665), tabela periódica (mar/1869) antes do Canal de Suez (nov/1869) e entrada dos EUA na Primeira Guerra (abr/1917) antes do gás mostarda (jul/1917).
- **Pares ambíguos fechados com critério:** patente do motor a diesel (1892), escrita de O Príncipe (1513), patente do fax de Bain (1843), primeiro cronômetro de Harrison H1 (1735) e Manifesto Comunista × Proclamação da República no Brasil.
- **Fatos e enunciados:** Guerra do Vietnã reescrita pelos lados do conflito; Magalhães como líder da expedição da primeira circum-navegação; Lincoln pela Proclamação de Emancipação; parafuso de Arquimedes; vacina de Jenner; patente do telescópio de 1608; polônio e rádio; penicilina sem entregar no enunciado; tipos móveis de metal na Europa; Hubble confirmando a expansão.
- **Citações Famosas:** atribuições sem fonte (Gandhi, Luís XIV, Sócrates, Einstein) reescritas como "popularmente atribuída"; Padre Fábio de Melo e Frida Kahlo trocados por citações com fonte (Machado de Assis, "Ao vencedor, as batatas"; Frida, "pinto a minha própria realidade").
- **Português brasileiro:** Groenlândia, Madagascar, Vietnã, Moscou, Mônaco, Canberra, Himalaias, vulcanismo; Geografia com critérios explícitos (país-continente, Oceania como menor continente, Linha de Data a cerca de 180°, Chile longo e estreito).

**Capas de Disco (nº 51) consertado:** as 18 imagens quebradas (404) foram substituídas por URLs testadas uma a uma com HTTP 200 — 17 do Wikimedia (thumb.wikimedia.org) e 1 de CDN de varejo (Secos & Molhados, El Corte Inglés, a menos estável). Nirvana e Thriller mantidas e retestadas: 20/20 capas carregando, nenhum álbum substituído. A Q18 foi reescrita para a capa real do Carbono (retrato desenhado a lápis de Lenine).

Estrutura conferida depois dos consertos: 20 perguntas por tema, resposta única, 69 temas/1.380 perguntas. Auditoria da leva 21 a 30 concluída em relatório, sem aplicar consertos antes da aprovação.

## Auditoria dos temas antigos — leva 21 a 30 aplicada + Retrospectiva 2025 (28/12/2026)

Consertos aprovados pelo Thiago a partir do relatório da terceira leva (temas nº 21 a 30), sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas):

- **Resposta marcada errada corrigida:** Esportes — time da NBA com mais títulos é o Boston Celtics (18), não o Lakers (17).
- **Duas respostas certas eliminadas:** Wembley × Stamford Bridge (critério: casa da seleção inglesa), "Muda" = "Ecdise" (virou Camuflagem), Ferrari × Porsche com cavalo (especificado cavalo preto sobre fundo amarelo), arara que também imita sons (virou coruja).
- **Fatos e critérios:** maior aglomeração urbana segundo a ONU 2025 (Jacarta), Mar Cáspio como maior lago, fusos da França contando territórios ultramarinos, Dolly como primeiro mamífero clonado de célula adulta, telefone patenteado em 1876, velocidade do som a 20 °C, maçã de Adão como cartilagem tiroide, cristalino ajustando o foco, cobra-coral peçonhenta (não "venenosa"), tomate mais produzido em toneladas, kipferl austríaco como precursor do croissant, Twitter no passado (hoje X), Texas trocado por Panamá nas Bandeiras.
- **Português brasileiro:** oxigênio/hidrogênio/nitrogênio, hormônios, sistema operacional, Andrômeda, time/Copa do Mundo/esporte/beisebol/tênis/caratê/judô/cortada/boliche, colágeno, Groenlândia, potro, coentro, muçarela, suco, homus, logotipo, celulares, comércio eletrônico, esportiva, videogames, Vietnã, Mônaco, Eslovênia, Romênia, Iêmen, Polônia, Letônia, Irã, Quênia.

**Nº 28 refeito como "Retrospectiva 2025":** o tema de previsões vencido (Artemis II, Windows 12, Rio Capital da Arquitetura) foi substituído por 20 perguntas novas só com fatos consumados de 2025 — Oscar de Ainda Estou Aqui e Anora, Leão XIV, COP30 em Belém, Chelsea campeão do Mundial de Clubes, PSG na Champions, Lady Gaga em Copacabana, Rio Capital Mundial do Livro, Expo Osaka, Euro Feminina, Flamengo e Corinthians campeões, Nobel de Química e Literatura, Superman, Caio Bonfim, João Fonseca, Switch 2, cometa 3I/ATLAS e Carlo Acutis — com gabarito distribuído 5/5/5/5 e fontes registradas no relatório da leva. Mesmo número e mesma categoria (Conhecimentos Gerais e Curiosidades).

Estrutura conferida depois dos consertos: 20 perguntas por tema, resposta única, JSX transformado com Babel Standalone real. Auditoria da leva 31 a 40 concluída em relatório, sem aplicar consertos antes da aprovação.

## Auditoria dos temas antigos — leva 31 a 40 aplicada (28/12/2026)

Consertos aprovados pelo Thiago a partir do relatório da quarta leva (temas nº 31 a 40), sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas):

- **Respostas marcadas erradas e premissas inexistentes corrigidas:** MPB — Transa (álbum solo de Caetano gravado em Londres, 1972) no lugar do álbum conjunto com Gil que não existe; O Grande Encontro como projeto de 1996; Alcione como intérprete (não autora) de "Não Deixe o Samba Morrer"; Milton Nascimento criado em Três Pontas; Oscar — recorde atual de indicações é de Pecadores (16, cerimônia de 2026), os Cinco Grandes são três filmes (Um Estranho no Ninho incluído), segundo Oscar consecutivo do Tom Hanks por Forrest Gump e Walt Disney como pessoa (não compositor) mais premiada.
- **Duas respostas certas eliminadas:** Oprah pelos 25 anos de talk show, Patati Patatá pelo Circo da Alegria, Hallelujah pela autoria original de Leonard Cohen, Bieber × Shawn Mendes (dois canadenses), Ellen/Oprah, Gil/Tom Zé na Tropicália.
- **Citações e enunciados:** Malandragem e Eduardo e Mônica com versos reais; É o Tchan! sem pegadinha; "Evidências" como dupla; manguebeat fora do enunciado; baião como gênero de Luiz Gonzaga; repetições internas de Nirvana e Michael Jackson trocadas (Alive/Pearl Jam, Purple Rain/Prince).
- **Critérios e precisão:** anos do Oscar padronizados por cerimônia; diabetes mellitus; asma pelas crises reversíveis com sibilos; AVC com interrupção ou sangramento; varíola como primeira doença humana erradicada; ditados na forma consagrada brasileira.
- **Português brasileiro:** Romênia, Mônaco, Polônia, Eslovênia, Letônia, Estônia, Turcomenistão, Tadjiquistão, Maurício, Trinidad e Tobago, Seicheles, basquete, diretor, canadense, forró eletrônico; alternativas que não são países soberanos trocadas nas Bandeiras (Difícil) e dica da Q01 corrigida (faixa azul da Romênia é mais clara que a do Chade).

Estrutura conferida depois dos consertos: 20 perguntas por tema, resposta única, JSX transformado com Babel Standalone real. Auditoria da leva 41 a 50 concluída em relatório, sem aplicar consertos antes da aprovação.

## Auditoria dos temas antigos — leva 41 a 50 aplicada (28/12/2026)

Consertos aprovados pelo Thiago a partir do relatório da quinta leva (temas nº 41 a 50), sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas):

- **Mitologias (41–42):** Utnapishtim como sobrevivente que contou a história a Gilgamesh; arco de Vishnu (Sharanga) encordoado diante de Parashurama; Fereydun derrotou e acorrentou Zahhak no Damavand (não matou); Adonis no mito grego de origem fenícia, com Osíris no lugar de Baal. Espada de Freyr sem nome inventado (a arma entregue a Skírnir); Xolotl como deus com cabeça de cão; lança de Lugh como Gáe Assail entre os Quatro Tesouros; Vênus Cloacina pela Cloaca Máxima; Annwn, Eumênides após o julgamento de Orestes e "vodu".
- **O Intruso (43–44):** planetas gigantes (Netuno não é gasoso); Monte Rushmore como marco fora do Patrimônio Mundial da UNESCO no lugar da Torre Eiffel; enunciado dos ossos do braço sem entregar a lista; Jack Kerouac no lugar de Steinbeck na Geração Perdida; critério econômico explicitado; O Pensador como intruso por **não** ser de Michelangelo.
- **Literatura (45–46):** "Conversa de bois" como conto dos bois de Sagarana; Castro Alves na terceira geração romântica (condoreira); Clarice pelos três primeiros romances; Fernando Pessoa (português) substituído por questão brasileira de Os Sertões (Guerra de Canudos); Policarpo Quaresma sem o enunciado entregar o nome. No Mundo: agiota de Raskólnikov especificada, Yoknapatawpha no lugar de "Coronel Aureliano", Guerra e Paz com "uma das famílias centrais" e alternativas do monstro de Frankenstein em formato uniforme.
- **Curiosidades (47–48):** Firefox pelo nome (panda-vermelho); córnea como estrutura transparente sem vasos que recebe oxigênio do ar; Haddon Sundblom e os anúncios da Coca-Cola a partir de 1931 no lugar do mito da roupa verde; serotinia no lugar de "pirofitismo"; lesma com quatro tentáculos sensoriais; céu azul pelo espalhamento de Rayleigh; mel sem absoluto e "Oscars". No Expert: Guillotin propôs a guilhotina (sem "Guichard" inventado); o "quack" do pato produz eco fraco; doença da urina de xarope de bordo pelos aminoácidos de cadeia ramificada; patente do hidrante como história popular; olhos vermelhos sem a retina como segunda certa; cachalote como som animal mais intenso medido; Chapeleiro vende chapéus; Rodínia datada de ~1 bilhão de anos com Colúmbia no lugar de Pannotia; estudo do cérebro de Einstein atribuído e marcado como contestado.
- **Ciências e Tecnologia 2 (49) e Esportes 2 (50):** RNA mensageiro (RNAm), Coroa solar, Higgs e partículas elementares, grupo carboxila, uma das sondas do Golden Record (Voyager 2 também carrega), gato de Schrödinger como experimento mental. Esportes atualizado: ouro de Lucas Pinheiro Braathen no esqui alpino em Milão-Cortina 2026, primeira medalha do Brasil em Jogos de Inverno; prova mais longa do atletismo olímpico hoje é a maratona (50 km da marcha fora do programa após Tóquio 2020).
- **Duplicatas substituídas por perguntas novas do mesmo nível:** 47 Q09 (fusos da França ≈ nº 21) virou maior consumo de café per capita (Finlândia); 47 Q18 (bandeira do Nepal ≈ nº 31) virou bromo, único outro elemento líquido à temperatura ambiente; 47 Q19 (corcovas do camelo = nº 02 Q06) virou maiores olhos do reino animal (lula-colossal); 48 Q08 (cérebro da formiga ≈ nº 04 Q20) virou esqueleto do tubarão sem ossos, todo de cartilagem.
- **Embaralhamento mecânico nos dados** (não em tempo de jogo, para manter a sincronia host/convidados): posição da correta redistribuída para 5/5/5/5 nos temas 43, 44, 46, 49 e 50. No 49, tamanho das alternativas nivelado (correta era a mais longa em 14/20; deixou de ser sistematicamente a mais longa).

Estrutura conferida depois dos consertos: 69 temas/1.380 perguntas, 20 perguntas por tema, 4 alternativas, resposta única válida, sem alternativa duplicada; distribuição da correta 5/5/5/5 em 43, 44, 46, 49 e 50; JSX transformado com Babel Standalone real sem erro.

## Auditoria dos temas antigos — leva 52 a 61 aplicada (28/12/2026)

Consertos aprovados pelo Thiago a partir do relatório de auditoria da sexta leva (temas nº 52 a 61), sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas):

- **Mundo Mágico e Divertido (52) e Descobertas do Pequeno Curioso (53):** marcados como temas de **8 a 12 anos** (campo `age`, saem do bolo Geral da Maratona e entram no filtro kids) e ganharam explicação (`why`) nas 20 perguntas de cada um, no padrão dos temas kids novos. No 52, os distratores obscuros da Ariel (Adella/Aquata/Andrina) viraram princesas conhecidas (Bela, Jasmine, Moana). No 53, a pergunta dos continentes passou a seguir o modelo ensinado na escola no Brasil (seis continentes, com a América unificada, agora entre as opções e marcada); fotossíntese como nome do processo; "espinha" como os ossinhos que tiramos antes de comer; Amazônia como maior floresta tropical do mundo (sem o apelido "pulmão do mundo").
- **Dinossauros (54 e 55):** no Paleontólogo Expert, a crista do Parassaurolofo foi especificada como longa, tubular e curvada para trás, eliminando a segunda resposta defensável (Lambeossauro). No Exploradores Jurássicos, nenhum conteúdo mudou — só a redistribuição da posição da correta.
- **Franquia Jurássica (56):** título corrigido para "Jurassic World: Domínio" (não existe "Jurassic Park: Domínio"); enunciado de onde os dinossauros vivem ao lado dos humanos reescrito; T. rex escapando após Nedry desligar o sistema elétrico das cercas (a tempestade deixou de ser segunda causa defensável); "Ilha das Cinco Mortes" (arquipélago, não ilha) trocada por Ilha de Galápagos entre os distratores.
- **Nº 57 virou tema permanente "Vitória (ES)":** deixou de ser quiz de aniversário/efeméride — nome novo no catálogo (mesma chave interna, recordes preservados), enunciado sem o "Hoje, 8 de setembro" e Q20 substituída pela emancipação política de 1823 (elevação à categoria de cidade, conferida no IBGE e na Prefeitura de Vitória), sem entregar nem depender da data de fundação. "Ilha do Mel" (também apelido de Vitória) virou "Cidade Luz" entre os distratores do apelido "Vix"; enunciados das Paneleiras e do Parque Pedra da Cebola reescritos para não entregarem a resposta.
- **Kids 10 a 14 (58, 59 e 61):** em Animais e Natureza, "Cera de vela comum" virou "Manteiga" (abelha também produz cera) e o pinguim passou a viver "principalmente em regiões frias do Hemisfério Sul". Em Espaço e Planetas, o comprimento das alternativas foi nivelado nas Q01, Q10, Q17 e Q20 (a correta era frase completa contra distratores curtos; a correta deixou de ser a mais longa nessas quatro). Em Esportes, distratores inventados trocados por esportes reais: "Triatlo a pé" virou Remo; "Futevôlei com raquete" e "Badminton de praia" viraram Vôlei de praia e Futebol de areia. Geografia do Brasil Kids (60) estava OK e não foi mexido.
- **Embaralhamento mecânico nos dados** (não em tempo de jogo, para manter a sincronia host/convidados): posição da correta redistribuída para **5/5/5/5** nos temas antigos com viés — 52, 53, 54, 55, 56 e 57 (antes: A=1 no 52; C=11 no 53 e no 55; C=10 no 54; A=0 no 56 e no 57). Os temas 58 a 61 já estavam 5/5/5/5 e mantiveram a distribuição.

Estrutura conferida depois dos consertos: 69 temas/1.380 perguntas, 20 perguntas por tema, 4 alternativas (exceto os dois "Qual Veio Primeiro?", de 2 alternativas por desenho), resposta única válida, sem alternativa duplicada; distribuição da correta 5/5/5/5 nos temas 52 a 61; JSX transformado com Babel Standalone real sem erro.

## Auditoria — leva final 62 a 69 aplicada e auditoria encerrada (28/12/2026)

Consertos leves aprovados pelo Thiago a partir do relatório da leva final (temas kids nº 62 a 69), sem excluir nenhum tema e sem mudar contagens (69 temas/1.380 perguntas). Era a leva mais limpa da auditoria: nenhuma resposta marcada errada, posição da correta 5/5/5/5 e explicação nas 20 perguntas de cada tema — o que restava era acabamento:

- **Viés de tamanho nivelado:** a correta era a alternativa mais longa em 14/20 no Ciência Divertida Kids e 8/20 em Bichos do Brasil, Corpo Humano e Invenções e Descobertas. Corretas encurtadas (ex.: "Gelo", "Ferro", "Bombeia o sangue", "Restos de seres vivos antigos", "Mostrar norte e sul") e distratores alongados com nomes compostos reais, sem embaralhamento em tempo de jogo. Depois dos consertos, a correta é a mais longa única em no máximo 4/20 por tema da leva (0/20 no Ciência Divertida e na Matemática).
- **Duas perguntas que puniam quem sabe:** Bichos do Brasil — enunciado do caranguejo-uçá especificado pelas tocas na lama do manguezal e pela cata para comer (o siri-azul também vive em manguezal); Países e Bandeiras — bandeira dos Estados Unidos especificada pelas muitas estrelas no canto azul (Porto Rico e Cuba também têm listras e estrela).
- **Perguntas genéricas trocadas por concretas:** Filmes, Desenhos e Games — "vencer corrida" virou casca de banana no Mario Kart e "jogo de plataforma" virou cogumelo verde de vida extra no Mario; Moana especificada pelo semideus Maui.
- **Distratores defensáveis ou inventados:** medula óssea que produz sangue, casca de banana compostável e espelho quebrado sem o remendo "no lixo comum", "lupa de papel" virando estetoscópio, "Inglaterra" virando Irlanda num tema de países, hábitos de saúde com distratores plausíveis do mesmo tamanho.
- **Texto e precisão:** único PT-PT da leva corrigido ("nos pedais"); Fleming descobriu o efeito do fungo e outros transformaram em remédio; Copérnico propôs (não "descobriu") o heliocentrismo; som que empurra "o ar ou a água ao redor"; crânio como caixa de ossos duros; Brasil na parte sul do continente americano; Holanda com o nome oficial Países Baixos na explicação; chamada de vídeo especificada; why da multiplicação por 10 sem o vício do "zero no fim"; conto de João sem o título entregando a resposta.

Estrutura conferida depois dos consertos: 69 temas/1.380 perguntas, 20 perguntas por tema, 4 alternativas, resposta única válida, sem alternativa duplicada, posição da correta 5/5/5/5 preservada nos temas 62 a 69, JSX transformado com Babel Standalone real sem erro.

**Auditoria encerrada.** Com esta leva, os 69 temas e as 1.380 perguntas do catálogo foram auditados e todos os consertos aprovados foram aplicados e publicados, leva a leva, sem excluir nenhum tema: 60 temas consertados ou refeitos nas levas anteriores, o nº 28 refeito como Retrospectiva 2025, o nº 57 como tema permanente Vitória (ES), as 18 imagens quebradas do Capas de Disco substituídas (80/80 imagens carregando) e os consertos leves finais dos kids. O que resta fora da auditoria está registrado no resumo geral: explicações das cerca de 1.100 perguntas antigas (passo 3 da Bancada Mestra), posição da correta ainda concentrada em temas antigos não redistribuídos, categorização por idade dos temas antigos e calibração do topo das faixas kids.

## Vitrine de Desafios esvaziada (29/12/2026)

Por decisão do Thiago na reorganização do QuizVerso, os 6 desafios curados antigos (Bichos do Brasil, Matemática Divertida, Espaço e Planetas, Geografia do Brasil, Conhecimentos Gerais e História do Brasil) **saíram da aba Desafios**. A vitrine fica em estado vazio elegante, no mesmo padrão catálogo/Horizonte Calmo aprovado (hero em tela cheia, selo "Em breve", "Novos desafios em breve" e a explicação do novo formato), preparando a nova arquitetura desenhada no documento do catálogo: desafios como **lançamentos exclusivos com janela de 1 mês e ranking de recorde**; encerrada a janela, o quiz entra também no modo sala (Arena). Nenhuma data de lançamento é anunciada na tela.

- **Nenhum tema ou pergunta foi apagado**: os temas que alimentavam os desafios continuam jogáveis em Treino, Maratona e Arena. Contagens intactas: 69 temas/1.380 perguntas.
- **Recordes antigos preservados, sem exibição**: os recordes já salvos dos 6 desafios removidos continuam guardados no aparelho (`quizverso_challenge_best`), nos `leaderboards/desafio-{id}` e no espelho `users/{uid}/bests` — a leitura/migração de recordes passou a tratar as chaves `desafio-*` de forma genérica (com `LEGACY_CHALLENGE_IDS` só para a migração legada), então nada se perde nem é sobrescrito. Nenhum ranking de desafio removido é exibido.
- **Home e Novidades ajustadas**: sem desafio em destaque do dia, a linha do hero e o card grande de Novidades mostram "Novos desafios em breve" levando à vitrine; o card do modo Desafios, a demonstração visual e o detalhe do modo descrevem o novo formato ("Em breve"). A notícia "Desafios estilo catálogo" virou "Novos desafios em breve".
- **Missões e conquistas sem travar ninguém**: a missão diária rotativa "Complete um Desafio" saiu da rotação enquanto a vitrine estiver vazia (rotativa agora entre tema novo, Arena e Maratona), e a descrição da missão de partida não cita mais Desafios. A conquista "Desafiante" foi mantida: quem já concluiu um desafio mantém a conquista e o progresso; ela volta a ser conquistável quando os novos desafios chegarem.
- **Infraestrutura pronta**: `CHALLENGES` ficou como lista vazia e todo o fluxo (vitrine, card de informações, partida, recorde, abandonar, destaque do dia com proteção para lista vazia) continua no código — lançar o primeiro desafio da nova arquitetura é preencher a lista de novo, sem reconstruir a tela.

## Missões só solo + relógio de renovação (29/12/2026)

Por decisão do Thiago, nenhuma missão depende mais de outra pessoa: a missão diária rotativa **"Jogue uma Maratona"** saiu da rotação (a Maratona exige outra pessoa no mesmo aparelho) e a rotativa **"Desafie alguém na Arena"** saiu junto, pelo mesmo motivo. A rotativa agora gira entre três missões cumpríveis sozinho a qualquer hora, com o mesmo resgate de **+30 XP**: **Jogue um tema novo**, **Jogue um Treino** e **Conclua 2 partidas hoje**. As demais missões não mudaram: diárias de concluir 1 partida e acertar 10 perguntas (+30 XP) e semanais de 5 partidas e 3 temas diferentes (+80 XP), todas cumpríveis no Treino. Arena e Maratona continuam contando para as missões gerais de partida/acertos e para o XP de partida — só deixaram de ser exigidas. Desafios segue fora das missões enquanto a vitrine estiver vazia.

- **Migração sem perda**: quem já jogou Treino hoje antes da atualização tem o progresso reconhecido (contador novo de Treino no dia, com reserva derivada dos contadores antigos). No dia da troca (até 31/12/2026), quem já cumpriu a rotativa antiga de hoje (Arena/Maratona) e ainda não resgatou mantém o resgate daquele dia; quem já resgatou não resgata a missão nova de novo no mesmo dia. Claims já feitos, XP, nível, sequência de dias e álbum ficam intactos.
- **Conquista Maratonista histórica**: saiu do caminho de progresso e entrou **Primeiro Treino** (concluir uma partida no Treino) no lugar. Quem já conquistou Maratonista mantém o selo para sempre, exibido como conquista histórica só para quem já tem — nunca bloqueia missão, XP ou nível. A conquista "Desafiante" segue como estava.
- **Período em America/Sao_Paulo + relógio**: dia e semana das missões (semana de segunda a domingo, como já era) agora viram no horário de São Paulo para todo mundo, não mais no fuso do aparelho — as chaves salvas continuam `AAAA-MM-DD`, então para quem já jogava nesse fuso nada muda. Na página **Sua jornada**, abaixo de "Missões de hoje" e de "Missões da semana", um relógio discreto mostra quanto falta para renovar (ex.: "Faltam 4h 12min para as missões de hoje renovarem — sem pressa, nada se perde."), atualizando ao vivo sem girar nem piscar: o texto muda por minuto, com segundos só nos últimos 10 minutos e sem segundos para quem usa `prefers-reduced-motion`. Perto da virada (menos de 2h), o selo ganha um tom âmbar leve, sem linguagem de cobrança.
- Nenhum tema ou pergunta foi mexido: contagens intactas em 69 temas/1.380 perguntas.

## Curva progressiva de níveis + compartilhar conquista/nível (29/12/2026)

Por decisão do Thiago, cada nível ficou mais difícil que o anterior. Saiu a regra fixa de **300 XP por nível** e entrou a **curva progressiva**: do nível 1 para o 2 são **150 XP**, e cada nível seguinte pede **100 XP a mais** que o anterior (250, 350, 450, 550, ...). Custo para sair do nível L: `150 + 100×(L−1)` XP; XP acumulado para alcançar o nível L: `50×(L²−1)` — nível 2 = 150, 3 = 400, 4 = 750, 5 = 1.200, 10 = 4.950, 20 = 19.950. A economia de ganho não mudou: partida concluída vale 50 XP + 5 XP por acerto (teto de 100 XP de acertos), missão diária resgatada 30 XP e semanal 80 XP.

- **Regra escrita na tela**: a página **Sua jornada** explica a curva com exemplos e mostra quanto falta para o próximo nível; a seção da jornada na home também mostra o que falta. A barra de progresso acompanha o trecho atual sem voltar para trás.
- **Conversão sem perda**: quem já jogava mantém o **XP total acumulado** e o nível atual vira **piso** — se a curva nova colocaria o jogador abaixo do nível atual, ele mantém o nível e só volta a subir quando o XP alcançar o próximo patamar da curva nova (ex.: 2.700 XP era nível 10 na regra antiga e continua nível 10, com 3.300 XP até o nível 11). Abaixo do nível 5 a curva nova é mais leve que a antiga, então ninguém é prejudicado no começo; no nível 5 as duas empatam em 1.200 XP. O piso é guardado em `modeCounts["nivel-piso"]` porque as regras atuais do Firebase (`users/{uid}/profile` com `$other` fechado) não aceitam campo novo no perfil — assim o piso sincroniza com a conta Google sem quebrar a gravação, e os campos locais da curva são retirados antes de gravar no servidor. Na fusão aparelho/conta, o piso não cresce sozinho a cada login; um lado ainda na regra antiga só manda no piso se tiver mais XP (jogou em outro aparelho e não pode descer).
- **Botão de compartilhar conquista e nível**: cada conquista desbloqueada na página da jornada tem **🔗 Compartilhar conquista**, subir de nível (partida ou resgate de missão) mostra o aviso com **🔗 Compartilhar**, e o card de nível da jornada tem **🔗 Compartilhar nível**. O compartilhamento gera no aparelho do jogador, via canvas e sem servidor, um **card vertical 1080×1350** na identidade Horizonte Calmo — cachorros no horizonte, azul-marinho, constelação fina, conquista ou nível em destaque e o endereço do jogo — e usa o compartilhamento nativo com imagem + texto envolvente com o link oficial (https://thiagoogestor.github.io/QUIZ4.0/) quando o aparelho aceita; a reserva é **baixar a imagem e copiar o texto**. Instagram recebe pela folha de compartilhamento do aparelho ou pela imagem salva; o site não posta direto no Instagram. Evento `compartilhar` no GA4 só com tipo/formato (e id da conquista), sem dado pessoal. Era a ideia anotada nas pendências em 29/12/2026, agora implementada.
- Nenhum tema ou pergunta foi mexido: contagens intactas em 69 temas/1.380 perguntas. Missões, conquistas, álbum, recordes e multiplayer intactos.

## Correção do card de conquista + conquistas lendárias (29/12/2026)

Correção a partir de print do Thiago: **Primeiro Treino mostrava 1/1 mas o card não acendia como conquistada**. A causa: o estado visual dependia só do carimbo salvo em `profile.achievements`, e quem tinha jogado Treino antes de a conquista existir tinha a meta atingida sem carimbo. Agora o card acende quando a **meta é atingida** (calculada dos dados reais do perfil) ou quando já existe carimbo — critério conferido em todas as conquistas, incluindo a contagem de conquistadas. Nenhum progresso foi apagado; na próxima partida concluída, o carimbo é gravado normalmente.

Na mesma leva, desenho aprovado pelo Thiago: **camada de conquistas lendárias**, raras e de longo prazo — praticamente impossíveis no curto prazo, para grandes jogadores terem esse diferencial. São 6, diferenciadas na tela com selo **✦ Lendária**, borda violeta/ciano e brilho contido na identidade Horizonte Calmo, e declaradas na página da jornada como conquistas raras que **não bloqueiam missões, XP, nível nem o caminho normal de progresso**:

- 🌌 **Horizonte distante** — alcançar o nível 25 na curva progressiva.
- 🗺️ **Cartógrafo do QuizVerso** — jogar os 69 temas do álbum.
- 🏛️ **Recordista supremo** — recorde salvo em 50 temas.
- 🔥 **Cem dias de horizonte** — jogar em 100 dias seguidos.
- 🎖️ **Quinhentas partidas** — concluir 500 partidas.
- 💎 **Perfeição absoluta** — 3 partidas perfeitas seguidas, sem errar nenhuma pergunta (conta Treino, Desafio e Arena de tema único; Maratona não entra nem quebra a sequência).

Entrou também a conquista normal ✨ **Partida perfeita** (acertar todas as perguntas de uma partida), que alimenta o caminho até a lendária de perfeição. O card compartilhável de conquista lendária sai com o selo "Conquista lendária desbloqueada". Contagens intactas: 69 temas/1.380 perguntas.

## Popup de subida de nível (30/12/2026)

Pedido do Thiago: ao passar de nível, um popup aparece parabenizando e oferecendo compartilhar a conquista. Implementado na identidade Horizonte Calmo — arte do horizonte com os cachorros no topo do card, azul-marinho, selo "Novo nível alcançado", título "🎉 Parabéns! Nível X", quanto falta de XP para o próximo nível e dois botões: **🔗 Compartilhar conquista** (o mesmo card vertical 1080×1350 gerado no aparelho, com texto envolvente e link oficial) e **Continuar jogando**, além do X de fechar.

- **Quando aparece**: uma vez por subida de nível, só no momento natural de fim de partida (Arena, Treino, Maratona ou Desafio) ou de resgate de missão — nunca no meio de uma partida em andamento. Como o popup nasce do evento de XP e não fica salvo, recarregar a página não repete o parabéns. Se o jogador subir mais de um nível de uma vez, o popup mostra o nível final ("saltou do nível A direto para o nível B").
- **Acessível**: `role="dialog"` com `aria-modal`, título e descrição ligados, foco entra no botão Continuar jogando ao abrir e volta para onde estava ao fechar, Tab preso nos botões do popup, Esc fecha e tocar fora fecha.
- **Movimento**: só a entrada pontual do card, desligada com `prefers-reduced-motion`; nada de animação contínua girando.
- A faixa de aviso da jornada continua mostrando o XP ganho (e o compartilhar da conquista desbloqueada, se alguma também abriu na mesma partida); o compartilhar do nível mora no popup. Evento `subiu_nivel` no GA4 só com o nível alcançado, sem dado pessoal. Contagens intactas: 69 temas/1.380 perguntas.

## Aba Novidades — jornal do jogo (30/12/2026)

Decisão do Thiago a partir do comparativo de modelos de jornal de games/entretenimento: a aba **Novidades** virou o jornal oficial do QuizVerso no **formato Fortnite adaptado** — feed cronológico de atualizações do jogo, sem a parte social. Nada de reações, comentários ou seguidores: cada matéria anuncia algo real e leva direto ao destino anunciado dentro do jogo.

- **Feed cronológico** (da matéria mais recente para a mais antiga), na identidade Horizonte Calmo — azul-marinho quase preto, arte com os cachorros no horizonte, constelação fina como divisora e nenhuma animação contínua girando. Cada post tem **capa larga** (16:9), selo de categoria, **tempo relativo** ("ontem", "há 2 dias") junto da **data**, manchete clara, resumo curto, botão **Ler matéria** e **botão principal** para o destino anunciado.
- **Matéria em página própria dentro do jogo**: categoria, tempo relativo e data, manchete, linha fina (resumo), capa larga, texto completo em seções com subtítulos, botão de ação para o destino (depois da capa e repetido no fim, num card "Quer ver de perto?") e **matérias relacionadas** ("Continue lendo", 3 cards) no fim, com volta para o feed.
- **Primeiras matérias, só com fato real** (sem número nem data inventados; datas de entrada de cada novidade): "Novos desafios a caminho, com janela de 1 mês e ranking" (29/12/2026 → vitrine de Desafios, que segue em breve); "Sua jornada ganhou missões gentis e conquistas lendárias" (29/12/2026 → Sua jornada); "Catálogo auditado: 69 temas e 1.380 perguntas" (28/12/2026 → Treino, catálogo de temas); "Nova identidade: Horizonte Calmo, com os cachorros no horizonte" (28/12/2026 → página inicial).
- **Home e menu apontando para a aba**: os itens "Novidades" do menu (desktop e celular) e do rodapé abrem a aba; a seção Novidades da home virou prévia do jornal com as matérias mais recentes (capa, data, resumo, botão de destino e "Ler matéria") e botão **"Abrir a aba Novidades"**. Matéria nova se publica acrescentando um item em `NEWS_POSTS` no `index.html` (id, categoria, data, manchete, resumo, capa, corpo em seções e destino interno: `home`, `jornada`, `treino` ou `desafios`) — o feed ordena sozinho.
- **Medição**: eventos GA4 `abrir_novidades`, `abrir_materia` (parâmetro `materia` = id da matéria) e `novidade_destino` (`materia` + `destino`), só comportamento agregado, sem dado pessoal, no mesmo padrão do funil existente.
- **Preservado**: modos (Arena, Treino, Maratona), recordes, jornada/missões/conquistas, GA4 e a vitrine de Desafios vazia em breve — a matéria de Desafios leva à vitrine como ela está, sem anunciar data. Contagens intactas: 69 temas/1.380 perguntas (bloco de temas sem nenhuma alteração).

## Regra de Layout aplicada — home e tela de pergunta (30/12/2026)

Primeira passada da **Regra de Layout do QuizVerso** (documento permanente da regra, montado a partir dos materiais de arte e design), com o objetivo do Thiago de tirar a cara de jogo programado por IA. Só evolução visual: nenhuma regra de jogo, pontuação, contagem ou fluxo funcional mudou. A vitrine de Desafios estilo Netflix, aprovada como perfeita, não foi tocada (segmento conferido idêntico ao anterior).

- **Tokens únicos no CSS** (`qv-btn`, `qv-section`, `qv-h1/h2`, `qv-badge`, `qv-alt`, `qv-timer`): espaçamento só da escala 4–64, margem lateral 16/24/32px, respiro de seção de 48px, tipografia em escala fechada (hero 32/40px, título de seção 24px, texto de leitura nunca abaixo de 14px, metadado 13px), raio consistente (12px botões/cards pequenos, 20px cards grandes) e números tabulares onde se comparam pontos e tempo.
- **Botões em 3 níveis no jogo inteiro** pelo componente `Button`: primário branco dominante (mínimo 56px), secundário de contorno (48px) e terciário só texto. Saíram o cinza de template, o violeta concorrendo com o branco e os botões em caixa alta; rótulo é verbo + objeto, sem emoji em botão.
- **Home**: uma ação principal por seção, hero com "Jogar agora" dominante e "Entrar com código" secundário, navegação com toque de 48px e sem emoji, cards sem sombra pesada nem degradê de fundo, selos num padrão só, emoji decorativo fora de card/botão/navegação, contraste do texto de apoio elevado (branco a 75%/60% sobre o azul-marinho, acima de 7:1) e modal do tema nos mesmos tokens, com fechar de 48px.
- **Tela de pergunta (Treino, Maratona, Desafio e Arena)**: pergunta como título de 24px, alternativas com mínimo de 56px, raio de 12px e resposta imediata ao toque sem escala que desloca o layout; barra de tempo fina em ciano que vira âmbar nos últimos 5 segundos, com os segundos em texto legível ao lado (sem número de 10px dentro da barra e sem brilho); sequência sem emoji; abandonar/desistir/sair como ação terciária longe da principal.
- **Feedback e ranking parcial**: acerto/erro com cor + símbolo + texto ("✓ Certa" / "✕ Sua resposta" na alternativa, "✓ Você acertou!" / "✕ Não foi dessa vez."), explicação sem emoji, painel com respiro da escala e botão de avançar primário dominante; ranking com linhas de 48px, pontos tabulares e barra de progresso em ciano.
- **Movimento**: só feedback pontual já existente (pop/shake curtos), respeitando `prefers-reduced-motion`; nada de animação contínua girando.
- **Validação**: JSX transformado e analisado com Babel Standalone real, catálogo idêntico ao anterior (69 temas/1.380 perguntas, 20 por tema), `CHALLENGES` segue vazio, segmento da vitrine de Desafios idêntico byte a byte, marcadores de fluxo (entrar, responder, ler feedback, avançar) conferidos e contraste calculado. Sem conferência visual em aparelho real nesta leva.
- **Próximas telas** na mesma regra: páginas de modo (Arena/Treino/Maratona), sala de espera, jornada, aba Novidades e pódio/fim de partida.

## Direção editorial cinematográfica + calor acolhedor — protótipo home e pergunta (30/12/2026)

Aprovação do Thiago a partir das 5 direções visuais pesquisadas em referências reais (Pinterest complementado por Behance/Dribbble): **opção 3, editorial cinematográfico, com o calor da opção 2, livro de histórias acolhedor**, em protótipo só da **home** e da **tela de pergunta** (incluindo feedback e ranking parcial) antes de aplicar no restante. Só evolução visual: nenhuma regra de jogo, pontuação, contagem ou fluxo funcional mudou. A vitrine de Desafios estilo Netflix segue intocada (segmento conferido idêntico byte a byte).

- **Home como revista do jogo**: hero alinhado à esquerda sobre a arte dos cachorros, com linha de abertura quente ("Capítulo zero — comece aqui"), manchete grande em creme e uma ação principal dominante ("Jogar agora"); seções com abertura editorial (linha fina quente + etiqueta + manchete), sem cabeçalho centralizado repetido.
- **Modos como capítulos numerados**: 01 Arena, 02 Treino, 03 Maratona, 04 Desafios — numeral grande vazado em tom quente, título como manchete, promessa e detalhe em texto corrido, imagem contida ao lado e ação secundária "Entrar no modo →", separados por linhas finas em vez de cards genéricos com texto sobre foto.
- **Menos cards na home**: jornada virou faixa editorial entre linhas; Novidades e Funcionalidades perderam a caixa de card (imagem contida, número quente, texto abaixo, separadas por linha fina); fileiras de temas ganharam número de seção; chamada final alinhada à esquerda com "Última chamada" sobre a arte do horizonte.
- **Acento quente pontual** (`--qv-warm` #f2c078, contraste 11,97:1 sobre o azul-marinho) e **creme** (`--qv-cream` #fdf3e3, 18,17:1) nas manchetes: o calor da opção 2 sem sair do Horizonte Calmo — cachorros com presença, constelação fina, roxo/ciano seguem só como acento da logo e cor de informação.
- **Pergunta como manchete**: enunciado maior em creme (28/32px), metadados em etiqueta curta (pergunta X de Y, tema, acertos e pontos tabulares com os pontos no tom quente), barra de tempo mais fina e alternativas **separadas por linhas** em vez de caixas — toque mínimo de 64px, formas ▲◆●■ maiores e visíveis, resposta imediata ao toque com filete quente à esquerda.
- **Feedback e placar editoriais**: feedback sem caixa colorida — linha superior na cor do estado (verde acerto, rosa erro), manchete do resultado, pontos grandes tabulares, explicação com respiro de leitura e avançar primário dominante; ranking parcial e ao vivo como placar de jornal (posição numerada em tom quente, linhas finas, pontos tabulares), times sem caixa, com número grande.
- **Regra de Layout conferida** (checklist): uma ação principal por tela, espaçamento da escala, cor com função e segundo sinal além da cor (forma + símbolo + texto), contraste calculado, toque generoso, emoji fora de botão e contido, nada da lista "cara de IA", movimento só pontual respeitando `prefers-reduced-motion`.
- **Validação**: JSX transformado com Babel Standalone real sem erro, catálogo idêntico ao anterior (69 temas/1.380 perguntas, 20 por tema), `CHALLENGES` segue vazio, segmento da vitrine de Desafios idêntico, marcadores de fluxo (entrar, responder, ler feedback, avançar) conferidos. Sem conferência visual em aparelho real nesta leva — o protótipo pede o olho do Thiago no celular.
- **Se aprovar, aplicar no restante**: páginas de modo (Arena/Treino/Maratona), sala de espera, jornada, aba Novidades, pódio/fim de partida e modal do tema, nos mesmos tokens editoriais.

## Identidade editorial em todas as páginas + fim do arquivo único (30/12/2026)

Aprovação do Thiago para aplicar a direção editorial cinematográfica com calor acolhedor (protótipo da seção anterior) em **todas as páginas restantes** e, na mesma leva, **sair do arquivo único** (passo 4 da Bancada Mestra): o celular não compila mais JSX nem gera o CSS do Tailwind a cada abertura. Só evolução visual e de estrutura: nenhuma regra de jogo, pontuação (500–1.000 + bônus de sequência), missão/XP/curva de nível, conquista, fluxo funcional ou texto de regra mudou. A vitrine de Desafios estilo Netflix segue intocada (segmento conferido idêntico byte a byte, sha256 `b3e01218…`). **PWA instalável continua guardado para depois**, por decisão do Thiago: nenhum manifesto ou service worker entrou nesta leva.

### O que mudou em cada página

- **Arena (criar/entrar em sala)**: hero de modo com abertura quente e manchete em creme; rótulos editoriais, campo de código em creme, times como chips de 48px, Google como ação secundária (a principal é criar/entrar), erro como aviso com filete, alternar criar/entrar como ação terciária.
- **Sala de espera**: abertura "Arena" + manchete, código da sala grande em creme entre linhas tracejadas quentes, jogadores como placar de jornal, temas em linhas finas (selecionado com filete quente, como nas alternativas), filtro por idade em chips sem emoji, estado vazio da busca editorial e espera do convidado como estado desenhado ("Aguardando o anfitrião").
- **Treino e Maratona (entrada)**: heros editoriais; busca sem emoji e limpar com toque de 48px; seleção de tema/categoria com anel quente e recorde em tom quente; Maratona em capítulos numerados (01 Jogadores, 02 Tempo, 03 Categoria), chips de tempo sem emoji e remover jogador com 48px.
- **Fim de partida (Treino, Maratona e pódio da Arena)**: abertura de resultado, manchete em creme (vencedor da Maratona como manchete), pontos grandes tabulares em creme (sai o degradê no número), recorde em tom quente, placar final numerado 01/02/03 em vez de medalhas, compartilhar primário, voltar secundário, sair terciário. Confete agora cai **uma vez só**, sem loop contínuo.
- **Jornada**: nível como manchete sobre a arte, progresso em linha fina quente, estatísticas em linhas editoriais (partidas, álbum, conquistas, sequência), missões como linhas de jornal com selo de XP quente e resgate primário, conquistas em cards editoriais (acesa com filete quente; lendária com selo e filete violeta), álbum em linhas com recorde à direita e filtro em chips.
- **Novidades (feed e matéria)**: jornal editorial — masthead com abertura quente e manchete em creme, matérias separadas por linha forte com capa larga de canto discreto, categoria em tom quente, manchete em creme, botão de destino primário e "Ler matéria" secundário (sem caixa alta), matéria com manchete grande e relacionadas no mesmo padrão. O formato Fortnite adaptado (feed, capa, tempo relativo, destino) foi mantido.
- **Modal do tema, confirmações e popup de nível**: painel editorial de canto 20px, manchete em creme, fechar de 48px, estatísticas em linhas, confirmar destrutivo em vermelho com contraste conferido (6,29:1), cancelar secundário; popup de nível com abertura quente e compartilhar primário, sem emoji em título/botão.
- **Avisos e estados**: sala encerrada, anfitrião desconectou, desistência, aviso de jornada, reconectando após atualizar e buscas vazias no mesmo sistema de aviso editorial (filete na cor do estado), botões de 48px e emoji fora de botão.
- **Correção de brinde**: duas classes de opacidade inválidas (`/72` e `/92`) que o Tailwind nunca gerou — nem no CDN — viraram `/70` e `/90`; o véu dos cards de tema e o fundo dos cabeçalhos fixos agora aparecem como desenhado.

### Nova estrutura de arquivos (como editar e publicar daqui em diante)

O jogo publicado continua sendo HTML/CSS/JS estático no GitHub Pages, na mesma URL e com o mesmo link `?sala=CÓDIGO`, mesmo Firebase/regras, mesmo GA4 e mesmos recordes/jornada. O que mudou é a organização:

| Arquivo | O que é | Quem baixa |
|---|---|---|
| `index.html` (3,8 KB) | Página enxuta: metadados, GA4, fontes e as referências aos arquivos abaixo | Jogador |
| `assets/data-quizzes.js` (330,6 KB) | Catálogo: 69 temas/1.380 perguntas (`const QUIZZES`), conteúdo idêntico ao anterior | Jogador |
| `assets/app.js` (196,9 KB) | App **já compilado e minificado** a partir da fonte | Jogador |
| `assets/tailwind.css` (40,7 KB) | Utilidades do Tailwind geradas no build, só as usadas | Jogador |
| `assets/app.css` (17,0 KB) | Identidade própria (Horizonte Calmo + editorial) | Jogador |
| `assets/*.svg` | Artes existentes, sem alteração | Jogador |
| `src/app.jsx` | **Fonte do app** (JSX) — é aqui que se edita o jogo | Só quem desenvolve |
| `src/tailwind-input.css`, `tools/build.mjs`, `tools/tailwind.config.cjs`, `package.json` | Build local | Só quem desenvolve |

Antes, cada abertura baixava o `index.html` de 653,9 KB **mais** o Babel Standalone (~2,9 MB) e o compilador do Tailwind via CDN, e o aparelho compilava o JSX e gerava o CSS na hora. Agora baixa ~589 KB próprios no total (antes ~654 KB só do HTML, sem contar os compiladores) e **não compila nada**: abre direto. Com a compressão do GitHub Pages, são ~151 KB próprios na rede (índice 1,5 + Tailwind 7,4 + app.css 4,7 + dados 88,0 + app 49,6 KB), contra ~165 KB só do HTML antigo — e sem os compiladores.

**Para editar daqui em diante:**

1. Perguntas/temas: editar `assets/data-quizzes.js` (não renomear as chaves dos temas: recordes, álbum e salas usam a chave como identidade). Não exige build, mas rode o build mesmo assim para atualizar o selo de versão.
2. Jogo/telas: editar `src/app.jsx`. Estilos próprios: `assets/app.css`. **Nunca editar `assets/app.js` nem `assets/tailwind.css` na mão** — são gerados.
3. Rodar `npm install` (uma vez) e `npm run build`: compila o JSX com Babel, minifica, gera o Tailwind estático e carimba o selo de versão (`?v=…`) no `index.html`, para o navegador não misturar arquivo velho com novo.
4. Conferir o jogo localmente e publicar `index.html` + `assets/` + `src/` **da mesma leva**, num commit íntegro. Nunca publicar estado intermediário quebrado.

### Validação desta leva

- Catálogo idêntico em conteúdo ao anterior (comparação profunda): 69 temas, 1.380 perguntas, 20 por tema, 280 com explicação; `CHALLENGES` segue vazio; segmento da vitrine de Desafios idêntico byte a byte (20.073 bytes, mesmo sha256).
- JSX compilado com Babel Standalone 7.26.4 (mesma versão que o CDN servia) sem erro; `assets/app.js` e `assets/data-quizzes.js` analisados sem erro de sintaxe; 563 classes conferidas e nenhuma sem CSS gerado; contraste calculado dos pares principais (creme 18,17:1, quente 11,97:1, branco 75% 11,12:1, metadado 60% 7,29:1, perigo 6,29:1).
- Simulação funcional do app compilado em dois "aparelhos" (jsdom + Firebase falso em memória): home, criar sala, código inválido com erro, convidado pelo link `?sala=`, espera, tema, contagem, 20 perguntas com acerto/erro, feedback com leitura, ranking parcial, pódio, compartilhar, voltar à espera e sair; Treino completo (resultado, jogar de novo, abandonar com confirmação, timeout), Maratona sem tempo (avanço de 2 casas, passar o aparelho, encerrar com confirmação, vencedor, jogar de novo), jornada (missão resgatada, Primeiro Treino aceso, 6 lendárias, álbum), popup de subida de nível, Novidades (feed → matéria → destino), Desafios em breve, modal do tema (abre e fecha no Esc), estado logado com Google e refresh restaurando a mesma sala.
- Funções reais simuladas: pontuação (1.000 instantâneo, 500 no limite, bônus de sequência travado em +250), curva de nível (150/250/350 XP, piso sem descer), 5 missões todas solo, resgate uma única vez, conquista legada acendendo pelo progresso sem carimbo, lendárias só no limite, fusão de perfis sem perder progresso e bolo da Maratona por categoria.
- **Não testado em aparelho real, 2 dispositivos reais nem login Google real** — a simulação usa Firebase falso. Roteiro desse teste: (1) abrir o jogo no celular e conferir a home e uma página de modo; (2) criar sala num aparelho, entrar pelo QR/código em outro, jogar 2–3 perguntas conferindo feedback, ranking e pódio; (3) atualizar a página no meio da partida e confirmar que volta para a mesma sala; (4) entrar com Google, concluir um Treino e conferir recorde/jornada; (5) abrir Novidades e tocar num destino.

## PWA instalável — baixar o jogo como aplicativo (30/12/2026)

Aprovação do Thiago para tirar o PWA da lista de guardados, sobre a estrutura separada publicada no mesmo dia. O QuizVerso agora é **instalável como aplicativo** direto do navegador, sem loja, na mesma URL, com o mesmo link `?sala=CÓDIGO`, mesmo Firebase/regras, login, recordes e jornada. Instalar é opcional: quem não instalar joga no navegador como antes. Nenhuma regra de jogo, pontuação, missão ou fluxo mudou; contagens intactas (69 temas/1.380 perguntas, 280 com explicação) e vitrine de Desafios intocada.

### Como instalar

- **Android (Chrome):** abrir o jogo e tocar em **"Instalar o QuizVerso"** no rodapé da página inicial, quando o navegador oferecer; ou abrir o menu ⋮ do Chrome e escolher **"Instalar app"** / "Adicionar à tela inicial". O ícone dos cachorros entra na tela inicial e o jogo abre em tela cheia, como aplicativo.
- **iPhone/iPad (Safari):** abrir o jogo no Safari, tocar em **Compartilhar** e escolher **"Adicionar à Tela de Início"**. O ícone entra na tela inicial e o jogo abre em tela cheia. (No iPhone não existe botão de instalar dentro do site: é o caminho do próprio Safari, e a orientação discreta no rodapé explica isso só para quem está no iPhone.)
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço, quando aparecer.
- A orientação dentro do jogo é discreta: fica no rodapé da home, sem popup, some quando o jogo já está instalado/aberto como aplicativo e some para sempre no aparelho se a pessoa tocar em "Agora não".

### O que entrou

| Arquivo | O que é |
|---|---|
| `manifest.webmanifest` | Manifesto: nome QuizVerso, abertura em tela cheia (`fullscreen` com reserva `standalone`), cores Horizonte Calmo (`#050814`), idioma pt-BR e ícones |
| `assets/icon-192.svg`, `assets/icon-512.svg` | Ícones de instalação com os cachorros sobre o azul-marinho (SVG com arte embutida, como as outras artes do jogo, porque a rota de publicação aceita arquivos de texto) |
| `assets/icon-maskable-512.svg` | Ícone adaptativo do Android: fundo azul-marinho até a borda e cachorros dentro da zona segura, para o recorte circular/quadrado do sistema não cortar a arte |
| `assets/apple-touch-icon.svg` | Ícone de 180px para a tela inicial do iPhone |
| `src/sw.js` → `sw.js` (gerado no build) | Service worker: guarda os arquivos do jogo no aparelho para abrir rápido, com o selo de versão da leva carimbado pelo `npm run build` |

### Atualização segura (nunca preso em versão velha)

- **Abrir o jogo é rede-primeiro:** com internet, sempre entra a versão mais nova publicada, inclusive abrindo pelo ícone instalado. Sem internet, abre a cópia guardada no aparelho — e o link `?sala=CÓDIGO` continua abrindo o jogo (a sala em si precisa de internet, como sempre).
- Arquivos com selo de versão (`?v=...`) são imutáveis e vêm do cache; versão nova tem URL nova e baixa da rede. Ao ativar, o service worker apaga os caches das versões antigas.
- Quem está no meio de uma partida **não é recarregado à força**: a versão nova vale na próxima abertura.
- Nada de outro domínio entra no cache: Firebase, Google Analytics, fontes e imagens externas vão sempre para a rede, como antes. Por isso, sem internet abrem a estrutura e o catálogo guardados, mas Arena, login com Google e imagens externas de temas precisam de conexão.
- Para publicar daqui em diante, o fluxo é o mesmo (`npm run build` e publicar a leva inteira): o build carimba o selo novo no `index.html` e gera o `sw.js` com o mesmo selo. Nunca editar `sw.js` na mão; a fonte é `src/sw.js`.

### Validação desta leva

- Manifesto válido (nome, tela cheia, cores, `start_url`/`scope` relativos à mesma URL) e ícones conferidos nos tamanhos declarados (192, 512 e 512 maskable, arte embutida decodificando em 512×512, cachorros dentro da zona segura do maskable).
- Service worker simulado com as funções reais: instalação guarda os 17 arquivos centrais, ativação apaga cache de versão antiga, navegação online pega a versão nova da rede, navegação offline com `?sala=` abre a cópia guardada, arquivo versionado vem do cache sem rede e requisição de outro domínio (Firebase/CDN) não é interceptada.
- Servido localmente: página, manifesto (tipo `application/manifest+json`), `sw.js` e ícones respondendo 200. Catálogo idêntico: 69 temas/1.380 perguntas, 20 por tema, 280 com explicação; `CHALLENGES` segue vazio.
- **Não testado em aparelho real:** o convite de instalação do Android, o "Adicionar à Tela de Início" do iPhone e a abertura pelo ícone só se confirmam no celular. Roteiro: (1) Android — abrir o jogo no Chrome, instalar pelo rodapé ou pelo menu, abrir pelo ícone e conferir tela cheia; (2) iPhone — Safari, Compartilhar, Adicionar à Tela de Início, abrir pelo ícone; (3) nos dois — criar/entrar numa sala pelo aplicativo instalado e conferir que recordes e jornada são os mesmos do navegador.

## Tela inicial de jogo + recompensa de retorno (30/12/2026)

Nova tela inicial a partir do conceito aprovado pelo Thiago (estrutura aprendida de tela inicial de jogo mobile; marca, arte e textos são do QuizVerso/Horizonte Calmo — nada copiado de outro jogo). Só a home mudou de desenho; regra de jogo, pontuação, missões, XP de partida e fluxos seguem os mesmos, e a home editorial inteira continua abaixo.

- **Topo do jogador:** foto/emblema, nome (conta Google, nome salvo ou "Convidado"), selo de nível e linha fina de progresso de XP até o próximo nível, com os números reais da jornada. Sem moedas nem gemas inventadas. Entrar/Sair da conta continua no topo; no desktop, a navegação de seções (Modos, Temas, Desafios, Como jogar, Novidades, Jornada) continua logo abaixo.
- **Recompensa de retorno:** faixa com trilha gentil de 7 dias — Dia 1 = 10 XP, Dia 2 = 15, Dia 3 = 20, Dia 4 = 25, Dia 5 = 30, Dia 6 = 40, Dia 7 = 50 XP (missão diária vale 30 XP; a trilha inteira soma 185 XP/semana) — e botão Resgatar. **Regra declarada na tela:** uma vez por dia no fuso America/Sao_Paulo; voltar todos os dias avança a trilha; **faltar um dia só recomeça a trilha do Dia 1, sem perder XP, nível nem conquistas**; depois do Dia 7, a trilha recomeça. O resgate mora em `claimed["AAAA-MM-DD:retorno"]`, o mesmo campo das missões: persiste no aparelho, sincroniza com a conta nas regras atuais do Firebase (nenhum campo novo — o nó `profile` tem `$other` fechado) e a fusão de perfis une os resgates, então recarregar ou abrir logado em outro aparelho não resgata em dobro. Subir de nível com o resgate abre o popup de nível, como nas missões. GA4 ganha o evento agregado `resgate_retorno` (dia da trilha e XP, sem dado pessoal).
- **Presença central:** cachorros Horizonte Calmo com o nome QuizVerso, manchete curta e **um botão gigante "Jogar agora"** como ação dominante única (leva ao fluxo de sala/Arena, como antes); "Entrar com código" fica como ação secundária discreta. Destaque/Em breve e a contagem de temas/perguntas continuam no mesmo lugar.
- **Modos 01–04 em grade 2×2:** Arena, Treino, Maratona e Desafios com promessa curta e ícone de linha próprio, levando aos destinos atuais. O detalhe editorial de cada modo continua abaixo, em "Modos de jogo".
- **Navegação inferior fixa enxuta:** Jornada, Novidades, Temas (rola até as fileiras de temas da home) e Perfil (jornada/conta). Em telas largas vira uma pílula central; a navegação desktop do topo não foi quebrada. Só aparece na tela inicial — nenhuma tela de jogo ou a vitrine de Desafios ganhou barra nova.
- **Nada removido:** jornada, demonstração de como funciona, Novidades, funcionalidades, modos em capítulos, categorias, fileiras de temas, chamada final, outros projetos, rodapé e orientação de instalação do PWA seguem acessíveis abaixo ou pelas navegações.

### Validação desta leva

- Build sem erro (`npm run build`, selo novo no `index.html`/`sw.js`); catálogo idêntico: 69 temas/1.380 perguntas, 280 com explicação; `CHALLENGES` segue vazio; segmento da vitrine de Desafios conferido idêntico byte a byte (hash do trecho da tela) antes e depois.
- Funções reais da recompensa testadas: Dia 1 = 10 XP, sem resgate em dobro no mesmo dia, refresh não repete, Dia 2 = 15 XP, falta recomeça do Dia 1 sem perder XP, trilha 2→7 e recomeço (15/20/25/30/40/50/10), virada do dia em America/Sao_Paulo, nenhum campo novo para o Firebase e fusão de perfis mantendo o resgate (outro aparelho logado não duplica).
- Simulação em jsdom com o app compilado e Firebase falso, deslogado e logado: home completa (topo, recompensa, jogar, grade 2×2, navegação inferior, editorial abaixo), resgate persistido e sincronizado na conta, refresh sem repetir, navegação inferior para Jornada/Novidades/Temas/Perfil, grade para Arena/Treino/Maratona/Desafios e botão gigante para o fluxo de sala.
- **Não testado em aparelho real:** o desenho final no celular (tamanhos, respiro, barra inferior sobre o conteúdo) e o resgate com a conta Google de verdade só se confirmam no aparelho. Roteiro: (1) abrir o jogo, conferir topo/recompensa/botão/grade/barra inferior e rolar até o fim da home; (2) resgatar a recompensa, fechar e reabrir — tem que mostrar "Resgatado ✓" sem XP novo; (3) logado, conferir o mesmo em outro aparelho/navegador; (4) tocar em cada item da barra inferior e em cada modo da grade.

## Tela inicial compacta no celular (30/12/2026)

Feedback do Thiago testando a nova tela inicial no aparelho: o tamanho da letra estava muito grande e poucas coisas apareciam na tela. Ajuste só de escala e respiro abaixo de 640px, sem perder a direção aprovada e sem mudar regra de jogo, fluxo, pontuação ou recompensa; desktop intacto e vitrine de Desafios intocada.

- **Topo do jogador menor:** avatar de 44px para 36px, nome em 15px, selo de nível mais enxuto, progresso e XP em uma linha e conta como "Google"/"Sair" no celular (rótulo completo volta em telas maiores).
- **Recompensa de retorno enxuta:** botão Resgatar ao lado do título, regra em texto curto de leitura em 14px, trilha com círculos de 24px e uma linha de XP por dia (o dia continua no círculo e no rótulo acessível de cada item).
- **Presença central menor:** logo de até 320px para até 144px de largura no celular, manchete de 40px para 28px, subtítulo em 14px e respiros da escala menor. Destaque/Em breve e a contagem de temas/perguntas, informação dispensável na primeira tela, só aparecem de 640px para cima.
- **Jogar agora continua dominante:** 56px de altura e 20px de letra no celular, agora na mesma linha do "Código" (Entrar com código), em vez de empilhar os dois botões.
- **Grade de modos compacta:** tiles com mínimo de 112px (antes 144px), título em 18px, promessa em 14px, ícone menor e seta só em telas maiores; navegação inferior com 48px de toque e ícones menores. Seções da home abaixo também respiram menos no celular (título de seção em 24px).
- **Regra de Layout respeitada:** uma ação principal dominante, toque mínimo de 48px (56px no Jogar agora), texto de leitura nunca abaixo de 14px, metadado em 13px, espaçamentos da escala e contraste inalterado (mesmas cores). Objetivo: topo, recompensa, cachorros, botão de jogar e a grade de modos na primeira tela do celular, ou com rolagem mínima em telas mais baixas.

### Validação desta leva

- Build sem erro (`npm run build`, selo novo no `index.html`/`sw.js`); catálogo idêntico: 69 temas/1.380 perguntas, 280 com explicação; `CHALLENGES` segue vazio; segmento da vitrine de Desafios idêntico byte a byte.
- Funções reais da recompensa retestadas (Dia 1 = 10 XP, sem dobro, refresh sem repetir, falta recomeça sem perder XP, fuso America/Sao_Paulo, fusão sem duplicar) e simulação em jsdom do app compilado: home compacta renderiza topo, recompensa, Jogar agora/Código, grade 01–04 e navegação inferior; resgate +10 XP uma vez; grade navega para o Treino.
- **Não testado em aparelho real:** quanto cabe na primeira tela depende da altura útil do aparelho e da barra do navegador/PWA. Roteiro: abrir no celular e conferir se topo, recompensa, cachorros, Jogar agora e os quatro modos aparecem sem rolar ou com rolagem mínima, e se a letra ficou no tamanho certo.

## Carrossel lateral de páginas da home (30/12/2026)

Pedido e conceito aprovados pelo Thiago: tirar a rolagem da tela inicial e lateralizar como nos jogos clássicos de celular — a home vira um carrossel de 7 páginas inteiras lado a lado, sem respiro da página vizinha, com um desenho inacabado de colina/constelação tracejada na borda indicando que há mais páginas. Se não ficar legal, reajusta depois.

- **Mapa de páginas, da esquerda para a direita:** Notícias (jornal interno, matérias com destino), Ranking (recordes reais do jogador), Centro (tela única de jogar), Arena e Treino (partida direta), Desafios (vitrine estilo Netflix, intocada byte a byte), Maratona (configuração atual) e Perfil (jornada, recompensa de retorno, missões com relógio, conquistas, álbum e orientação de instalação do PWA).
- **Centro sem rolagem:** topo fino do jogador com nível e progresso reais, cachorros Horizonte Calmo e nome QuizVerso no centro, botão **Escolher modo** abrindo a folha de modos (Arena, Treino, Maratona, Desafios, Temas e categorias no seletor do Treino e Como jogar) e **Jogar agora** gigante como ação dominante, com Entrar com código discreto. As seções editoriais antigas da home saíram da tela inicial; temas/categorias vivem no seletor do Treino (busca, número e filtro por idade) e o como jogar abre em folha própria.
- **Ranking honesto:** pódio editorial 01/02/03 dos três maiores recordes pessoais por tema e classificação completa como placar de jornal, com nível/XP, partidas e temas com recorde. Sem número inventado: ranking entre jogadores chega com a nova geração de desafios e validação no servidor. Sem recorde, estado vazio desenhado convidando para o Treino.
- **Navegação:** no celular, deslize lateral claramente horizontal (convive com a rolagem interna das listas; gesto vertical não troca de página; campo de texto, modal e lista que rola para o lado não disparam a troca). No computador, setas nas bordas, clique nos ícones e teclas ←/→. Base fixa de 7 ícones com a página atual em âmbar e ponto abaixo, acesso direto a qualquer página. Transição pontual no sentido da troca, desligada com `prefers-reduced-motion`. Partida em andamento, sala, espera e Treino aberto ficam fora do carrossel.
- **Sem mudar o jogo:** regra, pontuação, missões, XP, recompensa de retorno (agora resgatada no Perfil, mesma trilha e mesmo campo), recordes, Firebase, GA4 (só o evento agregado `abrir_pagina`) e fluxos de partida intactos. Sem moedas.

### Validação desta leva

- Build sem erro (`npm run build`, selo novo no `index.html`/`sw.js`); catálogo idêntico: 69 temas/1.380 perguntas, 280 com explicação; `CHALLENGES` segue vazio; segmento da vitrine de Desafios conferido idêntico byte a byte antes e depois.
- Simulação em jsdom com o app compilado e Firebase falso: Centro em tela única com os 7 ícones na ordem e Início ativo, folha de modos e como jogar abrindo/fechando, deslize Centro → Arena e Treino, deslize vertical sem trocar de página, teclas de seta por Desafios/Maratona/Perfil, resgate de retorno no Perfil (+10 XP uma vez), ícones diretos para Notícias/Ranking vazio/Centro, seta do computador até o Treino, Ranking com recordes reais ordenados (pódio + classificação) e Jogar agora abrindo o fluxo de sala.
- **Não testado em aparelho real:** o gesto de deslize no celular, a base de ícones sobre o conteúdo de cada página e as setas no computador só se confirmam no uso. Roteiro: (1) no celular, deslizar do Centro para os dois lados até Notícias e Perfil, conferindo o desenho inacabado só na borda com página vizinha; (2) tocar em cada ícone da base; (3) no computador, trocar de página pelas setas das bordas e pelas teclas ←/→; (4) resgatar a recompensa de retorno no Perfil; (5) abrir Desafios e conferir a vitrine como sempre foi.

## Escala tipográfica do conceito do carrossel (30/12/2026)

Feedback do Thiago usando o app: letras ainda muito grandes, exageradas. Pedido: diminuir significativamente o tamanho médio e copiar o carrossel conceito aprovado, deixando as páginas iguais às imagens de conceito.

- **Escala medida no conceito** (imagem de 1152px de largura ≈ celular de 390px): título de página de 40px para **30px** (desktop 56→40px), título de seção de 32px para **20px** (desktop 24px), manchete do Centro de 28px para **20px** (desktop 56→32px), texto base herdado de 16px para **14px**, texto de apoio 14→13px (metadado), etiquetas 13→11px, botões 16→14px, Jogar agora 20→16px mantendo 56px de altura e o domínio visual, chips 15→13px, selos 13→11px, números de capítulo 56→36px, estatísticas 24→18px, rótulos da base de ícones 12→11px com ícones de 20px, como no conceito.
- **Respiro proporcional:** seções e linhas das páginas do carrossel com padding menor, na escala da Regra de Layout, para caber mais conteúdo por tela como nas imagens.
- **Onde vale:** só nas 7 páginas do carrossel, exceto Desafios (página 4), cuja vitrine segue intocada byte a byte. Telas de partida, sala, pergunta e pódio não mudaram. Toque mínimo de 48px, leitura mínima de 14px, contraste e regra de jogo intactos.

### Validação desta leva

- Build sem erro (`npm run build`, selo novo); catálogo idêntico: 69 temas/1.380 perguntas, 280 com explicação; `CHALLENGES` segue vazio; segmento da vitrine de Desafios conferido idêntico byte a byte (mesmo hash antes e depois).
- Simulação em jsdom do carrossel passou inteira: Centro, folha de modos, deslizes, teclas, Desafios, Maratona, Perfil com resgate, Notícias, Ranking e Jogar agora.
- **Não testado em aparelho real:** a proporção final no celular do Thiago só se confirma no uso. Roteiro: abrir o app, passar pelas 7 páginas e comparar com as imagens de conceito; se ainda estiver grande ou pequeno demais, reajustar a escala.
