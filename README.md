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

## Limitações conhecidas (próximos passos)
- As respostas certas ainda estão no código do cliente e a validação é feita pelo navegador do anfitrião — anti-trapaça de verdade pede regras do Realtime Database versionadas e validação fora do cliente.
- Ainda é um arquivo único com Babel compilando no navegador; separar os dados dos quizzes e adotar build (Vite) cortaria a maior parte do peso inicial.
- Se o anfitrião fechar a aba no meio, a partida congela para os demais.
