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
