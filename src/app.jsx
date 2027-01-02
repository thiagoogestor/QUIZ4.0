// QuizVerso — código-fonte do app (JSX).
//
// Desde 30/12/2026 o jogo não é mais um arquivo único e o celular não
// compila nada: este arquivo é a FONTE. O que o jogador baixa é
// assets/app.js, já compilado (Babel) e minificado pelo build local.
// Os temas/perguntas ficam em assets/data-quizzes.js (const QUIZZES,
// carregado antes deste app) e os estilos em assets/app.css +
// assets/tailwind.css (gerado das classes usadas aqui).
//
// Para editar: mude este arquivo (ou data-quizzes.js / app.css),
// rode `npm install` uma vez e `npm run build`, confira o jogo
// localmente e publique index.html + assets/ + src/ juntos.
// Nunca edite assets/app.js ou assets/tailwind.css na mão: são gerados.

      const { useState, useRef, useEffect } = React;

      // 🔧 COLE SUA CONFIG DO FIREBASE AQUI
      const firebaseConfig = {
  apiKey: "AIzaSyBu2s6DU9d-hc5HTqSuyYLV6Ut0oOwRIls",
  authDomain: "quizmultijogador.firebaseapp.com",
  databaseURL: "https://quizmultijogador-default-rtdb.firebaseio.com",
  projectId: "quizmultijogador",
  storageBucket: "quizmultijogador.firebasestorage.app",
  messagingSenderId: "245519129065",
  appId: "1:245519129065:web:95727cf109edad07f29378",
  measurementId: "G-0BRETH5CW3"
};
      firebase.initializeApp(firebaseConfig);
      const db = firebase.database();
      const auth = firebase.auth();
      const googleProvider = new firebase.auth.GoogleAuthProvider();


      // ✅ Normaliza questões para { q, a, c } e tolera { question, answers, correct }
      function normalizeQuizData(baseQuiz) {
        if (!baseQuiz) return null;
        const qs = (baseQuiz.questions || []).map((item) => {
          if (typeof item?.q !== "undefined" && Array.isArray(item.a) && typeof item?.c !== "undefined") {
            return { ...item, why: item.why || item.explanation || null };
          }
          return { q: item.question, a: item.answers, c: item.correct, imageUrl: item.imageUrl || null, why: item.why || item.explanation || null };
        });
        return { name: baseQuiz.name, questions: qs };
      }

      function Card({ children, className = "" }) {
        return <div className={`qv-card text-white p-4 sm:p-6 ${className}`}>{children}</div>;
      }
      // Botões nos 3 níveis da Regra de Layout (30/12/2026): primário
      // branco dominante, secundário de contorno, terciário só texto.
      function Button({ children, variant = "primary", className = "", ...props }) {
        const styles = variant === "primary" ? "qv-btn qv-btn-primary qv-btn-block"
          : variant === "secondary" ? "qv-btn qv-btn-secondary qv-btn-block"
          : "qv-btn qv-btn-tertiary qv-btn-block";
        return <button className={`${styles} ${className}`} {...props}>{children}</button>;
      }
      function Input({ className = "", ...props }) {
        return <input className={`block w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder:text-white/50 border border-white/20 focus:outline-none focus:ring-4 focus:ring-indigo-300 ${className}`} {...props} />;
      }
      function Confetti({ count = 80 }) {
        return (
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
            {Array.from({ length: count }).map((_, i) => {
              const left = Math.random() * 100;
              const size = 6 + Math.random() * 8;
              const delay = Math.random() * 2;
              const duration = 4 + Math.random() * 3;
              const hue = Math.floor(Math.random() * 360);
              const style = { left: `${left}%`, width: `${size}px`, height: `${size}px`, background: `hsl(${hue} 80% 60%)`, animationDelay: `${delay}s`, animationDuration: `${duration}s` };
              return <span key={i} className="confetti-piece" style={style} />;
            })}
          </div>
        );
      }
      function BackdropFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-[#050814]" aria-hidden="true">
      {/* Horizonte Calmo: brilho contido no horizonte + constelação fina */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 opacity-60"
           style={{background: 'radial-gradient(ellipse 90% 55% at 50% 108%, rgba(124,58,237,.28), rgba(34,211,238,.10) 45%, transparent 72%)'}} />
      <svg className="absolute inset-0 h-full w-full opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100">
        <polyline points="8,22 20,14 33,20 46,10 60,17 74,9 88,16" fill="none" stroke="rgba(165,243,252,.28)" strokeWidth=".18" />
        <polyline points="14,38 27,30 41,36 55,27 69,34 83,26" fill="none" stroke="rgba(196,181,253,.20)" strokeWidth=".18" />
        {[[8,22],[20,14],[33,20],[46,10],[60,17],[74,9],[88,16],[14,38],[27,30],[41,36],[55,27],[69,34],[83,26]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r=".45" fill="rgba(255,255,255,.75)" />
        ))}
      </svg>
    </div>
  );
}


      // ✦ Assinatura da identidade: constelação fina entre seções
      function ConstellationDivider() {
        return (
          <div className="qv-divider py-2" aria-hidden="true">
            <svg width="150" height="22" viewBox="0 0 150 22" fill="none">
              <polyline points="4,14 32,6 58,13 84,5 110,12 146,7" stroke="rgba(165,243,252,.45)" strokeWidth="1" />
              {[[4,14],[32,6],[58,13],[84,5],[110,12],[146,7]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r="2" fill={i===3 ? "#67e8f9" : "rgba(255,255,255,.8)"} />
              ))}
            </svg>
          </div>
        );
      }
      // 🌌 Hero contido das páginas de modo (Arena / Solo / Maratona)
      function ModeHero({ art, eyebrow, title, promise, back, children }) {
        return (
          <section className="qv-mode-hero">
            <img src={art} alt="" className="qv-art" loading="eager" fetchpriority="high" />
            <div className="qv-shade" aria-hidden="true" />
            <div className="relative z-[1] mx-auto w-full max-w-6xl px-5 pb-24 pt-6 sm:px-10 sm:pt-8">
              <div className="flex items-center justify-between gap-3">
                {back}
                <img src="assets/logo-quizverso.svg" alt="QuizVerso" className="h-9 w-auto sm:h-10" />
              </div>
              <div className="mt-14 max-w-2xl sm:mt-20">
                <p className="qv-ed-eyebrow">{eyebrow}</p>
                <h1 className="qv-headline mt-4 drop-shadow-lg">{title}</h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#fdf3e3]/90 drop-shadow sm:text-lg">{promise}</p>
                {children}
              </div>
            </div>
          </section>
        );
      }

      // ⏱️ Tempo por pergunta e pontuação por velocidade (500 a 1000 pts + bônus de sequência)
      const QUESTION_MS = 15000;
      // 🔷 Formas/cores próprias do QuizVerso para responder pela forma
      const SHAPES = [
        { icon: "▲", label: "Triângulo", chip: "bg-rose-500" },
        { icon: "◆", label: "Losango", chip: "bg-amber-500" },
        { icon: "●", label: "Círculo", chip: "bg-sky-500" },
        { icon: "■", label: "Quadrado", chip: "bg-emerald-500" },
        { icon: "⬟", label: "Pentágono", chip: "bg-violet-500" },
        { icon: "⬢", label: "Hexágono", chip: "bg-orange-500" },
      ];
      // 📺 Modo TV (01/01/2027, conceito aprovado pelo Thiago): o
      // computador na televisão é a tela de apresentação (não joga) e
      // cada celular vira controle, só com as alternativas. Letra, cor
      // e forma de cada alternativa são IDÊNTICAS nas duas telas.
      const TV_ALTS = [
        { letter: "A", icon: "▲", label: "Triângulo", bg: "#e11d48" },
        { letter: "B", icon: "◆", label: "Losango", bg: "#b45309" },
        { letter: "C", icon: "●", label: "Círculo", bg: "#0284c7" },
        { letter: "D", icon: "■", label: "Quadrado", bg: "#059669" },
      ];
      // A sala TV mora na mesma sala da Arena, sem campo novo no
      // Firebase (as regras publicadas fecham os campos do estado):
      // o código nasce com prefixo TV (TV + 3 caracteres) e é ele que
      // diz a todos os aparelhos que aquela sala é de TV. Códigos da
      // Arena normal nunca nascem com esse prefixo.
      function isTvRoomCode(code) { return /^TV[A-Z0-9]{3}$/.test(String(code || "").toUpperCase()); }
      // 📺 TV sem rolagem (02/01/2027, pedido do Thiago): a tela da
      // televisão cabe inteira em 100% da altura. Quanto maior o
      // texto da fase, maior a densidade (qv-tv-d0..d4 no CSS) e
      // menores a fonte e os espaçamentos — pergunta, alternativas,
      // tempo, placar e painel de código/QR sempre visíveis.
      function tvDensityClass(score) {
        return score <= 2.2 ? "qv-tv-d0" : score <= 3.1 ? "qv-tv-d1"
          : score <= 4.0 ? "qv-tv-d2" : score <= 5.0 ? "qv-tv-d3" : "qv-tv-d4";
      }
      function tvQuestionDensity(q) {
        if (!q) return "qv-tv-d0";
        const alts = q.a || [];
        const altMax = alts.reduce((m, a) => Math.max(m, String(a).length), 0);
        const altSum = alts.reduce((sum, a) => sum + String(a).length, 0);
        return tvDensityClass(String(q.q || "").length / 55 + altMax / 26 + altSum / 110 + (q.imageUrl ? 0.9 : 0));
      }
      function tvRevealDensity(q, playersCount) {
        if (!q) return "qv-tv-d0";
        const correct = String((q.a || [])[q.c] || "").length;
        const why = String(q.why || "").length;
        return tvDensityClass(correct / 26 + why / 52 + Math.max(0, playersCount - 5) / 3.5 + 0.7);
      }
      const TEAMS = {
        azul: { label: "Time Azul", dot: "bg-sky-400", text: "text-sky-300", ring: "border-sky-400 bg-sky-500/20" },
        verde: { label: "Time Verde", dot: "bg-emerald-400", text: "text-emerald-300", ring: "border-emerald-400 bg-emerald-500/20" },
      };

      // 🏆 Desafios: lançamentos exclusivos da vitrine estilo Netflix.
      // Quiz da Virada (aprovação do Thiago em 31/12/2026): primeiro
      // desafio da nova geração, com 20 fatos e curiosidades reais de
      // 2026, explicação em todas as perguntas e fontes registradas em
      // cada item. As mesmas 20 perguntas, na mesma ordem, valem para
      // todo mundo; o recorde guarda o melhor resultado. Janela de
      // 31/12/2026 até domingo, 03/01/2027 (America/Sao_Paulo): na
      // virada para 04/01 ele sai da vitrine e da navegação sozinho,
      // sem apagar o recorde de quem jogou (aparelho, conta e aba
      // Recordes do Perfil). Não é um tema do catálogo: os 69 temas e
      // as 1.380 perguntas seguem intactos.
      const ALL_CHALLENGES = [
        {
          id: "quiz-da-virada-2026",
          title: "Quiz da Virada: 20 fatos e curiosidades de 2026",
          desc: "O ano que termina em 20 perguntas: Copa do Mundo, ouro de inverno, volta à Lua, Oscar, Grammy, Fórmula 1 e os fatos que marcaram 2026. As mesmas perguntas para todo mundo — sua primeira pontuação vale para o ranking mundial.",
          img: "assets/hero-horizonte.svg",
          gradient: "from-rose-600 via-red-800 to-slate-950",
          ageLabel: "Geral",
          count: 20,
          seconds: 15,
          badge: "Quiz da Virada",
          windowLabel: "Até domingo, 3 de janeiro",
          startsAt: "2026-12-31T00:00:00-03:00",
          endsAt: "2027-01-04T00:00:00-03:00",
          questions: [
            { q: "Quem levantou a taça da Copa do Mundo de 2026?", a: ["Argentina", "França", "Espanha", "Brasil"], c: 2, why: "A Espanha venceu a Argentina por 1 a 0 na prorrogação, com gol de Ferran Torres, e conquistou seu segundo título mundial.", sourceName: "FIFA", sourceUrl: "https://www.fifa.com/pt/articles/2026-galeria-fotos-torneios" },
            { q: "Quantas seleções disputaram a Copa do Mundo de 2026?", a: ["48 seleções", "32 seleções", "40 seleções", "64 seleções"], c: 0, why: "Foi a primeira Copa com 48 seleções e 104 partidas, no novo formato ampliado do torneio.", sourceName: "FIFA", sourceUrl: "https://www.fifa.com/pt/articles/2026-galeria-fotos-torneios" },
            { q: "Qual seleção eliminou o Brasil na Copa de 2026?", a: ["Inglaterra", "Noruega", "França", "Alemanha"], c: 1, why: "A Noruega eliminou o Brasil antes das quartas de final, encerrando a campanha brasileira no torneio.", sourceName: "FIFA; retrospectiva G1", sourceUrl: "https://www.fifa.com/pt/articles/2026-galeria-fotos-torneios" },
            { q: "Lucas Pinheiro Braathen ganhou a primeira medalha de inverno do Brasil em qual esporte?", a: ["Snowboard", "Skeleton", "Bobsled", "Esqui alpino"], c: 3, why: "Ele venceu o slalom gigante do esqui alpino e conquistou um ouro histórico: a primeira medalha brasileira nos Jogos Olímpicos de Inverno.", sourceName: "Brasil nos Jogos Olímpicos de Inverno de 2026", sourceUrl: "https://pt.wikipedia.org/wiki/Brasil_nos_Jogos_Ol%C3%ADmpicos_de_Inverno_de_2026" },
            { q: "A Artemis II foi a primeira missão tripulada ao redor da Lua desde qual ano?", a: ["1969", "1972", "1981", "1998"], c: 1, why: "A última missão tripulada lunar da era Apollo foi a Apollo 17, em 1972. A Artemis II voltou a levar astronautas ao redor da Lua mais de cinco décadas depois.", sourceName: "ShareAmerica / NASA", sourceUrl: "https://share.america.gov/artemis-ii-pioneers-return-from-lunar-flyby/" },
            { q: "Em novembro de 2026, a Voyager 1 alcançou qual distância da Terra?", a: ["Um dia-luz", "Um ano-luz", "Dez dias-luz", "Meio dia-luz"], c: 0, why: "Em 18 de novembro de 2026, a sonda ficou a um dia-luz da Terra: um sinal de rádio passou a levar 24 horas para fazer o caminho de ida.", sourceName: "Space and Sky", sourceUrl: "https://spaceandsky.com/voyager-1-one-light-day-from-earth/" },
            { q: "Qual filme venceu o Oscar de Melhor Filme em 2026?", a: ["Pecadores", "Hamnet", "Uma Batalha Após a Outra", "O Agente Secreto"], c: 2, why: "Uma Batalha Após a Outra foi o grande vencedor da noite, com seis estatuetas, incluindo Melhor Filme.", sourceName: "Remessa Online", sourceUrl: "https://www.remessaonline.com.br/blog/vencedores-do-oscar-2026/" },
            { q: "Quantas indicações ao Oscar teve o brasileiro O Agente Secreto?", a: ["4 indicações", "2 indicações", "6 indicações", "8 indicações"], c: 0, why: "O filme brasileiro chegou à cerimônia com quatro indicações, mas terminou a noite sem vencer nenhuma categoria.", sourceName: "Remessa Online", sourceUrl: "https://www.remessaonline.com.br/blog/vencedores-do-oscar-2026/" },
            { q: "O álbum vencedor do Grammy de Álbum do Ano, de Bad Bunny, foi cantado principalmente em qual idioma?", a: ["Inglês", "Português", "Espanhol", "Francês"], c: 2, why: "Debí Tirar Más Fotos se tornou o primeiro álbum totalmente em espanhol a vencer o Grammy de Álbum do Ano.", sourceName: "RFM", sourceUrl: "https://rfm.pt/atualidade/22235/grammys-2026-da-vitoria-historica-de-bad-bunny-aos-regressos-e-surpresas-da-noite" },
            { q: "Com quantos Grammys Kendrick Lamar terminou a cerimônia de 2026?", a: ["25 prêmios", "27 prêmios", "22 prêmios", "30 prêmios"], c: 1, why: "Ele venceu cinco categorias na noite, chegou a 27 Grammys e se tornou o rapper mais premiado da história da premiação.", sourceName: "RFM", sourceUrl: "https://rfm.pt/atualidade/22235/grammys-2026-da-vitoria-historica-de-bad-bunny-aos-regressos-e-surpresas-da-noite" },
            { q: "Quem se tornou o campeão mundial mais jovem da história da Fórmula 1 em 2026?", a: ["Lando Norris", "Max Verstappen", "George Russell", "Andrea Kimi Antonelli"], c: 3, why: "Andrea Kimi Antonelli, da Mercedes, conquistou o título aos 20 anos e quebrou o recorde de campeão mais jovem da F1.", sourceName: "Fórmula 1", sourceUrl: "https://www.formula1.com/pt-BR/latest/article/6-winners-and-5-losers-from-the-2026-season.5C8YlmN4RRldKvBjSfVpjt" },
            { q: "Qual clube brasileiro venceu a Libertadores de 2026?", a: ["Flamengo", "Palmeiras", "Botafogo", "Atlético Mineiro"], c: 1, why: "O Palmeiras bateu o Estudiantes por 1 a 0 na final em Montevidéu e levantou a taça da Libertadores.", sourceName: "Brasileirão.com.br", sourceUrl: "https://www.brasileirao.com.br/retrospectiva-futebol-2026-momentos" },
            { q: "Quem foi o campeão brasileiro de futebol em 2026?", a: ["Palmeiras", "Cruzeiro", "Flamengo", "Corinthians"], c: 2, why: "O Flamengo confirmou o título do Brasileirão com um empate por 1 a 1 contra o Palmeiras.", sourceName: "Brasileirão.com.br", sourceUrl: "https://www.brasileirao.com.br/retrospectiva-futebol-2026-momentos" },
            { q: "O ECA Digital, que entrou em vigor em março de 2026, protege principalmente quem?", a: ["Aposentados", "Crianças e adolescentes", "Pequenas empresas", "Atletas profissionais"], c: 1, why: "O Estatuto Digital da Criança e do Adolescente criou regras para proteger crianças e adolescentes em plataformas e serviços digitais.", sourceName: "EFN Advocacia", sourceUrl: "https://efnadvocacia.com.br/eca-digital-obrigacoes-empresas/" },
            { q: "Com o fim da escala 6×1 em dezembro de 2026, quantos dias de descanso semanal remunerado passaram a valer?", a: ["2 dias", "1 dia", "3 dias", "Nenhum dia"], c: 0, why: "A nova regra garantiu dois dias de descanso semanal remunerado e teto de 42 horas semanais, com redução posterior para 40 horas em 2027.", sourceName: "SBT News", sourceUrl: "http://sbt.news/noticia/brasil/escala-5x2-comeca-a-valer-nesta-quarta-16-veja-perguntas-e-respostas" },
            { q: "Qual altura definitiva alcançou a torre central da Sagrada Família em 2026?", a: ["138 metros", "161,5 metros", "172,5 metros", "188 metros"], c: 2, why: "A torre central chegou a 172,5 metros em fevereiro de 2026. A bênção ocorreu em junho, no centenário da morte de Gaudí, mas a obra ainda não estava totalmente concluída.", sourceName: "Gaudí Museum", sourceUrl: "https://gaudi.museum/pt/news/sagrada-familia-pronta-ou-nao/" },
            { q: "Qual país adotou o euro em 1º de janeiro de 2026?", a: ["Romênia", "Polônia", "Hungria", "Bulgária"], c: 3, why: "A Bulgária adotou o euro no primeiro dia de 2026 e se tornou o 21º país da área do euro.", sourceName: "Banco Central Europeu", sourceUrl: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.pt.html" },
            { q: "Quem venceu o Nobel de Literatura de 2026?", a: ["Anne Carson", "Navi Pillay", "Francis Fukuyama", "Karl Ove Knausgård"], c: 0, why: "O Nobel de Literatura de 2026 foi para a escritora canadense Anne Carson.", sourceName: "Nobel Prize", sourceUrl: "https://www.nobelprize.org/uploads/2026/11/Slideshow_All_NobelPrizes_2026_NobelPrizeLessons.pdf" },
            { q: "Quem venceu o Super Bowl LX, disputado em 2026?", a: ["New England Patriots", "Kansas City Chiefs", "Philadelphia Eagles", "Seattle Seahawks"], c: 3, why: "O Seattle Seahawks venceu o New England Patriots por 29 a 13. No intervalo, Bad Bunny fez o show em espanhol.", sourceName: "Flashscore", sourceUrl: "https://www.flashscore.com.br/newsfeed/dYZl3r9E/" },
            { q: "Quanto GTA VI faturou em vendas no varejo em seu primeiro dia, segundo a Take-Two?", a: ["US$ 800 milhões", "US$ 1 bilhão", "US$ 2,36 bilhões", "US$ 3,79 bilhões"], c: 3, why: "Segundo a Take-Two, GTA VI alcançou US$ 3,79 bilhões em vendas no varejo já no primeiro dia, superando o recorde anterior da franquia.", sourceName: "UOL Economia", sourceUrl: "https://economia.uol.com.br/noticias/redacao/2026/11/20/gta-6-fatura-us-379-bilhoes-em-um-dia-e-supera-recorde-de-gta-5.ghtm" },
          ],
        },
      ];
      function challengeIsLive(ch, now) {
        const at = typeof now === "number" ? now : Date.now();
        const start = ch && ch.startsAt ? Date.parse(ch.startsAt) : null;
        const end = ch && ch.endsAt ? Date.parse(ch.endsAt) : null;
        return (!start || at >= start) && (!end || at < end);
      }
      function liveChallenges(now) {
        return ALL_CHALLENGES.filter((ch) => challengeIsLive(ch, now));
      }
      // Ids de desafios fora da vitrine (antigos removidos e o da Virada
      // depois da janela), só para preservar/migrar os recordes já salvos
      // dos jogadores (aparelho, leaderboards e espelho).
      const LEGACY_CHALLENGE_IDS = ["bichos-8-12", "matematica-8-12", "espaco-10-14", "brasil-10-14", "conhecimentos-gerais", "historia-do-brasil", "quiz-da-virada-2026"];
      const CHALLENGE_RECORD_TITLES = {
        "bichos-8-12": "Desafio Bichos do Brasil",
        "matematica-8-12": "Desafio Matemática Divertida",
        "espaco-10-14": "Desafio Espaço e Planetas",
        "brasil-10-14": "Desafio Geografia do Brasil",
        "conhecimentos-gerais": "Desafio Conhecimentos Gerais",
        "historia-do-brasil": "Desafio História do Brasil",
        "quiz-da-virada-2026": "Quiz da Virada: 20 fatos e curiosidades de 2026",
      };
      // 🏠 HOME nova (catálogo): modos como mundos, com capa própria
      const HOME_MODES = [
        { id: "sala", title: "Arena", promise: "Cada um no seu celular, todo mundo na mesma partida.", badge: "Multiplayer • PIN + QR",
          img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=70", gradient: "from-sky-600 via-indigo-700 to-slate-950" },
        { id: "solo", title: "Solo", promise: "No seu ritmo, com explicação a cada resposta e recorde valendo.", badge: "Sem sala • recorde pessoal",
          img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=70", gradient: "from-violet-600 via-indigo-700 to-slate-950" },
        { id: "marathon", title: "Maratona", promise: "Um aparelho, todo mundo junto, tabuleiro de 20 casas.", badge: "Passa e joga",
          img: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1000&q=70", gradient: "from-emerald-600 via-teal-700 to-slate-950" },
        { id: "challenges", title: "Desafios", promise: "Lançamentos exclusivos com janela definida e recorde para bater.", badge: "Vitrine",
          img: "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?auto=format&fit=crop&w=1000&q=70", gradient: "from-rose-600 via-red-800 to-slate-950" },
      ];
      // Capas dos temas: conjunto enxuto de fotos por grupo (sem baixar 69 fotos),
      // título sobre degradê, no mesmo espírito das capas de Desafios.
      const COVER = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=70`;
      const THEME_COVERS = [
        { match: /bichos|animais|reino_animal/, img: COVER("photo-1549608276-5786777e6587"), gradient: "from-emerald-600 via-teal-700 to-slate-950" },
        { match: /dinossauros|franquia_jurassica/, img: COVER("photo-1546182990-dffeafbe841d"), gradient: "from-lime-600 via-emerald-800 to-slate-950" },
        { match: /espaco|sistema_solar/, img: COVER("photo-1451187580459-43490279c0fa"), gradient: "from-sky-600 via-blue-800 to-slate-950" },
        { match: /ciencia|invencoes/, img: COVER("photo-1532094349884-543bc11b234d"), gradient: "from-cyan-600 via-sky-800 to-slate-950" },
        { match: /geografia|bandeiras|paises/, img: COVER("photo-1526772662000-3f88f10405ff"), gradient: "from-teal-600 via-emerald-700 to-slate-950" },
        { match: /brasil/, img: COVER("photo-1543059080-f9b1272213d5"), gradient: "from-lime-600 via-emerald-700 to-slate-950" },
        { match: /esportes|desporto/, img: COVER("photo-1579952363873-27f3bade9f55"), gradient: "from-emerald-500 via-green-700 to-slate-950" },
        { match: /matematica/, img: COVER("photo-1453733190371-0a9bedd82893"), gradient: "from-violet-600 via-indigo-700 to-slate-950" },
        { match: /historias|literatura|contos/, img: COVER("photo-1512820790803-83ca734da794"), gradient: "from-amber-500 via-orange-700 to-slate-950" },
        { match: /historia|mitologia|eventos|figuras/, img: COVER("photo-1518709268805-4e9042af9f23"), gradient: "from-slate-600 via-slate-800 to-slate-950" },
        { match: /corpo|doencas/, img: COVER("photo-1576091160399-112ba8d25d1d"), gradient: "from-rose-500 via-red-700 to-slate-950" },
        { match: /games-blocos/, img: "assets/capa-games-blocos.svg", gradient: "from-amber-600 via-orange-800 to-slate-950" },
        { match: /games-mascotes/, img: "assets/capa-games-mascotes.svg", gradient: "from-violet-600 via-purple-800 to-slate-950" },
        { match: /games-online/, img: "assets/capa-games-esports.svg", gradient: "from-cyan-600 via-sky-800 to-slate-950" },
        { match: /filmes|games|desenhos|mundo_magico/, img: COVER("photo-1489599849927-2ee91cede3ba"), gradient: "from-fuchsia-600 via-purple-800 to-slate-950" },
        { match: /musica|musicas|cantores|mpb|capas_de_disco/, img: COVER("photo-1470225620780-dba8ba36b745"), gradient: "from-purple-600 via-violet-800 to-slate-950" },
        { match: /comida/, img: COVER("photo-1504674900247-0877df9cc836"), gradient: "from-orange-500 via-red-700 to-slate-950" },
      ];
      const THEME_COVER_DEFAULT = { img: COVER("photo-1507842217343-583bb7270b66"), gradient: "from-indigo-600 via-slate-800 to-slate-950" };
      function themeCover(key) {
        return THEME_COVERS.find((c) => c.match.test(key)) || THEME_COVER_DEFAULT;
      }

      // 📰 Aba Novidades (30/12/2026): jornal oficial do jogo em feed
      // cronológico (formato Fortnite adaptado, decisão do Thiago): capa
      // larga, manchete, tempo relativo + data, resumo curto e botão
      // principal para o destino anunciado dentro do jogo. Sem reações,
      // comentários ou seguidores. Matéria abre em página própria dentro
      // do jogo, com texto completo, botão de ação e relacionadas no fim.
      // Só fato real, sem número nem data inventados: as datas são as de
      // entrada de cada novidade (identidade e catálogo auditado em
      // 28/12/2026; conquistas lendárias e nova arquitetura de Desafios
      // em 29/12/2026). Para publicar matéria nova, basta acrescentar um
      // item aqui com destino interno válido (home, jornada, treino ou
      // desafios) — o feed ordena da mais recente para a mais antiga.
      const NEWS_POSTS = [
        {
          id: "modo-tv-sem-rolagem",
          category: "Modo TV",
          date: "2027-01-02",
          title: "Modo TV agora cabe inteiro na televisão, sem rolagem",
          summary: "Pergunta grande não depende mais de rolar a tela: a pergunta, as alternativas, o tempo, o placar e o código com QR se ajustam sozinhos ao tamanho da televisão.",
          img: "assets/arena-horizonte.svg",
          gradient: "from-sky-600 via-indigo-700 to-slate-950",
          imgAlt: "Arte Horizonte Calmo da matéria do Modo TV sem rolagem",
          destination: { type: "tv", label: "Criar uma sala TV" },
          body: [
            { heading: "Tudo na tela, o tempo todo", paragraphs: [
              "Quem testou o Modo TV na televisão percebeu: em algumas perguntas grandes, a resposta só aparecia rolando a tela. Isso acabou. Agora a sala de espera, a pergunta, a revelação com a explicação e o pódio cabem inteiros na altura da televisão, sem rolagem em nenhuma fase.",
              "Quando a pergunta ou as alternativas são longas, a letra e os espaçamentos diminuem sozinhos até caber — e o painel com o código da sala e o QR code continua visível ao lado, para entrar pelo celular a qualquer momento.",
            ] },
          ],
        },
        {
          id: "tres-temas-games-10-14",
          category: "Catálogo",
          date: "2027-01-01",
          title: "Três temas novos de games para 10 a 14 anos",
          summary: "O catálogo cresceu para 72 temas e 1.440 perguntas: Mundo dos Blocos e Construção (nº 70), Mascotes e Aventuras Clássicas (nº 71) e Games Online e Esportes Eletrônicos (nº 72), cada um com 20 perguntas e explicação a cada resposta.",
          img: "assets/capa-games-mascotes.svg",
          gradient: "from-violet-600 via-purple-800 to-slate-950",
          imgAlt: "Arte Horizonte Calmo de controle de videogame sob constelação, capa dos novos temas de games",
          destination: { type: "treino", label: "Jogar os temas de games" },
          body: [
            { heading: "Blocos, mascotes e campeonatos", paragraphs: [
              "O nº 70, Mundo dos Blocos e Construção, passeia por Minecraft, Roblox Studio, cidades, casas e parques de diversões. O nº 71, Mascotes e Aventuras Clássicas, reúne Mario, Sonic, Pikachu, Kirby, Pac-Man e a turma que fez história nos videogames. E o nº 72, Games Online e Esportes Eletrônicos, explica ping, servidor, partidas ranqueadas e campeonatos — com segurança online no meio do caminho.",
            ] },
            { heading: "Onde jogar", paragraphs: [
              "Os três temas são para 10 a 14 anos e aparecem no filtro de idade do Solo, na Arena e na Maratona da faixa. Dá para achar pelo nome, pela categoria Games ou pelo número: 70, 71 e 72.",
            ] },
          ],
        },
        {
          id: "solo-e-controle-tv",
          category: "Novidades",
          date: "2027-01-01",
          title: "Treino virou Solo — e o Modo TV agora se comanda do sofá",
          summary: "O modo de jogar sozinho conta ponto, recorde e XP, então ganhou o nome certo: Solo. E no Modo TV, quem cria a sala administra a partida pelo próprio celular, jogando junto.",
          img: "assets/treino-horizonte.svg",
          gradient: "from-violet-600 via-indigo-700 to-slate-950",
          imgAlt: "Arte Horizonte Calmo da matéria sobre o modo Solo e o controle do Modo TV pelo celular",
          destination: { type: "tv", label: "Criar uma sala TV" },
          body: [
            { heading: "Solo, porque vale ponto", paragraphs: [
              "O antigo Treino nunca foi só treino: cada partida conta ponto, guarda recorde pessoal por tema e rende XP na jornada. Agora ele se chama Solo — você contra as perguntas, no seu ritmo, com explicação a cada resposta. Recordes, missões e conquistas continuam exatamente como estavam; mudou só o nome.",
            ] },
            { heading: "Modo TV sem levantar do sofá", paragraphs: [
              "No Modo TV, quem cria a sala no computador entra também pelo celular e toca em Administrar pelo celular. Essa pessoa joga normalmente e, do próprio aparelho, escolhe o tema, começa a partida, revela a resposta e passa para a próxima pergunta.",
              "E se ninguém tocar em nada, a partida anda sozinha: depois da revelação, com tempo de leitura da resposta certa e da explicação, a próxima pergunta entra automaticamente na televisão.",
            ] },
          ],
        },
        {
          id: "modo-tv",
          category: "Novo modo",
          date: "2027-01-01",
          title: "Modo TV: pergunta na televisão, resposta no celular",
          summary: "Conecte o computador na televisão, crie a sala TV e todo mundo responde pelo celular, só tocando na alternativa. A pergunta, o tempo e o placar ficam na tela grande, legíveis do sofá.",
          img: "assets/arena-horizonte.svg",
          gradient: "from-sky-600 via-indigo-700 to-slate-950",
          imgAlt: "Arte Horizonte Calmo da matéria do Modo TV",
          destination: { type: "tv", label: "Criar uma sala TV" },
          body: [
            { heading: "Como funciona", paragraphs: [
              "Na aba Jogar, toque em Criar sala TV no computador ligado à televisão. Essa tela vira a apresentação: ela não joga, só mostra a pergunta gigante, as alternativas, o tempo, o placar e, o tempo todo, o código da sala e o QR code.",
              "Cada pessoa entra pelo celular com o código ou o QR, escreve o nome e responde tocando na alternativa — no celular só aparecem os quatro botões coloridos, com a mesma letra, cor e forma da televisão. Dá para entrar mesmo com a partida já começada.",
              "Quem criou a sala entra também pelo celular e toca em Administrar pelo celular: joga normalmente e, do sofá, escolhe o tema, começa a partida, revela a resposta e passa para a próxima pergunta. Ninguém precisa levantar para mexer no computador.",
            ] },
            { heading: "Revelação na tela grande", paragraphs: [
              "Quando todo mundo responde ou o tempo acaba, a televisão revela a resposta certa e o placar, e cada celular mostra o resultado daquela pergunta. O som de acerto ou erro só toca nessa hora, nunca antes, para ninguém entregar a resposta no meio da pergunta. Depois de alguns segundos de leitura, a próxima pergunta entra sozinha — ou antes, pelo celular de quem administra.",
            ] },
          ],
        },
        {
          id: "ranking-mundial-quiz-da-virada",
          category: "Desafios",
          date: "2026-12-31",
          title: "Ranking mundial do Quiz da Virada: vale a primeira tentativa",
          summary: "O Quiz da Virada ganhou ranking mundial entre jogadores. A pontuação da sua primeira tentativa completa é a que entra no ranking e não muda mais; tentar de novo melhora só o seu recorde pessoal.",
          img: "assets/hero-horizonte.svg",
          gradient: "from-rose-600 via-red-800 to-slate-950",
          imgAlt: "Arte Horizonte Calmo da matéria do ranking mundial do Quiz da Virada",
          destination: { type: "desafios", label: "Ver o ranking e jogar" },
          body: [
            { heading: "Como funciona", paragraphs: [
              "Antes de começar, você escreve o nome que vai aparecer no ranking. Ao terminar a primeira tentativa completa, essa pontuação entra no ranking mundial do Quiz da Virada e fica valendo até domingo, 3 de janeiro de 2027.",
              "Depois disso, dá para tentar quantas vezes quiser: o recorde pessoal continua melhorando, mas a pontuação do ranking permanece a da primeira tentativa. É a regra que impede decorar as respostas e voltar para subir no ranking.",
            ] },
            { heading: "Acompanhe e compartilhe", paragraphs: [
              "O ranking fica na vitrine de Desafios, logo abaixo do Quiz da Virada, e a sua posição também aparece na tela final do desafio, com botão para compartilhar o resultado e desafiar a família.",
            ] },
          ],
        },
        {
          id: "quiz-da-virada-2026",
          category: "Desafios",
          date: "2026-12-31",
          title: "Quiz da Virada: 20 fatos e curiosidades de 2026, até domingo",
          summary: "O primeiro desafio da nova vitrine chegou para fechar o ano: 20 perguntas sobre os fatos que marcaram 2026, as mesmas para todo mundo, valendo o melhor resultado. Fica no ar até domingo, 3 de janeiro de 2027.",
          img: "assets/hero-horizonte.svg",
          gradient: "from-rose-600 via-red-800 to-slate-950",
          imgAlt: "Arte Horizonte Calmo da matéria do Quiz da Virada",
          destination: { type: "desafios", label: "Jogar o Quiz da Virada" },
          body: [
            { heading: "O ano inteiro em 20 perguntas", paragraphs: [
              "O Quiz da Virada reúne 20 fatos e curiosidades reais de 2026: a Copa do Mundo com 48 seleções, o primeiro ouro de inverno do Brasil, a volta de astronautas ao redor da Lua, Oscar, Grammy, Fórmula 1, o fim da escala 6×1 e até a sonda que chegou a um dia-luz da Terra. Cada pergunta traz explicação depois da resposta.",
              "São as mesmas 20 perguntas, na mesma ordem, para todo mundo. Dá para tentar quantas vezes quiser: o recorde guarda o seu melhor resultado, neste aparelho e, entrando com Google, também na sua conta.",
            ] },
            { heading: "Até domingo, 3 de janeiro", paragraphs: [
              "O desafio fica na vitrine de Desafios até domingo, 3 de janeiro de 2027. Na segunda, ele sai da vitrine para abrir caminho para a próxima temporada — mas o recorde de quem jogou continua guardado, visível na aba Recordes do Perfil.",
              "Enquanto o Quiz da Virada estiver no ar, a aba Desafios volta à navegação principal, entre Maratona e Perfil. Toque no botão abaixo e feche 2026 jogando.",
            ] },
          ],
        },
        {
          id: "novos-desafios-a-caminho",
          category: "Desafios",
          date: "2026-12-29",
          title: "Novos desafios a caminho, com janela de 1 mês e ranking",
          summary: "A vitrine de Desafios foi esvaziada para uma nova geração: lançamentos exclusivos, com 1 mês para pontuar no ranking de recorde. Sem data anunciada — e nenhum tema saiu do jogo.",
          img: HOME_MODES[3].img,
          gradient: HOME_MODES[3].gradient,
          imgAlt: "Capa da matéria sobre os novos desafios do QuizVerso",
          destination: { type: "desafios", label: "Ver a vitrine de Desafios" },
          body: [
            { heading: "O que mudou", paragraphs: [
              "Os desafios antigos saíram da vitrine de Desafios. A aba continua no jogo, em estado de preparação, porque o formato novo é outro: em vez de pacotes fixos sempre abertos, cada desafio vai nascer como um lançamento exclusivo da vitrine.",
              "Nenhum tema ou pergunta foi apagado nessa troca. Os temas que alimentavam os desafios antigos continuam jogáveis na Arena, no Solo e na Maratona, e os recordes já salvos dos desafios antigos ficam guardados na sua conta e neste aparelho.",
            ] },
            { heading: "Como vai funcionar", paragraphs: [
              "Cada desafio novo terá uma janela de 1 mês para pontuar no ranking de recorde: quem chega cedo, pontua cedo, e o recorde da janela fica registrado. Encerrada a janela, o quiz do desafio entra também no modo sala, para jogar em grupo na Arena, cada um no seu celular.",
              "Ainda não há data de lançamento anunciada. Quando o primeiro desafio da nova geração chegar, ele aparece na vitrine — e a notícia sai aqui, na aba Novidades, com botão direto para jogar.",
            ] },
            { heading: "Enquanto isso", paragraphs: [
              "Os 69 temas e as 1.380 perguntas seguem jogáveis nos outros modos. Dá para jogar sozinho no Solo, reunir a família na Arena ou passar o aparelho de mão em mão na Maratona, e ir enchendo a sua jornada enquanto a vitrine se prepara.",
            ] },
          ],
        },
        {
          id: "jornada-missoes-conquistas-lendarias",
          category: "Sua jornada",
          date: "2026-12-29",
          title: "Sua jornada ganhou missões gentis e conquistas lendárias",
          summary: "Nível e XP, missões que dá para cumprir sozinho, álbum com os 69 temas e uma camada de conquistas lendárias para o longo prazo — sem obrigação diária e sem punição por faltar.",
          img: "assets/treino-horizonte.svg",
          gradient: "from-violet-600 via-indigo-700 to-slate-950",
          imgAlt: "Arte Horizonte Calmo da matéria sobre a jornada do jogador",
          destination: { type: "jornada", label: "Abrir Sua jornada" },
          body: [
            { heading: "Uma jornada sem cobrança", paragraphs: [
              "Sua jornada chegou para guardar o caminho de quem joga: nível e XP a cada partida concluída, missões diárias e semanais com resgate de XP, conquistas e um álbum com os 69 temas para ir colecionando os que você já jogou. Faltar um dia não tira nada: a jornada espera por você.",
              "As missões foram pensadas para caber na vida real. Nenhuma depende de outra pessoa: a missão rotativa do dia gira entre jogar um tema novo, jogar um Solo e concluir 2 partidas hoje — tudo cumprível sozinho, a qualquer hora, no seu ritmo.",
            ] },
            { heading: "Conquistas lendárias", paragraphs: [
              "Para quem joga há muito tempo, entrou uma camada de conquistas lendárias: raras, de longo prazo e com selo próprio na página da jornada. São metas como alcançar o nível 25, jogar os 69 temas do álbum, ter recorde salvo em 50 temas, jogar em 100 dias seguidos, concluir 500 partidas e fazer 3 partidas perfeitas seguidas.",
              "Elas são um diferencial para grandes jogadores, não uma trava: não bloqueiam missões, XP, nível nem o caminho normal de progresso. Quem está começando não perde nada; quem já joga muito ganha um horizonte distante para mirar.",
            ] },
            { heading: "Onde ver a sua", paragraphs: [
              "A página Sua jornada mostra seu nível, quanto falta para o próximo, as missões de hoje e da semana com o relógio de renovação, suas conquistas e o álbum de temas. A jornada fica salva neste aparelho e, entrando com Google, também na sua conta.",
            ] },
          ],
        },
        {
          id: "catalogo-auditado-69-temas",
          category: "Catálogo",
          date: "2026-12-28",
          title: "Catálogo auditado: 69 temas e 1.380 perguntas",
          summary: "Todos os temas do QuizVerso passaram por auditoria, leva a leva, sem excluir nenhum: são 69 temas numerados de 01 a 69, com 20 perguntas cada, organizados por categoria e com busca.",
          img: COVER("photo-1507842217343-583bb7270b66"),
          gradient: "from-indigo-600 via-slate-800 to-slate-950",
          imgAlt: "Capa da matéria sobre o catálogo auditado de temas do QuizVerso",
          destination: { type: "treino", label: "Explorar os 69 temas" },
          body: [
            { heading: "Auditoria encerrada, nenhum tema excluído", paragraphs: [
              "O catálogo inteiro do QuizVerso foi auditado tema a tema: respostas marcadas erradas foram corrigidas, perguntas com duas respostas certas foram refeitas, fatos e critérios foram precisados e o português foi revisado. No fim do processo, nenhum tema foi excluído.",
              "O resultado é o catálogo atual: 69 temas e 1.380 perguntas, com 20 perguntas por tema. Tem tema de história, geografia e bandeiras, ciências, espaço e natureza, esportes, música, cinema e cultura pop, literatura e mitologia, além dos temas para crianças de 8 a 12 e de 10 a 14 anos, com explicação a cada resposta.",
            ] },
            { heading: "Achar o tema ficou fácil", paragraphs: [
              "Cada tema ganhou um número estável no catálogo, de nº 01 a nº 69, e uma categoria principal. Na escolha de tema do Solo dá para filtrar por idade e pesquisar por nome, categoria ou número — sem se preocupar com acento.",
              "Um limite honesto: nem toda pergunta antiga tem explicação cadastrada ainda. As explicações das perguntas antigas são o próximo passo do trabalho de conteúdo, em levas, sem tirar nenhum tema do ar enquanto isso.",
            ] },
            { heading: "Por onde começar", paragraphs: [
              "Abra o Solo e explore o catálogo no seu ritmo: toque num tema, veja as informações e o seu recorde, e comece. Cada tema jogado entra também no álbum da sua jornada.",
            ] },
          ],
        },
        {
          id: "identidade-horizonte-calmo",
          category: "Bastidores",
          date: "2026-12-28",
          title: "Nova identidade: Horizonte Calmo, com os cachorros no horizonte",
          summary: "O QuizVerso ganhou cara própria: azul-marinho quase preto, constelação fina e os dois cachorros mascotes na colina olhando o horizonte. Refinada, sem espalhafato e sem animação girando.",
          img: "assets/hero-horizonte.svg",
          gradient: "from-indigo-700 via-slate-900 to-slate-950",
          imgAlt: "Arte Horizonte Calmo: os dois cachorros mascotes na colina, sob constelações, olhando ilhas distantes",
          destination: { type: "home", label: "Ver a nova identidade" },
          body: [
            { heading: "Os cachorros viraram mascotes", paragraphs: [
              "A identidade do QuizVerso nasceu de uma foto de casa: os dois cachorros na colina, olhando o horizonte. Eles viraram os mascotes do jogo e aparecem na logo, no emblema e na arte principal da página inicial, de costas para quem olha, mirando as ilhas distantes dos temas.",
              "Ao redor deles, o sistema visual é contido: fundo azul-marinho quase preto, branco, roxo e ciano só como acento, e uma constelação fina como assinatura entre as seções. Uma arte por página, com espaço para respirar.",
            ] },
            { heading: "Calma também no movimento", paragraphs: [
              "Horizonte Calmo é regra para toda página nova do jogo — inclusive esta aba Novidades. Nada de animação contínua girando na tela: o movimento fica só no feedback pontual, e quem prefere menos movimento no aparelho é respeitado.",
              "A ideia é a mesma do jogo: reunir a família em volta das perguntas, sem barulho visual competindo com a partida. A cara nova já está na home, nos modos e na sua jornada.",
            ] },
          ],
        },
      ];
      // Feed cronológico: da matéria mais recente para a mais antiga
      // (empate de data mantém a ordem editorial da lista acima).
      function sortedNewsPosts() {
        return NEWS_POSTS.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
      }
      function newsDateLabel(iso) {
        const parts = String(iso || "").split("-").map(Number);
        if (parts.length !== 3 || parts.some((n) => !n)) return "";
        return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]))
          .toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      }
      function newsRelativeLabel(iso) {
        const parts = String(iso || "").split("-").map(Number);
        if (parts.length !== 3 || parts.some((n) => !n)) return "";
        let todayParts;
        try {
          todayParts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" })
            .format(new Date()).split("-").map(Number);
        } catch (e) {
          const now = new Date();
          todayParts = [now.getFullYear(), now.getMonth() + 1, now.getDate()];
        }
        const days = Math.round((Date.UTC(todayParts[0], todayParts[1] - 1, todayParts[2]) - Date.UTC(parts[0], parts[1] - 1, parts[2])) / 86400000);
        if (days <= 0) return "hoje";
        if (days === 1) return "ontem";
        if (days < 7) return "há " + days + " dias";
        if (days < 30) { const w = Math.floor(days / 7); return w === 1 ? "há 1 semana" : "há " + w + " semanas"; }
        if (days < 365) { const m = Math.floor(days / 30); return m <= 1 ? "há 1 mês" : "há " + m + " meses"; }
        const y = Math.floor(days / 365);
        return y === 1 ? "há 1 ano" : "há " + y + " anos";
      }
      // 🗂️ Categorias de assunto dos 72 temas (uma principal por tema) + número
      // estável no catálogo (ordem de QUIZZES: nº 01 a 69) + busca sem acento.
      const THEME_CATEGORY_ORDER = [
        "História",
        "Geografia e Bandeiras",
        "Ciências, Espaço e Natureza",
        "Invenções, Matemática e Lógica",
        "Esportes",
        "Música",
        "Cinema, TV e Cultura Pop",
        "Games",
        "Literatura, Mitologia e Cultura",
        "Conhecimentos Gerais e Curiosidades",
      ];
      const THEME_CATEGORIES = {
        "historia_brasil": "História", "historia_brasil_2": "História",
        "historia": "História", "historia_mundo_novo": "História",
        "eventos_historicos": "História", "figuras_historicas": "História",
        "qual_veio_primeiro_hard_1": "História", "qual_veio_primeiro_hard_2": "História",
        "geografia 1": "Geografia e Bandeiras", "geografia 2": "Geografia e Bandeiras",
        "geografia 3": "Geografia e Bandeiras", "geografia 4": "Geografia e Bandeiras",
        "bandeiras_facil": "Geografia e Bandeiras", "bandeiras_medio": "Geografia e Bandeiras",
        "bandeiras_dificil": "Geografia e Bandeiras",
        "kids-geografia-brasil": "Geografia e Bandeiras", "kids8-paises-bandeiras": "Geografia e Bandeiras",
        "sistema_solar": "Ciências, Espaço e Natureza", "super_animais": "Ciências, Espaço e Natureza",
        "ciencia": "Ciências, Espaço e Natureza", "corpo_humano": "Ciências, Espaço e Natureza",
        "reino_animal": "Ciências, Espaço e Natureza", "doencas": "Ciências, Espaço e Natureza",
        "ciencias_tecnologia_2": "Ciências, Espaço e Natureza",
        "dinossauros_facil": "Ciências, Espaço e Natureza", "dinossauros_dificil": "Ciências, Espaço e Natureza",
        "kids-animais-natureza": "Ciências, Espaço e Natureza", "kids-espaco-planetas": "Ciências, Espaço e Natureza",
        "kids-ciencia-divertida": "Ciências, Espaço e Natureza",
        "kids8-bichos-brasil": "Ciências, Espaço e Natureza", "kids8-corpo-humano": "Ciências, Espaço e Natureza",
        "invencoes_hard_1": "Invenções, Matemática e Lógica", "invencoes_hard_2": "Invenções, Matemática e Lógica",
        "o_intruso_hard_1": "Invenções, Matemática e Lógica", "o_intruso_hard_2": "Invenções, Matemática e Lógica",
        "kids8-matematica-divertida": "Invenções, Matemática e Lógica",
        "kids8-invencoes-descobertas": "Invenções, Matemática e Lógica",
        "desporto": "Esportes", "esportes_2": "Esportes", "kids-esportes": "Esportes",
        "mpb": "Música", "musica_br": "Música", "cantores_br": "Música",
        "musica_int": "Música", "cantores_int": "Música", "capas_de_disco": "Música",
        "artes": "Cinema, TV e Cultura Pop", "filmes": "Cinema, TV e Cultura Pop",
        "famosos": "Cinema, TV e Cultura Pop", "vencedores_oscar": "Cinema, TV e Cultura Pop",
        "franquia_jurassica": "Cinema, TV e Cultura Pop", "criancas_mundo_magico": "Cinema, TV e Cultura Pop",
        "kids-filmes-desenhos-games": "Cinema, TV e Cultura Pop",
        "kids-games-blocos-construcao": "Games",
        "kids-games-mascotes-classicos": "Games",
        "kids-games-online-esports": "Games",
        "citacoes_famosas": "Literatura, Mitologia e Cultura", "ditados_populares": "Literatura, Mitologia e Cultura",
        "mitologia_hard_1": "Literatura, Mitologia e Cultura", "mitologia_hard_2": "Literatura, Mitologia e Cultura",
        "literatura_hard_1": "Literatura, Mitologia e Cultura", "literatura_hard_2": "Literatura, Mitologia e Cultura",
        "kids8-historias-contos": "Literatura, Mitologia e Cultura",
        "geral": "Conhecimentos Gerais e Curiosidades", "geral2": "Conhecimentos Gerais e Curiosidades",
        "comida_bebida": "Conhecimentos Gerais e Curiosidades", "marcas": "Conhecimentos Gerais e Curiosidades",
        "2025_acontecimentos": "Conhecimentos Gerais e Curiosidades",
        "curiosidades_hard": "Conhecimentos Gerais e Curiosidades", "curiosidades_expert": "Conhecimentos Gerais e Curiosidades",
        "criancas_pequeno_curioso": "Conhecimentos Gerais e Curiosidades",
        "aniversario_vitoria": "Conhecimentos Gerais e Curiosidades",
      };
      const THEME_KEYS = Object.keys(QUIZZES);
      function themeNumber(key) { return THEME_KEYS.indexOf(key) + 1; }
      function themeNumberLabel(key) { return "nº " + String(themeNumber(key)).padStart(2, "0"); }
      function themeCategory(key) { return THEME_CATEGORIES[key] || "Conhecimentos Gerais e Curiosidades"; }
      function normalizeSearchText(text) {
        return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      }
      function themeMatchesSearch(key, quiz, query) {
        const q = normalizeSearchText(query).replace(/^(n[ºo.]?|#)\s*/, "");
        if (!q) return true;
        if (/^\d+$/.test(q)) return themeNumber(key) === parseInt(q, 10);
        // Busca igual ao nome de uma categoria (atalho da home) filtra só ela:
        if (THEME_CATEGORY_ORDER.some((label) => normalizeSearchText(label) === q)) {
          return normalizeSearchText(themeCategory(key)) === q;
        }
        const haystack = normalizeSearchText(quiz.name + " " + themeCategory(key) + " " + key.replace(/[_-]+/g, " "));
        return q.split(/\s+/).every((token) => haystack.includes(token));
      }
      function groupThemesByCategory(entries) {
        return THEME_CATEGORY_ORDER
          .map((label) => ({ label, items: entries.filter(([key]) => themeCategory(key) === label) }))
          .filter((group) => group.items.length > 0);
      }
      // Destaque do dia: mesma regra na home e na vitrine de Desafios
      function featuredChallengeOfDay(challenges) {
        const list = Array.isArray(challenges) ? challenges : liveChallenges();
        if (!list.length) return null; // vitrine vazia: sem destaque do dia
        return list[Math.floor(Date.now() / 86400000) % list.length];
      }
      const MARATHON_COLORS = ["bg-rose-500", "bg-sky-500", "bg-emerald-500", "bg-amber-500", "bg-violet-500", "bg-orange-500", "bg-cyan-500", "bg-pink-500"];
      function shuffleCopy(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
      }
      // 🏁 Categorias da Maratona: o bolo mistura as perguntas de TODOS os jogos da faixa
      const MARATHON_CATEGORIES = [
        { id: "geral", label: "Geral", emoji: "🌎", desc: "Perguntas de todos os jogos gerais, misturadas e sorteadas." },
        { id: "8-12", label: "8 a 12 anos", emoji: "🧒", desc: "Perguntas de todos os jogos para 8 a 12 anos, misturadas e sorteadas." },
        { id: "10-14", label: "10 a 14 anos", emoji: "🧒", desc: "Perguntas de todos os jogos para 10 a 14 anos, misturadas e sorteadas." },
      ];
      function marathonPool(category) {
        const entries = Object.entries(QUIZZES).filter(([, q]) => category === "geral" ? !q.age : q.age === category);
        const questions = [];
        for (const [themeKey, quiz] of entries) {
          const data = normalizeQuizData(quiz);
          for (const q of data.questions) questions.push({ ...q, themeKey, themeName: data.name });
        }
        return { themes: entries.length, questions };
      }
      function loadLocalJSON(key, fallback) {
        try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; }
      }
      function saveLocalJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

      function roomLink(code){ return window.location.origin + window.location.pathname + "?sala=" + encodeURIComponent(code); }
      // 🔗 Passo 5 da Bancada (31/12/2026): cada partida traz o próximo
      // jogador. Todo convite compartilhado leva ?convite=<origem> para a
      // entrada ser medida no GA4 de forma agregada (só a origem: sala,
      // resultado, conquista ou nivel — nunca código de sala, nome ou
      // qualquer dado pessoal). O convite de sala abre direto na tela de
      // entrar, com o código já preenchido (?sala=CÓDIGO&convite=sala).
      const INVITE_ORIGINS = ["sala", "resultado", "conquista", "nivel", "desafio"];
      function inviteLink(origin){ return window.location.origin + window.location.pathname + "?convite=" + encodeURIComponent(origin); }
      function roomInviteLink(code){ return roomLink(code) + "&convite=sala"; }
      // 📊 Medição GA4 do funil: só comportamento agregado (modo/tema/acertos),
      // nunca nome, e-mail, código de sala ou outro dado pessoal. Se a tag
      // estiver bloqueada ou falhar, o jogo segue igual.
      function trackEvent(name, params) {
        try {
          if (typeof window.gtag === "function") window.gtag("event", name, params || {});
        } catch (e) {}
      }
      function analyticsMode(kind) {
        return kind === "solo" ? "treino" : kind === "marathon" ? "maratona" : "desafios";
      }

      // 📲 PWA instalável (30/12/2026): orientação discreta no rodapé
      // da home, sem popup nem insistência. Some quando o jogo já
      // está instalado/aberto como aplicativo ou quando a pessoa
      // dispensa ("Agora não" fica guardado no aparelho).
      function InstallAppHint() {
        const [canInstall, setCanInstall] = useState(() => !!window.__qvInstallPrompt);
        const [installed, setInstalled] = useState(false);
        const [dismissed, setDismissed] = useState(() => {
          try { return localStorage.getItem("quizverso_install_dismissed") === "1"; } catch (e) { return false; }
        });
        useEffect(() => {
          const ready = () => setCanInstall(true);
          const done = () => { setInstalled(true); setCanInstall(false); };
          window.addEventListener("qv-install-ready", ready);
          window.addEventListener("qv-installed", done);
          return () => {
            window.removeEventListener("qv-install-ready", ready);
            window.removeEventListener("qv-installed", done);
          };
        }, []);
        const standalone =
          (window.matchMedia && (window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: fullscreen)").matches)) ||
          window.navigator.standalone === true;
        if (standalone || installed || dismissed) return null;
        const ua = window.navigator.userAgent || "";
        const isIOS = /iphone|ipad|ipod/i.test(ua) || (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
        const isAndroid = /android/i.test(ua);
        if (!canInstall && !isIOS && !isAndroid) return null;
        const dismiss = () => {
          try { localStorage.setItem("quizverso_install_dismissed", "1"); } catch (e) {}
          setDismissed(true);
        };
        const install = async () => {
          const promptEvent = window.__qvInstallPrompt;
          if (!promptEvent) return;
          try {
            await promptEvent.prompt();
            const choice = await promptEvent.userChoice;
            trackEvent("instalar_app", { resultado: choice && choice.outcome ? choice.outcome : "desconhecido" });
            if (choice && choice.outcome === "accepted") setInstalled(true);
          } catch (e) {}
          window.__qvInstallPrompt = null;
          setCanInstall(false);
        };
        return (
          <div className="mx-auto mb-10 max-w-xl border-y border-white/10 py-6 text-center">
            <p className="qv-ed-eyebrow">Na tela inicial</p>
            <p className="mt-3 leading-relaxed text-white/85">
              Instale o QuizVerso como aplicativo: ícone dos cachorros na tela inicial,
              abertura em tela cheia e entrada mais rápida. Sem loja e sem ocupar quase nada.
            </p>
            {canInstall ? (
              <button type="button" onClick={install} className="qv-btn qv-btn-secondary mt-4">
                Instalar o QuizVerso
              </button>
            ) : (
              <p className="qv-meta mx-auto mt-3 max-w-md leading-relaxed">
                {isIOS
                  ? "No iPhone: toque em Compartilhar no Safari e escolha \u201cAdicionar à Tela de Início\u201d."
                  : "No Android: abra o menu do navegador e escolha \u201cInstalar app\u201d ou \u201cAdicionar à tela inicial\u201d."}
              </p>
            )}
            <div>
              <button type="button" onClick={dismiss} className="qv-btn qv-btn-tertiary mt-1">
                Agora não
              </button>
            </div>
          </div>
        );
      }

      // 🌱 Progressão leve (Bancada Mestra, passo 2): nível/XP, missões gentis,
      // conquistas, álbum de temas e sequência de dias sem punição. Fica no
      // aparelho e, logado com Google, espelha em users/{uid}/profile.
      // Regra declarada ao jogador: concluir partida = 50 XP + 5 XP por
      // acerto (teto de 100 XP de acertos); curva progressiva de níveis
      // (29/12/2026): nível 1→2 pede 150 XP e cada nível seguinte pede
      // 100 XP a mais que o anterior (250, 350, 450, ...); missão diária
      // resgatada = 30 XP, semanal = 80 XP. Sem sorte, sem pagar para ganhar.
      // Conversão sem perda: quem já jogava mantém o XP total e o nível
      // atual vira piso (ninguém desce de nível na troca da regra).
      const PROFILE_KEY = "quizverso_profile_v1";
      // 🕐 Período das missões em America/Sao_Paulo (29/12/2026): dia e semana
      // (segunda a domingo) viram no horário de São Paulo para todo mundo, e o
      // relógio da jornada conta até essa mesma virada. As chaves continuam
      // "AAAA-MM-DD" — para quem já jogava no fuso de São Paulo nada muda;
      // claims, progresso, XP e sequência salvos ficam intactos.
      function saoPauloParts(d) {
        const x = d ? new Date(d) : new Date();
        try {
          const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(x);
          const get = (t) => Number((parts.find((p) => p.type === t) || {}).value);
          return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour") % 24, minute: get("minute"), second: get("second") };
        } catch (e) {
          return { year: x.getFullYear(), month: x.getMonth() + 1, day: x.getDate(), hour: x.getHours(), minute: x.getMinutes(), second: x.getSeconds() };
        }
      }
      function dayKeyFromParts(y, m, d) {
        return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      }
      function profileDayKey(d) {
        const p = saoPauloParts(d);
        return dayKeyFromParts(p.year, p.month, p.day);
      }
      function profileShiftDay(key, delta) {
        const [y, m, d] = String(key).split("-").map(Number);
        const x = new Date(Date.UTC(y, m - 1, d + delta));
        return dayKeyFromParts(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate());
      }
      function profileWeekKey(d) {
        const today = profileDayKey(d);
        const [y, m, dd] = today.split("-").map(Number);
        const day = (new Date(Date.UTC(y, m - 1, dd)).getUTCDay() + 6) % 7; // segunda = 0
        return profileShiftDay(today, -day);
      }
      // Instante (ms) da meia-noite de São Paulo na data de parede y-m-d.
      function saoPauloMidnightMs(y, m, d) {
        const wallAsUtc = Date.UTC(y, m - 1, d, 0, 0, 0);
        const offsetAt = (ms) => {
          const p = saoPauloParts(new Date(ms));
          return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
        };
        let instant = wallAsUtc - offsetAt(wallAsUtc);
        instant = wallAsUtc - offsetAt(instant); // refina caso o offset mude na virada
        return instant;
      }
      // Quando as missões renovam: diárias na próxima meia-noite de São Paulo;
      // semanais na próxima segunda-feira 00:00 de São Paulo.
      function missionExpiryMs(kind, now) {
        const p = saoPauloParts(now);
        if (kind === "semana") {
          const dow = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay(); // 0=domingo
          const days = ((8 - dow) % 7) || 7; // até a próxima segunda
          const x = new Date(Date.UTC(p.year, p.month - 1, p.day + days));
          return saoPauloMidnightMs(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate());
        }
        const x = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
        return saoPauloMidnightMs(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate());
      }
      function formatMissionRemaining(ms, withSeconds) {
        const totalSec = Math.max(0, Math.floor(ms / 1000));
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        if (days >= 1) return days + (days === 1 ? " dia" : " dias") + (hours ? " e " + hours + "h" : "");
        if (hours >= 1) return hours + "h " + String(mins).padStart(2, "0") + "min";
        if (withSeconds && mins < 10) return mins + "min " + String(secs).padStart(2, "0") + "s";
        return Math.max(1, mins) + "min";
      }
      // 📈 Curva progressiva de níveis (29/12/2026, decisão do Thiago):
      // sair do nível L custa 150 + 100×(L−1) XP (150, 250, 350, 450, ...).
      // XP acumulado para alcançar o nível L: 50×(L²−1)
      // (nível 2 = 150, 3 = 400, 4 = 750, 5 = 1.200, 10 = 4.950, 20 = 19.950).
      // Antes era 300 XP fixos por nível. Na conversão, o XP total é
      // preservado e o nível antigo vira piso: se a curva nova colocaria o
      // jogador abaixo do nível atual, ele mantém o nível atual e só volta
      // a subir quando o XP alcançar o próximo patamar da curva nova.
      // O piso viaja em modeCounts["nivel-piso"] porque as regras atuais do
      // Firebase (users/{uid}/profile, $other fechado) não aceitam campo
      // novo no perfil — assim o piso sincroniza com a conta sem quebrar a
      // gravação; levelFloor/levelCurve ficam só no aparelho e são
      // retirados antes de gravar no servidor (ver profileForServer).
      function levelThreshold(level) { const l = Math.max(1, Math.floor(level) || 1); return 50 * (l * l - 1); }
      function levelCost(level) { const l = Math.max(1, Math.floor(level) || 1); return 150 + 100 * (l - 1); }
      function curveLevel(xp) {
        const total = Math.max(0, Math.floor(Number(xp) || 0));
        let level = Math.max(1, Math.floor(Math.sqrt(total / 50 + 1)));
        while (levelThreshold(level + 1) <= total) level += 1;
        while (level > 1 && levelThreshold(level) > total) level -= 1;
        return level;
      }
      function legacyLevel(xp) { return Math.floor(Math.max(0, Math.floor(Number(xp) || 0)) / 300) + 1; }
      function profileConverted(raw) {
        return !!(raw && typeof raw === "object" && (Number(raw.levelCurve) >= 2 ||
          (raw.modeCounts && typeof raw.modeCounts === "object" && Number(raw.modeCounts["nivel-piso"]) >= 1)));
      }
      function emptyProfile() {
        return { version: 1, xp: 0, matches: 0, arenaWins: 0, modeCounts: { "nivel-piso": 1 }, playedThemes: {},
          days: {}, weeks: {}, achievements: {}, claimed: {}, lastPlayedDay: "",
          streakDays: 0, bestStreakDays: 0, updatedAt: 0, levelFloor: 1, levelCurve: 2 };
      }
      function normalizeProfile(raw) {
        const base = emptyProfile();
        if (!raw || typeof raw !== "object") return base;
        const num = (v) => Math.max(0, Math.floor(Number(v) || 0));
        base.xp = num(raw.xp); base.matches = num(raw.matches); base.arenaWins = num(raw.arenaWins);
        base.streakDays = num(raw.streakDays); base.bestStreakDays = num(raw.bestStreakDays);
        base.updatedAt = num(raw.updatedAt);
        base.lastPlayedDay = typeof raw.lastPlayedDay === "string" ? raw.lastPlayedDay : "";
        ["modeCounts", "playedThemes", "days", "weeks", "achievements", "claimed"].forEach((k) => {
          if (raw[k] && typeof raw[k] === "object" && !Array.isArray(raw[k])) base[k] = { ...raw[k] };
        });
        // Piso da conversão: perfil já convertido mantém o piso salvo;
        // perfil antigo (regra dos 300 XP fixos) congela o nível atual
        // como piso, com o XP total intacto.
        if (profileConverted(raw)) {
          base.levelFloor = Math.max(1, num(raw.levelFloor), num(base.modeCounts["nivel-piso"]) || 1);
        } else {
          base.levelFloor = legacyLevel(base.xp);
        }
        base.levelCurve = 2;
        base.modeCounts["nivel-piso"] = base.levelFloor;
        return base;
      }
      // O que sobe para users/{uid}/profile: sem os campos locais da curva
      // (as regras atuais rejeitariam campo novo); o piso vai dentro de
      // modeCounts["nivel-piso"], que as regras já aceitam.
      function profileForServer(profile) {
        const out = { ...profile, updatedAt: Date.now() };
        delete out.levelFloor;
        delete out.levelCurve;
        return out;
      }
      function mergeProfiles(a, b) {
        const x = normalizeProfile(a), y = normalizeProfile(b), out = emptyProfile();
        out.xp = Math.max(x.xp, y.xp); out.matches = Math.max(x.matches, y.matches);
        out.arenaWins = Math.max(x.arenaWins, y.arenaWins);
        out.bestStreakDays = Math.max(x.bestStreakDays, y.bestStreakDays);
        out.updatedAt = Math.max(x.updatedAt, y.updatedAt);
        out.lastPlayedDay = x.lastPlayedDay > y.lastPlayedDay ? x.lastPlayedDay : y.lastPlayedDay;
        out.streakDays = out.lastPlayedDay === x.lastPlayedDay ? x.streakDays : y.streakDays;
        const mergeNums = (p, q) => { const o = { ...p }; Object.entries(q || {}).forEach(([k, v]) => { o[k] = Math.max(Number(o[k]) || 0, Number(v) || 0); }); return o; };
        out.modeCounts = mergeNums(x.modeCounts, y.modeCounts);
        // Sequência atual de perfeitas não funde pelo maior (ressuscitaria
        // sequência quebrada); vale a do perfil mais recente. O recorde, sim,
        // funde pelo maior, como os outros contadores.
        out.modeCounts["perfeitas-seguidas"] = (x.updatedAt >= y.updatedAt ? x : y).modeCounts["perfeitas-seguidas"] || 0;
        out.playedThemes = mergeNums(x.playedThemes, y.playedThemes);
        out.achievements = { ...y.achievements, ...x.achievements };
        Object.entries(y.achievements).forEach(([k, v]) => { if (out.achievements[k] && v) out.achievements[k] = Math.min(out.achievements[k], v); });
        out.claimed = { ...x.claimed, ...y.claimed };
        const mergePeriods = (p, q) => {
          const o = JSON.parse(JSON.stringify(p || {}));
          Object.entries(q || {}).forEach(([k, v]) => {
            if (!o[k]) { o[k] = v; return; }
            Object.entries(v || {}).forEach(([f, val]) => {
              if (f === "themes" && val && typeof val === "object") o[k].themes = { ...(o[k].themes || {}), ...val };
              else o[k][f] = Math.max(Number(o[k][f]) || 0, Number(val) || 0);
            });
          });
          return o;
        };
        out.days = mergePeriods(x.days, y.days);
        out.weeks = mergePeriods(x.weeks, y.weeks);
        // Piso na fusão: os dois convertidos (ou os dois antigos) valem pelo
        // maior piso. Um lado antigo só manda no piso se tiver mais XP que o
        // lado convertido (jogou na regra antiga em outro aparelho e não
        // pode descer); com XP igual ou menor, vale o piso já convertido,
        // para o piso não crescer sozinho a cada login.
        const aConv = profileConverted(a), bConv = profileConverted(b);
        if (aConv && !bConv) out.levelFloor = y.xp > x.xp ? Math.max(x.levelFloor, y.levelFloor) : x.levelFloor;
        else if (bConv && !aConv) out.levelFloor = x.xp > y.xp ? Math.max(x.levelFloor, y.levelFloor) : y.levelFloor;
        else out.levelFloor = Math.max(x.levelFloor, y.levelFloor);
        out.levelCurve = 2;
        out.modeCounts["nivel-piso"] = out.levelFloor;
        return out;
      }
      function levelInfo(xp, floor) {
        const total = Math.max(0, Math.floor(Number(xp) || 0));
        const byCurve = curveLevel(total);
        const floorLevel = Math.max(1, Math.floor(Number(floor) || 1));
        const level = Math.max(byCurve, floorLevel);
        const floored = level > byCurve;
        const start = levelThreshold(level);
        const next = levelThreshold(level + 1);
        // Quem ficou no piso começa o trecho no patamar da regra antiga,
        // para a barra andar de forma contínua até o próximo nível — mesmo
        // depois que a curva alcança o piso, sem a barra voltar para trás.
        const segStart = level === floorLevel && 300 * (level - 1) < start ? 300 * (level - 1) : start;
        const inLevel = Math.max(0, total - segStart);
        const segCost = Math.max(1, next - segStart);
        return { level, inLevel, levelCost: levelCost(level), toNext: next - total,
          pct: Math.min(100, Math.round((inLevel / segCost) * 100)), floored };
      }
      function missionDefs(profile, now) {
        const today = profileDayKey(now), week = profileWeekKey(now);
        const d = profile.days[today] || {}, w = profile.weeks[week] || {};
        // 🎯 Rotativa só solo (29/12/2026): Arena e Maratona saíram das missões
        // porque dependem de outra pessoa (na Maratona, do mesmo aparelho).
        // Entram equivalentes cumpríveis sozinho a qualquer hora, mesmo XP.
        // Arena e Maratona continuam contando para as missões gerais de
        // partida/acertos e para o XP de partida — só não são mais exigidas.
        // Treino de hoje: contador próprio, com reserva derivada dos
        // contadores antigos (partidas − arena − maratona − desafios) para
        // quem já jogou Treino hoje antes da atualização não perder progresso.
        const treinoHoje = Math.max(d.treino || 0, (d.matches || 0) - (d.arena || 0) - (d.marathon || 0) - (d.challenge || 0), 0);
        const rotating = [
          { id: "tema-novo", title: "Jogue um tema novo", desc: "Conclua uma partida num tema que você ainda não jogou.", goal: 1, progress: d.newThemes || 0 },
          { id: "treino-hoje", title: "Jogue um Solo", desc: "Conclua uma partida no Solo, sozinho e no seu ritmo.", goal: 1, progress: treinoHoje },
          { id: "duas-partidas-hoje", title: "Conclua 2 partidas hoje", desc: "Duas partidas curtas no Solo já cumprem — sem depender de ninguém.", goal: 2, progress: d.matches || 0 },
        ];
        const [ty, tm, td] = today.split("-").map(Number);
        const dayIndex = Math.floor(Date.UTC(ty, tm - 1, td) / 86400000) % rotating.length;
        let pick = rotating[dayIndex];
        // Migração do dia da troca (até 31/12/2026): quem já cumpriu a rotativa
        // antiga de hoje (Arena/Maratona) e ainda não resgatou mantém o resgate
        // de hoje; quem já resgatou não resgata a missão nova de novo no mesmo
        // dia. Depois dessa data, a rotativa antiga não aparece mais.
        if (today <= "2026-12-31" && dayIndex > 0) {
          const legacy = dayIndex === 1
            ? { id: "arena-hoje", title: "Desafie alguém na Arena", desc: "Conclua uma partida na Arena com outra pessoa.", goal: 1, progress: d.arena || 0 }
            : { id: "maratona-hoje", title: "Jogue uma Maratona", desc: "Passe o aparelho e termine uma Maratona em família.", goal: 1, progress: d.marathon || 0 };
          if (profile.claimed[today + ":" + legacy.id]) pick = { ...pick, claimId: today + ":" + legacy.id };
          else if (legacy.progress >= legacy.goal) pick = legacy;
        }
        const daily = [
          { id: "partida-hoje", title: "Conclua 1 partida hoje", desc: "Qualquer modo conta: Arena, Solo ou Maratona.", goal: 1, progress: d.matches || 0 },
          { id: "acertos-hoje", title: "Acerte 10 perguntas hoje", desc: "Somando todas as partidas do dia, sem pressa.", goal: 10, progress: d.correct || 0 },
          pick,
        ].map((m) => ({ ...m, period: "dia", periodKey: today, xp: 30, claimId: m.claimId || today + ":" + m.id }));
        const weekly = [
          { id: "partidas-semana", title: "Conclua 5 partidas na semana", desc: "No seu ritmo: faltar um dia não tira nada de você.", goal: 5, progress: w.matches || 0 },
          { id: "temas-semana", title: "Jogue 3 temas diferentes", desc: "Explore o álbum e descubra um assunto novo.", goal: 3, progress: Object.keys(w.themes || {}).length },
        ].map((m) => ({ ...m, period: "semana", periodKey: week, xp: 80, claimId: week + ":" + m.id }));
        return { daily, weekly };
      }
      // 🏅 Conquistas (correção 29/12/2026): o card acende quando a meta é
      // atingida (a.done, calculado dos dados reais do perfil) ou quando já
      // existe carimbo salvo — nunca só pelo carimbo. Era o defeito do
      // Primeiro Treino, que mostrava 1/1 sem acender para quem tinha
      // jogado antes de a conquista existir. Progresso nunca é apagado.
      // ✦ Camada lendária (29/12/2026, desenho aprovado pelo Thiago):
      // conquistas raras de longo prazo, praticamente impossíveis no curto
      // prazo, para grandes jogadores terem esse diferencial. Não bloqueiam
      // missões, XP, nível nem o caminho normal de progresso.
      function achievementDefs(profile, recordThemes) {
        const played = Object.keys(profile.playedThemes || {}).length;
        const perfectBest = profile.modeCounts["perfeitas-recorde"] || 0;
        const level = levelInfo(profile.xp, profile.levelFloor).level;
        const defs = [
          { id: "primeira-partida", emoji: "🌱", title: "Primeira partida", desc: "Concluir a primeira partida no QuizVerso.", done: profile.matches >= 1, progress: Math.min(profile.matches, 1) + "/1" },
          { id: "dez-partidas", emoji: "🎯", title: "10 partidas", desc: "Concluir 10 partidas em qualquer modo.", done: profile.matches >= 10, progress: Math.min(profile.matches, 10) + "/10" },
          { id: "vinte-cinco-partidas", emoji: "🏁", title: "25 partidas", desc: "Concluir 25 partidas em qualquer modo.", done: profile.matches >= 25, progress: Math.min(profile.matches, 25) + "/25" },
          { id: "vitoria-arena", emoji: "👑", title: "Vitória na Arena", desc: "Terminar no topo de uma partida da Arena.", done: profile.arenaWins >= 1, progress: Math.min(profile.arenaWins, 1) + "/1" },
          { id: "recordista-5", emoji: "🏆", title: "Recordista", desc: "Ter recorde salvo em 5 temas.", done: recordThemes >= 5, progress: Math.min(recordThemes, 5) + "/5" },
          { id: "explorador-10", emoji: "🧭", title: "Explorador", desc: "Jogar 10 temas diferentes do álbum.", done: played >= 10, progress: Math.min(played, 10) + "/10" },
          { id: "desafiante", emoji: "⭐", title: "Desafiante", desc: "Concluir um desafio da vitrine — quem já concluiu mantém a conquista.", done: (profile.modeCounts.desafios || 0) >= 1, progress: Math.min(profile.modeCounts.desafios || 0, 1) + "/1" },
          { id: "primeiro-treino", emoji: "🧠", title: "Primeiro Solo", desc: "Concluir uma partida no Solo, sozinho e no seu ritmo.", done: (profile.modeCounts.treino || 0) >= 1, progress: Math.min(profile.modeCounts.treino || 0, 1) + "/1" },
          { id: "tres-dias", emoji: "🌙", title: "Três dias de jogo", desc: "Jogar em 3 dias seguidos, sem obrigação.", done: profile.bestStreakDays >= 3, progress: Math.min(profile.bestStreakDays, 3) + "/3" },
          { id: "partida-perfeita", emoji: "✨", title: "Partida perfeita", desc: "Acertar todas as perguntas de uma partida.", done: perfectBest >= 1, progress: Math.min(perfectBest, 1) + "/1" },
          // ✦ Lendárias: raras, de longo prazo, sem bloquear nada.
          { id: "lendaria-nivel-25", emoji: "🌌", title: "Horizonte distante", desc: "Conquista lendária: alcançar o nível 25 na curva progressiva.", done: level >= 25, progress: Math.min(level, 25) + "/25", tier: "lendaria" },
          { id: "lendaria-album-completo", emoji: "🗺️", title: "Cartógrafo do QuizVerso", desc: "Conquista lendária: jogar os 72 temas do álbum.", done: played >= 72, progress: Math.min(played, 72) + "/72", tier: "lendaria" },
          { id: "lendaria-recordista-supremo", emoji: "🏛️", title: "Recordista supremo", desc: "Conquista lendária: ter recorde salvo em 50 temas.", done: recordThemes >= 50, progress: Math.min(recordThemes, 50) + "/50", tier: "lendaria" },
          { id: "lendaria-cem-dias", emoji: "🔥", title: "Cem dias de horizonte", desc: "Conquista lendária: jogar em 100 dias seguidos.", done: profile.bestStreakDays >= 100, progress: Math.min(profile.bestStreakDays, 100) + "/100", tier: "lendaria" },
          { id: "lendaria-500-partidas", emoji: "🎖️", title: "Quinhentas partidas", desc: "Conquista lendária: concluir 500 partidas.", done: profile.matches >= 500, progress: Math.min(profile.matches, 500) + "/500", tier: "lendaria" },
          { id: "lendaria-perfeicao-absoluta", emoji: "💎", title: "Perfeição absoluta", desc: "Conquista lendária: 3 partidas perfeitas seguidas, sem errar nenhuma pergunta.", done: perfectBest >= 3, progress: Math.min(perfectBest, 3) + "/3", tier: "lendaria" },
        ];
        // 🎲 Maratonista virou conquista histórica (29/12/2026): saiu do caminho
        // de progresso porque a Maratona depende de outra pessoa no mesmo
        // aparelho, mas quem já conquistou mantém o selo para sempre — ele só
        // aparece para quem já tem, nunca bloqueia missão, XP ou nível.
        if (profile.achievements.maratonista || (profile.modeCounts.maratona || 0) >= 1) {
          defs.push({ id: "maratonista", emoji: "🎲", title: "Maratonista", desc: "Conquista histórica: concluir uma Maratona em família. Quem já conquistou mantém para sempre.", done: true, progress: "1/1", legacy: true });
        }
        return defs;
      }
      function applyMatchToProfile(rawProfile, match, recordThemes, now) {
        const profile = normalizeProfile(JSON.parse(JSON.stringify(rawProfile || {})));
        const today = profileDayKey(now), week = profileWeekKey(now);
        const correct = Math.max(0, Math.floor(Number(match.correct) || 0));
        const xpGain = 50 + Math.min(100, correct * 5);
        const isNewTheme = !!(match.themeKey && !profile.playedThemes[match.themeKey]);
        profile.xp += xpGain;
        profile.matches += 1;
        profile.modeCounts[match.mode] = (profile.modeCounts[match.mode] || 0) + 1;
        // Partida perfeita: só conta quando o total de perguntas é conhecido
        // (Treino, Desafio e Arena de tema único); Maratona não entra nem
        // quebra a sequência. Contadores em modeCounts para sincronizar
        // com a conta dentro das regras atuais do Firebase.
        const matchTotal = Math.max(0, Math.floor(Number(match.total) || 0));
        if (matchTotal >= 15) {
          if (correct >= matchTotal) {
            profile.modeCounts["perfeitas-seguidas"] = (profile.modeCounts["perfeitas-seguidas"] || 0) + 1;
            profile.modeCounts["perfeitas-recorde"] = Math.max(profile.modeCounts["perfeitas-recorde"] || 0, profile.modeCounts["perfeitas-seguidas"]);
          } else {
            profile.modeCounts["perfeitas-seguidas"] = 0;
          }
        }
        if (match.arenaWin) profile.arenaWins += 1;
        if (match.themeKey) profile.playedThemes[match.themeKey] = (profile.playedThemes[match.themeKey] || 0) + 1;
        const d = profile.days[today] || { matches: 0, correct: 0, arena: 0, challenge: 0, marathon: 0, treino: 0, newThemes: 0 };
        d.treino = d.treino || 0; // dias salvos antes de 29/12/2026 não têm o contador
        d.matches += 1; d.correct += correct;
        if (match.mode === "treino") d.treino += 1;
        if (match.mode === "arena") d.arena += 1;
        if (match.mode === "desafios") d.challenge += 1;
        if (match.mode === "maratona") d.marathon += 1;
        if (isNewTheme) d.newThemes += 1;
        profile.days[today] = d;
        const w = profile.weeks[week] || { matches: 0, correct: 0, themes: {} };
        w.matches += 1; w.correct += correct; w.themes = w.themes || {};
        if (match.themeKey) w.themes[match.themeKey] = true;
        profile.weeks[week] = w;
        if (profile.lastPlayedDay !== today) {
          profile.streakDays = profile.lastPlayedDay === profileShiftDay(today, -1) ? profile.streakDays + 1 : 1;
          profile.lastPlayedDay = today;
          profile.bestStreakDays = Math.max(profile.bestStreakDays, profile.streakDays);
        }
        profile.updatedAt = Date.now();
        const unlocked = [];
        achievementDefs(profile, recordThemes || 0).forEach((a) => {
          if (a.done && !profile.achievements[a.id]) { profile.achievements[a.id] = Date.now(); unlocked.push(a); }
        });
        return { profile, xpGain, unlocked, isNewTheme };
      }
      function claimMissionInProfile(rawProfile, mission) {
        const profile = normalizeProfile(JSON.parse(JSON.stringify(rawProfile || {})));
        if (!mission || profile.claimed[mission.claimId] || mission.progress < mission.goal) return { profile, xpGain: 0 };
        profile.claimed[mission.claimId] = Date.now();
        profile.xp += mission.xp;
        profile.updatedAt = Date.now();
        return { profile, xpGain: mission.xp };
      }
      // 🎁 Recompensa de retorno (30/12/2026, tela inicial nova): trilha
      // gentil de 7 dias — Dia 1 = 10 XP, subindo até o Dia 7 = 50 XP
      // (missão diária vale 30 XP; a trilha inteira soma 185 XP/semana,
      // menos que uma partida boa por dia). Uma vez por dia no fuso
      // America/Sao_Paulo, sem punição: faltar um dia só recomeça a
      // trilha do Dia 1 — XP, nível e conquistas nunca se perdem, e a
      // regra fica escrita na tela. Depois do Dia 7, a trilha recomeça.
      // O resgate mora em claimed["AAAA-MM-DD:retorno"], o mesmo campo
      // das missões: persiste no aparelho, sincroniza com a conta nas
      // regras atuais do Firebase (sem campo novo, $other fechado) e a
      // fusão de perfis une os resgates — recarregar ou abrir em outro
      // aparelho logado não resgata em dobro.
      const DAILY_RETURN_XP = [10, 15, 20, 25, 30, 40, 50];
      function dailyReturnInfo(profile, now) {
        const today = profileDayKey(now);
        const claimed = (profile && profile.claimed) || {};
        const claimedToday = !!claimed[today + ":retorno"];
        let streak = 0;
        let cursor = claimedToday ? today : profileShiftDay(today, -1);
        while (claimed[cursor + ":retorno"]) { streak += 1; cursor = profileShiftDay(cursor, -1); }
        const position = claimedToday ? ((streak - 1) % 7) + 1 : (streak % 7) + 1;
        return { today, claimedToday, streak, position, xp: DAILY_RETURN_XP[position - 1] };
      }
      function claimDailyReturnInProfile(rawProfile, now) {
        const profile = normalizeProfile(JSON.parse(JSON.stringify(rawProfile || {})));
        const info = dailyReturnInfo(profile, now);
        if (info.claimedToday) return { profile, xpGain: 0, position: info.position };
        profile.claimed[info.today + ":retorno"] = Date.now();
        profile.xp += info.xp;
        profile.updatedAt = Date.now();
        return { profile, xpGain: info.xp, position: info.position };
      }
      // ⏳ Relógio discreto das missões (29/12/2026): texto parado, sem girar
      // nem piscar, contando até a renovação em America/Sao_Paulo. Atualiza a
      // cada segundo por dentro, mas o texto só muda por minuto — segundos
      // aparecem só nos últimos 10 minutos (e nem isso com reduced-motion).
      function MissionCountdown({ kind }) {
        const [nowMs, setNowMs] = React.useState(() => Date.now());
        const reducedMotion = React.useMemo(() => {
          try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
        }, []);
        React.useEffect(() => {
          const t = setInterval(() => setNowMs(Date.now()), 1000);
          return () => clearInterval(t);
        }, []);
        const remaining = missionExpiryMs(kind, new Date(nowMs)) - nowMs;
        const label = kind === "semana" ? "para as missões da semana renovarem" : "para as missões de hoje renovarem";
        const urgent = remaining < 2 * 3600000;
        return (
          <p className={`qv-num mt-3 text-sm font-bold ${urgent ? "text-amber-200" : "text-white/60"}`} role="timer" aria-label={`Faltam ${formatMissionRemaining(remaining, false)} ${label}`}>
            <span>Faltam {formatMissionRemaining(remaining, !reducedMotion)} {label} — sem pressa, nada se perde.</span>
          </p>
        );
      }
      function QrCode({ text, size = 168 }) {
        const svg = React.useMemo(() => {
          try {
            const qr = qrcode(0, "M");
            qr.addData(text); qr.make();
            return qr.createSvgTag({ cellSize: 6, margin: 12, scalable: true });
          } catch (e) { return ""; }
        }, [text]);
        if (!svg) return null;
        return <div className="bg-white p-2 rounded-xl shadow-lg" style={{ width: size, height: size }} role="img" aria-label="QR code para entrar na sala" dangerouslySetInnerHTML={{ __html: svg }} />;
      }

 function App() {

// 🔊 SISTEMA DE SOM SIMPLES
const playSound = (type) => {
  try { if (localStorage.getItem("quizverso_sound") === "off") return; } catch (e) {}
  const sounds = {
    correct: "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3", // Ding
    wrong: "https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3",   // Buzz
    tick: "https://assets.mixkit.co/active_storage/sfx/2578/2578-preview.mp3",    // Tick
    win: "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"       // Fanfarra
  };
  const audio = new Audio(sounds[type]);
  audio.volume = 0.5;
  audio.play().catch(e => console.log("Audio play blocked by browser"));
};   
   
        const [screen, setScreen] = useState("lobby");
        const [name, setName] = useState(() => { try { return JSON.parse(localStorage.getItem("quizverso_prefs") || "{}").name || ""; } catch (e) { return ""; } });
        const [isHost, setIsHost] = useState(true);
        const [gameCode, setGameCode] = useState(() => Math.random().toString(36).slice(2,7).toUpperCase());
        const [selectedQuizKey, setSelectedQuizKey] = useState(null);
        const [ageFilter, setAgeFilter] = useState("todos"); // todos | 8-12 | 10-14 | geral
        const [arenaSearch, setArenaSearch] = useState(""); // busca de tema na sala de espera
        // 🎯 Modos locais (Solo, Maratona pass-and-play, Desafios): sem sala, sem login obrigatório
        const [local, setLocal] = useState(null); // partida local em andamento
        const [selectedChallenge, setSelectedChallenge] = useState(null); // card de informações do desafio (antes de começar)
        // 🏠 Home-catálogo x fluxo de sala (nome/conta/time/código ficam no fluxo)
        const [lobbyStep, setLobbyStep] = useState(() => {
          try { return new URLSearchParams(window.location.search).get("sala") ? "room" : "home"; } catch (e) { return "home"; }
        }); // home | room
        const [selectedTheme, setSelectedTheme] = useState(null); // card de informações do tema na home
        const [newsArticleId, setNewsArticleId] = useState(null); // 📰 matéria aberta na aba Novidades (null = feed)
        // 🎠 Carrossel lateral de páginas da home (30/12/2026, conceito
        // aprovado pelo Thiago): Notícias, Ranking, Centro, Arena e
        // Treino, Desafios, Maratona e Perfil são páginas inteiras lado
        // a lado. slideDir guarda o sentido da última troca para a
        // transição pontual; modeSheetOpen/howToOpen são as folhas do
        // Centro (escolher modo e como jogar).
        const [slideDir, setSlideDir] = useState(0);
        const [modeSheetOpen, setModeSheetOpen] = useState(false);
        const [howToOpen, setHowToOpen] = useState(false);
        // 🧭 Especificação de UX/UI (30/12/2026): 4 abas principais
        // (Início, Jogar, Maratona, Perfil) com deslize lateral entre
        // elas; Notícias e Desafios viram telas secundárias com Voltar.
        const [accountSheetOpen, setAccountSheetOpen] = useState(false);
        const [xpHelpOpen, setXpHelpOpen] = useState(false);
        const [profileTab, setProfileTab] = useState("jornada"); // jornada | recordes | conquistas | album
        const [achievementFilter, setAchievementFilter] = useState("todas"); // todas | conquistadas | lendarias
        const [albumSearch, setAlbumSearch] = useState("");
        const [soundOn, setSoundOn] = useState(() => { try { return localStorage.getItem("quizverso_sound") !== "off"; } catch (e) { return true; } });
        const [newsSeenIds, setNewsSeenIds] = useState(() => loadLocalJSON("quizverso_news_seen", []));
        const secondaryStackRef = useRef([]); // pilha de retorno das telas secundárias (Voltar dinâmico)
        const [roomReturn, setRoomReturn] = useState("home"); // home | jogar — para onde o Voltar da Arena retorna
        const carouselTouchRef = useRef(null);
        const [restoring, setRestoring] = useState(() => { try { return !!localStorage.getItem("quizverso_session"); } catch (e) { return false; } }); // reconectando à sala após atualizar
        // 🎬 Vitrine de Desafios em tela cheia (sem o fundo roxo do app)
        const isChallengesCatalog = screen === "challenges" && (!local || local.kind !== "challenge");
        const isHomeCatalog = screen === "lobby" && lobbyStep === "home" && !restoring;
        const isModePage = (screen === "lobby" && lobbyStep === "room" && !restoring)
          || ((screen === "solo" || screen === "marathon") && (!local || (local.kind !== "solo" && local.kind !== "marathon")));
        const isCatalog = isChallengesCatalog || isHomeCatalog || isModePage || screen === "profile" || screen === "news" || screen === "modes";
        useEffect(() => {
          if (!selectedChallenge && !selectedTheme) return;
          const onKey = (e) => { if (e.key === "Escape") { setSelectedChallenge(null); setSelectedTheme(null); } };
          window.addEventListener("keydown", onKey);
          return () => window.removeEventListener("keydown", onKey);
        }, [selectedChallenge, selectedTheme]);
        useEffect(() => {
          document.body.style.background = isCatalog ? "#050814" : "";
          return () => { document.body.style.background = ""; };
        }, [isCatalog]);
        const [localSelected, setLocalSelected] = useState(null); // tema escolhido no Solo
        const [marathonCategory, setMarathonCategory] = useState("geral"); // geral | 8-12 | 10-14
        const [marathonSeconds, setMarathonSeconds] = useState(() => { const v = loadLocalJSON("quizverso_marathon_seconds", 15); return [15, 30, 0].includes(v) ? v : 15; }); // 15 | 30 | 0 = sem tempo
        const [localAgeFilter, setLocalAgeFilter] = useState("todos");
        const [localSearch, setLocalSearch] = useState(""); // busca de tema no Treino
        const [localTimeLeft, setLocalTimeLeft] = useState(15);
        const [soloBest, setSoloBest] = useState(() => loadLocalJSON("quizverso_solo_best", {}));
        const [challengeBest, setChallengeBest] = useState(() => loadLocalJSON("quizverso_challenge_best", {}));
        // 🌍 Ranking mundial de desafio (31/12/2026, decisão do Thiago):
        // vale somente a PRIMEIRA pontuação completa do jogador; tentar
        // de novo melhora só o recorde pessoal, nunca a do ranking. A
        // entrada nasce neste aparelho como "pending" e só vira
        // "registered" quando o Firebase aceita a escrita única em
        // ranking/{desafio}/{uid} (regras: escrita só se ainda não
        // existir, sem atualizar nem apagar). Se a escrita for negada
        // (regras novas ainda não publicadas, sem rede), a primeira
        // pontuação fica guardada aqui e é reenviada na próxima
        // abertura — ninguém perde a vaga por isso.
        const [rankingFirst, setRankingFirst] = useState(() => loadLocalJSON("quizverso_ranking_first", {}));
        const [rankingEntries, setRankingEntries] = useState([]);
        const [rankingStatus, setRankingStatus] = useState("idle"); // idle | loading | ok | unavailable
        const [rankingName, setRankingName] = useState("");
        // Janela dos desafios: relógio leve para a vitrine e a aba
        // Desafios saírem sozinhas quando a janela fecha, mesmo com o
        // jogo aberto. Recordes nunca são apagados por isso.
        const [challengeClock, setChallengeClock] = useState(() => Date.now());
        useEffect(() => {
          const timer = setInterval(() => setChallengeClock(Date.now()), 30000);
          return () => clearInterval(timer);
        }, []);
        const CHALLENGES = liveChallenges(challengeClock);
        const challengesAreMainTab = CHALLENGES.length > 0;
        const [profile, setProfile] = useState(() => normalizeProfile(loadLocalJSON(PROFILE_KEY, null))); // 🌱 jornada do jogador
        const [profileNotice, setProfileNotice] = useState("");
        const [profileShare, setProfileShare] = useState(null); // { kind: "nivel", level } | { kind: "conquista", achievement }
        const [levelUpPopup, setLevelUpPopup] = useState(null); // { level, fromLevel } — popup de parabéns ao subir de nível (30/12/2026)
        const levelUpDialogRef = useRef(null);
        const levelUpReturnFocusRef = useRef(null);
        const [albumFilter, setAlbumFilter] = useState("todos"); // todos | jogados | faltam
        const profileRef = useRef(profile);
        useEffect(() => { profileRef.current = profile; }, [profile]);
        const [marathonNames, setMarathonNames] = useState(() => {
          const saved = loadLocalJSON("quizverso_marathon_names", null);
          return Array.isArray(saved) && saved.length >= 2 ? saved.slice(0, 8) : ["", ""];
        });
        const localStartedAtRef = useRef(0);
        const [copied, setCopied] = useState(false);
        const [errorMsg, setErrorMsg] = useState("");
        const [busy, setBusy] = useState(false);

        const [authUser, setAuthUser] = useState(null); // identidade Firebase (Google ou anônima de convidado)
        const user = authUser && !authUser.isAnonymous ? authUser : null; // "user" = só conta Google (UI/recorde)
        const [authReady, setAuthReady] = useState(false); // false = ainda verificando login
        const [playerIdFallback] = useState(() => {
          // id persistente p/ quem joga sem login: atualizar a página não cria jogador duplicado
          try {
            let id = localStorage.getItem("quizverso_pid");
            if (!id) { id = Math.random().toString(36).slice(2, 10); localStorage.setItem("quizverso_pid", id); }
            return id;
          } catch (e) { return Math.random().toString(36).slice(2, 10); }
        });
        const [room, setRoom] = useState("");
        const [players, setPlayers] = useState([]);
        const [qid, setQid] = useState(0);
        const [picked, setPicked] = useState(null);
        const [started, setStarted] = useState(false);
        const [joinCode, setJoinCode] = useState("");
        const [isJoining, setIsJoining] = useState(false);
        const [createTv, setCreateTv] = useState(false); // intenção de criar sala TV (tela de apresentação)
        const [tvScreen, setTvScreen] = useState(false); // este aparelho É a televisão (apresenta, não joga)
        const [roomHostId, setRoomHostId] = useState(null); // id do anfitrião segundo o estado da sala
        const [team, setTeam] = useState(() => { try { const t = JSON.parse(localStorage.getItem("quizverso_prefs") || "{}").team; return (t === "azul" || t === "verde") ? t : null; } catch (e) { return null; } }); // null | "azul" | "verde"
        const [roomClosed, setRoomClosed] = useState(false); // anfitrião saiu e encerrou a sala
        const [quitNotice, setQuitNotice] = useState(false); // anfitrião desistiu e encerrou a partida (sala continua)
        const [hostGone, setHostGone] = useState(false); // anfitrião desconectou: aguardando reconexão (tolerância p/ atualizar a página)
        const [confirmDialog, setConfirmDialog] = useState(null); // confirmação própria na página (sem diálogo nativo do navegador)
        const [answeredCount, setAnsweredCount] = useState(0); // quantos já responderam (visão do anfitrião)
        // 📺 Sala TV: quem cria é a tela (não joga, não pontua, não
        // entra no placar); quem entra é jogador-controle. O papel de
        // televisão mora neste aparelho (tvScreen), não no anfitrião:
        // quem administra pelo celular assume o host da sala (começar,
        // revelar, próxima pergunta) jogando normalmente, e a TV segue
        // só apresentando. O nó da TV continua em players
        // (presença/reconexão), marcado pelo nome, fora das listas.
        const tvRoom = !!room && isTvRoomCode(room);
        const tvHost = tvRoom && tvScreen;
        const tvGuest = tvRoom && !tvScreen;
        const tvAdmin = tvGuest && isHost; // administra pelo celular e joga
        const visiblePlayers = tvRoom ? players.filter((pl) => pl.name !== "Tela da TV") : players;
        const tvAdminPlayer = tvRoom ? visiblePlayers.find((pl) => pl.id === roomHostId) || null : null;
        const tvClaimable = tvGuest && !isHost && !tvAdminPlayer; // ninguém administra pelo celular ainda
        const [lastGain, setLastGain] = useState(null); // pontos ganhos na pergunta atual (feedback)
        const [phase, setPhase] = useState("waiting"); // waiting | countdown | question | ranking | end
        const [questionStartedAt, setQuestionStartedAt] = useState(0);
        const [countdown, setCountdown] = useState(3);
        const [prevPositions, setPrevPositions] = useState({});
        const answersOffRef = useRef(null);
        const quitAtRef = useRef(undefined); // último quitAt visto (undefined = ainda não observou)
        const hostIdRef = useRef(null); // id do anfitrião segundo o estado da sala
        const pidRef = useRef(null); // meu id atual na sala
        const roomPlayersSeenRef = useRef(false); // já chegou a lista de jogadores desta sala
        const roomStateSeenRef = useRef(false); // já chegou o estado desta sala
        const hostGoneTimerRef = useRef(null); // tolerância antes de tirar o convidado da sala sem anfitrião
        const roomExitHandledRef = useRef(false); // saída automática por sala encerrada/sem anfitrião já disparada
        const streaksRef = useRef({});
        const playersRef = useRef([]);
        const phaseRef = useRef("waiting");
        const hostTimerRef = useRef(null);
        const winPlayedRef = useRef(false);
        const lastQidRef = useRef(-1);
        const arenaPrevStartedRef = useRef(undefined); // transição da partida p/ medir começar/terminar uma vez
        const arenaCorrectRef = useRef(0); // acertos próprios na partida da Arena (só o número, sem identidade)
        const tvHostRef = useRef(false);
        const tvScreenRef = useRef(false);
        const tvAdvanceRef = useRef(-1); // pergunta já avançada automaticamente após a revelação
        const tvRevealRef = useRef(-1); // pergunta já revelada automaticamente na TV
        const tvSoundRef = useRef(-1); // pergunta cujo som de revelação já tocou
        const roomRef = useRef("");
        const isHostRef = useRef(true);
        const screenRef = useRef("lobby");
        const themeRef = useRef(null);
        const qidRef = useRef(0);
        const totalRef = useRef(0);
        const listenOffRef = useRef(null);
        const restoreTriedRef = useRef(false);
        const authUserRef = useRef(null);
        const prevPidRef = useRef(null);
        const anonTriedRef = useRef(false);
        const nameRef = useRef("");
        useEffect(() => { authUserRef.current = authUser; }, [authUser]);
        const googleUserRef = useRef(null);
        useEffect(() => { googleUserRef.current = user; }, [user]);
        useEffect(() => { nameRef.current = name; }, [name]);
        useEffect(() => { playersRef.current = players; }, [players]);
        useEffect(() => { phaseRef.current = phase; }, [phase]);
        useEffect(() => { roomRef.current = room; }, [room]);
        useEffect(() => { isHostRef.current = isHost; }, [isHost]);
        useEffect(() => { tvHostRef.current = tvHost; }, [tvHost]);
        useEffect(() => { tvScreenRef.current = tvScreen; }, [tvScreen]);
        useEffect(() => { screenRef.current = screen; }, [screen]);
        useEffect(() => { themeRef.current = selectedQuizKey; }, [selectedQuizKey]);
        useEffect(() => { qidRef.current = qid; }, [qid]);

        // ✅ Confirmação própria dentro da página (modal no visual do jogo).
        // Substitui o diálogo nativo do navegador: fecha no X, tocando fora e no Esc.
        function askConfirm({ title, message, confirmLabel, cancelLabel, onConfirm }) {
          setConfirmDialog({
            title,
            message,
            confirmLabel: confirmLabel || "Confirmar",
            cancelLabel: cancelLabel || "Cancelar",
            onConfirm,
          });
        }
        // 🚪 Confirmação de saída do jogo (31/12/2026, pedido do Thiago):
        // toda saída que abandona partida ou sala pergunta antes, sempre
        // com o mesmo texto e as mesmas opções — "Sim" sai, "Continuar
        // jogando" fica (também fecha no X, tocando fora e no Esc, sem
        // sair). A mensagem explica a consequência de cada caso.
        function askExitGame(message, onConfirm) {
          askConfirm({
            title: "Tem certeza que deseja sair do jogo?",
            message,
            confirmLabel: "Sim",
            cancelLabel: "Continuar jogando",
            onConfirm,
          });
        }
        useEffect(() => {
          if (!confirmDialog) return;
          const onKey = (e) => { if (e.key === "Escape") setConfirmDialog(null); };
          window.addEventListener("keydown", onKey);
          return () => window.removeEventListener("keydown", onKey);
        }, [confirmDialog]);
        // 🎉 Popup de subida de nível (30/12/2026): foco entra no popup ao
        // abrir e volta para onde estava ao fechar; Esc fecha e o Tab fica
        // preso nos botões do popup enquanto ele estiver aberto.
        useEffect(() => {
          if (!levelUpPopup) return;
          const dialog = levelUpDialogRef.current;
          if (document.activeElement && !(dialog && dialog.contains(document.activeElement))) {
            levelUpReturnFocusRef.current = document.activeElement;
          }
          const continueBtn = dialog ? dialog.querySelector("[data-levelup-continue]") : null;
          if (continueBtn) continueBtn.focus();
          else if (dialog) dialog.focus();
          const onKey = (e) => {
            if (e.key === "Escape") { setLevelUpPopup(null); return; }
            if (e.key !== "Tab" || !dialog) return;
            const focusables = Array.from(dialog.querySelectorAll("button:not([disabled])"));
            if (!focusables.length) return;
            const first = focusables[0], last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          };
          window.addEventListener("keydown", onKey);
          return () => {
            window.removeEventListener("keydown", onKey);
            const back = levelUpReturnFocusRef.current;
            if (back && document.contains(back) && typeof back.focus === "function") back.focus();
          };
        }, [levelUpPopup]);

        // 💾 Lembra nome e time entre visitas
        useEffect(() => {
          try { localStorage.setItem("quizverso_prefs", JSON.stringify({ name, team })); } catch (e) {}
        }, [name, team]);

        // 🔗 Link direto ?sala=CODIGO (QR code / compartilhamento) e
        // entrada por convite (?convite=sala|resultado|conquista|nivel):
        // quem recebe cai direto no destino — sala com código preenchido
        // ou tela inicial pronta para jogar — e a entrada é medida no
        // GA4 só pela origem agregada, sem código nem dado pessoal.
        useEffect(() => {
          try {
            const params = new URLSearchParams(window.location.search);
            const origin = params.get("convite");
            if (INVITE_ORIGINS.includes(origin)) trackEvent("entrada_convite", { origem: origin });
            const code = params.get("sala");
            if (code) { setJoinCode(code.toUpperCase()); setIsJoining(true); setLobbyStep("room"); trackEvent("abrir_modo", { modo: "arena" }); }
          } catch (e) {}
        }, []);

        // 3️⃣ Contagem regressiva antes da pergunta
        useEffect(() => {
          if (phase !== "countdown") return;
          setCountdown(3); playSound("tick");
          const iv = setInterval(() => setCountdown((c) => {
            if (c <= 1) { clearInterval(iv); return 0; }
            playSound("tick"); return c - 1;
          }), 1000);
          return () => clearInterval(iv);
        }, [phase, qid]);

        // 🏆 Som de vitória no pódio
        useEffect(() => {
          if (screen === "end" && !winPlayedRef.current) { winPlayedRef.current = true; playSound("win"); }
          if (screen !== "end") winPlayedRef.current = false;
        }, [screen]);
        const [timeLeft, setTimeLeft] = useState(15); // 15 segundos por pergunta
        const [streak, setStreak] = useState(0); // Combo de acertos seguidos

        const [userBest, setUserBest] = useState({}); // 🏆 recordes por quiz do usuário
        const savedOnceRef = useRef(false);

        // identidade na sala: UID do Firebase (Google ou anônimo); id local só se o
        // provedor anônimo ainda não estiver ativo no console (fallback gracioso)
        const pid = authUser?.uid || playerIdFallback;
        pidRef.current = pid;

        // 🔐 Identidade: Google se logado; senão login ANÔNIMO do Firebase (convidado
        // ganha UID de verdade no servidor, sem tela de login). Se o provedor anônimo
        // ainda não estiver ativo no console, cai para o id local sem quebrar a entrada.
        useEffect(() => {
          let alive = true;
          const readyTimer = setTimeout(() => { if (alive) setAuthReady(true); }, 6000);
          const unsub = auth.onAuthStateChanged((u) => {
            if (!alive) return;
            if (u) {
              const prevPid = prevPidRef.current;
              setAuthUser(u);
              setAuthReady(true);
              clearTimeout(readyTimer);
              if (!u.isAnonymous && !nameRef.current) {
                setName(u.displayName || (u.email ? u.email.split("@")[0] : "Jogador"));
              }
              // identidade trocou no meio da sala (fallback→anônimo, anônimo→Google):
              // migra o nó do jogador preservando nome, time e pontos
              if (roomRef.current && prevPid && prevPid !== u.uid) {
                migratePlayerNode(prevPid, u).catch(() => {});
              }
              prevPidRef.current = u.uid;
            } else {
              setAuthUser(null);
              if (!anonTriedRef.current) {
                anonTriedRef.current = true;
                auth.signInAnonymously().catch(() => {
                  // provedor anônimo desativado (auth/operation-not-allowed) ou sem rede:
                  // segue como convidado com id local, igual a antes
                  if (alive) setAuthReady(true);
                });
              } else {
                setAuthReady(true);
              }
            }
          });
          // retorno do login/vínculo por redirect (popup bloqueado)
          auth.getRedirectResult().catch((e) => {
            if (e && (e.code === "auth/credential-already-in-use" || e.code === "auth/account-exists-with-different-credential")) {
              migrateGoogleCredential(e).catch(() => {});
            }
          });
          return () => { alive = false; clearTimeout(readyTimer); unsub(); };
        }, []);

        // Garante identidade antes de criar/entrar numa sala (evita nó com id local
        // quando o provedor anônimo está ativo). Sem provedor, resolve null e o
        // fluxo segue com o id local.
        async function ensureIdentity() {
          if (auth.currentUser) return auth.currentUser;
          try {
            const cred = await Promise.race([
              auth.signInAnonymously(),
              new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 4000)),
            ]);
            return cred.user;
          } catch (e) { return null; }
        }

        // 🏆 Recordes: leitura ÚNICA em users/{uid}/bests (espelho dos leaderboards).
        // Antes eram 75 leituras por login (69 temas + 6 desafios). Se o espelho ainda
        // não existir (conta antiga, ou regras novas ainda não publicadas), faz a leitura
        // legada uma vez, migra o espelho e sobe recordes locais maiores. Convidado
        // anônimo não lê recorde do servidor: o recorde dele fica no aparelho e, ao
        // vincular o Google (mesmo UID), entra na leitura acima.
        useEffect(() => {
          let alive = true;
          async function fetchBests(u) {
            if (!u) { setUserBest({}); return; }
            const applyBests = (bests) => {
              if (!alive) return;
              const map = {};
              Object.keys(QUIZZES).forEach((t) => { map[t] = bests[t] | 0; });
              setUserBest(map);
              setChallengeBest((prev) => {
                const next = { ...prev };
                Object.keys(bests).forEach((k) => { if (k.startsWith("desafio-")) { const id = k.slice(8); next[id] = Math.max(next[id] || 0, bests[k] | 0); } });
                saveLocalJSON("quizverso_challenge_best", next);
                return next;
              });
            };
            let bests = null;
            try {
              const snap = await db.ref(`users/${u.uid}/bests`).once("value");
              if (snap.exists()) bests = snap.val() || {};
            } catch (e) {}
            if (!bests) {
              // migração única da leitura legada (75 leituras) para o espelho
              try {
                const themes = Object.keys(QUIZZES);
                const snaps = await Promise.all(themes.map((t) => db.ref(`leaderboards/${t}/${u.uid}`).once("value")));
                const cSnaps = await Promise.all(LEGACY_CHALLENGE_IDS.map((id) => db.ref(`leaderboards/desafio-${id}/${u.uid}`).once("value")));
                bests = {};
                themes.forEach((t, i) => { const v = snaps[i].val(); if (v?.points) bests[t] = v.points | 0; });
                LEGACY_CHALLENGE_IDS.forEach((id, i) => { const v = cSnaps[i].val(); if (v?.points) bests["desafio-" + id] = v.points | 0; });
              } catch (e) { bests = {}; }
              // recordes só locais (jogados sem conta) maiores que os do servidor sobem agora
              const localSolo = loadLocalJSON("quizverso_solo_best", {});
              Object.entries(localSolo).forEach(([t, pts]) => {
                if (QUIZZES[t] && (pts | 0) > (bests[t] | 0)) { bests[t] = pts | 0; saveRecordFirebase(t, pts | 0, u); }
              });
              const localCh = loadLocalJSON("quizverso_challenge_best", {});
              Object.entries(localCh).forEach(([id, rawPts]) => {
                const pts = rawPts | 0;
                if (pts > (bests["desafio-" + id] | 0)) { bests["desafio-" + id] = pts; saveRecordFirebase("desafio-" + id, pts, u); }
              });
              // grava o espelho (com as regras atuais isso é negado em silêncio e a
              // leitura legada se repete no próximo login; com as regras novas, passa
              // a ser 1 leitura só). Nunca quebra o login.
              if (Object.keys(bests).length) {
                db.ref(`users/${u.uid}/bests`).set(bests).catch(() => {});
              }
            }
            applyBests(bests);
          }
          fetchBests(user);
          return () => { alive = false; };
        }, [user?.uid]);

        // 🌱 Jornada na conta: logado com Google, lê users/{uid}/profile uma vez,
        // funde com o aparelho (nada se perde) e grava de volta. Sem conta, ou se
        // as regras ainda não tiverem o nó profile, fica só no aparelho, em silêncio.
        useEffect(() => {
          if (!user?.uid) return;
          let alive = true;
          (async () => {
            try {
              const snap = await db.ref(`users/${user.uid}/profile`).once("value");
              if (!alive) return;
              const merged = mergeProfiles(profileRef.current, snap.exists() ? snap.val() : null);
              profileRef.current = merged;
              setProfile(merged);
              saveLocalJSON(PROFILE_KEY, merged);
              db.ref(`users/${user.uid}/profile`).set(profileForServer(merged)).catch(() => {});
            } catch (e) {}
          })();
          return () => { alive = false; };
        }, [user?.uid]);

        // 💾 Sessão da sala: atualizar a página volta para onde estava (sala, papel, time, pontos)
        useEffect(() => {
          if (!room || screen === "lobby" || roomClosed) return;
          try {
            const mine = players.find((pl) => pl.id === pid);
            let prevPoints = 0;
            try { prevPoints = JSON.parse(localStorage.getItem("quizverso_session") || "{}").myPoints | 0; } catch (e) {}
            localStorage.setItem("quizverso_session", JSON.stringify({
              room, name, isHost, team, selectedQuizKey, tvScreen,
              pid, myPoints: mine ? mine.points : prevPoints, savedAt: Date.now(),
            }));
            const url = new URL(window.location.href);
            if (url.searchParams.get("sala") !== room) {
              url.searchParams.set("sala", room);
              window.history.replaceState(null, "", url.toString());
            }
          } catch (e) {}
        }, [room, screen, name, isHost, team, selectedQuizKey, tvScreen, players, authUser, roomClosed]);

        // 🔄 Restaura a sessão ao abrir/atualizar a página (uma vez, depois de saber o login)
        useEffect(() => {
          if (!authReady || restoreTriedRef.current) return;
          restoreTriedRef.current = true;
          (async () => {
            let saved = null;
            try { saved = JSON.parse(localStorage.getItem("quizverso_session") || "null"); } catch (e) {}
            const urlCode = (() => { try { return new URLSearchParams(window.location.search).get("sala"); } catch (e) { return null; } })();
            const clearSaved = () => { try { localStorage.removeItem("quizverso_session"); } catch (e) {} };
            if (!saved || !saved.room || (Date.now() - (saved.savedAt || 0) > 12 * 60 * 60 * 1000)) {
              if (saved) clearSaved();
              setRestoring(false);
              return;
            }
            if (urlCode && urlCode.toUpperCase() !== saved.room) { setRestoring(false); return; } // link de outra sala: fluxo normal
            try {
              const rid = saved.room;
              const stateSnap = await db.ref(`rooms/${rid}/state`).once("value");
              if (!stateSnap.exists()) {
                clearSaved(); setRestoring(false);
                setErrorMsg("A sala anterior não existe mais. Crie um jogo ou entre com um código novo.");
                return;
              }
              const st = stateSnap.val() || {};
              const effectivePid = authUser?.uid || playerIdFallback;
              const playersDb = db.ref(`rooms/${rid}/players`);
              const all = (await playersDb.once("value")).val() || {};
              const myName = isTvRoomCode(rid) && saved.tvScreen
                ? "Tela da TV"
                : (saved.name || name || user?.displayName || "Jogador");
              const myTeam = saved.team || team || null;
              let myPoints = saved.myPoints | 0;
              if (all[effectivePid]) myPoints = all[effectivePid].points | 0;
              else if (saved.pid && all[saved.pid]) myPoints = all[saved.pid].points | 0;
              // remove nó antigo duplicado (ex.: entrou sem login e depois conectou o Google)
              if (saved.pid && saved.pid !== effectivePid && all[saved.pid]) {
                try { await playersDb.child(saved.pid).remove(); } catch (e) {}
              }
              await playersDb.child(effectivePid).update({ name: myName, team: myTeam, points: myPoints });
              playersDb.child(effectivePid).onDisconnect().remove();
              const host = st.host === effectivePid || st.host === saved.pid || (!!saved.isHost && !st.host);
              if (host && st.host !== effectivePid) {
                try { await db.ref(`rooms/${rid}/state`).update({ host: effectivePid }); } catch (e) {}
              }
              const phase0 = st.phase || (st.started ? "question" : (st.end ? "end" : "waiting"));
              setName(myName); setTeam(myTeam); setIsHost(host);
              setTvScreen(isTvRoomCode(rid) && !!saved.tvScreen);
              setRoomHostId(host ? effectivePid : (st.host || null));
              setRoom(rid); setGameCode(rid); setJoinCode(rid);
              if (st.theme) setSelectedQuizKey(st.theme);
              else if (saved.selectedQuizKey) setSelectedQuizKey(saved.selectedQuizKey);
              setRoomClosed(!!st.closed);
              setPhase(phase0); setStarted(!!st.started);
              setQid(st.qid | 0); lastQidRef.current = st.qid | 0;
              if (st.questionStartedAt) {
                setQuestionStartedAt(st.questionStartedAt);
                const rem = Math.ceil(15 - (Date.now() - st.questionStartedAt) / 1000);
                setTimeLeft(Math.max(0, Math.min(15, rem)));
              }
              // se já tinha respondido esta pergunta antes de atualizar, mantém a resposta marcada
              if (phase0 === "question") {
                let ans = await db.ref(`rooms/${rid}/answers/${st.qid | 0}/${effectivePid}`).once("value");
                if (!ans.exists() && saved.pid && saved.pid !== effectivePid) {
                  ans = await db.ref(`rooms/${rid}/answers/${st.qid | 0}/${saved.pid}`).once("value");
                }
                if (ans.exists()) setPicked(ans.val().choice);
              }
              setScreen(st.started ? "game" : (st.end ? "end" : "waiting"));
              listenRoom(rid);
              // anfitrião que atualizou no meio: retoma a contagem de respostas / contagem regressiva
              if (host && st.started && phase0 === "question" && st.theme && QUIZZES[st.theme]) {
                watchAnswers(rid, st.qid | 0, normalizeQuizData(QUIZZES[st.theme]), st.questionStartedAt || Date.now(), { skipExisting: true });
              }
              if (host && st.started && phase0 === "countdown") {
                if (hostTimerRef.current) clearTimeout(hostTimerRef.current);
                hostTimerRef.current = setTimeout(() => beginQuestion(st.qid | 0), 3000);
              }
            } catch (e) {
              setErrorMsg("Não consegui reconectar à sala anterior. Verifique sua conexão.");
            } finally {
              setRestoring(false);
            }
          })();
        }, [authReady]);

   // ⏳ LÓGICA DO TIMER
useEffect(() => {
  if (screen !== "game" || phase !== "question" || picked !== null) return;

  // Se o tempo acabar
  if (timeLeft === 0) {
    if (tvHost) return; // a TV não joga: a revelação automática cuida do resto
    playSound("wrong");
    setPicked(-1); // -1 indica que o tempo acabou
    setLastGain(0);
    setStreak(0); // Zera o combo
    return;
  }

  // Toca som de "tick" nos últimos 5 segundos
  if (timeLeft <= 5) playSound("tick");

  const timerId = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
  return () => clearTimeout(timerId);
}, [timeLeft, screen, picked, phase]);

// Reseta o timer quando muda a pergunta (monitorando qid)
useEffect(() => {
  setTimeLeft(15);
}, [qid]);


        // ⏳ Timer dos modos locais (Solo/Maratona/Desafios): timeout mostra feedback, nada avança sozinho
        useEffect(() => {
          if (!local || local.phase !== "question") return;
          if (!local.seconds) return; // sem tempo: sem contagem regressiva e sem timeout
          if (localTimeLeft <= 0) { answerLocal(-1); return; }
          if (localTimeLeft <= 5) playSound("tick");
          const t = setTimeout(() => setLocalTimeLeft((v) => v - 1), 1000);
          return () => clearTimeout(t);
        }, [local, localTimeLeft]);

        // Normaliza o quiz selecionado
        const quiz = normalizeQuizData(selectedQuizKey ? QUIZZES[selectedQuizKey] : null);
        const total = quiz?.questions.length ?? 0;
        const current = quiz?.questions[qid];
        const pct = total ? Math.round(((qid + 1) / total) * 100) : 0;
        useEffect(() => { totalRef.current = total; }, [total]);

        // 📺 Relógio da pergunta no Modo TV: anda mesmo depois de o
        // jogador tocar (o timer comum para no toque), para a linha de
        // tempo do controle e da TV nunca congelarem.
        const [tvNow, setTvNow] = useState(() => Date.now());
        useEffect(() => {
          if (!tvRoom || screen !== "game" || phase !== "question") return;
          setTvNow(Date.now());
          const iv = setInterval(() => setTvNow(Date.now()), 200);
          return () => clearInterval(iv);
        }, [tvRoom, screen, phase, qid]);
        const tvTimeLeft = questionStartedAt
          ? Math.max(0, Math.min(15, Math.ceil(15 - (tvNow - questionStartedAt) / 1000)))
          : timeLeft;
        // 📺 Revelação automática na TV: quando todos os jogadores
        // responderam ou o tempo acabou, a TV revela a certa e o
        // placar sozinha (o anfitrião continua podendo revelar antes
        // pelo botão). Uma vez por pergunta.
        useEffect(() => {
          if (!tvRoom || !isHost || screen !== "game" || phase !== "question") return;
          const allAnswered = visiblePlayers.length > 0 && answeredCount >= visiblePlayers.length;
          if (!allAnswered && tvTimeLeft > 0) return;
          if (tvRevealRef.current === qid) return;
          // marca só ao revelar: o relógio reroda este efeito a cada
          // segundo e não pode cancelar a revelação já agendada
          const t = setTimeout(() => { tvRevealRef.current = qid; showRanking(); }, allAnswered ? 900 : 400);
          return () => clearTimeout(t);
        }, [tvRoom, isHost, screen, phase, qid, answeredCount, visiblePlayers.length, tvTimeLeft]);
        // 📺 Som de resposta só na revelação: no toque, o celular não
        // toca nada (não entrega a certa para quem ainda não respondeu).
        // Na revelação, a TV toca o ding e cada celular toca o seu
        // acerto/erro. Uma vez por pergunta.
        useEffect(() => {
          if (!tvRoom || screen !== "game" || phase !== "ranking") return;
          if (tvSoundRef.current === qid) return;
          tvSoundRef.current = qid;
          if (tvHost) { playSound("correct"); return; }
          playSound(current && picked === current.c ? "correct" : "wrong");
        }, [tvRoom, tvHost, screen, phase, qid]);

        // 📺 Avanço automático após a revelação: tempo de leitura da
        // resposta certa e da explicação (mais texto, mais tempo) e a
        // partida anda sozinha — ninguém levanta do sofá. Quem
        // administra pelo celular pode avançar antes pelo botão.
        const tvRevealSeconds = Math.min(18, 9 + Math.floor(((current && current.why) || "").length / 90));
        const [tvAdvanceLeft, setTvAdvanceLeft] = useState(0);
        useEffect(() => {
          if (!tvRoom || screen !== "game" || phase !== "ranking") { setTvAdvanceLeft(0); return; }
          const endsAt = Date.now() + tvRevealSeconds * 1000;
          setTvAdvanceLeft(tvRevealSeconds);
          const iv = setInterval(() => {
            const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
            setTvAdvanceLeft(left);
            if (left <= 0) clearInterval(iv);
          }, 250);
          let t = null;
          if (isHost && tvAdvanceRef.current !== qid) {
            t = setTimeout(() => { tvAdvanceRef.current = qid; nextFromRanking(); }, tvRevealSeconds * 1000);
          }
          return () => { clearInterval(iv); if (t) clearTimeout(t); };
        }, [tvRoom, isHost, screen, phase, qid, tvRevealSeconds]);
        // 📺 Contagem de respostas na TV quando quem pontua é o
        // celular do administrador: a TV só lê quantos responderam.
        useEffect(() => {
          if (!tvHost || isHost || screen !== "game" || phase !== "question" || !room) return;
          const ref = db.ref(`rooms/${room}/answers/${qid}`);
          const handler = (snap) => setAnsweredCount(snap.numChildren ? snap.numChildren() : Object.keys(snap.val() || {}).length);
          ref.on("value", handler);
          return () => ref.off("value", handler);
        }, [tvHost, isHost, screen, phase, qid, room]);
        // 📺 Se o celular que administra sumir (saiu, dormiu, caiu), a
        // TV retoma o controle da sala para a partida não morrer: ela
        // volta a revelar/avançar sozinha e qualquer jogador pode
        // assumir a administração pelo celular de novo.
        useEffect(() => {
          if (!tvHost || isHost || !room || !roomHostId || roomClosed) return;
          if (players.length === 0 || players.some((pl) => pl.id === roomHostId)) return;
          const t = setTimeout(async () => {
            try {
              await db.ref(`rooms/${room}/state`).update({ host: pid });
              if (screenRef.current === "game" && phaseRef.current === "question" && themeRef.current && QUIZZES[themeRef.current]) {
                watchAnswers(room, qidRef.current, normalizeQuizData(QUIZZES[themeRef.current]), questionStartedAt || Date.now(), { skipExisting: true });
              }
            } catch (e) {}
          }, 2500);
          return () => clearTimeout(t);
        }, [tvHost, isHost, room, roomHostId, players, roomClosed, questionStartedAt]);

        async function copyCode(){ try{ await navigator.clipboard.writeText(room || gameCode); setCopied(true); setTimeout(()=>setCopied(false),1500);}catch{} }
        async function signInGoogle(){
          if (user) return; // já conectado com Google: não tenta entrar de novo
          const current = auth.currentUser;
          try {
            if (current && current.isAnonymous) {
              // VINCULA o Google à identidade anônima: mesmo UID, então nome, pontos
              // da partida e recordes já salvos continuam sendo da mesma pessoa.
              await current.linkWithPopup(googleProvider);
            } else {
              await auth.signInWithPopup(googleProvider);
            }
          } catch (e) {
            const code = e && e.code ? e.code : "";
            if (code === "auth/credential-already-in-use" || code === "auth/account-exists-with-different-credential") {
              // essa conta Google já existe como outra identidade: entra nela migrando
              // jogador/pontos da sala e recordes locais (ver migrateGoogleCredential)
              try { await migrateGoogleCredential(e); }
              catch (e2) { setErrorMsg("Não consegui entrar com o Google. Tente de novo."); }
            } else if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
              try {
                if (current && current.isAnonymous) await current.linkWithRedirect(googleProvider);
                else await auth.signInWithRedirect(googleProvider);
              } catch (e2) {}
            } else if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
              setErrorMsg("Não consegui entrar com o Google. Tente de novo.");
            }
          }
        }
        function signOutGoogle(){
          // sai do Google e volta a ser convidado anônimo (nova identidade de convidado)
          anonTriedRef.current = false;
          auth.signOut();
        }

        // Conta Google já existente: captura o jogador anônimo da sala, remove o nó
        // anônimo (ainda dono dele), entra na conta Google e recria o jogador com o
        // mesmo nome/time/pontos e a resposta da pergunta atual, se houver.
        async function migrateGoogleCredential(e) {
          const cred = e.credential || firebase.auth.GoogleAuthProvider.credentialFromError(e);
          if (!cred) throw e;
          const rid = roomRef.current;
          const fromId = auth.currentUser ? auth.currentUser.uid : null;
          let captured = null;
          if (rid && fromId) {
            try {
              const snap = await db.ref(`rooms/${rid}/players/${fromId}`).once("value");
              if (snap.exists()) {
                captured = snap.val() || {};
                const ansSnap = await db.ref(`rooms/${rid}/answers/${qidRef.current}/${fromId}`).once("value");
                if (ansSnap.exists()) captured.answer = ansSnap.val();
                captured.wasHost = isHostRef.current;
                await db.ref(`rooms/${rid}/players/${fromId}`).remove();
              }
            } catch (err) {}
          }
          let result;
          try {
            result = await auth.signInWithCredential(cred);
          } catch (err) {
            // não entrou: devolve o jogador anônimo para a sala como estava
            if (rid && fromId && captured && auth.currentUser && auth.currentUser.uid === fromId) {
              try {
                await db.ref(`rooms/${rid}/players/${fromId}`).set({
                  name: captured.name || nameRef.current || "Jogador",
                  points: captured.points | 0, team: captured.team || null,
                });
              } catch (err2) {}
            }
            throw err;
          }
          const u = result.user;
          if (rid && captured) {
            try {
              await db.ref(`rooms/${rid}/players/${u.uid}`).set({
                name: captured.name || u.displayName || nameRef.current || "Jogador",
                points: captured.points | 0, team: captured.team || null,
              });
              db.ref(`rooms/${rid}/players/${u.uid}`).onDisconnect().remove();
              if (captured.answer) {
                await db.ref(`rooms/${rid}/answers/${qidRef.current}/${u.uid}`).set(captured.answer).catch(() => {});
              }
              if (captured.wasHost) {
                await db.ref(`rooms/${rid}/state`).update({ host: u.uid }).catch(() => {});
              }
            } catch (err) {}
          }
          prevPidRef.current = u.uid;
        }

        // Migra o nó do jogador quando a identidade troca no meio da sala
        // (id local → anônimo, ou anônimo → Google sem vínculo). Preserva
        // nome, time, pontos e a resposta da pergunta atual.
        async function migratePlayerNode(fromId, u) {
          const rid = roomRef.current;
          if (!rid || !fromId || fromId === u.uid) return;
          const { players } = roomRefs(rid);
          const snap = await players.once("value");
          const old = snap.child(fromId).exists() ? (snap.child(fromId).val() || {}) : null;
          if (!old && snap.child(u.uid).exists()) return;
          const existing = snap.child(u.uid).exists() ? (snap.child(u.uid).val() || {}) : null;
          await players.child(u.uid).set({
            name: old?.name || existing?.name || u.displayName || nameRef.current || "Jogador",
            points: Math.max(old?.points | 0, existing?.points | 0),
            team: old?.team || existing?.team || null,
          });
          players.child(u.uid).onDisconnect().remove();
          if (old) {
            try {
              const ansSnap = await db.ref(`rooms/${rid}/answers/${qidRef.current}/${fromId}`).once("value");
              if (ansSnap.exists()) {
                await db.ref(`rooms/${rid}/answers/${qidRef.current}/${u.uid}`).set(ansSnap.val()).catch(() => {});
              }
            } catch (e) {}
            // remover o nó antigo pode ser negado pelas regras novas se ele era de
            // outra identidade; nesse caso ele some no onDisconnect/limpeza da sala
            try { await players.child(fromId).remove(); } catch (e) {}
          }
          if (isHostRef.current) {
            setRoomHostId(u.uid);
            try { await db.ref(`rooms/${rid}/state`).update({ host: u.uid }); } catch (e) {}
          }
        }

        // 🧹 Limpeza oportunista de salas velhas, sem listar o banco (as regras nem
        // permitem listar): lembra neste aparelho os códigos de sala já vistos e, ao
        // criar uma sala, confere até 5 códigos vistos há mais de 24h. Só apaga sala
        // com mais de 24h E vazia/encerrada — nunca uma sala velha ainda em uso.
        // Limpeza completa de salas abandonadas de outros aparelhos pede função no
        // servidor (Cloud Functions, plano Blaze) — passo futuro declarado no README.
        function rememberRoom(code) {
          try {
            const list = loadLocalJSON("quizverso_known_rooms", []).filter((r) => r && r.code !== code);
            list.push({ code, seenAt: Date.now() });
            saveLocalJSON("quizverso_known_rooms", list.slice(-30));
          } catch (e) {}
        }
        function cleanupOldRooms() {
          try {
            const now = Date.now();
            const list = loadLocalJSON("quizverso_known_rooms", []);
            const candidates = list.filter((r) => r && now - (r.seenAt || 0) > 24 * 60 * 60 * 1000).slice(0, 5);
            if (!candidates.length) return;
            const checked = new Set(candidates.map((r) => r.code));
            saveLocalJSON("quizverso_known_rooms", list.filter((r) => !checked.has(r.code)));
            candidates.forEach(async ({ code }) => {
              try {
                const stSnap = await db.ref(`rooms/${code}/state`).once("value");
                if (!stSnap.exists()) return;
                const st = stSnap.val() || {};
                if (!st.createdAt || now - st.createdAt <= 24 * 60 * 60 * 1000) { rememberRoom(code); return; }
                const plSnap = await db.ref(`rooms/${code}/players`).once("value");
                if (st.closed || !plSnap.exists() || !plSnap.hasChildren()) {
                  await db.ref(`rooms/${code}`).remove();
                } else {
                  rememberRoom(code); // sala velha mas em uso: confere de novo outro dia
                }
              } catch (e) {}
            });
          } catch (e) {}
        }

        const roomRefs = (rid) => ({
          players: db.ref(`rooms/${rid}/players`),
          state:   db.ref(`rooms/${rid}/state`),
          answers: (q) => db.ref(`rooms/${rid}/answers/${q}`),
        });

        function listenRoom(rid){
          if (listenOffRef.current) { listenOffRef.current(); listenOffRef.current = null; }
          if (hostGoneTimerRef.current) { clearTimeout(hostGoneTimerRef.current); hostGoneTimerRef.current = null; }
          hostIdRef.current = null;
          roomPlayersSeenRef.current = false;
          roomStateSeenRef.current = false;
          roomExitHandledRef.current = false;
          setHostGone(false);
          const { players, state } = roomRefs(rid);
          // 🚪 Anfitrião sumiu (fechou a aba, perdeu a conexão, saiu sem avisar):
          // o onDisconnect só remove o nó dele de players, então é o convidado
          // quem percebe a ausência. Dá uma tolerância curta para o anfitrião
          // atualizar a página/voltar; se não voltar, avisa e devolve todo
          // mundo ao início — ninguém fica esperando para sempre.
          const checkHostPresence = ()=>{
            if (!roomStateSeenRef.current || !roomPlayersSeenRef.current) return;
            const hostId = hostIdRef.current;
            if (!hostId) return;
            if (hostId === pidRef.current) {
              if (hostGoneTimerRef.current) { clearTimeout(hostGoneTimerRef.current); hostGoneTimerRef.current = null; }
              setHostGone(false);
              return;
            }
            if (playersRef.current.some((pl) => pl.id === hostId)) {
              if (hostGoneTimerRef.current) { clearTimeout(hostGoneTimerRef.current); hostGoneTimerRef.current = null; }
              setHostGone(false);
              return;
            }
            // Sala TV: quem administra pelo celular sumiu, mas a
            // televisão continua na sala — ninguém é expulso; a TV
            // retoma o controle e outro jogador pode assumir.
            if (isTvRoomCode(rid) && playersRef.current.some((pl) => pl.name === "Tela da TV")) {
              if (hostGoneTimerRef.current) { clearTimeout(hostGoneTimerRef.current); hostGoneTimerRef.current = null; }
              setHostGone(false);
              return;
            }
            setHostGone(true);
            if (hostGoneTimerRef.current || roomExitHandledRef.current) return;
            if (screenRef.current === "end") return; // no pódio, só avisa; sair é pelo botão
            hostGoneTimerRef.current = setTimeout(async ()=>{
              hostGoneTimerRef.current = null;
              if (roomExitHandledRef.current) return;
              if (hostIdRef.current === hostId && !playersRef.current.some((pl) => pl.id === hostId)) {
                roomExitHandledRef.current = true;
                setHostGone(false);
                await leaveRoomDirect();
                setErrorMsg("O anfitrião saiu da sala e a partida foi encerrada. Você voltou para o início — crie um jogo ou entre com um código novo.");
              } else {
                setHostGone(false);
              }
            }, 6000);
          };
          const onPlayers = (snap)=>{
            const val = snap.val() || {};
            const arr = Object.entries(val).map(([id,p])=>({ id, name:p.name, points:p.points|0, team:p.team || null }));
            roomPlayersSeenRef.current = true;
            playersRef.current = arr;
            setPlayers(arr);
            checkHostPresence();
          };
          const onState = (snap)=>{
            const s = snap.val();
            if (!s) {
              // estado da sala sumiu (sala apagada): não deixa ninguém preso nela
              if (roomStateSeenRef.current && !roomExitHandledRef.current && screenRef.current !== "lobby") {
                roomExitHandledRef.current = true;
                leaveRoomDirect().then(() => setErrorMsg("Esta sala foi encerrada. Você voltou para o início — crie um jogo ou entre com um código novo."));
              }
              return;
            }
            roomStateSeenRef.current = true;
            hostIdRef.current = s.host || null;
            setRoomHostId(s.host || null);
            // Sala TV: o anfitrião pode ser o celular que administra;
            // cada aparelho sabe se é ele pelo estado da sala.
            if (isTvRoomCode(rid)) setIsHost(!!s.host && s.host === pidRef.current);
            if (s.theme) setSelectedQuizKey(s.theme);
            const key = s.theme || themeRef.current;
            const totalQ = key && QUIZZES[key] ? normalizeQuizData(QUIZZES[key]).questions.length : 0;
            const newQid = s.qid|0;
            const newPhase = s.phase || (s.started ? "question" : (s.end ? "end" : "waiting"));
            const wasStarted = arenaPrevStartedRef.current;
            if (s.started && (wasStarted === false || (wasStarted === undefined && newPhase === "countdown" && newQid === 0))) {
              arenaCorrectRef.current = 0;
              trackEvent("comecar_partida", { modo: isTvRoomCode(rid) ? "tv" : "arena", tema: key || "sem_tema", perguntas: totalQ });
            } else if (!s.started && wasStarted === true && (s.end === true || newPhase === "end")) {
              trackEvent("terminar_partida", { modo: isTvRoomCode(rid) ? "tv" : "arena", tema: key || "sem_tema", acertos: arenaCorrectRef.current, perguntas: totalQ });
              // a tela da TV não jogou: nada de XP/missão/recorde para ela
              if (!(isTvRoomCode(rid) && tvScreenRef.current)) {
                const sortedArena = playersRef.current.filter((pl) => !isTvRoomCode(rid) || pl.name !== "Tela da TV").slice().sort((a, b) => b.points - a.points);
                const meArena = sortedArena.find((pl) => pl.id === pidRef.current);
                registerProgress({ mode: "arena", themeKey: key || null, correct: arenaCorrectRef.current, total: (key && QUIZZES[key] && QUIZZES[key].questions) ? QUIZZES[key].questions.length : 0,
                  points: meArena ? meArena.points : 0,
                  arenaWin: !!(meArena && sortedArena[0] && meArena.points > 0 && meArena.points === sortedArena[0].points) });
              }
            }
            arenaPrevStartedRef.current = !!s.started;
            setStarted(!!s.started);
            setPhase(newPhase);
            if (s.questionStartedAt) setQuestionStartedAt(s.questionStartedAt);
            if (newQid !== lastQidRef.current || newPhase === "countdown") {
              lastQidRef.current = newQid;
              setQid(newQid);
              setPicked(null);
              setLastGain(null);
              setAnsweredCount(0);
              // tempo restante pelo relógio da pergunta (quem atualizou a página não ganha tempo extra)
              if (newPhase === "question" && s.questionStartedAt) {
                const rem = Math.ceil(15 - (Date.now() - s.questionStartedAt) / 1000);
                setTimeLeft(Math.max(0, Math.min(15, rem)));
              } else {
                setTimeLeft(15);
              }
            }
            // 🏳️ anfitrião desistiu da partida: avisa os jogadores (não o próprio anfitrião)
            if (s.quitAt && quitAtRef.current !== undefined && s.quitAt !== quitAtRef.current && !isHostRef.current) {
              setQuitNotice(true);
            }
            quitAtRef.current = s.quitAt || null;
            if (s.started) setQuitNotice(false);
            if (s.closed) {
              // anfitrião saiu e encerrou a sala: avisa, não restaura esta sala
              // no próximo carregamento e devolve o jogador ao início (no pódio,
              // mantém a tela e o botão de voltar, para não perder o resultado)
              setRoomClosed(true);
              setHostGone(false);
              if (hostGoneTimerRef.current) { clearTimeout(hostGoneTimerRef.current); hostGoneTimerRef.current = null; }
              try { localStorage.removeItem("quizverso_session"); } catch (e) {}
              if (!roomExitHandledRef.current && screenRef.current !== "end" && screenRef.current !== "lobby") {
                roomExitHandledRef.current = true;
                leaveRoomDirect().then(() => setErrorMsg("O anfitrião saiu e encerrou esta sala. Você voltou para o início — crie um jogo ou entre com um código novo."));
              }
              return;
            }
            setRoomClosed(false);
            checkHostPresence();
            if (s.started) {
              setScreen("game");
              savedOnceRef.current = false;
            } else if (s.end === true || (totalQ > 0 && newQid >= totalQ && newPhase === "end")) {
              setScreen("end");
              saveFinalScoreIfNeeded({ theme: key, totalQ, ended: true });
            } else if (screenRef.current !== "lobby") {
              setScreen("waiting"); // anfitrião voltou para a sala de espera (nova rodada)
            }
          };
          players.on("value", onPlayers);
          state.on("value", onState);
          listenOffRef.current = () => { players.off("value", onPlayers); state.off("value", onState); };
        }

        function genCode(){
          let code = Math.random().toString(36).slice(2,7).toUpperCase();
          while (isTvRoomCode(code)) code = Math.random().toString(36).slice(2,7).toUpperCase();
          return code;
        }
        function genTvCode(){
          const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
          let suffix = "";
          for (let i = 0; i < 3; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
          return "TV" + suffix;
        }

        // Host: cria sala com codigo sem colisao
        async function handleCreate(){
          if (!createTv && !name.trim()) { setErrorMsg("Digite seu nome para criar a sala."); return; }
          setErrorMsg(""); setBusy(true);
          try {
            const identity = await ensureIdentity();
            const myPid = identity ? identity.uid : pid;
            cleanupOldRooms();
            let rid = createTv ? genTvCode() : (isTvRoomCode(gameCode) ? genCode() : gameCode);
            for (let tent = 0; tent < 10; tent++) {
              const snap = await db.ref(`rooms/${rid}/state`).once("value");
              if (!snap.exists()) break;
              // código colidiu com sala velha e vazia/encerrada: limpa e reaproveita
              const stOld = snap.val() || {};
              let reused = false;
              if (stOld.createdAt && Date.now() - stOld.createdAt > 24 * 60 * 60 * 1000) {
                try {
                  const plSnap = await db.ref(`rooms/${rid}/players`).once("value");
                  if (stOld.closed || !plSnap.exists() || !plSnap.hasChildren()) {
                    await db.ref(`rooms/${rid}`).remove();
                    reused = true;
                  }
                } catch (e) {}
              }
              if (reused) break;
              rid = createTv ? genTvCode() : genCode();
            }
            const { players, state } = roomRefs(rid);
            await state.set({ started:false, qid:0, end:false, closed:false, phase:"waiting", theme:selectedQuizKey || null, host: myPid, createdAt: Date.now() });
            await players.child(myPid).set(createTv
              ? { name: "Tela da TV", points:0, team: null }
              : { name: user?.displayName || name, points:0, team: team || null });
            players.child(myPid).onDisconnect().remove();
            rememberRoom(rid);
            setGameCode(rid); setRoomClosed(false);
            setRoomHostId(myPid);
            setRoom(rid); setIsHost(true); setTvScreen(!!createTv); setScreen("waiting");
            trackEvent("criar_sala", { modo: createTv ? "tv" : "arena", tema: selectedQuizKey || "sem_tema" });
            listenRoom(rid);
          } catch (e) {
            setErrorMsg("Não consegui criar a sala. Verifique sua conexão e tente de novo.");
          } finally { setBusy(false); }
        }

        // Jogador: entra em sala (validando existencia e estado)
        async function handleJoin(){
          if (!name.trim()) { setErrorMsg("Digite seu nome para entrar na sala."); return; }
          if (!joinCode.trim()) { setErrorMsg("Digite o código da sala."); return; }
          setErrorMsg(""); setBusy(true);
          try {
            const identity = await ensureIdentity();
            const myPid = identity ? identity.uid : pid;
            const rid = joinCode.trim().toUpperCase();
            const snap = await db.ref(`rooms/${rid}/state`).once("value");
            if (!snap.exists()) { setErrorMsg(`Sala "${rid}" não encontrada. Confira o código com o anfitrião.`); return; }
            const st = snap.val() || {};
            if (st.closed) { setErrorMsg("Essa sala foi encerrada pelo anfitrião. Peça um código novo."); return; }
            // na sala TV dá para entrar com a partida já começada (o QR
            // fica na tela o tempo todo); na Arena normal, espera a próxima
            if (st.started && !isTvRoomCode(rid)) { setErrorMsg("Essa partida já começou. Peça para o anfitrião te chamar na próxima rodada."); return; }
            const { players } = roomRefs(rid);
            let myPoints = 0;
            try {
              const mineSnap = await players.child(myPid).once("value");
              if (mineSnap.exists()) myPoints = mineSnap.val().points | 0;
            } catch (e) {}
            await players.child(myPid).set({ name: user?.displayName || name, points: myPoints, team: team || null });
            players.child(myPid).onDisconnect().remove();
            rememberRoom(rid);
            setRoomClosed(false);
            setRoomHostId(st.host || null);
            if (st.theme) setSelectedQuizKey(st.theme);
            setRoom(rid); setIsHost(false); setTvScreen(false); setScreen(st.started ? "game" : "waiting");
            trackEvent("entrar_sala", { modo: isTvRoomCode(rid) ? "tv" : "arena" });
            listenRoom(rid);
          } catch (e) {
            setErrorMsg("Não consegui entrar na sala. Verifique sua conexão e tente de novo.");
          } finally { setBusy(false); }
        }

        // 📱 Administrar a sala TV pelo celular: quem assume vira o
        // anfitrião da sala (começar, revelar, próxima pergunta) e
        // joga normalmente; a televisão continua só apresentando.
        // Sem campo novo nem regra nova: a escrita do host no estado
        // já é permitida pelas regras publicadas.
        async function claimTvAdmin(){
          if (!tvGuest || isHost || !room) return;
          try {
            await db.ref(`rooms/${room}/state`).update({ host: pid });
            setIsHost(true);
            if (screen === "game" && phase === "question" && quiz) {
              watchAnswers(room, qid, quiz, questionStartedAt || Date.now(), { skipExisting: true });
            }
            trackEvent("administrar_tv_celular", { modo: "tv" });
          } catch (e) {
            setErrorMsg("Não consegui assumir a administração pelo celular. Verifique sua conexão e tente de novo.");
          }
        }

        // 👀 Host: observa respostas da pergunta atual (pontuação por velocidade + bônus de sequência)
        async function watchAnswers(rid, qIndex, quizData, startedAt, opts = {}){
          if (answersOffRef.current) { answersOffRef.current(); answersOffRef.current = null; }
          const ref = db.ref(`rooms/${rid}/answers/${qIndex}`);
          const { players } = roomRefs(rid);
          let answered = 0;
          const countedPids = new Set(); // cada jogador conta uma vez só
          setAnsweredCount(0);
          if (opts.skipExisting) {
            // anfitrião atualizou a página: respostas já existentes já foram pontuadas, só conta
            try {
              const snap = await ref.once("value");
              const val = snap.val() || {};
              answered = Object.keys(val).length;
              Object.keys(val).forEach((k) => countedPids.add(k));
              setAnsweredCount(answered);
              await Promise.all(Object.keys(val).map((k) => ref.child(k).child("scored").set(true).catch(() => {})));
            } catch (e) {}
          }
          const handler = (snap) => {
            const v = snap.val() || {};
            const pidAns = snap.key;
            if (!v.at || v.at < startedAt - 3000) return; // ignora resposta antiga/replay
            if (countedPids.has(pidAns)) return; // já contou este jogador nesta pergunta
            countedPids.add(pidAns);
            answered++; setAnsweredCount(answered);
            // marca como pontuada de forma atômica: atualizar a página não pontua de novo
            ref.child(pidAns).child("scored").transaction(
              (cur) => (cur ? undefined : true),
              (err, committed) => {
                if (!committed) return;
                if (Number(v.choice) === Number(quizData.questions[qIndex].c)) {
                  const elapsed = Math.min(QUESTION_MS, Math.max(0, v.at - startedAt));
                  const base = Math.round(500 + 500 * (1 - elapsed / QUESTION_MS));
                  const streakBefore = streaksRef.current[pidAns] || 0;
                  const bonus = Math.min(streakBefore, 5) * 50;
                  streaksRef.current[pidAns] = streakBefore + 1;
                  players.child(pidAns).child("points").transaction(p => (p||0) + base + bonus);
                } else {
                  streaksRef.current[pidAns] = 0;
                }
              }
            );
            // Sem avanço automático: todo mundo lê o feedback/explicação com calma
            // e o anfitrião clica em "Ver ranking parcial" quando estiver pronto.
          };
          ref.on("child_added", handler);
          answersOffRef.current = () => ref.off("child_added", handler);
        }

        function beginQuestion(qIndex){
          const rid = roomRef.current || room || gameCode;
          const theme = themeRef.current || selectedQuizKey;
          const quizData = theme && QUIZZES[theme] ? normalizeQuizData(QUIZZES[theme]) : quiz;
          if (!quizData || !rid) return;
          const startedAt = Date.now();
          const { state } = roomRefs(rid);
          setAnsweredCount(0);
          state.update({ started:true, closed:false, phase:"question", qid:qIndex, theme, end:false, questionStartedAt: startedAt });
          watchAnswers(rid, qIndex, quizData, startedAt);
        }

        function goCountdown(qIndex){
          const rid = roomRef.current || room || gameCode;
          const { state } = roomRefs(rid);
          // guarda posições atuais para mostrar quem subiu no ranking parcial
          const pos = {};
          playersRef.current.filter((pl) => pl.name !== "Tela da TV").slice().sort((a,b)=>b.points-a.points).forEach((p,i)=>{ pos[p.id] = i + 1; });
          setPrevPositions(pos);
          setAnsweredCount(0);
          state.update({ started:true, closed:false, phase:"countdown", qid:qIndex, theme: themeRef.current || selectedQuizKey, end:false });
          if (hostTimerRef.current) clearTimeout(hostTimerRef.current);
          hostTimerRef.current = setTimeout(() => beginQuestion(qIndex), 3000);
        }

        function showRanking(){
          const rid = roomRef.current || room || gameCode;
          if (answersOffRef.current) { answersOffRef.current(); answersOffRef.current = null; }
          // quem não respondeu perde a sequência
          playersRef.current.forEach(p => { /* streak de quem respondeu já foi tratado no watcher */ });
          roomRefs(rid).state.update({ phase:"ranking" });
        }

        function nextFromRanking(){
          const rid = roomRef.current || room || gameCode;
          const theme = themeRef.current || selectedQuizKey;
          const totalQ = totalRef.current || total;
          if (!rid || !theme) return;
          const next = qidRef.current + 1;
          if (next >= totalQ){
            if (answersOffRef.current) { answersOffRef.current(); answersOffRef.current = null; }
            roomRefs(rid).state.update({ started:false, phase:"end", qid: next, end:true, theme });
            setScreen("end");
            saveFinalScoreIfNeeded({ theme, totalQ, ended: true });
            return;
          }
          goCountdown(next);
        }

        // 🔁 Host: inicia (limpa respostas antigas e zera pontos → pontuação POR QUIZ)
        async function startGameHost(){
          if (!selectedQuizKey || !quiz) return;
          if (tvRoom && visiblePlayers.length === 0) return; // TV espera pelo menos um celular entrar
          const rid = room || gameCode;
          const { answers, players } = roomRefs(rid);
          if (answersOffRef.current) { answersOffRef.current(); answersOffRef.current = null; }
          await db.ref(`rooms/${rid}/answers`).remove();
          const snap = await players.once("value");
          const updates = {};
          snap.forEach((child) => { updates[child.key + "/points"] = 0; });
          if (Object.keys(updates).length) await players.update(updates);
          streaksRef.current = {};
          setStreak(0);
          savedOnceRef.current = false;
          setScreen("game");
          goCountdown(0);
        }

        // Jogador: responde
        function chooseAnswer(i){
          if (picked !== null || phase !== "question") return;
          if (tvHost) return; // a tela da TV não joga
          setPicked(i);
          const isCorrect = current && i === current.c;
          // no Modo TV o som só toca na revelação, para não entregar a certa
          if (!tvGuest) playSound(isCorrect ? "correct" : "wrong");
          if (isCorrect) {
            const elapsed = questionStartedAt
              ? Math.min(QUESTION_MS, Math.max(0, Date.now() - questionStartedAt))
              : Math.min(QUESTION_MS, Math.max(0, (15 - timeLeft) * 1000));
            const base = Math.round(500 + 500 * (1 - elapsed / QUESTION_MS));
            setLastGain(base + Math.min(streak, 5) * 50);
          } else {
            setLastGain(0);
          }
          if (isCorrect) arenaCorrectRef.current += 1;
          setStreak(prev => isCorrect ? prev + 1 : 0);
          if (!room || !started) return;
          db.ref(`rooms/${room}/answers/${qid}/${pid}`).set({ choice: i, at: Date.now() });
        }

        // 🔐 Salva histórico e atualiza leaderboard
        async function saveFinalScoreIfNeeded({ theme, totalQ, ended }) {
          if (tvHostRef.current) return; // a tela da TV não tem recorde
          if (!authUser || !room || !ended || savedOnceRef.current) return;
          savedOnceRef.current = true;
          // lê os pontos frescos do banco (o estado local pode estar atrasado)
          let myPoints = 0;
          try {
            const snap = await db.ref(`rooms/${room}/players`).once("value");
            const val = snap.val() || {};
            myPoints = (val[pid]?.points ?? val[playerIdFallback]?.points ?? 0) | 0;
          } catch (e) {
            const entry = playersRef.current.find(p => p.id === pid) || playersRef.current.find(p => p.id === playerIdFallback);
            myPoints = entry?.points ?? 0;
          }
          const payload = {
            theme, points: myPoints, totalQuestions: totalQ, room, at: Date.now(),
            displayName: user?.displayName || name || "Jogador", uid: authUser.uid
          };
          db.ref(`users/${authUser.uid}/results`).push(payload);
          const lbRef = db.ref(`leaderboards/${theme}/${authUser.uid}`);
          lbRef.transaction(curr => {
            if (!curr || myPoints > (curr.points || 0)) {
              return { points: myPoints, displayName: payload.displayName, photoURL: user?.photoURL || null, uid: authUser.uid, updatedAt: Date.now() };
            }
            return curr;
          }, (err, committed, snap) => {
            const best = snap?.val()?.points ?? myPoints;
            setUserBest(prev => ({ ...prev, [theme]: Math.max(prev[theme] || 0, best) }));
            mirrorBest(theme, best, authUser);
          });
        }

        // 🚪 Sair da sala (espera, jogo ou pódio). Se for o anfitrião, encerra a sala para os demais.
        // Na sala de espera e no meio da partida, pede a confirmação de
        // saída ("Tem certeza que deseja sair do jogo?"); no pódio (partida
        // já encerrada) e com a sala já fechada, sai direto — nunca prende
        // o jogador onde não há nada a perder.
        function leaveRoom(afterConfirm){
          const inRoom = (screenRef.current === "game" || screenRef.current === "waiting") && !roomClosed;
          if (inRoom) {
            const inGame = screenRef.current === "game";
            const tvAdminLeaving = isTvRoomCode(roomRef.current || "") && isHostRef.current && !tvScreenRef.current;
            const message = tvAdminLeaving
              ? "Você administra pelo celular: sair passa o controle para a televisão e a partida continua para os outros jogadores. Você perde seu lugar nesta rodada."
              : isHostRef.current
              ? (inGame
                ? "Você é o anfitrião: sair agora fecha a sala e encerra a partida para todo mundo, e ninguém volta para a sala de espera. (Para só encerrar a partida e manter a sala aberta, use \"Desistir da partida\".)"
                : "Você é o anfitrião: sair agora fecha a sala para todo mundo que está esperando.")
              : (inGame
                ? "Você sai da sala e perde seu lugar nesta rodada. A partida continua para os outros jogadores."
                : "Você sai da sala de espera e perde seu lugar. Para voltar, precisará do código da sala.");
            askExitGame(message, () => {
              if (typeof afterConfirm === "function") afterConfirm();
              if (inGame) trackEvent("abandonar_partida", { modo: "arena" });
              leaveRoomDirect();
            });
            return;
          }
          leaveRoomDirect();
        }
        async function leaveRoomDirect(){
          const rid = roomRef.current || room;
          setConfirmDialog(null);
          setHostGone(false);
          if (hostGoneTimerRef.current) { clearTimeout(hostGoneTimerRef.current); hostGoneTimerRef.current = null; }
          if (listenOffRef.current) { listenOffRef.current(); listenOffRef.current = null; }
          if (answersOffRef.current) { answersOffRef.current(); answersOffRef.current = null; }
          if (hostTimerRef.current) { clearTimeout(hostTimerRef.current); hostTimerRef.current = null; }
          if (rid) {
            const playersDb = db.ref(`rooms/${rid}/players`);
            for (const id of Array.from(new Set([pid, playerIdFallback]))) {
              try { playersDb.child(id).onDisconnect().cancel(); } catch (e) {}
              try { await playersDb.child(id).remove(); } catch (e) {}
            }
            // Quem fecha a sala: o anfitrião da Arena e a televisão.
            // O administrador pelo celular só sai — a TV retoma.
            const closesRoom = isTvRoomCode(rid) ? tvScreenRef.current : isHostRef.current;
            if (closesRoom) {
              try {
                const snap = await playersDb.once("value");
                if (!snap.exists() || !snap.hasChildren()) {
                  await db.ref(`rooms/${rid}`).remove(); // ninguém ficou: apaga a sala
                } else {
                  await db.ref(`rooms/${rid}/state`).update({ host: pid, closed:true, started:false, phase:"waiting", hostLeftAt: Date.now() });
                }
              } catch (e) {}
            }
          }
          try { localStorage.removeItem("quizverso_session"); } catch (e) {}
          try {
            const url = new URL(window.location.href);
            url.searchParams.delete("sala");
            window.history.replaceState(null, "", url.toString());
          } catch (e) {}
          streaksRef.current = {};
          lastQidRef.current = -1;
          setRoom(""); setPlayers([]); setScreen("lobby"); setLobbyStep("home"); setPhase("waiting");
          setQid(0); setPicked(null); setStarted(false); setSelectedQuizKey(null);
          setIsHost(true); setIsJoining(false); setJoinCode(""); setErrorMsg("");
          setCreateTv(false); setTvScreen(false); setRoomHostId(null); tvRevealRef.current = -1; tvSoundRef.current = -1; tvAdvanceRef.current = -1;
          setRoomClosed(false); setQuitNotice(false); setRestoring(false); setStreak(0); setAnsweredCount(0); setPrevPositions({});
        }

        // 🏳️ Anfitrião desiste da partida em andamento: encerra para todos e
        // devolve todo mundo para a sala de espera (a sala continua aberta,
        // diferente de "Sair da sala", que fecha a sala).
        function quitMatchHost(){
          if (!isHostRef.current) return;
          askConfirm({
            title: "Desistir da partida?",
            message: "Desistir e encerrar a partida para todo mundo? Os pontos desta partida serão descartados e todos voltam para a sala de espera.",
            confirmLabel: "Desistir da partida",
            cancelLabel: "Continuar jogando",
            onConfirm: () => quitMatchHostConfirmed(),
          });
        }
        async function quitMatchHostConfirmed(){
          if (!isHostRef.current) return;
          trackEvent("abandonar_partida", { modo: "arena" });
          const rid = roomRef.current || room;
          if (answersOffRef.current) { answersOffRef.current(); answersOffRef.current = null; }
          if (hostTimerRef.current) { clearTimeout(hostTimerRef.current); hostTimerRef.current = null; }
          streaksRef.current = {};
          lastQidRef.current = -1;
          setQuitNotice(false);
          setSelectedQuizKey(null); setQid(0); setPicked(null); setStarted(false);
          setPhase("waiting"); setScreen("waiting"); setStreak(0);
          setAnsweredCount(0); setPrevPositions({}); setLastGain(null);
          if (!rid) return;
          try { await db.ref(`rooms/${rid}/answers`).remove(); } catch (e) {}
          try {
            const snap = await db.ref(`rooms/${rid}/players`).once("value");
            const updates = {};
            snap.forEach((child) => { updates[child.key + "/points"] = 0; });
            if (Object.keys(updates).length) await db.ref(`rooms/${rid}/players`).update(updates);
          } catch (e) {}
          try {
            await roomRefs(rid).state.update({ started:false, end:false, closed:false, phase:"waiting", qid:0, theme:null, quitAt: Date.now() });
          } catch (e) {}
        }

        // Voltar para a sala de espera (nova rodada); o anfitrião sincroniza todo mundo
        function resetUI(){
          if (screenRef.current === "end") trackEvent("jogar_de_novo", { modo: "arena" });
          setSelectedQuizKey(null); setQid(0); setPicked(null); setPhase("waiting");
          const rid = roomRef.current || room;
          if (isHostRef.current && rid) {
            roomRefs(rid).state.update({ started:false, end:false, closed:false, phase:"waiting", qid:0, theme:null });
          }
          setScreen("waiting");
        }

        // Monta o texto de compartilhamento (dinâmico)
function buildShareText() {
  const themeName =
    (selectedQuizKey && (QUIZZES[selectedQuizKey]?.name || normalizeQuizData(QUIZZES[selectedQuizKey])?.name)) ||
    quiz?.name || "Quiz";

  const norm = selectedQuizKey ? normalizeQuizData(QUIZZES[selectedQuizKey]) : quiz;
  const totalQ = norm?.questions?.length || 0;

  const sorted = visiblePlayers.slice().sort((a, b) => b.points - a.points);
  const me =
    sorted.find((p) => p.id === (authUser?.uid || playerIdFallback)) ||
    sorted.find((p) => p.name?.toLowerCase() === (name || "").toLowerCase()) ||
    { name: name || "Jogador", points: 0 };

  const myRank = Math.max(1, sorted.findIndex((p) => p.id === me.id) + 1);
  const percent = totalQ ? Math.min(100, Math.round((me.points / (totalQ * 1000)) * 100)) : 0;

  // Texto curto, direto e “convidativo”
  return `Acabei de marcar ${me.points} pontos (${percent}% do máximo) no quiz “${themeName}” no QuizVerso! `
       + `Fiquei em ${myRank}º 🏆. Bora me superar?`;
}

// Convite de sala em um toque: texto pronto com o código e link que
// abre direto na tela de entrar, código preenchido. Compartilhamento
// nativo quando existe; reserva: copiar o texto; última reserva:
// WhatsApp direto. GA4 só com tipo/formato agregados.
async function shareRoomInvite() {
  const code = room || gameCode;
  const url = roomInviteLink(code);
  const text = isTvRoomCode(code)
    ? "Vem jogar QuizVerso na TV! Entre pelo celular com o código " + code + " — é só abrir o link, escrever seu nome e responder tocando na alternativa:"
    : "Vem jogar QuizVerso comigo! Entre na minha sala da Arena com o código " + code + " — é só abrir o link, escrever seu nome e jogar:";
  if (navigator.share) {
    try {
      await navigator.share({ title: "QuizVerso — convite para a sala", text, url });
      trackEvent("compartilhar", { modo: "arena", tipo: "convite_sala", formato: "nativo" });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return; // cancelou: não abre reserva por cima
    }
  }
  try {
    await navigator.clipboard.writeText(text + "\n" + url);
    trackEvent("compartilhar", { modo: "arena", tipo: "convite_sala", formato: "copiado" });
    setCopied(true); setTimeout(() => setCopied(false), 1500);
    return;
  } catch (e) {}
  trackEvent("compartilhar", { modo: "arena", tipo: "convite_sala", formato: "whatsapp" });
  window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank");
}

// Aciona o compartilhamento com fallback
async function shareResult() {
  const text = buildShareText();
  const url = inviteLink("resultado"); // convite: quem recebe abre o jogo e a entrada é medida pela origem
  const shareData = { title: "QuizVerso", text, url };

  // 1) Web Share API (mobile/desktop modernos)
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      trackEvent("compartilhar", { modo: "arena", tipo: "resultado", formato: "nativo" });
      return;
    } catch (e) {
      // usuário cancelou ou não deu; cai pro fallback
    }
  }

  // 2) Clipboard (desktop)
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    trackEvent("compartilhar", { modo: "arena", tipo: "resultado", formato: "copiado" });
    setErrorMsg("Mensagem copiada! Cole no WhatsApp/Instagram e desafie seus amigos 😉");
    return;
  } catch (e) {
    // sem permissão de clipboard
  }

  // 3) WhatsApp direto (super-fallback)
  const wa = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
  trackEvent("compartilhar", { modo: "arena", tipo: "resultado", formato: "whatsapp" });
  window.open(wa, "_blank");
}
        

        // ===== 🎯 MODOS LOCAIS: Solo, Maratona pass-and-play e Desafios =====
        function soloRecordOf(key) { return Math.max(soloBest[key] || 0, userBest[key] || 0); }
        // Espelho do recorde em users/{uid}/bests/{tema}: é o que permite ler todos
        // os recordes numa leitura só. Com as regras atuais a escrita é negada em
        // silêncio; com as regras novas (proposta versionada) ela passa.
        function mirrorBest(boardKey, points, u) {
          const who = u || authUserRef.current;
          if (!who || !(points > 0)) return;
          db.ref(`users/${who.uid}/bests/${boardKey}`)
            .transaction((curr) => Math.max(curr | 0, points | 0))
            .catch(() => {});
        }
        function saveRecordFirebase(boardKey, points, u) {
          const who = u || authUserRef.current;
          if (!who) return;
          const ref = db.ref(`leaderboards/${boardKey}/${who.uid}`);
          ref.transaction((curr) => {
            if (!curr || points > (curr.points || 0)) {
              return { points, displayName: who.displayName || nameRef.current || "Jogador", photoURL: who.photoURL || null, uid: who.uid, updatedAt: Date.now() };
            }
            return curr;
          }).then(() => mirrorBest(boardKey, points, who)).catch(() => {});
        }

        // 🌍 Ranking mundial do desafio: primeira tentativa, escrita única.
        const RANKING_CHALLENGE_ID = "quiz-da-virada-2026";
        function cleanRankingName(v) {
          return String(v || "").replace(/\s+/g, " ").trim().slice(0, 40);
        }
        function persistRankingFirst(next) {
          setRankingFirst(next);
          saveLocalJSON("quizverso_ranking_first", next);
        }
        function sortRankingEntries(list) {
          return list.slice().sort((a, b) =>
            (b.points - a.points) ||
            ((b.correct ?? -1) - (a.correct ?? -1)) ||
            ((a.at || 0) - (b.at || 0)));
        }
        // Registra a primeira pontuação no Firebase. A transação aborta
        // se já existir entrada para este uid (outro aparelho, mesma
        // conta): nesse caso a entrada do servidor é a verdade e é
        // adotada aqui. Qualquer negação (regras ainda não publicadas,
        // sem rede, sem identidade) mantém o registro "pending" neste
        // aparelho para reenvio — a primeira pontuação não se perde.
        async function registerRankingEntry(challengeId, localEntry) {
          const entry = localEntry || rankingFirst[challengeId];
          if (!entry || entry.status === "registered" || !cleanRankingName(entry.displayName)) return false;
          const identity = await ensureIdentity();
          if (!identity) return false;
          const payload = {
            points: entry.points | 0,
            displayName: cleanRankingName(entry.displayName),
            uid: identity.uid,
            at: entry.at || Date.now(),
          };
          if (typeof entry.correct === "number") payload.correct = entry.correct | 0;
          try {
            const result = await db.ref(`ranking/${challengeId}/${identity.uid}`).transaction((curr) => {
              if (curr) return undefined; // já registrado: nunca reescreve
              return payload;
            });
            const saved = result && result.snapshot ? result.snapshot.val() : null;
            if (!saved) return false;
            const current = loadLocalJSON("quizverso_ranking_first", {});
            persistRankingFirst({
              ...current,
              [challengeId]: {
                points: saved.points | 0,
                correct: typeof saved.correct === "number" ? saved.correct : null,
                displayName: saved.displayName,
                uid: identity.uid,
                at: saved.at || entry.at,
                status: "registered",
                preRanking: !!entry.preRanking,
              },
            });
            trackEvent("ranking_registrado", { modo: "desafios", tema: challengeId });
            return true;
          } catch (e) {
            return false;
          }
        }
        function syncPendingRanking() {
          const all = loadLocalJSON("quizverso_ranking_first", {});
          Object.entries(all).forEach(([id, entry]) => {
            if (entry && entry.status !== "registered" && cleanRankingName(entry.displayName)) {
              registerRankingEntry(id, entry);
            }
          });
        }
        // Quem já tinha recorde do Quiz da Virada antes do ranking existir
        // não fica de fora: o recorde que ele tinha vira a pontuação de
        // ranking (registrada uma vez, sem melhorar depois no ranking).
        function ensurePreRankingEntry(displayName) {
          const best = challengeBest[RANKING_CHALLENGE_ID] | 0;
          const existing = rankingFirst[RANKING_CHALLENGE_ID];
          if (existing || !(best > 0)) return existing || null;
          const entry = {
            points: best,
            correct: null,
            displayName: cleanRankingName(displayName || nameRef.current || (user && user.displayName) || ""),
            at: Date.now(),
            status: "pending",
            preRanking: true,
          };
          persistRankingFirst({ ...rankingFirst, [RANKING_CHALLENGE_ID]: entry });
          if (entry.displayName) registerRankingEntry(RANKING_CHALLENGE_ID, entry);
          return entry;
        }
        function setRankingEntryName(displayName) {
          const existing = rankingFirst[RANKING_CHALLENGE_ID];
          const clean = cleanRankingName(displayName);
          if (!existing || !clean || existing.status === "registered") return;
          const entry = { ...existing, displayName: clean };
          persistRankingFirst({ ...rankingFirst, [RANKING_CHALLENGE_ID]: entry });
          registerRankingEntry(RANKING_CHALLENGE_ID, entry);
        }
        // Leitura do ranking para acompanhar: lista inteira do desafio,
        // ordenada aqui (pontos, acertos, quem chegou primeiro). Sem as
        // regras novas publicadas a leitura é negada e a tela mostra o
        // aviso de ativação, sem inventar posição.
        useEffect(() => {
          if (!challengesAreMainTab || !authUser) return;
          setRankingStatus((prev) => (prev === "ok" ? prev : "loading"));
          const ref = db.ref(`ranking/${RANKING_CHALLENGE_ID}`);
          const onValue = (snap) => {
            const val = snap.val() || {};
            const list = Object.values(val).filter((e) => e && typeof e.points === "number" && e.displayName);
            setRankingEntries(sortRankingEntries(list));
            setRankingStatus("ok");
            syncPendingRanking();
          };
          const onError = () => setRankingStatus("unavailable");
          ref.on("value", onValue, onError);
          return () => ref.off("value", onValue);
        }, [authUser?.uid, challengesAreMainTab]);
        useEffect(() => { if (authUser) syncPendingRanking(); }, [authUser?.uid]);
        const myRankingEntry = rankingFirst[RANKING_CHALLENGE_ID] || null;
        const myRankingIndex = myRankingEntry
          ? rankingEntries.findIndex((e) => (myRankingEntry.uid && e.uid === myRankingEntry.uid) || (authUser && e.uid === authUser.uid))
          : -1;
        const myRankingPosition = myRankingIndex >= 0 ? myRankingIndex + 1 : null;
        async function shareChallengeResult() {
          const entry = rankingFirst[RANKING_CHALLENGE_ID];
          const points = entry ? entry.points : (local ? local.points : 0);
          const correct = entry && typeof entry.correct === "number" ? entry.correct : (local ? local.correctCount : null);
          const positionText = myRankingPosition ? ` e estou em ${myRankingPosition}º no ranking mundial` : "";
          const correctText = typeof correct === "number" ? ` (${correct} de 20 acertos)` : "";
          const text = `Parabéns para mim: fiz ${points} pontos${correctText} na minha primeira tentativa do Quiz da Virada no QuizVerso${positionText}! Vale a primeira pontuação — consegue me passar?`;
          const url = inviteLink("desafio");
          if (navigator.share) {
            try {
              await navigator.share({ title: "QuizVerso — Quiz da Virada", text, url });
              trackEvent("compartilhar", { modo: "desafios", tipo: "desafio_resultado", formato: "nativo" });
              return;
            } catch (e) {
              if (e && e.name === "AbortError") return;
            }
          }
          try {
            await navigator.clipboard.writeText(text + "\n" + url);
            trackEvent("compartilhar", { modo: "desafios", tipo: "desafio_resultado", formato: "copiado" });
            setErrorMsg("Mensagem copiada! Cole no WhatsApp e desafie a família.");
            return;
          } catch (e) {}
          trackEvent("compartilhar", { modo: "desafios", tipo: "desafio_resultado", formato: "whatsapp" });
          window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank");
        }
        function persistProfile(next) {
          profileRef.current = next;
          setProfile(next);
          saveLocalJSON(PROFILE_KEY, next);
          const who = googleUserRef.current;
          if (who?.uid) db.ref(`users/${who.uid}/profile`).set(profileForServer(next)).catch(() => {});
        }
        function recordThemesCount(extraKey, extraPoints) {
          const keys = new Set();
          Object.entries(soloBest).forEach(([k, v]) => { if ((v | 0) > 0) keys.add(k); });
          Object.entries(userBest).forEach(([k, v]) => { if ((v | 0) > 0) keys.add(k); });
          if (extraKey && extraPoints > 0) keys.add(extraKey);
          return keys.size;
        }
        // 🔗 Compartilhar conquista/nível (29/12/2026): card vertical
        // 1080×1350 gerado no aparelho do jogador via canvas, na identidade
        // Horizonte Calmo (cachorros no horizonte, azul-marinho,
        // constelação fina), sem servidor. Compartilhamento nativo com
        // imagem + texto com o link oficial quando o aparelho aceita;
        // reserva: baixar a imagem e copiar o texto. Instagram recebe pela
        // folha de compartilhamento do aparelho ou pela imagem salva — o
        // site não posta direto no Instagram. GA4 só com o tipo (e o id da
        // conquista), sem dado pessoal.
        function wrapCanvasText(ctx, text, maxWidth) {
          const words = String(text || "").split(/\s+/).filter(Boolean);
          const lines = [];
          let line = "";
          words.forEach((w) => {
            const test = line ? line + " " + w : w;
            if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
            else line = test;
          });
          if (line) lines.push(line);
          return lines;
        }
        async function makeShareCardImage({ emoji, kicker, title, subtitle }) {
          const W = 1080, H = 1350;
          const canvas = document.createElement("canvas");
          canvas.width = W; canvas.height = H;
          const ctx = canvas.getContext("2d");
          if (!ctx) return null;
          const bg = ctx.createLinearGradient(0, 0, 0, H);
          bg.addColorStop(0, "#0a1030"); bg.addColorStop(0.55, "#050814"); bg.addColorStop(1, "#050814");
          ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
          // Arte do horizonte com os cachorros, recortada no topo do card.
          try {
            const img = new Image();
            img.src = "assets/hero-horizonte.svg";
            await img.decode();
            const scale = Math.max(W / img.naturalWidth, 640 / img.naturalHeight);
            const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
            ctx.drawImage(img, (W - dw) / 2, 0, dw, dh);
            const fade = ctx.createLinearGradient(0, 300, 0, 700);
            fade.addColorStop(0, "rgba(5,8,20,0)"); fade.addColorStop(1, "rgba(5,8,20,1)");
            ctx.fillStyle = fade; ctx.fillRect(0, 300, W, 400);
          } catch (e) { /* sem a arte, o card segue só com fundo e texto */ }
          // Constelação fina, assinatura da identidade.
          const stars = [[120,760],[260,700],[420,780],[590,690],[760,770],[920,710],[180,900],[880,920],[540,860]];
          ctx.strokeStyle = "rgba(165,243,252,0.35)"; ctx.lineWidth = 2;
          ctx.beginPath();
          stars.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
          ctx.stroke();
          stars.forEach(([x, y]) => { ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); });
          ctx.textAlign = "center";
          ctx.fillStyle = "#67e8f9";
          ctx.font = "800 34px system-ui, sans-serif";
          ctx.fillText(kicker.toUpperCase(), W / 2, 720);
          ctx.font = "120px system-ui, sans-serif";
          ctx.fillText(emoji, W / 2, 860);
          ctx.fillStyle = "#ffffff";
          ctx.font = "900 84px system-ui, sans-serif";
          let y = 960;
          wrapCanvasText(ctx, title, W - 180).slice(0, 2).forEach((line) => { ctx.fillText(line, W / 2, y); y += 96; });
          ctx.fillStyle = "rgba(255,255,255,0.78)";
          ctx.font = "500 40px system-ui, sans-serif";
          wrapCanvasText(ctx, subtitle, W - 220).slice(0, 3).forEach((line) => { ctx.fillText(line, W / 2, y + 16); y += 54; });
          ctx.fillStyle = "#a78bfa";
          ctx.font = "800 38px system-ui, sans-serif";
          ctx.fillText("QuizVerso", W / 2, H - 130);
          ctx.fillStyle = "rgba(255,255,255,0.85)";
          ctx.font = "600 34px system-ui, sans-serif";
          ctx.fillText("thiagoogestor.github.io/QUIZ4.0", W / 2, H - 72);
          return await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        }
        async function shareJourneyCard({ emoji, kicker, title, subtitle, text, params, filename }) {
          const inviteUrl = inviteLink(params.tipo === "nivel" ? "nivel" : "conquista");
          let blob = null;
          try { blob = await makeShareCardImage({ emoji, kicker, title, subtitle }); } catch (e) {}
          if (blob && navigator.share && navigator.canShare) {
            const file = new File([blob], filename, { type: "image/png" });
            if (navigator.canShare({ files: [file] })) {
              try {
                await navigator.share({ title: "QuizVerso", text, url: inviteUrl, files: [file] });
                trackEvent("compartilhar", { ...params, formato: "imagem" });
                return;
              } catch (e) {
                if (e && e.name === "AbortError") return; // cancelou: não baixa por cima
              }
            }
          }
          if (!blob && navigator.share) {
            try {
              await navigator.share({ title: "QuizVerso", text, url: inviteUrl });
              trackEvent("compartilhar", { ...params, formato: "texto" });
              return;
            } catch (e) {
              if (e && e.name === "AbortError") return;
            }
          }
          // Reserva: baixa a imagem (se gerou) e copia o texto com o link.
          let copied = false;
          try { await navigator.clipboard.writeText(text + "\n" + inviteUrl); copied = true; } catch (e) {}
          if (blob) {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = filename;
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
            trackEvent("compartilhar", { ...params, formato: "imagem-baixada" });
            setProfileNotice(copied
              ? "Imagem baixada e texto copiado! Poste a imagem onde quiser e cole o texto com o link."
              : "Imagem baixada! Poste onde quiser — o endereço do jogo vai no próprio card.");
            return;
          }
          if (copied) {
            trackEvent("compartilhar", { ...params, formato: "texto" });
            setProfileNotice("Texto copiado! Cole no WhatsApp ou nas redes e chame a família para jogar.");
            return;
          }
          trackEvent("compartilhar", { ...params, formato: "texto" });
          window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + inviteUrl), "_blank");
        }
        function shareAchievement(a) {
          shareJourneyCard({
            emoji: a.emoji, kicker: a.tier === "lendaria" ? "Conquista lendária desbloqueada" : "Conquista desbloqueada", title: a.title, subtitle: a.desc,
            text: a.emoji + " Conquista desbloqueada no QuizVerso: " + a.title + "! " + a.desc +
              " Bora jogar comigo e desbloquear a sua também?",
            params: { tipo: "conquista", conquista: a.id },
            filename: "quizverso-conquista-" + a.id + ".png",
          });
        }
        function shareLevel(level) {
          shareJourneyCard({
            emoji: "🌱", kicker: "Novo nível alcançado", title: "Nível " + level,
            subtitle: "Cada nível pede mais XP que o anterior — e eu sigo subindo.",
            text: "🌱 Subi para o nível " + level + " no QuizVerso! Cada nível pede mais XP que o anterior — e eu sigo subindo. " +
              "Bora jogar comigo e ver até onde você chega?",
            params: { tipo: "nivel" },
            filename: "quizverso-nivel-" + level + ".png",
          });
        }
        // 🎉 Popup de parabéns ao subir de nível (30/12/2026, pedido do
        // Thiago): aparece uma vez por subida, só no momento natural de fim
        // de partida ou resgate de missão — nunca no meio da partida e sem
        // repetir ao recarregar, porque só nasce deste evento de XP. Se
        // subir mais de um nível de uma vez, mostra o nível final.
        function announceLevelUp(before, after) {
          if (after <= before) return;
          setLevelUpPopup({ level: after, fromLevel: before });
          trackEvent("subiu_nivel", { nivel: after });
        }
        // 🌱 Registra a partida concluída na jornada: XP, missões, conquistas,
        // álbum e sequência. Só é chamado no fim de partida, uma vez por partida.
        function registerProgress(match) {
          try {
            const before = levelInfo(profileRef.current.xp, profileRef.current.levelFloor).level;
            const result = applyMatchToProfile(profileRef.current, match, recordThemesCount(match.themeKey, match.points || 0));
            persistProfile(result.profile);
            const after = levelInfo(result.profile.xp, result.profile.levelFloor).level;
            const bits = [`+${result.xpGain} XP`];
            result.unlocked.forEach((a) => {
              bits.push(`${a.emoji} Conquista: ${a.title}`);
              trackEvent("conquista_desbloqueada", { conquista: a.id, modo: match.mode });
            });
            if (after > before) {
              bits.push(`🎉 Nível ${after}!`);
              announceLevelUp(before, after);
              // O compartilhar do nível mora no popup; a faixa guarda o da
              // conquista, se alguma também desbloqueou nesta partida.
              setProfileShare(result.unlocked.length ? { kind: "conquista", achievement: result.unlocked[0] } : null);
            } else if (result.unlocked.length) {
              setProfileShare({ kind: "conquista", achievement: result.unlocked[0] });
            } else {
              setProfileShare(null);
            }
            setProfileNotice(bits.join(" • ") + " — veja em Sua jornada.");
          } catch (e) {}
        }
        function claimMission(mission) {
          const before = levelInfo(profileRef.current.xp, profileRef.current.levelFloor).level;
          const result = claimMissionInProfile(profileRef.current, mission);
          if (!result.xpGain) return;
          persistProfile(result.profile);
          trackEvent("missao_concluida", { missao: mission.id, periodo: mission.period });
          const after = levelInfo(result.profile.xp, result.profile.levelFloor).level;
          if (after > before) {
            announceLevelUp(before, after);
            setProfileShare(null);
            setProfileNotice(`Missão resgatada: +${result.xpGain} XP • 🎉 Nível ${after}!`);
          } else {
            setProfileShare(null);
            setProfileNotice(`Missão resgatada: +${result.xpGain} XP.`);
          }
        }
        // 🎁 Resgate da recompensa de retorno na tela inicial: mesmo
        // caminho das missões (persistProfile grava no aparelho e, logado,
        // na conta). GA4 só com o dia da trilha e o XP, sem dado pessoal.
        function claimDailyReturn() {
          const before = levelInfo(profileRef.current.xp, profileRef.current.levelFloor).level;
          const result = claimDailyReturnInProfile(profileRef.current);
          if (!result.xpGain) return;
          persistProfile(result.profile);
          trackEvent("resgate_retorno", { dia: result.position, xp: result.xpGain });
          const after = levelInfo(result.profile.xp, result.profile.levelFloor).level;
          if (after > before) {
            announceLevelUp(before, after);
            setProfileShare(null);
            setProfileNotice(`Recompensa de retorno resgatada: +${result.xpGain} XP • 🎉 Nível ${after}!`);
          } else {
            setProfileShare(null);
            setProfileNotice(`Recompensa de retorno resgatada: +${result.xpGain} XP. Volte amanhã para o próximo dia da trilha.`);
          }
        }
        function openProfile(tab) {
          setLocal(null); setErrorMsg("");
          if (tab) setProfileTab(tab);
          trackEvent("abrir_jornada", {});
          setScreen("profile");
        }
        // Pilha de retorno: tela secundária lembra de onde veio, para o
        // ← Voltar ser dinâmico (Modelo C), sem travar no Início.
        function pushSecondaryReturn() {
          secondaryStackRef.current.push({ screen, lobbyStep, newsArticleId, profileTab });
          if (secondaryStackRef.current.length > 8) secondaryStackRef.current.shift();
        }
        function goBackSecondary() {
          const prev = secondaryStackRef.current.pop();
          setLocal(null); setErrorMsg(""); setSelectedChallenge(null);
          if (!prev) { setScreen("lobby"); setLobbyStep("home"); scrollToTopNow(); return; }
          setNewsArticleId(prev.newsArticleId || null);
          if (prev.profileTab) setProfileTab(prev.profileTab);
          setLobbyStep(prev.lobbyStep || "home");
          setScreen(prev.screen === "ranking" ? "profile" : prev.screen);
          scrollToTopNow();
        }
        // 📰 Aba Novidades: feed cronológico e matéria em página própria.
        // openNews() abre o feed; openNews(id) abre direto a matéria.
        function scrollToTopNow() { try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (e) {} }
        function openNews(articleId) {
          if (screen !== "news") pushSecondaryReturn();
          // Abrir Novidades marca as matérias como lidas (some o ponto
          // dourado do ícone na Home); matéria nova reacende o aviso.
          const seen = NEWS_POSTS.map((post) => post.id);
          setNewsSeenIds(seen); saveLocalJSON("quizverso_news_seen", seen);
          setLocal(null); setErrorMsg("");
          setNewsArticleId(articleId || null);
          if (articleId) trackEvent("abrir_materia", { materia: articleId });
          else trackEvent("abrir_novidades", {});
          setScreen("news");
          scrollToTopNow();
        }
        // Botão principal da matéria: leva ao destino anunciado dentro do jogo.
        function openNewsDestination(post) {
          if (!post || !post.destination) return;
          trackEvent("novidade_destino", { materia: post.id, destino: post.destination.type });
          if (post.destination.type === "tv") { openRoom(false, true); scrollToTopNow(); return; }
          if (post.destination.type === "jornada") { openProfile("jornada"); scrollToTopNow(); return; }
          if (post.destination.type === "desafios") { openLocalMode("challenges"); scrollToTopNow(); return; }
          if (post.destination.type === "treino") {
            setLocalAgeFilter("todos"); setLocalSearch(""); setLocalSelected(null);
            openLocalMode("solo"); scrollToTopNow(); return;
          }
          // home: página inicial no topo, onde mora a identidade nova
          setLocal(null); setErrorMsg(""); setScreen("lobby"); setLobbyStep("home"); scrollToTopNow();
        }
        function startLocalQuestion(base) {
          localStartedAtRef.current = Date.now();
          setLocalTimeLeft(base.seconds || 0);
          setLocal({ ...base, phase: "question", picked: null, gain: 0, advance: 0 });
        }
        function startSolo(key) {
          const data = normalizeQuizData(QUIZZES[key]);
          if (!data) return;
          setErrorMsg("");
          trackEvent("comecar_partida", { modo: "treino", tema: key, perguntas: data.questions.length });
          startLocalQuestion({
            kind: "solo", themeKey: key, title: data.name, seconds: 15,
            questions: shuffleCopy(data.questions), index: 0,
            points: 0, correctCount: 0, streak: 0, prevBest: soloRecordOf(key), newRecord: false,
          });
          setScreen("solo");
        }
        function startChallenge(ch) {
          if (!ch || !challengeIsLive(ch)) {
            setSelectedChallenge(null); setLocal(null);
            setErrorMsg("Este desafio já saiu da vitrine. Seu recorde continua guardado na aba Recordes do Perfil.");
            setScreen("challenges");
            return;
          }
          const ownQuestions = Array.isArray(ch.questions) && ch.questions.length > 0;
          const data = ownQuestions
            ? normalizeQuizData({ name: ch.title, questions: ch.questions })
            : normalizeQuizData(QUIZZES[ch.theme]);
          if (!data) return;
          setSelectedChallenge(null);
          setErrorMsg("");
          trackEvent("comecar_partida", { modo: "desafios", tema: ch.id, perguntas: ch.count });
          startLocalQuestion({
            kind: "challenge", challengeId: ch.id, themeKey: ownQuestions ? null : ch.theme,
            title: ch.title, seconds: ch.seconds,
            // Desafio com perguntas próprias: mesmas perguntas, na mesma
            // ordem, para todo mundo — recorde comparável na janela.
            questions: ownQuestions ? data.questions.slice(0, ch.count) : shuffleCopy(data.questions).slice(0, ch.count), index: 0,
            points: 0, correctCount: 0, streak: 0, prevBest: challengeBest[ch.id] || 0, newRecord: false,
            rankingName: cleanRankingName(rankingName || name || (user && user.displayName) || ""),
          });
          setScreen("challenges");
        }
        function startMarathon(categoryArg, secondsArg) {
          const names = marathonNames.map((n) => n.trim()).filter(Boolean).slice(0, 8);
          if (names.length < 2) { setErrorMsg("Escreva o nome de pelo menos 2 jogadores para a Maratona."); return; }
          const category = categoryArg || marathonCategory;
          const cat = MARATHON_CATEGORIES.find((c) => c.id === category) || MARATHON_CATEGORIES[0];
          const pool = marathonPool(cat.id);
          if (!pool.questions.length) { setErrorMsg("Não há perguntas nessa categoria."); return; }
          const seconds = secondsArg === undefined ? marathonSeconds : secondsArg;
          setErrorMsg("");
          trackEvent("comecar_partida", { modo: "maratona", tema: cat.id, jogadores: names.length });
          setMarathonCategory(cat.id);
          setMarathonSeconds(seconds);
          saveLocalJSON("quizverso_marathon_names", names);
          saveLocalJSON("quizverso_marathon_seconds", seconds);
          startLocalQuestion({
            kind: "marathon", category: cat.id, categoryLabel: cat.label,
            title: `Maratona ${cat.label}`, seconds,
            poolThemes: pool.themes, poolQuestions: pool.questions.length,
            questions: shuffleCopy(pool.questions), index: 0, turn: 0,
            players: names.map((n, i) => ({ name: n, color: MARATHON_COLORS[i % MARATHON_COLORS.length], pos: 0, correctCount: 0, points: 0, streak: 0 })),
            winner: null, finishedByBoard: false,
          });
          setScreen("marathon");
        }
        function answerLocal(i) {
          if (!local || local.phase !== "question" || local.picked !== null) return;
          const q = local.questions[local.index];
          if (!q) return;
          const timeout = i === -1;
          const correct = !timeout && i === q.c;
          const elapsed = local.seconds ? Math.min(local.seconds * 1000, Math.max(0, Date.now() - localStartedAtRef.current)) : Math.max(0, Date.now() - localStartedAtRef.current);
          playSound(correct ? "correct" : "wrong");
          if (local.kind === "marathon") {
            const players = local.players.map((pl) => ({ ...pl }));
            const me = players[local.turn];
            let gain = 0, advance = 0;
            if (correct) {
              if (local.seconds) {
                gain = Math.round(500 + 500 * (1 - elapsed / (local.seconds * 1000))) + Math.min(me.streak, 5) * 50;
                advance = elapsed <= 5000 ? 3 : 2; // acerto = 2 casas; rápido (até 5s) = 3 casas
              } else {
                gain = 750 + Math.min(me.streak, 5) * 50; // sem tempo: pontos fixos + bônus de sequência, sem bônus de rapidez
                advance = 2;
              }
              me.pos = Math.min(20, me.pos + advance);
              me.correctCount += 1; me.points += gain; me.streak += 1;
            } else { me.streak = 0; }
            setLocal({ ...local, players, phase: "feedback", picked: i, gain, advance });
          } else {
            let gain = 0;
            if (correct) gain = Math.round(500 + 500 * (1 - elapsed / (local.seconds * 1000))) + Math.min(local.streak, 5) * 50;
            setLocal({
              ...local, phase: "feedback", picked: i, gain,
              points: local.points + gain,
              correctCount: local.correctCount + (correct ? 1 : 0),
              streak: correct ? local.streak + 1 : 0,
            });
          }
        }
        function finishLocal(base) {
          let newRecord = false;
          if (base.kind === "solo") {
            newRecord = base.points > base.prevBest;
            if (newRecord) {
              const next = { ...soloBest, [base.themeKey]: base.points };
              setSoloBest(next); saveLocalJSON("quizverso_solo_best", next);
              setUserBest((prev) => ({ ...prev, [base.themeKey]: Math.max(prev[base.themeKey] || 0, base.points) }));
              saveRecordFirebase(base.themeKey, base.points);
            }
          } else if (base.kind === "challenge") {
            newRecord = base.points > base.prevBest;
            if (newRecord) {
              const next = { ...challengeBest, [base.challengeId]: base.points };
              setChallengeBest(next); saveLocalJSON("quizverso_challenge_best", next);
              saveRecordFirebase(`desafio-${base.challengeId}`, base.points);
            }
            // 🌍 Ranking mundial: só a primeira pontuação completa entra
            // e nunca muda. Sem registro anterior e sem recorde prévio,
            // esta é a primeira. Com recorde anterior ao ranking, vale
            // o recorde que já existia. Nas tentativas seguintes, só o
            // recorde pessoal (acima) pode melhorar.
            if (base.challengeId === RANKING_CHALLENGE_ID) {
              const existing = loadLocalJSON("quizverso_ranking_first", {})[base.challengeId] || null;
              if (!existing) {
                const preRanking = base.prevBest > 0;
                const entry = {
                  points: preRanking ? base.prevBest : base.points,
                  correct: preRanking ? null : base.correctCount,
                  displayName: cleanRankingName(base.rankingName || nameRef.current || (user && user.displayName) || ""),
                  at: Date.now(),
                  status: "pending",
                  preRanking,
                };
                const all = loadLocalJSON("quizverso_ranking_first", {});
                persistRankingFirst({ ...all, [base.challengeId]: entry });
                base = { ...base, rankingFirstAttempt: !preRanking };
                if (entry.displayName) registerRankingEntry(base.challengeId, entry);
              } else {
                base = { ...base, rankingFirstAttempt: false };
                if (existing.status !== "registered" && cleanRankingName(existing.displayName)) {
                  registerRankingEntry(base.challengeId, existing);
                }
              }
            }
          }
          playSound("win");
          trackEvent("terminar_partida", { modo: analyticsMode(base.kind), tema: base.kind === "challenge" ? base.challengeId : base.themeKey, acertos: base.correctCount, perguntas: base.questions.length });
          registerProgress({ mode: analyticsMode(base.kind), themeKey: base.themeKey, correct: base.correctCount, total: base.questions ? base.questions.length : 0, points: base.points });
          setLocal({ ...base, phase: "end", newRecord });
        }
        function nextLocal() {
          if (!local || local.phase !== "feedback") return;
          if (local.kind === "marathon") {
            const me = local.players[local.turn];
            if (me.pos >= 20) { playSound("win"); trackEvent("terminar_partida", { modo: "maratona", tema: local.category, acertos: local.players.reduce((acc, pl) => acc + pl.correctCount, 0), jogadores: local.players.length }); registerProgress({ mode: "maratona", themeKey: null, correct: local.players.reduce((acc, pl) => acc + pl.correctCount, 0) }); setLocal({ ...local, phase: "end", winner: me.name, finishedByBoard: true }); return; }
            let questions = local.questions, index = local.index + 1;
            if (index >= questions.length) {
              // Bolo da categoria acabou: reembaralha tudo, evitando repetir a última pergunta
              const lastQ = questions[questions.length - 1];
              questions = shuffleCopy(marathonPool(local.category).questions);
              if (questions.length > 1 && lastQ && questions[0].themeKey === lastQ.themeKey && questions[0].q === lastQ.q) { const t = questions[0]; questions[0] = questions[1]; questions[1] = t; }
              index = 0;
            }
            startLocalQuestion({ ...local, questions, index, turn: (local.turn + 1) % local.players.length });
            return;
          }
          const next = local.index + 1;
          if (next >= local.questions.length) { finishLocal(local); return; }
          startLocalQuestion({ ...local, index: next });
        }
        function endMarathonEarly() {
          if (!local || local.kind !== "marathon") return;
          askConfirm({
            title: "Encerrar a Maratona?",
            message: "Encerrar a Maratona agora e ver o resultado?",
            confirmLabel: "Ver o resultado",
            cancelLabel: "Continuar jogando",
            onConfirm: () => endMarathonEarlyConfirmed(),
          });
        }
        function endMarathonEarlyConfirmed() {
          if (!local || local.kind !== "marathon") return;
          const sorted = local.players.slice().sort((a, b) => b.pos - a.pos || b.correctCount - a.correctCount || b.points - a.points);
          const top = sorted[0], second = sorted[1];
          const tied = second && top.pos === second.pos && top.correctCount === second.correctCount && top.points === second.points;
          playSound("win");
          trackEvent("terminar_partida", { modo: "maratona", tema: local.category, acertos: local.players.reduce((acc, pl) => acc + pl.correctCount, 0), jogadores: local.players.length });
          registerProgress({ mode: "maratona", themeKey: null, correct: local.players.reduce((acc, pl) => acc + pl.correctCount, 0) });
          setLocal({ ...local, phase: "end", winner: tied ? null : top.name, finishedByBoard: false });
        }
        function exitLocal() {
          if (local && local.phase !== "end") {
            askExitGame("O progresso atual desta partida será perdido.", () => exitLocalConfirmed());
            return;
          }
          exitLocalConfirmed();
        }
        function exitLocalConfirmed() {
          if (local && local.phase !== "end") trackEvent("abandonar_partida", { modo: analyticsMode(local.kind) });
          setLocal(null); setErrorMsg(""); setScreen("lobby"); setLobbyStep("home");
        }
        // 🏳️ Abandonar jogo nos modos locais: confirma, descarta o progresso
        // (sem gravar recorde parcial) e volta para a seleção/vitrine/início.
        // O timer local depende de `local`, então limpar a partida desliga a contagem.
        function abandonLocal(afterConfirm) {
          if (!local || local.phase === "end") return;
          const msg = local.kind === "challenge"
            ? "O progresso do desafio será perdido e nenhum recorde parcial será gravado. Você volta para a vitrine de Desafios."
            : local.kind === "marathon"
              ? "A Maratona inteira será descartada, sem resultado. Você volta para o início."
              : "O progresso do Solo será perdido e nenhum recorde parcial será gravado. Você volta para a escolha de tema.";
          askExitGame(msg, () => { if (typeof afterConfirm === "function") afterConfirm(); abandonLocalConfirmed(); });
        }
        function abandonLocalConfirmed() {
          if (!local || local.phase === "end") return;
          trackEvent("abandonar_partida", { modo: analyticsMode(local.kind) });
          setLocal(null); setLocalTimeLeft(0); setErrorMsg("");
          if (local.kind === "marathon") { setScreen("lobby"); setLobbyStep("home"); }
          // Solo volta para a seleção de tema e Desafio para a vitrine:
          // basta limpar `local`, a tela atual já mostra seleção/vitrine.
        }
        function openRoom(joining, tv) {
          setRoomReturn(screen === "modes" ? "jogar" : "home");
          setErrorMsg(""); setIsJoining(!!joining); setCreateTv(!!tv && !joining);
          setScreen("lobby"); setLobbyStep("room");
          trackEvent("abrir_modo", { modo: tv && !joining ? "tv" : "arena" });
        }
        function openLocalMode(mode, fromCarousel) {
          // Treino (seleção de tema) e Desafios fora da janela são telas
          // secundárias: guardam de onde vieram para o ← Voltar. Com
          // desafio no ar, Desafios é aba principal: entrar pela base ou
          // pelo deslize não empilha retorno; entrar por atalho (banner
          // da Home, Novidades, folha de modos) guarda a origem.
          if (!fromCarousel && (mode === "solo" || mode === "challenges") && screen !== mode && !local) pushSecondaryReturn();
          setErrorMsg(""); setLocal(null);
          trackEvent("abrir_modo", { modo: analyticsMode(mode === "challenges" ? "challenge" : mode) });
          if (mode === "marathon" && name.trim() && !marathonNames[0].trim()) {
            setMarathonNames((prev) => [name.trim(), ...prev.slice(1)]);
          }
          setScreen(mode);
        }

        // 🎠 Carrossel lateral das abas principais (especificação de
        // UX/UI, 30/12/2026): Início, Jogar, Maratona e Perfil são
        // páginas inteiras lado a lado. Com desafio no ar na vitrine,
        // Desafios volta como 5ª aba entre Maratona e Perfil — e sai
        // da navegação sozinha quando a janela fecha. Notícias é tela
        // secundária com ← Voltar; Ranking virou a sub-aba Recordes
        // do Perfil. Deslizar, tocar no ícone da base, seta no
        // computador ou tecla de seta troca de página; partida em
        // andamento, sala e telas secundárias ficam fora do deslize.
        const CAROUSEL_PAGE_NAMES = challengesAreMainTab
          ? ["inicio", "jogar", "maratona", "desafios", "perfil"]
          : ["inicio", "jogar", "maratona", "perfil"];
        const profileCarouselIndex = CAROUSEL_PAGE_NAMES.length - 1;
        function carouselIndexOf() {
          if (restoring || local) return null;
          if (screen === "lobby" && lobbyStep === "home") return 0;
          if (screen === "modes") return 1;
          if (screen === "marathon") return 2;
          if (screen === "challenges" && challengesAreMainTab) return 3;
          if (screen === "profile") return profileCarouselIndex;
          return null;
        }
        // Aba acesa na base também nas telas secundárias, pela aba-mãe:
        // Notícias nasce do Início; seleção de tema, de Jogar; vitrine
        // vazia (sem desafio no ar) volta a nascer do Início.
        function navIndexOf() {
          const main = carouselIndexOf();
          if (main !== null) return main;
          if (restoring || local) return null;
          if (screen === "news") return 0;
          if (screen === "challenges") return challengesAreMainTab ? 3 : 0;
          if (screen === "solo") return 1;
          return null;
        }
        function goCarouselPage(index) {
          const current = carouselIndexOf();
          if (index < 0 || index >= CAROUSEL_PAGE_NAMES.length || index === current) return;
          if (current !== null) setSlideDir(index > current ? 1 : -1);
          setModeSheetOpen(false); setHowToOpen(false); setAccountSheetOpen(false); setXpHelpOpen(false);
          secondaryStackRef.current = [];
          trackEvent("abrir_pagina", { pagina: CAROUSEL_PAGE_NAMES[index] });
          setLocal(null); setErrorMsg("");
          if (index === 0) { setScreen("lobby"); setLobbyStep("home"); scrollToTopNow(); return; }
          if (index === 1) { setScreen("modes"); scrollToTopNow(); return; }
          if (index === 2) { openLocalMode("marathon", true); scrollToTopNow(); return; }
          if (challengesAreMainTab && index === 3) { openLocalMode("challenges", true); scrollToTopNow(); return; }
          openProfile(); scrollToTopNow();
        }
        // 🚪 Voltar do navegador/celular (31/12/2026, corrigido no
        // mesmo dia após o vídeo do Thiago no PWA instalado): apertar
        // voltar nunca sai do jogo de uma vez, em nenhuma tela.
        // Causa do defeito: a guarda só era armada em partida/sala; nas
        // abas e na home não havia entrada no histórico (trocar de aba
        // não cria entrada), então, abrindo pelo ícone do PWA, o
        // histórico tinha uma entrada só e o voltar do Android fechava
        // o app direto, sem popstate e sem pergunta.
        // Mecanismo agora: uma única entrada-guarda permanente é
        // empurrada ao abrir o jogo (mesma URL; link de sala, convite e
        // PWA intactos). Todo voltar cai nela, ela é recolocada na hora
        // e a decisão é por tela: diálogo/folha aberta fecha; tela
        // secundária volta para onde veio; partida, sala de espera e
        // reconexão perguntam antes de abandonar; abas e home — onde o
        // voltar sairia do jogo — perguntam "Tem certeza que deseja
        // sair do jogo?", com Sim e Continuar jogando. "Continuar
        // jogando" fica onde está; "Sim" na partida/sala sai pelo mesmo
        // caminho dos botões e a guarda segue armada na home; "Sim" nas
        // abas/home sai do jogo de verdade (exitAppConfirmed), sem
        // prender a pessoa numa segunda pergunta.
        // Limite da plataforma: se a pessoa abrir o app e apertar
        // voltar sem tocar em nada, o Chrome pode pular a guarda
        // (intervenção contra manipulação de histórico sem interação)
        // e fechar direto; depois do primeiro toque — como navegar
        // entre as abas, caso do vídeo — a guarda vale.
        const exitGuardRef = useRef({ armed: false });
        const exitSuppressPopRef = useRef(0); // pops nossos (saída confirmada), ignorados
        const exitBackHandlerRef = useRef(null);
        function armExitGuard() {
          const guard = exitGuardRef.current;
          if (guard.armed) return;
          try {
            window.history.pushState({ qvExitGuard: true }, "", window.location.href);
            guard.armed = true;
          } catch (e) {}
        }
        useEffect(() => { armExitGuard(); }, []);
        // "Sim" nas abas/home: sair do jogo de verdade, sem prender.
        // Estamos sobre a guarda: go(-2) atravessa a guarda e a entrada
        // inicial do jogo, voltando para onde a pessoa estava (no
        // navegador). No PWA instalado não há página anterior — quem
        // fecha a janela do app é window.close(). Se nenhum dos dois
        // sair (aba de navegador aberta à mão, sem página anterior),
        // a guarda é rearmada para o próximo voltar perguntar de novo,
        // em vez de o app ficar sem proteção.
        function exitAppConfirmed() {
          exitGuardRef.current.armed = false;
          let standalone = false;
          try {
            standalone = window.matchMedia("(display-mode: standalone)").matches
              || window.matchMedia("(display-mode: fullscreen)").matches
              || window.navigator.standalone === true;
          } catch (e) {}
          if (standalone) { try { window.close(); } catch (e) {} }
          exitSuppressPopRef.current += 1;
          try { window.history.go(-2); } catch (e) {}
          setTimeout(() => { try { window.close(); } catch (e) {} }, 350);
          setTimeout(() => {
            exitSuppressPopRef.current = 0;
            armExitGuard();
          }, 900);
        }
        exitBackHandlerRef.current = () => {
          // Diálogo aberto: voltar fecha o diálogo (equivale a
          // "Continuar jogando"), nunca sai por baixo dele.
          if (confirmDialog) { setConfirmDialog(null); return; }
          // Folha/card/popup aberto: voltar fecha a camada de cima.
          if (modeSheetOpen || howToOpen || accountSheetOpen || xpHelpOpen
            || selectedTheme || selectedChallenge || levelUpPopup || profileShare) {
            setModeSheetOpen(false); setHowToOpen(false); setAccountSheetOpen(false);
            setXpHelpOpen(false); setSelectedTheme(null); setSelectedChallenge(null);
            setLevelUpPopup(null); setProfileShare(null);
            return;
          }
          if (restoring && screen === "lobby") {
            askExitGame("Você está reconectando à sua sala. Sair agora cancela a reconexão e volta para o início.",
              () => leaveRoomDirect());
            return;
          }
          if (local && local.phase !== "end") { abandonLocal(); return; }
          if ((screen === "waiting" || screen === "game") && !roomClosed) { leaveRoom(); return; }
          // Partida encerrada (pódio/resultado): voltar retorna ao
          // início pelo mesmo caminho do botão, sem pergunta.
          if (screen === "end" || roomClosed) { leaveRoom(); return; }
          if (local && local.phase === "end") { exitLocal(); return; }
          // Telas secundárias: voltar retorna para onde veio (mesmo
          // caminho do ← Voltar), sem sair do jogo.
          if (screen === "news" && newsArticleId) { openNews(); return; }
          if (screen === "news" || screen === "solo") { goBackSecondary(); return; }
          // Desafios: com desafio no ar é aba principal — voltar pergunta
          // se quer sair, como nas outras abas; quem chegou por atalho
          // (banner, Novidades, folha de modos) volta para onde veio.
          // Vitrine vazia volta a ser tela secundária comum.
          if (screen === "challenges" && (!challengesAreMainTab || secondaryStackRef.current.length > 0)) { goBackSecondary(); return; }
          if (screen === "lobby" && lobbyStep === "room") {
            setErrorMsg("");
            if (roomReturn === "jogar") setScreen("modes"); else setLobbyStep("home");
            scrollToTopNow();
            return;
          }
          // Abas (Início, Jogar, Maratona, Desafios no ar, Perfil) e home: aqui o
          // voltar sairia do jogo — pergunta antes.
          askExitGame("Você vai sair do QuizVerso. Sua jornada e seus recordes ficam salvos neste aparelho.",
            () => exitAppConfirmed());
        };
        // Ao sair da sala, a URL pode ainda carregar o ?sala= da sala
        // já encerrada: limpa sem recarregar (a guarda é recolocada
        // com a URL já limpa no próximo voltar).
        function cleanRoomParamFromUrl() {
          try {
            const url = new URL(window.location.href);
            if (url.searchParams.get("sala")) {
              url.searchParams.delete("sala");
              window.history.replaceState(null, "", url.toString());
            }
          } catch (e) {}
        }
        useEffect(() => {
          const onPopState = () => {
            if (exitSuppressPopRef.current > 0) {
              exitSuppressPopRef.current -= 1;
              cleanRoomParamFromUrl();
              return;
            }
            // O voltar consumiu a guarda: recoloca antes de decidir,
            // para "Continuar jogando" (e qualquer fechamento) já
            // nascer protegido para o próximo voltar.
            exitGuardRef.current.armed = false;
            if (screenRef.current === "lobby") cleanRoomParamFromUrl();
            armExitGuard();
            if (exitBackHandlerRef.current) exitBackHandlerRef.current();
          };
          window.addEventListener("popstate", onPopState);
          return () => window.removeEventListener("popstate", onPopState);
        }, []);

        // Deslize lateral no celular, convivendo com a rolagem interna:
        // só troca de página com gesto claramente horizontal, fora de
        // campo de texto, modal e lista que rola para o lado.
        function carouselTouchStart(e) {
          const t = e.touches && e.touches[0];
          carouselTouchRef.current = t ? { x: t.clientX, y: t.clientY, target: e.target } : null;
        }
        function carouselTouchEnd(e) {
          const start = carouselTouchRef.current;
          carouselTouchRef.current = null;
          const current = carouselIndexOf();
          if (!start || current === null) return;
          if (modeSheetOpen || howToOpen || accountSheetOpen || xpHelpOpen || selectedTheme || selectedChallenge || levelUpPopup || confirmDialog) return;
          const t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          const dx = t.clientX - start.x;
          const dy = t.clientY - start.y;
          if (Math.abs(dx) < 64 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
          let node = start.target;
          while (node && node !== document.body) {
            const tag = node.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
            if (node.scrollWidth > node.clientWidth + 8) {
              const ox = window.getComputedStyle(node).overflowX;
              if (ox === "auto" || ox === "scroll") return;
            }
            node = node.parentElement;
          }
          goCarouselPage(current + (dx < 0 ? 1 : -1));
        }

        // Campo de busca de tema: nome, categoria ou número (sem acento)
        function renderThemeSearch(value, setValue, selectedKey, clearSelected, inputId) {
          return (
            <div className="relative mb-4">
              <label htmlFor={inputId} className="sr-only">Pesquisar quiz por nome, categoria ou número</label>
              <input id={inputId} type="search" value={value} autoComplete="off"
                onChange={(e) => {
                  const next = e.target.value;
                  setValue(next);
                  if (selectedKey && QUIZZES[selectedKey] && !themeMatchesSearch(selectedKey, QUIZZES[selectedKey], next)) clearSelected();
                }}
                placeholder="Pesquisar por nome, categoria ou nº (ex.: história, música, 23)"
                className="input-ghost w-full rounded-xl py-3.5 pl-4 pr-14 text-base text-white placeholder:text-white/40" />
              {value && (
                <button type="button" aria-label="Limpar busca" onClick={() => setValue("")}
                  className="absolute right-1 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-base font-extrabold text-white/80 transition hover:bg-white/10 active:scale-[.97]">✕</button>
              )}
            </div>
          );
        }

        // Seletor de tema dos modos locais: filtro por idade + busca, temas
        // agrupados por categoria e botão abaixo do selecionado
        function renderThemePicker(onStart, startLabel, showRecord) {
          const visibleEntries = Object.entries(QUIZZES).filter(([key, q]) =>
            (localAgeFilter === "todos" ? true : localAgeFilter === "geral" ? !q.age : q.age === localAgeFilter)
            && themeMatchesSearch(key, q, localSearch));
          const groups = groupThemesByCategory(visibleEntries);
          return (
            <div>
              <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filtrar temas por idade">
                {[
                  { id: "todos", label: "Todos" },
                  { id: "8-12", label: "8 a 12 anos" },
                  { id: "10-14", label: "10 a 14 anos" },
                  { id: "geral", label: "Geral" },
                ].map((f) => {
                  const count = Object.values(QUIZZES).filter((q) => f.id === "todos" ? true : f.id === "geral" ? !q.age : q.age === f.id).length;
                  return (
                    <button key={f.id} type="button" aria-pressed={localAgeFilter === f.id}
                      onClick={() => {
                        setLocalAgeFilter(f.id);
                        if (localSelected) {
                          const selAge = QUIZZES[localSelected]?.age || "geral";
                          if (f.id !== "todos" && f.id !== selAge) setLocalSelected(null);
                        }
                      }}
                      className={`qv-chip ${localAgeFilter === f.id ? "qv-chip-on" : ""}`}>
                      {f.label} <span className="opacity-75 font-normal">({count})</span>
                    </button>
                  );
                })}
              </div>
              {renderThemeSearch(localSearch, setLocalSearch, localSelected, () => setLocalSelected(null), "busca-tema-treino")}
              {groups.length === 0 && (
                <div className="qv-empty">
                  <p className="qv-headline-sm">Nenhum quiz encontrado</p>
                  <p className="mt-1 text-sm text-white/60">Confira o nome, a categoria ou o número — ou limpe a busca para ver todos os temas.</p>
                  <button type="button" onClick={() => { setLocalSearch(""); setLocalAgeFilter("todos"); }}
                    className="qv-btn qv-btn-secondary qv-btn-sm mt-4">Limpar busca e filtro</button>
                </div>
              )}
              {groups.map((group) => (
                <section key={group.label} className="mt-6 first:mt-0" aria-label={`Categoria ${group.label}`}>
                  <h3 className="mb-3 flex flex-wrap items-baseline gap-x-2 text-lg font-extrabold text-[#fdf3e3]">
                    {group.label}
                    <span className="text-sm font-semibold text-white/50">{group.items.length} {group.items.length === 1 ? "quiz" : "quizzes"}</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.items.map(([key, q]) => {
                  const totalQ = normalizeQuizData(q).questions.length;
                  const best = showRecord ? soloRecordOf(key) : 0;
                  const cover = themeCover(key);
                  const selected = localSelected === key;
                  return (
                    <React.Fragment key={key}>
                      <button type="button" onClick={() => setLocalSelected(key)} aria-pressed={selected}
                        className={`group relative overflow-hidden rounded-2xl border text-left transition active:scale-[.99] ${selected ? "border-[#f2c078]/80 ring-2 ring-[#f2c078]/50 shadow-2xl" : "border-white/10 ring-1 ring-white/5 hover:border-white/30"}`}>
                        <span className={`absolute inset-0 bg-gradient-to-br ${cover.gradient}`} aria-hidden="true" />
                        <img src={cover.img} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-300 group-hover:scale-105" />
                        <span className="absolute inset-0 bg-gradient-to-r from-[#050814]/95 via-[#050814]/70 to-[#050814]/25" aria-hidden="true" />
                        <span className="relative flex min-h-[104px] flex-col justify-end p-4">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="qv-badge bg-black/55 text-[#f2c078] ring-1 ring-white/25">{themeNumberLabel(key)}</span>
                            <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-extrabold ${!q.age ? "bg-red-600 text-white" : q.age === "8-12" ? "bg-emerald-500 text-white" : "bg-amber-400 text-black"}`}>{!q.age ? "Geral" : q.age === "8-12" ? "8 a 12 anos" : "10 a 14 anos"}</span>
                            {selected && <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#f2c078]">Selecionado</span>}
                          </span>
                          <span className="mt-1.5 block text-lg font-extrabold leading-snug drop-shadow">{q.name.replace(/\s*\((8 a 12|10 a 14) anos\)\s*$/, "")}</span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[13px] font-medium text-white/75">
                            <span>{totalQ} perguntas</span>
                            {showRecord && (best > 0
                              ? <span className="qv-record">Recorde: {best} pts</span>
                              : <span className="text-white/50">Sem recorde ainda</span>)}
                          </span>
                        </span>
                      </button>
                      {selected && (
                        <Button onClick={() => onStart(key)} className="text-lg sm:col-span-2">{startLabel}: {q.name}</Button>
                      )}
                    </React.Fragment>
                  );
                })}
                  </div>
                </section>
              ))}
              {groups.length > 0 && !localSelected && <p className="mt-3 text-center text-sm text-white/60">Toque em um tema para selecionar — o botão de começar aparece logo abaixo dele.</p>}
            </div>
          );
        }

        // Escolha de categoria da Maratona: mostra o tamanho do bolo de cada faixa
        function renderMarathonCategoryPicker() {
          return (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {MARATHON_CATEGORIES.map((cat) => {
                const pool = marathonPool(cat.id);
                const selected = marathonCategory === cat.id;
                return (
                  <React.Fragment key={cat.id}>
                    <button type="button" aria-pressed={selected} onClick={() => setMarathonCategory(cat.id)}
                      className={`qv-panel relative overflow-hidden p-5 text-left transition active:scale-[.99] ${selected ? "border-[#f2c078]/80 ring-2 ring-[#f2c078]/40" : "hover:border-white/30"}`}>
                      <span className="text-2xl" aria-hidden="true">{cat.emoji}</span>
                      <span className="mt-2 block text-xl font-extrabold text-[#fdf3e3]">{cat.label}</span>
                      <span className="qv-num mt-1 block text-sm font-semibold text-[#f2c078]">{pool.themes} jogos • {pool.questions.length.toLocaleString("pt-BR")} perguntas</span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-white/65">{cat.desc}</span>
                      {selected && <span className="mt-3 block text-[11px] font-extrabold uppercase tracking-widest text-[#f2c078]">Categoria selecionada</span>}
                    </button>
                    {selected && (
                      <Button onClick={() => startMarathon(cat.id)} className="text-lg md:col-span-3">Começar a Maratona {cat.label}</Button>
                    )}
                  </React.Fragment>
                );
              })}
              <p className="mt-1 text-center text-sm text-white/60 md:col-span-3">As perguntas são sorteadas de todos os jogos da categoria, sem repetir na mesma partida enquanto houver pergunta nova no bolo.</p>
            </div>
          );
        }

        // Tabuleiro da Maratona: 20 casas compactas, sem rolagem excessiva
        function renderMarathonBoard() {
          if (!local || local.kind !== "marathon") return null;
          return (
            <div className="mb-4">
              <div className="grid grid-cols-5 gap-1.5" aria-label="Tabuleiro de 20 casas">
                {Array.from({ length: 20 }, (_, i) => i + 1).map((casa) => {
                  const here = local.players.map((pl, idx) => ({ pl, idx })).filter(({ pl }) => pl.pos === casa);
                  const isGoal = casa === 20;
                  return (
                    <div key={casa} className={`qv-board-cell ${isGoal ? "qv-board-goal" : ""}`}>
                      <div className={`qv-num text-[11px] font-bold ${isGoal ? "text-[#f2c078]" : "text-white/50"}`}>{isGoal ? "Meta 20" : casa}</div>
                      <div className="flex flex-wrap justify-center gap-0.5 mt-0.5">
                        {here.map(({ pl, idx }) => (
                          <span key={idx} title={pl.name} className={`w-5 h-5 rounded-full ${pl.color} text-white text-[10px] font-extrabold grid place-items-center border border-white/40`}>{pl.name.slice(0, 1).toUpperCase()}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <ul className="mt-3 space-y-1.5">
                {local.players.slice().sort((a, b) => b.pos - a.pos || b.points - a.points).map((pl, i) => (
                  <li key={pl.name + i} className="qv-rank-row text-sm">
                    <span className="font-medium inline-flex items-center gap-2">
                      <span className={`w-5 h-5 rounded-full ${pl.color} text-white text-[10px] font-extrabold grid place-items-center`}>{pl.name.slice(0, 1).toUpperCase()}</span>
                      {pl.name}{local.phase !== "end" && local.players[local.turn] === pl ? <span className="text-[#f2c078] text-xs font-bold">• vez dele(a)</span> : null}
                    </span>
                    <span className="qv-num text-white/70">casa {pl.pos}/20 • {pl.correctCount} acertos • {pl.points} pts</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        // Pergunta + feedback dos modos locais (avança só no botão, no ritmo de quem joga)
        function renderLocalQuestion() {
          const q = local.questions[local.index];
          if (!q) return null;
          const totalLocal = local.questions.length;
          const isMarathon = local.kind === "marathon";
          const turnName = isMarathon ? local.players[local.turn].name : null;
          const nextLabel = isMarathon
            ? (local.players[local.turn].pos >= 20 ? "Ver o resultado" : `Passar para ${local.players[(local.turn + 1) % local.players.length].name}`)
            : (local.index + 1 >= totalLocal ? "Ver meu resultado" : "Próxima pergunta");
          return (
            <div>
              <div className="mb-4 flex justify-end">
                <button type="button" onClick={abandonLocal} className="qv-btn qv-btn-tertiary shrink-0 text-rose-200">
                  Abandonar jogo
                </button>
              </div>
              {isMarathon && (
                <div className="qv-ed-row mb-6 border-b border-white/10 py-4">
                  <p className="qv-ed-eyebrow">Passa e joga</p>
                  <span className="qv-headline-sm mt-2 block">Vez de {turnName}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-white/70">Passe o aparelho para {turnName} responder. {local.seconds ? "Acerto = avança 2 casas (3 se responder em até 5 segundos)." : "Sem tempo: responda com calma — acerto vale 750 pts (+ bônus de sequência) e avança 2 casas."}</span>
                </div>
              )}
              {isMarathon && renderMarathonBoard()}
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-[13px] font-extrabold uppercase tracking-[.18em] text-white/70">{isMarathon ? <>{local.title}{q.themeName && <span className="normal-case tracking-normal text-white/60"> • tema: {q.themeName}</span>}</> : `Pergunta ${local.index + 1} de ${totalLocal}`}</span>
                {!isMarathon && <span className="qv-num text-sm font-semibold text-white/75">{local.correctCount} acertos • <strong style={{ color: "var(--qv-warm)" }}>{local.points} pts</strong>{local.streak >= 2 ? ` • sequência x${local.streak}` : ""}</span>}
              </div>
              {local.seconds ? (
                <div className="mb-6">
                  <div className="qv-timer" role="timer" aria-label={`Tempo restante: ${localTimeLeft} segundos`}>
                    <div className={`qv-timer-fill ${localTimeLeft <= 5 ? "qv-timer-low" : ""}`} style={{ width: `${(localTimeLeft / local.seconds) * 100}%` }} />
                  </div>
                  <p className={`qv-num mt-2 text-right text-sm font-bold ${localTimeLeft <= 5 ? "text-amber-300" : "text-white/60"}`}>{localTimeLeft}s</p>
                </div>
              ) : (
                <div className="mb-6"><span className="qv-badge border border-cyan-300/40 text-cyan-100">Sem tempo — responda com calma</span></div>
              )}
              <h2 className="qv-question mb-6">{q.q}</h2>
              {q.imageUrl && <img src={q.imageUrl} alt="Imagem da pergunta" className="mb-6 max-h-64 w-auto mx-auto rounded-xl border border-white/10" />}
              <div className="qv-alts grid grid-cols-1 md:grid-cols-2 gap-x-8">
                {q.a.map((alt, i) => {
                  const isPicked = local.picked === i;
                  const isCorrect = local.picked !== null && i === q.c;
                  const shape = SHAPES[i % SHAPES.length];
                  const state = local.picked === null ? ""
                    : isCorrect ? "qv-alt-correct"
                    : isPicked ? "qv-alt-wrong" : "qv-alt-dim";
                  const motion = isCorrect ? "pop-anim" : isPicked && !isCorrect ? "shake-anim" : "";
                  return (
                    <button key={i} type="button" disabled={local.picked !== null} onClick={() => answerLocal(i)} aria-label={`${shape.label}: ${alt}`}
                      className={`qv-alt ${state} ${motion}`}>
                      <div className="flex items-center gap-3">
                        <span className={`shrink-0 w-10 h-10 grid place-items-center rounded-md text-xl font-bold text-white ${shape.chip}`}>{shape.icon}</span>
                        <span className="flex-1">{alt}</span>
                        {local.picked !== null && (isCorrect || isPicked) && <span className={`shrink-0 text-sm font-extrabold ${isCorrect ? "text-emerald-300" : "text-rose-300"}`}>{isCorrect ? "✓ Certa" : "✕ Sua resposta"}</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
              {local.picked !== null && (
                <div role="status" className={`qv-feedback mt-8 ${local.picked === q.c ? "qv-feedback-ok" : "qv-feedback-bad"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="qv-headline-sm">
                      {local.picked === -1 ? "O tempo acabou" : local.picked === q.c ? `✓ ${isMarathon ? turnName + " acertou!" : "Você acertou!"}` : `✕ ${isMarathon ? "Não foi dessa vez, " + turnName + "." : "Não foi dessa vez."}`}
                    </span>
                    <span className={`qv-num text-2xl font-extrabold ${local.gain > 0 ? "text-emerald-300" : "text-white/60"}`}>{local.gain > 0 ? `+${local.gain} pts` : "+0 pts"}</span>
                  </div>
                  {isMarathon && local.advance > 0 && <p className="mt-2 font-semibold text-[#f2c078]">{turnName} avança {local.advance} casas e chega à casa {local.players[local.turn].pos} de 20.</p>}
                  <p className="mt-2 leading-relaxed text-white/85">
                    Resposta certa: <strong className="text-emerald-300">{SHAPES[q.c]?.icon} {q.a[q.c]}</strong>
                    {local.picked >= 0 && local.picked !== q.c && <> — foi marcado <span className="text-rose-200">{SHAPES[local.picked]?.icon} {q.a[local.picked]}</span>.</>}
                  </p>
                  {q.why && <p className="mt-3 leading-relaxed text-white/75">{q.why}</p>}
                  <p className="mt-3 text-sm text-white/60">Leia com calma — só avança quando tocar no botão.</p>
                  <Button onClick={nextLocal} className="mt-6">{nextLabel}</Button>
                </div>
              )}
            </div>
          );
        }

        // Seletor de tema da sala (Arena normal e sala TV usam o mesmo).
        // Na tela da TV sem administrador, a lista de 72 temas vira uma
        // grade compacta que cabe inteira na altura, sem rolagem; o
        // botão de começar fica fixo no rodapé do cartão.
        function renderArenaThemePicker() {
          if (tvHost && isHost) {
            const visibleEntries = Object.entries(QUIZZES).filter(([key, q]) =>
              (ageFilter === "todos" ? true : ageFilter === "geral" ? !q.age : q.age === ageFilter)
              && themeMatchesSearch(key, q, arenaSearch));
            const selected = selectedQuizKey ? QUIZZES[selectedQuizKey] : null;
            return (
              <div className="mt-4 flex min-h-0 flex-1 flex-col">
                <div className="qv-tv-picker-head flex flex-wrap items-center gap-2">
                  <p className="qv-ed-eyebrow">Modo TV • você administra</p>
                  <h3 className="text-xl font-extrabold text-[#fdf3e3]">Escolha o tema na TV</h3>
                  <span className="flex-1" />
                  {[
                    { id: "todos", label: "Todos" },
                    { id: "8-12", label: "8 a 12 anos" },
                    { id: "10-14", label: "10 a 14 anos" },
                    { id: "geral", label: "Geral" },
                  ].map((f) => (
                    <button key={f.id} type="button" aria-pressed={ageFilter === f.id}
                      onClick={() => {
                        setAgeFilter(f.id);
                        if (selectedQuizKey) {
                          const selAge = QUIZZES[selectedQuizKey]?.age || "geral";
                          if (f.id !== "todos" && f.id !== selAge) setSelectedQuizKey(null);
                        }
                      }}
                      className={`qv-chip qv-btn-sm ${ageFilter === f.id ? "qv-chip-on" : ""}`}>{f.label}</button>
                  ))}
                </div>
                <div className="qv-tv-search mt-3 shrink-0">{renderThemeSearch(arenaSearch, setArenaSearch, selectedQuizKey, () => setSelectedQuizKey(null), "busca-tema-tv")}</div>
                {visibleEntries.length === 0 ? (
                  <div className="qv-empty flex-1">
                    <p className="qv-headline-sm">Nenhum quiz encontrado</p>
                    <p className="mt-1 text-sm text-white/60">Confira o nome, a categoria ou o número — ou limpe a busca para ver todos os temas.</p>
                    <button type="button" onClick={() => { setArenaSearch(""); setAgeFilter("todos"); }}
                      className="qv-btn qv-btn-secondary qv-btn-sm mt-4">Limpar busca e filtro</button>
                  </div>
                ) : (
                  <div className="qv-tv-themes" role="group" aria-label="Temas do quiz">
                    {visibleEntries.map(([key, q]) => (
                      <button key={key} type="button" onClick={() => setSelectedQuizKey(key)}
                        aria-pressed={selectedQuizKey === key} title={q.name}
                        className={`qv-tv-theme ${selectedQuizKey === key ? "qv-tv-theme-on" : ""}`}>
                        <span className="qv-badge shrink-0 bg-black/40 text-[#f2c078] ring-1 ring-white/20">{themeNumberLabel(key)}</span>
                        <span className="qv-tv-theme-name font-semibold">{q.name}</span>
                        {q.age && <span className="shrink-0 text-xs font-bold text-[#f2c078]">{q.age === "8-12" ? "8–12" : "10–14"}</span>}
                      </button>
                    ))}
                  </div>
                )}
                <div className="mt-3 shrink-0">
                  {selected ? (visiblePlayers.length === 0 ? (
                    <p className="qv-alert qv-alert-info text-sm">Esperando pelo menos um jogador entrar pelo celular para começar — mostre o código ou o QR code da TV.</p>
                  ) : (
                    <Button onClick={startGameHost} className="text-lg">Começar na TV: {selected.name}</Button>
                  )) : (
                    <p className="text-center text-sm text-white/60">Toque em um tema para selecionar — o botão de começar aparece aqui embaixo.</p>
                  )}
                </div>
              </div>
            );
          }
          return isHost ? (
            <div className="mt-6">
              <p className="qv-ed-eyebrow">{tvRoom ? "Modo TV • você administra" : "Anfitrião"}</p>
              <h3 className="qv-headline-sm mt-2 mb-4">{tvAdmin ? "Escolha o tema pelo celular" : tvHost ? "Escolha o tema na TV" : "Escolha o tema do quiz"}</h3>
              <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filtrar temas por idade">
                {[
                  { id: "todos", label: "Todos" },
                  { id: "8-12", label: "8 a 12 anos" },
                  { id: "10-14", label: "10 a 14 anos" },
                  { id: "geral", label: "Geral" },
                ].map((f) => {
                  const count = Object.values(QUIZZES).filter((q) => f.id === "todos" ? true : f.id === "geral" ? !q.age : q.age === f.id).length;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={ageFilter === f.id}
                      onClick={() => {
                        setAgeFilter(f.id);
                        if (selectedQuizKey) {
                          const selAge = QUIZZES[selectedQuizKey]?.age || "geral";
                          if (f.id !== "todos" && f.id !== selAge) setSelectedQuizKey(null);
                        }
                      }}
                      className={`qv-chip ${ageFilter === f.id ? "qv-chip-on" : ""}`}
                    >
                      {f.label} <span className="opacity-75 font-normal">({count})</span>
                    </button>
                  );
                })}
              </div>
              {renderThemeSearch(arenaSearch, setArenaSearch, selectedQuizKey, () => setSelectedQuizKey(null), "busca-tema-arena")}
              {(() => {
                const visibleEntries = Object.entries(QUIZZES).filter(([key, q]) =>
                  (ageFilter === "todos" ? true : ageFilter === "geral" ? !q.age : q.age === ageFilter)
                  && themeMatchesSearch(key, q, arenaSearch));
                const groups = groupThemesByCategory(visibleEntries);
                if (groups.length === 0) return (
                  <div className="qv-empty mb-4">
                    <p className="qv-headline-sm">Nenhum quiz encontrado</p>
                    <p className="mt-1 text-sm text-white/60">Confira o nome, a categoria ou o número — ou limpe a busca para ver todos os temas.</p>
                    <button type="button" onClick={() => { setArenaSearch(""); setAgeFilter("todos"); }}
                      className="qv-btn qv-btn-secondary qv-btn-sm mt-4">Limpar busca e filtro</button>
                  </div>
                );
                return groups.map((group) => (
                  <section key={group.label} className="mb-5" aria-label={`Categoria ${group.label}`}>
                    <h4 className="mb-2 flex flex-wrap items-baseline gap-x-2 font-extrabold text-[#fdf3e3]">
                      {group.label}
                      <span className="text-sm font-semibold text-white/50">{group.items.length} {group.items.length === 1 ? "quiz" : "quizzes"}</span>
                    </h4>
                    <div className="border-b border-white/10">
                {group.items.map(([key, q]) => {
                  const totalQ = normalizeQuizData(q).questions.length;
                  const best = userBest[key] ?? 0;
                  return (
                    <React.Fragment key={key}>
                    <button
                      onClick={() => setSelectedQuizKey(key)}
                      className={`qv-theme-row ${selectedQuizKey === key ? "qv-theme-row-on" : ""}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-semibold text-[#fdf3e3]"><span className="qv-badge mr-2 bg-black/40 text-[#f2c078] ring-1 ring-white/20 align-middle">{themeNumberLabel(key)}</span>{q.name}{q.age && <span className="qv-badge ml-2 align-middle border border-[#f2c078]/40 text-[#f2c078]">{q.age === "8-12" ? "8 a 12 anos" : "10 a 14 anos"}</span>}</div>
                        <div className="text-xs opacity-75 flex items-center gap-3">
                          {user ? (
                            <span className="inline-flex items-center gap-1">
                              <span className="qv-record font-semibold">{best} pts</span>
                              <span>melhor</span>
                            </span>
                          ) : null}
                          <span>{totalQ} questões</span>
                        </div>
                      </div>
                    </button>
                    {selectedQuizKey === key && (tvRoom && visiblePlayers.length === 0 ? (
                      <p className="qv-alert qv-alert-info my-3 text-sm">Esperando pelo menos um jogador entrar pelo celular para começar — mostre o código ou o QR code da TV.</p>
                    ) : (
                      <Button onClick={startGameHost} className="my-3 text-lg">{tvAdmin ? "Começar a partida: " : tvRoom ? "Começar na TV: " : "Começar o jogo: "}{q.name}</Button>
                    ))}
                    </React.Fragment>
                  );
                })}
                    </div>
                  </section>
                ));
              })()}
              {!selectedQuizKey && (
                <p className="text-center text-sm text-white/60">Toque em um tema para selecionar — o botão de começar aparece logo abaixo dele.</p>
              )}
            </div>
          ) : (
            <div className="qv-empty mt-6"><p className="qv-headline-sm">Aguardando o anfitrião</p><p className="mt-2 text-white/65">Quando ele escolher o tema e começar, a partida abre aqui para todo mundo.</p></div>
          );
        }

        // 📺 Painel lateral permanente da TV: cachorros Horizonte
        // Calmo, código enorme e QR para entrar pelo celular a
        // qualquer momento, inclusive com a partida começada.
        function renderTvPanel() {
          return (
            <aside className="qv-tv-panel rounded-3xl border border-white/10 bg-[#0b1020]/90 text-center" aria-label="Entrar na sala TV pelo celular">
              <img src="assets/hero-horizonte.svg" alt="Os dois cachorros mascotes na colina, identidade Horizonte Calmo" className="qv-tv-panel-art" />
              <div className="qv-tv-panel-body">
                <p className="qv-ed-eyebrow justify-center">Entre pelo celular</p>
                <button type="button" onClick={copyCode} aria-label="Copiar código da sala TV" className="relative cursor-pointer active:scale-[.99]">
                  <span className="qv-tv-code block font-mono font-extrabold tracking-[0.18em] text-[#fdf3e3]">{room || gameCode}</span>
                  {copied && (<span className="absolute -top-3 right-0 rounded-full bg-emerald-500 px-2 py-1 text-xs text-white shadow">Copiado!</span>)}
                </button>
                <div className="qv-tv-qr"><QrCode text={roomLink(room || gameCode)} size={190} /></div>
                <p className="qv-tv-panel-note text-white/70">Aponte a câmera para o QR code ou digite o código no QuizVerso. Dá para entrar mesmo com a partida começada.</p>
                <button type="button" onClick={shareRoomInvite} className="qv-btn qv-btn-secondary qv-btn-sm">Convidar para a sala</button>
              </div>
            </aside>
          );
        }

        const localBackButton = (
          <button type="button" onClick={exitLocal} className="qv-btn qv-btn-secondary qv-btn-sm shrink-0">
            ← Início
          </button>
        );

        const tvClaimButton = tvClaimable ? (
          <div className="qv-alert qv-alert-info mt-5 text-left text-sm leading-relaxed">
            <span><strong>Administrar pelo celular:</strong> você joga normalmente e controla começar, revelar e a próxima pergunta daqui, sem ninguém levantar do sofá.</span>
            <button type="button" onClick={claimTvAdmin} className="qv-btn qv-btn-primary qv-btn-sm mt-3">Administrar pelo celular</button>
          </div>
        ) : null;

        const quitButton = isHost && screen === "game" ? (
          <button type="button" onClick={quitMatchHost} className="qv-btn qv-btn-tertiary shrink-0 text-amber-200">
            Desistir da partida
          </button>
        ) : null;

        const leaveButton = (
          <button type="button" onClick={leaveRoom} className="qv-btn qv-btn-tertiary shrink-0 text-rose-200">
            Sair da sala
          </button>
        );

        // 🎠 Página atual do carrossel (null fora dele) e troca por
        // tecla de seta no computador, sem brigar com campo de texto
        // nem com modal aberto.
        const carouselIndex = carouselIndexOf();
        useEffect(() => {
          if (carouselIndex === null) return;
          const onKey = (e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            const tag = e.target && e.target.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;
            if (modeSheetOpen || howToOpen || accountSheetOpen || xpHelpOpen || selectedTheme || selectedChallenge || levelUpPopup || confirmDialog) return;
            goCarouselPage(carouselIndex + (e.key === "ArrowRight" ? 1 : -1));
          };
          window.addEventListener("keydown", onKey);
          return () => window.removeEventListener("keydown", onKey);
        });
        const carouselPages = [
          { label: "Início", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true"><path d="M3.5 18.5c3-4.5 6-6.5 8.5-6.5s5.5 2 8.5 6.5M5 8.5l3.5-2 3 2.5 3.5-3 3.5 2" /><circle cx="8.5" cy="6.5" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="5.5" r="1" fill="currentColor" stroke="none" /><circle cx="18.5" cy="8.5" r="1" fill="currentColor" stroke="none" /></svg>) },
          { label: "Jogar", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true"><path d="M4 4l11 11M20 4L9 15M14 14l3 3M7 14l-3 3M17.5 13.5L20 16M6.5 13.5L4 16" /></svg>) },
          { label: "Maratona", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true"><path d="M5 21V4m0 1h11l-2.5 3.5L16 12H5" /></svg>) },
          ...(challengesAreMainTab ? [{ label: "Desafios", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4" /></svg>) }] : []),
          { label: "Perfil", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true"><circle cx="12" cy="8" r="3.6" /><path d="M5 20c1.4-3.2 4-4.8 7-4.8s5.6 1.6 7 4.8" /></svg>) },
        ];
        // Desenho inacabado na borda: colina e constelação em traço
        // tracejado, só do lado em que existe outra página. Indica
        // "há mais" sem mostrar respiro da página vizinha.
        const edgeSketch = (side) => (
          <div key={side} className={`qv-edge-sketch ${side === "left" ? "qv-edge-left" : "qv-edge-right"}`} aria-hidden="true">
            <svg viewBox="0 0 40 220" fill="none" className="h-full w-full">
              <polyline points="4,196 14,168 22,182 32,150 40,162" stroke="rgba(242,192,120,.55)" strokeWidth="1.4" strokeDasharray="4 5" strokeLinecap="round" />
              <polyline points="2,60 12,44 22,54 34,36" stroke="rgba(165,243,252,.45)" strokeWidth="1.1" strokeDasharray="3 5" strokeLinecap="round" />
              <circle cx="12" cy="44" r="1.8" fill="rgba(255,255,255,.7)" />
              <circle cx="34" cy="36" r="1.8" fill="rgba(255,255,255,.7)" />
              <circle cx="22" cy="96" r="1.5" fill="rgba(255,255,255,.55)" />
            </svg>
          </div>
        );

        // 🏳️ Abandonar jogo (multiplayer em andamento): jogador comum sai da
        // sala e a partida continua para os outros; anfitrião fecha a sala
        // (diferente de "Desistir da partida", que volta todos à espera).
        const abandonButton = (
          <button type="button" onClick={leaveRoom} className="qv-btn qv-btn-tertiary shrink-0 text-rose-200">
            Abandonar jogo
          </button>
        );

        // 🧭 Cabeçalhos padronizados (especificação de UX/UI):
        // Modelo B nas abas principais, Modelo C nas telas secundárias.
        // O Modelo A é o topo da Home, na própria página inicial.
        const navIndex = navIndexOf();
        const headerLevel = levelInfo(profile.xp, profile.levelFloor).level;
        const mainTabHeader = (title, withHelp) => (
          <header className="qv-main-header sticky top-0 z-30 border-b border-white/10 bg-[#050814]/90 backdrop-blur">
            <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-2.5">
                <button type="button" onClick={() => goCarouselPage(0)} aria-label="Voltar para o Início"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full transition hover:bg-white/10 active:scale-[.97]">
                  <img src="assets/emblema-quizverso.svg" alt="" className="h-9 w-9" />
                </button>
                <span className="truncate text-base font-extrabold text-[#fdf3e3]">{title}</span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {withHelp && (
                  <button type="button" onClick={() => setXpHelpOpen(true)} aria-label="Como funciona o XP"
                    className="grid h-12 w-12 place-items-center rounded-full text-base font-extrabold text-white/75 transition hover:bg-white/10 active:scale-[.97]">?</button>
                )}
                <button type="button" onClick={() => goCarouselPage(profileCarouselIndex)} aria-label={`Seu nível ${headerLevel} — abrir o Perfil`}
                  className="qv-xp-badge min-h-[48px] px-3">Nv. {headerLevel}</button>
              </div>
            </div>
          </header>
        );
        const secondaryHeader = (title, onBack) => (
          <header className="qv-main-header sticky top-0 z-30 border-b border-white/10 bg-[#050814]/90 backdrop-blur">
            <div className="relative mx-auto flex h-14 w-full max-w-6xl items-center px-4 sm:px-6 lg:px-8">
              <button type="button" onClick={onBack}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-bold text-white/90 transition hover:bg-white/10 active:scale-[.98]">← Voltar</button>
              <span className="pointer-events-none absolute inset-x-24 truncate text-center text-base font-extrabold text-[#fdf3e3]">{title}</span>
            </div>
          </header>
        );

        return (
          <div className={isCatalog ? `relative min-h-[100svh] w-full bg-[#050814] ${navIndex !== null ? "qv-carousel-active" : ""} ${isChallengesCatalog ? "qv-page-desafios" : "qv-scaled"} ${carouselIndex !== null ? "qv-page-" + carouselIndex : ""}` : tvHost ? "qv-tv-root p-2 md:p-3" : "min-h-[100svh] p-4 md:p-6 flex items-center justify-center"}
            onTouchStart={carouselIndex !== null ? carouselTouchStart : undefined}
            onTouchEnd={carouselIndex !== null ? carouselTouchEnd : undefined}>
             {!isCatalog && <BackdropFX />}
            <div key={carouselIndex === null ? "app" : "pagina-" + carouselIndex}
              className={`${isCatalog ? "w-full" : tvHost ? "qv-tv-shell w-full max-w-none" : tvGuest ? "mx-auto w-full max-w-xl" : "w-full max-w-5xl"} ${carouselIndex !== null && slideDir !== 0 ? (slideDir > 0 ? "qv-slide-from-right" : "qv-slide-from-left") : ""}`}>
              {/* Header das telas fora das abas: Desafios com Modelo C
                  sobre a vitrine; partida/sala só com identidade, sem
                  Sair da conta solto (logout mora no menu da Home). */}
              {isChallengesCatalog && (
                <div className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/70 via-black/35 to-transparent px-4 pb-8 pt-2 text-white sm:px-6 lg:px-8">
                  <div className="relative mx-auto flex h-14 w-full max-w-6xl items-center justify-between">
                    {challengesAreMainTab && secondaryStackRef.current.length === 0 ? (
                      <>
                        <button type="button" onClick={() => goCarouselPage(0)} aria-label="Voltar para o Início"
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-full transition hover:bg-white/15 active:scale-[.97]">
                          <img src="assets/emblema-quizverso.svg" alt="" className="h-9 w-9" />
                        </button>
                        <span className="pointer-events-none absolute inset-x-24 truncate text-center text-base font-extrabold text-[#fdf3e3]">Desafios</span>
                        <button type="button" onClick={() => goCarouselPage(profileCarouselIndex)} aria-label={`Seu nível ${headerLevel} — abrir o Perfil`}
                          className="qv-xp-badge min-h-[48px] shrink-0 px-3">Nv. {headerLevel}</button>
                      </>
                    ) : (
                      <>
                        <button type="button" onClick={goBackSecondary}
                          className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-bold text-white transition hover:bg-white/15 active:scale-[.98]">← Voltar</button>
                        <span className="pointer-events-none absolute inset-x-24 truncate text-center text-base font-extrabold text-[#fdf3e3]">Desafios</span>
                        <span className="w-12 shrink-0" aria-hidden="true" />
                      </>
                    )}
                  </div>
                </div>
              )}
              {screen !== "lobby" && screen !== "profile" && screen !== "news" && screen !== "modes" && !isModePage && !isChallengesCatalog && (
                <div className={`flex items-center justify-between text-white/80 ${tvHost ? "mb-2 shrink-0" : "mb-4"}`}>
                  <div className="flex items-center gap-3 text-xs">{screen === "solo" ? "Solo" : screen === "marathon" ? "Maratona" : screen === "challenges" ? "Desafios" : <>{tvRoom ? "Modo TV • Sala: " : "Sala: "}<span className="font-mono font-bold tracking-widest">{room || "—"}</span></>}</div>
                  {authReady && user ? (
                    <div className="flex items-center gap-2">
                      {user.photoURL && <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full" />}
                      <span className="text-xs max-w-[140px] truncate">{(user.displayName || "Você").trim().split(" ")[0]}</span>
                    </div>
                  ) : authReady ? (
                    <span className="text-xs text-white/50">Convidado</span>
                  ) : (
                    <span className="text-xs text-white/40">Verificando login…</span>
                  )}
                </div>
              )}

{restoring && screen === "lobby" && (
  <section className="qv-card w-full max-w-md mx-auto p-8 text-white text-center" aria-live="polite">
    <img src="assets/logo-quizverso.svg" alt="QuizVerso" className="mx-auto w-full max-w-xs" />
    <p className="qv-ed-eyebrow mt-6 justify-center">Reconectando</p>
    <p className="qv-headline-sm mt-3">Voltando à sua sala…</p>
    <p className="mt-1 text-sm text-white/45">Você volta para onde estava, sem perder os pontos.</p>
  </section>
)}

{roomClosed && screen !== "lobby" && (
  <div role="alert" className={`qv-alert ${tvHost ? "fixed left-1/2 top-3 z-50 w-[min(94vw,46rem)] -translate-x-1/2 shadow-2xl" : "mb-4"}`}>
    <span className="font-semibold">O anfitrião saiu e encerrou esta sala.</span>
    <button type="button" onClick={leaveRoom} className="qv-btn qv-btn-primary qv-btn-sm">Voltar ao início</button>
  </div>
)}

{hostGone && screen !== "lobby" && (
  <div role="alert" className={`qv-alert ${tvHost ? "fixed left-1/2 top-3 z-50 w-[min(94vw,46rem)] -translate-x-1/2 shadow-2xl" : "mb-4"}`}>
    <span className="font-semibold">O anfitrião desconectou. Aguardando ele voltar por alguns segundos… Se não voltar, você retorna ao início automaticamente.</span>
    <button type="button" onClick={() => leaveRoomDirect()} className="qv-btn qv-btn-primary qv-btn-sm">Sair agora</button>
  </div>
)}

{quitNotice && screen !== "lobby" && (
  <div role="alert" className={`qv-alert ${tvHost ? "fixed left-1/2 top-3 z-50 w-[min(94vw,46rem)] -translate-x-1/2 shadow-2xl" : "mb-4"}`}>
    <span className="font-semibold">O anfitrião desistiu e encerrou a partida. Vocês estão de volta à sala de espera.</span>
    <button type="button" onClick={() => setQuitNotice(false)} className="qv-btn qv-btn-primary qv-btn-sm">Entendi</button>
  </div>
)}

{profileNotice && (
  <div role="status" className={`qv-alert qv-alert-info mx-auto w-full max-w-3xl ${tvHost ? "fixed left-1/2 top-3 z-50 -translate-x-1/2 shadow-2xl" : "mb-4"}`}>
    <span className="font-semibold">{profileNotice}</span>
    <span className="flex flex-wrap gap-2">
      {profileShare && (
        <button type="button" onClick={() => profileShare.kind === "nivel" ? shareLevel(profileShare.level) : shareAchievement(profileShare.achievement)} className="qv-btn qv-btn-primary qv-btn-sm">Compartilhar</button>
      )}
      {screen !== "profile" && (
        <button type="button" onClick={() => { setProfileNotice(""); setProfileShare(null); openProfile(); }} className="qv-btn qv-btn-secondary qv-btn-sm">Ver jornada</button>
      )}
      <button type="button" onClick={() => { setProfileNotice(""); setProfileShare(null); }} aria-label="Fechar aviso" className="qv-close">✕</button>
    </span>
  </div>
)}

{screen === "profile" && (() => {
  const info = levelInfo(profile.xp, profile.levelFloor);
  const missions = missionDefs(profile);
  const achievements = achievementDefs(profile, recordThemesCount());
  const unlockedCount = achievements.filter((a) => a.done || profile.achievements[a.id]).length;
  const playedCount = Object.keys(profile.playedThemes).length;
  const today = profileDayKey();
  const streakText = profile.lastPlayedDay === today
    ? profile.streakDays + (profile.streakDays === 1 ? " dia de jogo" : " dias seguidos de jogo")
    : profile.lastPlayedDay === profileShiftDay(today, -1)
      ? profile.streakDays + " dias seguidos — hoje é um bom dia para continuar, sem obrigação"
      : profile.bestStreakDays > 0
        ? "melhor sequência: " + profile.bestStreakDays + " dias — volte quando quiser, nada se perde"
        : "jogue a primeira partida para começar";
  const renderMission = (m) => {
    const claimed = !!profile.claimed[m.claimId];
    const ready = !claimed && m.progress >= m.goal;
    const pct = Math.min(100, Math.round((Math.min(m.progress, m.goal) / m.goal) * 100));
    return (
      <div key={m.claimId} className="qv-row">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-[#fdf3e3]">{m.title}</h3>
            <p className="mt-0.5 text-sm text-white/65">{m.desc}</p>
          </div>
          <span className="qv-xp-badge">+{m.xp} XP</span>
        </div>
        <div className="qv-progress mt-3" aria-hidden="true">
          <div className="qv-progress-fill" style={{ width: pct + "%" }} />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="qv-num font-bold text-white/70">{Math.min(m.progress, m.goal)} de {m.goal}</span>
          {claimed
            ? <span className="font-extrabold text-emerald-300">✓ Resgatada</span>
            : ready
              ? <button type="button" onClick={() => claimMission(m)} className="qv-btn qv-btn-primary qv-btn-sm">Resgatar +{m.xp} XP</button>
              : <span className="text-white/50">Em andamento, no seu ritmo</span>}
        </div>
      </div>
    );
  };
  const retorno = dailyReturnInfo(profile);
  const albumEntries = Object.entries(QUIZZES).filter(([key, q]) => {
    const played = !!profile.playedThemes[key];
    const byFilter = albumFilter === "todos" || (albumFilter === "jogados" ? played : !played);
    return byFilter && themeMatchesSearch(key, q, albumSearch);
  });
  // 🏆 Recordes (antiga página Ranking): recordes reais do jogador,
  // pódio dos três maiores e classificação completa. Sem número
  // inventado: ranking entre jogadores chega com os desafios.
  const records = Object.entries(QUIZZES)
    .map(([key, q]) => ({ key, quiz: q, best: soloRecordOf(key) }))
    .filter((r) => r.best > 0)
    .sort((a, b) => b.best - a.best);
  const podium = records.slice(0, 3);
  const restRecords = records.slice(3);
  // Recordes de desafios: continuam visíveis depois que o desafio sai
  // da vitrine — sair da janela nunca apaga o melhor resultado.
  const challengeRecords = Object.entries(challengeBest)
    .map(([id, pts]) => ({ id, title: CHALLENGE_RECORD_TITLES[id] || ("Desafio " + id.replace(/-/g, " ")), best: pts | 0 }))
    .filter((r) => r.best > 0)
    .sort((a, b) => b.best - a.best);
  const cleanName = (q) => q.name.replace(/\s*\((8 a 12|10 a 14) anos\)\s*$/, "");
  const visibleAchievements = achievements.filter((a) => {
    const got = a.done || !!profile.achievements[a.id];
    return achievementFilter === "todas" || (achievementFilter === "conquistadas" ? got : a.tier === "lendaria");
  });
  const fullName = (user && user.displayName) || name.trim() || "Convidado";
  const tabs = [
    { id: "jornada", label: "Jornada" },
    { id: "recordes", label: "Recordes" },
    { id: "conquistas", label: "Conquistas" },
    { id: "album", label: "Álbum" },
  ];
  return (
    <div className="bg-[#050814] text-white">
      {mainTabHeader("Perfil", true)}

      {/* 👤 Resumo fixo do jogador, sempre visível acima das sub-abas,
          com o resgate de retorno à mão sem trocar de sub-aba. */}
      <section aria-label="Resumo do jogador" className="mx-auto w-full max-w-4xl px-5 pt-5 sm:px-10">
        <div className="flex items-start gap-3">
          {user && user.photoURL ? (
            <img src={user.photoURL} alt="" className="h-12 w-12 shrink-0 rounded-full ring-1 ring-[rgba(242,192,120,.55)]" />
          ) : (
            <img src="assets/emblema-quizverso.svg" alt="" aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full ring-1 ring-[rgba(242,192,120,.55)]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="min-w-0 truncate text-base font-extrabold text-[#fdf3e3]">{fullName}</span>
              <span className="qv-xp-badge shrink-0">Nível {info.level}</span>
            </p>
            <p className="qv-num mt-0.5 text-sm font-bold text-white/70">{profile.xp.toLocaleString("pt-BR")} XP • faltam {info.toNext.toLocaleString("pt-BR")} XP para o Nv. {info.level + 1}</p>
            <div className="qv-progress mt-2" role="progressbar" aria-valuenow={info.pct} aria-valuemin="0" aria-valuemax="100" aria-label="Progresso do nível">
              <div className="qv-progress-fill" style={{ width: info.pct + "%" }} />
            </div>
          </div>
          <button type="button" onClick={() => setXpHelpOpen(true)} aria-label="Como funciona o XP"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-base font-extrabold text-white/75 transition hover:bg-white/10 active:scale-[.97]">?</button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!retorno.claimedToday ? (
            <button type="button" onClick={claimDailyReturn}
              aria-label={`Resgatar recompensa de retorno de ${retorno.xp} XP`}
              className="qv-btn qv-btn-primary qv-btn-sm">Resgatar retorno +{retorno.xp} XP</button>
          ) : (
            <span className="text-sm font-bold text-emerald-300">✓ Retorno de hoje resgatado</span>
          )}
          <button type="button" onClick={() => shareLevel(info.level)} className="qv-btn qv-btn-secondary qv-btn-sm">Compartilhar nível {info.level}</button>
        </div>
        <p className="mt-2 text-sm text-white/55">{user ? "Jornada salva neste aparelho e na sua conta Google." : "Jornada salva neste aparelho. Entrar com Google guarda a jornada na sua conta também."}</p>
      </section>

      {/* Sub-abas do Perfil: Jornada abre por padrão */}
      <div className="sticky top-14 z-20 mt-4 border-y border-white/10 bg-[#050814]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-4xl px-2 sm:px-8" role="tablist" aria-label="Seções do Perfil">
          {tabs.map((tab) => (
            <button key={tab.id} type="button" role="tab" aria-selected={profileTab === tab.id}
              onClick={() => { setProfileTab(tab.id); trackEvent("abrir_pagina", { pagina: "perfil-" + tab.id }); }}
              className={`relative min-h-[52px] flex-1 px-1 text-sm font-extrabold transition active:scale-[.98] ${profileTab === tab.id ? "text-[#f2c078]" : "text-white/65 hover:text-white"}`}>
              {tab.label}
              {profileTab === tab.id && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#f2c078]" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>

      {profileTab === "jornada" && (
        <div role="tabpanel" aria-label="Jornada">
          {/* 🎁 Recompensa de retorno: trilha gentil de 7 dias, uma vez
              por dia (America/Sao_Paulo). Faltar recomeça a trilha,
              sem perder nada. */}
          <section aria-label="Recompensa de retorno" className="mx-auto w-full max-w-4xl px-5 pt-5 sm:px-10">
            <div className="qv-return-band">
              <div className="w-full min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 text-[15px] font-extrabold text-[#fdf3e3] sm:text-base">Recompensa de retorno <span className="qv-num" style={{ color: "var(--qv-warm)" }}>+{retorno.xp} XP hoje</span></p>
                  <button type="button" onClick={claimDailyReturn} disabled={retorno.claimedToday}
                    aria-label={retorno.claimedToday ? "Recompensa de retorno já resgatada hoje" : `Resgatar recompensa de retorno de ${retorno.xp} XP`}
                    className="qv-btn qv-btn-return shrink-0">
                    {retorno.claimedToday ? "Resgatado ✓" : "Resgatar"}
                  </button>
                </div>
                <p className="mt-1 text-sm leading-snug text-white/70">
                  {retorno.claimedToday
                    ? "Resgatada hoje. Volte amanhã para o próximo dia da trilha."
                    : "Volte todo dia e a trilha avança. Faltar recomeça do Dia 1, sem perder XP nem nível."}
                </p>
                <ol className="mt-2 flex items-start justify-between gap-1 sm:mt-3 sm:justify-start sm:gap-x-3" aria-label={`Trilha de retorno: você está no Dia ${retorno.position} de 7`}>
                  {DAILY_RETURN_XP.map((xp, di) => {
                    const day = di + 1;
                    const done = day < retorno.position || (day === retorno.position && retorno.claimedToday);
                    const isToday = day === retorno.position && !retorno.claimedToday;
                    return (
                      <li key={day} className="flex w-9 flex-col items-center gap-1 text-center sm:w-10" aria-current={isToday ? "step" : undefined} aria-label={`Dia ${day}: ${xp} XP${done ? ", feito" : isToday ? ", hoje" : ""}`}>
                        <span className={`qv-trail-dot ${done ? "qv-trail-done" : isToday ? "qv-trail-today" : ""}`} aria-hidden="true">{done ? "✓" : day}</span>
                        <span className={`qv-num text-[13px] font-bold leading-tight ${isToday ? "text-[#fdf3e3]" : "text-white/55"}`}>{xp} XP</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
            <div className="qv-stat-grid mt-5">
              <span className="qv-stat"><strong>{profile.matches}</strong><span>partidas concluídas</span></span>
              <span className="qv-stat"><strong>{playedCount}/{THEME_KEYS.length}</strong><span>temas no álbum</span></span>
              <span className="qv-stat"><strong>{unlockedCount}/{achievements.length}</strong><span>conquistas</span></span>
              <span className="qv-stat"><strong>{profile.streakDays}</strong><span>{streakText}</span></span>
            </div>
          </section>
          <section className="mx-auto max-w-4xl px-5 pb-10 pt-8 sm:px-10">
            <p className="qv-ed-eyebrow">Para hoje</p>
            <h2 className="qv-headline-sm mt-3">Missões de hoje</h2>
            <p className="mt-1 text-white/65">Gentis, para dar um motivo para voltar — nunca uma cobrança. Todas dá para cumprir sozinho, a qualquer hora.</p>
            <MissionCountdown kind="dia" />
            <div className="mt-2 border-b border-white/10">{missions.daily.map(renderMission)}</div>
            <p className="qv-ed-eyebrow mt-12">Para a semana</p>
            <h2 className="qv-headline-sm mt-3">Missões da semana</h2>
            <MissionCountdown kind="semana" />
            <div className="mt-2 border-b border-white/10">{missions.weekly.map(renderMission)}</div>
          </section>
        </div>
      )}

      {profileTab === "recordes" && (
        <section role="tabpanel" aria-label="Recordes" className="mx-auto max-w-4xl px-5 pb-12 pt-6 sm:px-10">
          <p className="qv-ed-eyebrow">Seus recordes</p>
          <h2 className="qv-headline-sm mt-3">Recordes</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-white/75">
            Os maiores recordes que você já fez, tema a tema, salvos neste aparelho
            {user ? " e na sua conta" : " — entrando com o Google, eles acompanham você"}.
            O ranking entre jogadores chega com a nova geração de desafios.
          </p>
          <div className="qv-stat-grid mt-5" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            <span className="qv-stat"><strong>Nível {info.level}</strong><span>{profile.xp.toLocaleString("pt-BR")} XP</span></span>
            <span className="qv-stat"><strong>{profile.matches}</strong><span>{profile.matches === 1 ? "partida concluída" : "partidas concluídas"}</span></span>
            <span className="qv-stat"><strong>{records.length}</strong><span>{records.length === 1 ? "tema com recorde" : "temas com recorde"}</span></span>
          </div>
          {challengeRecords.length > 0 && (
            <>
              <p className="qv-ed-eyebrow mt-8">Recordes de desafios</p>
              <ol className="mt-4 border-b border-white/10">
                {challengeRecords.map((r) => (
                  <li key={r.id} className="qv-rank-row">
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="qv-rank-pos" aria-hidden="true">🏆</span>
                      <span className="min-w-0">
                        <span className="block truncate font-extrabold text-[#fdf3e3]">{r.title}</span>
                        <span className="mt-0.5 block text-xs font-semibold text-white/55">Melhor resultado guardado, mesmo fora da vitrine</span>
                      </span>
                    </span>
                    <span className="qv-num shrink-0 text-lg font-extrabold text-[#f2c078]">{r.best.toLocaleString("pt-BR")} pts</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          {records.length === 0 && challengeRecords.length === 0 ? (
            <div className="qv-empty mt-6">
              <p className="qv-headline-sm">Nenhum recorde ainda</p>
              <p className="mx-auto mt-2 max-w-md leading-relaxed text-white/65">
                Conclua um Solo e o seu primeiro recorde aparece aqui, no pódio.
              </p>
              <button type="button" onClick={() => openLocalMode("solo")} className="qv-btn qv-btn-primary mt-5">
                Jogar um Solo
              </button>
            </div>
          ) : records.length === 0 ? null : (
            <>
              <p className="qv-ed-eyebrow mt-8">Pódio dos seus recordes</p>
              <ol className="mt-4 border-b border-white/10">
                {podium.map((r, i) => (
                  <li key={r.key} className="qv-rank-row">
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="qv-rank-pos">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block truncate font-extrabold text-[#fdf3e3]">{cleanName(r.quiz)}</span>
                        <span className="mt-0.5 block text-xs font-semibold text-white/55">{themeNumberLabel(r.key)} • {themeCategory(r.key)}</span>
                      </span>
                    </span>
                    <span className="qv-num shrink-0 text-lg font-extrabold text-[#f2c078]">{r.best.toLocaleString("pt-BR")} pts</span>
                  </li>
                ))}
              </ol>
              {restRecords.length > 0 && (
                <>
                  <p className="qv-ed-eyebrow mt-10">Classificação completa</p>
                  <ol className="mt-4 border-b border-white/10">
                    {restRecords.map((r, i) => (
                      <li key={r.key} className="qv-rank-row">
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="qv-rank-pos">{String(i + 4).padStart(2, "0")}</span>
                          <span className="min-w-0">
                            <span className="block truncate font-bold text-white/90">{cleanName(r.quiz)}</span>
                            <span className="mt-0.5 block text-xs font-semibold text-white/55">{themeNumberLabel(r.key)} • {themeCategory(r.key)}</span>
                          </span>
                        </span>
                        <span className="qv-num shrink-0 font-extrabold text-white/85">{r.best.toLocaleString("pt-BR")} pts</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              <p className="mt-6 text-sm leading-relaxed text-white/60">
                Recorde é a sua melhor pontuação no tema, no Solo ou na sala. Bata o próprio recorde jogando de novo.
              </p>
              <button type="button" onClick={() => goCarouselPage(1)} className="qv-btn qv-btn-secondary mt-4">
                Ir para Jogar
              </button>
            </>
          )}
        </section>
      )}

      {profileTab === "conquistas" && (
        <section role="tabpanel" aria-label="Conquistas" className="mx-auto max-w-4xl px-5 pb-12 pt-6 sm:px-10">
          <p className="qv-ed-eyebrow">Marcos do seu jogo</p>
          <h2 className="qv-headline-sm mt-3">Conquistas</h2>
          <p className="mt-1 text-white/65">Marcos reais do seu jogo, sem sorte e sem pagar para ganhar. As de selo <strong className="text-violet-200">✦ Lendária</strong> são raras, de longo prazo — praticamente impossíveis no curto prazo, para grandes jogadores terem esse diferencial. Nenhuma bloqueia missões nem o caminho normal.</p>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar conquistas">
            {[["todas", "Todas"], ["conquistadas", "Conquistadas"], ["lendarias", "Lendárias"]].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setAchievementFilter(id)} aria-pressed={achievementFilter === id}
                className={`qv-chip ${achievementFilter === id ? "qv-chip-on" : ""}`}>{label}</button>
            ))}
          </div>
          {visibleAchievements.length === 0 && (
            <div className="qv-empty mt-6">
              <p className="qv-headline-sm">Nenhuma conquista aqui ainda</p>
              <p className="mt-2 text-white/65">Jogue uma partida e os primeiros marcos começam a acender.</p>
            </div>
          )}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleAchievements.map((a) => {
              const got = a.done || !!profile.achievements[a.id];
              const legendary = a.tier === "lendaria";
              return (
                <div key={a.id} className={`qv-achieve ${legendary ? "qv-achieve-legendary" : ""} ${got ? "qv-achieve-got" : "opacity-75"}`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-3xl" aria-hidden="true">{a.emoji}</p>
                    {legendary && <span className="rounded-full border border-violet-300/50 bg-violet-500/20 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-violet-100">✦ Lendária</span>}
                  </div>
                  <h3 className="mt-2 font-extrabold text-[#fdf3e3]">{a.title}</h3>
                  <p className="mt-0.5 text-sm text-white/65">{a.desc}</p>
                  <p className={`qv-num mt-2 text-sm font-extrabold ${got ? (legendary ? "text-violet-100" : "text-[#f2c078]") : "text-white/50"}`}>{got ? (legendary ? "✦ Lendária conquistada" : "✓ Conquistada") : a.progress}</p>
                  {got && (
                    <button type="button" onClick={() => shareAchievement(a)} className="qv-btn qv-btn-secondary qv-btn-sm mt-3">Compartilhar conquista</button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {profileTab === "album" && (
        <section role="tabpanel" aria-label="Álbum de temas" className="mx-auto max-w-4xl px-5 pb-12 pt-6 sm:px-10">
          <p className="qv-ed-eyebrow">Coleção</p>
          <h2 className="qv-headline-sm mt-3">Álbum de temas</h2>
          <p className="mt-1 text-white/65">{playedCount} de {THEME_KEYS.length} temas jogados. O recorde salvo aparece à direita de cada tema.</p>
          <div className="relative mt-4">
            <label htmlFor="busca-album" className="sr-only">Buscar tema no álbum pelo nome</label>
            <input id="busca-album" type="search" value={albumSearch} autoComplete="off"
              onChange={(e) => setAlbumSearch(e.target.value)}
              placeholder="Buscar tema pelo nome ou número"
              className="input-ghost w-full rounded-xl py-3.5 pl-4 pr-14 text-base text-white placeholder:text-white/40" />
            {albumSearch && (
              <button type="button" aria-label="Limpar busca do álbum" onClick={() => setAlbumSearch("")}
                className="absolute right-1 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-base font-extrabold text-white/80 transition hover:bg-white/10 active:scale-[.97]">✕</button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filtrar álbum">
            {[["todos", "Todos"], ["jogados", "Jogados"], ["faltam", "Faltam"]].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setAlbumFilter(id)} aria-pressed={albumFilter === id}
                className={`qv-chip ${albumFilter === id ? "qv-chip-on" : ""}`}>{label}</button>
            ))}
          </div>
          {albumEntries.length === 0 && <div className="qv-empty mt-6"><p className="qv-headline-sm">Nenhum tema aqui ainda</p><p className="mt-2 text-white/65">Confira a busca e o filtro — ou jogue uma partida e o álbum começa a encher.</p></div>}
          {groupThemesByCategory(albumEntries).map((group) => (
            <div key={group.label} className="mt-8">
              <h3 className="qv-ed-label">{group.label} • {group.items.length}</h3>
              <div className="mt-3 grid grid-cols-1 gap-x-10 border-b border-white/10 sm:grid-cols-2">
                {group.items.map(([key, q]) => {
                  const played = profile.playedThemes[key] || 0;
                  const best = soloRecordOf(key);
                  return (
                    <button key={key} type="button" onClick={() => { setLocalAgeFilter("todos"); setLocalSearch(themeNumberLabel(key)); openLocalMode("solo"); }}
                      className="qv-album-row">
                      <span className="min-w-0">
                        <span className="qv-badge mr-2 bg-black/40 text-[#f2c078] ring-1 ring-white/20 align-middle">{themeNumberLabel(key)}</span>
                        <span className={`font-bold ${played ? "text-[#fdf3e3]" : ""}`}>{q.name}</span>
                        <span className="mt-0.5 block text-xs font-semibold text-white/55">{played ? "✓ Jogado " + played + (played === 1 ? " vez" : " vezes") : "○ Ainda não jogado"}</span>
                      </span>
                      {best > 0 && <span className="qv-num qv-record shrink-0 text-sm">{best.toLocaleString("pt-BR")} pts</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 pb-6 sm:px-10" aria-label="Instalar o QuizVerso">
        <InstallAppHint />
      </section>
      {authReady && user && (
        <div className="mx-auto max-w-4xl px-5 pb-12 text-center sm:px-10">
          <button type="button" onClick={signOutGoogle} className="qv-btn qv-btn-tertiary qv-btn-sm">Sair da conta</button>
        </div>
      )}
    </div>
  );
})()}

{screen === "news" && (() => {
  const posts = sortedNewsPosts();
  const article = newsArticleId ? posts.find((post) => post.id === newsArticleId) || null : null;
  const related = article ? posts.filter((post) => post.id !== article.id).slice(0, 3) : [];
  const metaLine = (post) => (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-bold text-white/60">
      <span className="font-extrabold uppercase tracking-widest text-[#f2c078]">{post.category}</span>
      <span>{newsRelativeLabel(post.date)}</span>
      <span aria-hidden="true">•</span>
      <time dateTime={post.date}>{newsDateLabel(post.date)}</time>
      <span aria-hidden="true">•</span>
      <span>Equipe QuizVerso</span>
    </p>
  );
  const destinationButton = (post, extraClass) => (
    <button type="button" onClick={() => openNewsDestination(post)}
      aria-label={`${post.destination.label} — destino da matéria: ${post.title}`}
      className={`qv-btn qv-btn-primary ${extraClass || ""}`}>
      <span aria-hidden="true">▶</span> {post.destination.label}
    </button>
  );
  return (
    <div className="bg-[#050814] text-white">
      {secondaryHeader("Novidades", () => { if (article) openNews(); else goBackSecondary(); })}

      {!article && (
        <main>
          {/* Jornal oficial do jogo: feed cronológico, sem reações/comentários/seguidores */}
          <section className="relative overflow-hidden">
            <img src="assets/hero-horizonte.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" loading="eager" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/70 via-[#050814]/55 to-[#050814]" aria-hidden="true" />
            <div className="relative mx-auto max-w-3xl px-5 pb-10 pt-12 text-center sm:pt-16">
              <p className="qv-ed-eyebrow justify-center">Jornal do QuizVerso</p>
              <h1 className="qv-headline mt-4 drop-shadow-lg">Novidades</h1>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/80">
                Atualizações do jogo, da mais recente para a mais antiga. Cada matéria anuncia algo real
                e leva direto ao lugar anunciado, dentro do jogo.
              </p>
            </div>
          </section>

          <ConstellationDivider />

          <section className="mx-auto w-full max-w-3xl px-5 pb-16 pt-4 sm:px-8" aria-label="Matérias de novidades, da mais recente para a mais antiga">
            <div className="grid gap-12">
              {posts.map((post) => (
                <article key={post.id} className="qv-news-card">
                  <button type="button" onClick={() => openNews(post.id)} aria-label={`Ler a matéria: ${post.title}`}
                    className={`group relative block aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br ${post.gradient} text-left`}>
                    <img src={post.img} alt={post.imgAlt} loading="lazy" decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-4 left-4 rounded bg-black/60 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white ring-1 ring-white/25">{post.category}</span>
                  </button>
                  <div className="pt-5">
                    {metaLine(post)}
                    <h2 className="qv-headline-sm mt-3">
                      <button type="button" onClick={() => openNews(post.id)} className="text-left transition hover:text-white">{post.title}</button>
                    </h2>
                    <p className="mt-2.5 leading-relaxed text-white/75">{post.summary}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {destinationButton(post)}
                      <button type="button" onClick={() => openNews(post.id)}
                        className="qv-btn qv-btn-secondary">
                        Ler matéria
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-10 text-center text-sm text-white/50">
              Matéria nova entra aqui quando algo novo chegar ao jogo. Enquanto isso, bora jogar?
            </p>
            <div className="mt-4 text-center">
              <button type="button" onClick={() => openRoom(false)}
                className="qv-btn qv-btn-primary">
                Jogar agora
              </button>
            </div>
          </section>
        </main>
      )}

      {article && (
        <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
          <article>
            {metaLine(article)}
            <h1 className="qv-headline mt-4">{article.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-white/80">{article.summary}</p>
            <figure className={`relative mt-7 aspect-video overflow-hidden rounded-xl bg-gradient-to-br ${article.gradient} ring-1 ring-white/10`}>
              <img src={article.img} alt={article.imgAlt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden="true" />
            </figure>
            <div className="mt-7">{destinationButton(article)}</div>
            {article.body.map((section) => (
              <section key={section.heading} className="mt-9">
                <h2 className="qv-headline-sm">{section.heading}</h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="mt-3.5 leading-[1.75] text-white/85">{paragraph}</p>
                ))}
              </section>
            ))}
            <div className="qv-news-card mt-10 text-center">
              <p className="font-extrabold">Quer ver de perto?</p>
              <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-white/70">O botão abaixo leva direto ao destino anunciado nesta matéria, dentro do jogo.</p>
              <div className="mt-4">{destinationButton(article)}</div>
            </div>
          </article>

          <ConstellationDivider />

          <section aria-label="Matérias relacionadas">
            <p className="qv-ed-eyebrow">Relacionadas</p>
            <h2 className="qv-headline-sm mt-3">Continue lendo</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {related.map((post) => (
                <article key={post.id} className="qv-news-card">
                  <button type="button" onClick={() => openNews(post.id)} aria-label={`Ler a matéria relacionada: ${post.title}`}
                    className={`group relative block aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br ${post.gradient} text-left`}>
                    <img src={post.img} alt={post.imgAlt} loading="lazy" decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                  </button>
                  <div className="pt-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#f2c078]">{post.category} • {newsRelativeLabel(post.date)}</p>
                    <h3 className="mt-1.5 font-extrabold leading-snug">
                      <button type="button" onClick={() => openNews(post.id)} className="text-left text-[#fdf3e3] transition hover:text-white">{post.title}</button>
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-white/50"><time dateTime={post.date}>{newsDateLabel(post.date)}</time></p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button type="button" onClick={() => openNews()}
                className="qv-btn qv-btn-secondary">
                ← Todas as novidades
              </button>
            </div>
          </section>
        </main>
      )}
    </div>
  );
})()}

{screen === "modes" && (
  <div className="bg-[#050814] text-white">
    {mainTabHeader("Jogar", false)}
    <section className="relative overflow-hidden px-5 py-10 sm:px-10 lg:px-16">
      <img src="assets/arena-horizonte.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" loading="lazy" decoding="async" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/70 via-[#050814]/60 to-[#050814]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl">
        <p className="qv-ed-eyebrow">Partida direta</p>
        <h1 className="qv-headline mt-4">Jogar</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/80">
          Com a família, cada um no seu celular, ou sozinho no seu ritmo.
          Os dois caminhos começam aqui.
        </p>
      </div>
    </section>
    <section className="mx-auto max-w-4xl px-5 pb-16 sm:px-10">
      <div className="border-t border-white/10 py-8">
        <div className="flex items-baseline gap-3">
          <span className="qv-step-num" aria-hidden="true">01</span>
          <h2 className="qv-headline-sm">Arena</h2>
        </div>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
          Duelo ao vivo com a família: crie a sala, mostre o QR code e jogue com
          ranking ao vivo, times Azul e Verde e pódio no final. Já tem um código?
          Entre direto na sala de quem convidou.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button type="button" onClick={() => openRoom(false)} className="qv-btn qv-btn-primary">
            Criar sala
          </button>
          <button type="button" onClick={() => openRoom(true)} className="qv-btn qv-btn-secondary">
            Entrar com código
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-8">
        <div className="flex items-baseline gap-3">
          <span className="qv-step-num" aria-hidden="true">02</span>
          <h2 className="qv-headline-sm">Modo TV</h2>
        </div>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
          Conecte o computador na televisão: a pergunta, o tempo e o placar
          ficam na tela grande, legíveis do sofá, e todo mundo responde pelo
          celular, só tocando na alternativa. Quem cria a sala TV entra
          também pelo celular, joga e administra a partida do sofá.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button type="button" onClick={() => openRoom(false, true)} className="qv-btn qv-btn-primary">
            Criar sala TV
          </button>
          <button type="button" onClick={() => openRoom(true)} className="qv-btn qv-btn-secondary">
            Entrar com código
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-8">
        <div className="flex items-baseline gap-3">
          <span className="qv-step-num" aria-hidden="true">03</span>
          <h2 className="qv-headline-sm">Solo</h2>
        </div>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
          Perguntas no seu ritmo, sem sala e sem login: 20 perguntas do tema,
          explicação a cada resposta e recorde pessoal para bater. É também onde
          moram os temas numerados, com busca e filtro por idade e categoria.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button type="button" onClick={() => openLocalMode("solo")} className="qv-btn qv-btn-secondary">
            Escolher tema e jogar
          </button>
        </div>
      </div>
    </section>
  </div>
)}

{screen === "lobby" && !restoring && lobbyStep === "home" && (() => {
  const featured = featuredChallengeOfDay(CHALLENGES);
  const featuredBest = featured ? (challengeBest[featured.id] || 0) : 0;
  const entries = Object.entries(QUIZZES);
  // 🏠 Aba Início (especificação de UX/UI, 30/12/2026): tela única,
  // sem rolagem — cabeçalho Modelo A, cachorros Horizonte Calmo no
  // centro, botão que abre a lista de modos, Jogar dominante e o
  // banner enxuto de Desafios enquanto a vitrine está "Em breve".
  // Jogar, Maratona e Perfil são as abas vizinhas no deslize;
  // Novidades abre pelo ícone de jornal do topo.
  const lvl = levelInfo(profile.xp, profile.levelFloor);
  const playerName = ((user && user.displayName) || name.trim() || "Convidado").trim().split(" ")[0];
  const hasUnreadNews = NEWS_POSTS.some((post) => !newsSeenIds.includes(post.id));
  const sheetModes = [
    { id: "sala", num: "01", title: "Arena", promise: "Duelo ao vivo com a família, cada um no seu celular.", action: () => openRoom(false) },
    { id: "tv", num: "02", title: "Modo TV", promise: "Pergunta na televisão, todo mundo responde pelo celular.", action: () => openRoom(false, true) },
    { id: "solo", num: "03", title: "Solo", promise: "Perguntas no seu ritmo, sem pressa, com recorde pessoal.", action: () => openLocalMode("solo") },
    { id: "marathon", num: "04", title: "Maratona", promise: "Um aparelho, todo mundo junto, casa a casa.", action: () => openLocalMode("marathon") },
    { id: "challenges", num: "05", title: "Desafios", promise: featured ? `${featured.title} — ${featured.windowLabel ? featured.windowLabel.toLowerCase() : "na vitrine agora"}.` : "Lançamentos exclusivos com janela definida e recorde para bater.", action: () => openLocalMode("challenges") },
  ];
  return (
    <div className="qv-home flex min-h-[100svh] flex-col bg-[#050814] text-white">
      {errorMsg && <div role="alert" className="m-4 rounded-xl border border-rose-400/50 bg-rose-500/15 px-4 py-3 text-sm text-rose-100">{errorMsg}</div>}

      {/* 👤 Modelo A — cabeçalho da Home: avatar (vai ao Perfil),
          primeiro nome + Nv., XP compacto, jornal de Novidades com
          ponto dourado se houver matéria não lida e engrenagem de
          conta/ajustes. Sem texto cortado em tela de 360px. */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050814]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button type="button" onClick={() => goCarouselPage(profileCarouselIndex)} aria-label="Abrir seu Perfil"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full transition hover:bg-white/10 active:scale-[.97]">
              {user && user.photoURL ? (
                <img src={user.photoURL} alt="" className="h-9 w-9 rounded-full ring-1 ring-[rgba(242,192,120,.55)] sm:h-10 sm:w-10" />
              ) : (
                <img src="assets/emblema-quizverso.svg" alt="" aria-hidden="true" className="h-9 w-9 rounded-full ring-1 ring-[rgba(242,192,120,.55)] sm:h-10 sm:w-10" />
              )}
            </button>
            <div className="min-w-0 flex-1 sm:max-w-xs">
              <p className="flex items-center gap-x-2">
                <span className="max-w-[7rem] truncate text-[15px] font-extrabold text-[#fdf3e3] sm:max-w-[10rem] sm:text-base">{playerName}</span>
                <span className="qv-xp-badge shrink-0">Nv. {lvl.level}</span>
              </p>
              <div className="qv-progress mt-1" role="progressbar" aria-label={`Progresso para o nível ${lvl.level + 1}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={lvl.pct}>
                <div className="qv-progress-fill" style={{ width: lvl.pct + "%" }} />
              </div>
              <p className="qv-meta qv-num mt-1">{lvl.inLevel.toLocaleString("pt-BR")} / {(lvl.inLevel + lvl.toNext).toLocaleString("pt-BR")} XP</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center">
            <button type="button" onClick={() => openNews()}
              aria-label={hasUnreadNews ? "Abrir Novidades — há matéria nova não lida" : "Abrir Novidades"}
              className="relative grid h-12 w-12 place-items-center rounded-full text-white/85 transition hover:bg-white/10 active:scale-[.97]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true"><path d="M4 5a1 1 0 0 1 1-1h13v14H6a2 2 0 0 0-2 2zM18 8h2a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2M7.5 8h7M7.5 11.5h7M7.5 15h4.5" /></svg>
              {hasUnreadNews && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#f2c078] ring-2 ring-[#050814]" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => setAccountSheetOpen(true)} aria-haspopup="dialog" aria-label="Abrir conta e ajustes"
              className="grid h-12 w-12 place-items-center rounded-full text-white/85 transition hover:bg-white/10 active:scale-[.97]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true"><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* 🐕 Presença central: cachorros Horizonte Calmo + nome do jogo,
          escolher modo e o Jogar dominante. Tela única, sem rolagem. */}
      <section id="inicio" className="relative flex w-full flex-1 flex-col overflow-hidden bg-[#050814]">
        <img src="assets/hero-horizonte.svg" alt="" className="absolute inset-0 h-full w-full object-cover object-center" loading="eager" fetchpriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/70 via-[#050814]/30 to-[#050814]" aria-hidden="true" />
        <div className="relative z-[1] mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-24 pt-3 text-center sm:px-6 lg:px-8">
          <img src="assets/logo-quizverso.svg" alt="QuizVerso — os dois cachorros mascotes olhando para as perguntas" className="w-full max-w-[9rem] drop-shadow-2xl sm:max-w-md" />
          <h1 className="qv-home-headline mt-3 drop-shadow-lg sm:mt-8">Perguntas rápidas.<br />Família inteira jogando.</h1>
          <p className="mt-2 text-sm font-semibold text-white/90 drop-shadow sm:mt-3 sm:text-base">Quiz multiplayer • Grátis • Sem conta para entrar</p>
          <div className="mt-6 flex w-full max-w-md flex-col items-stretch gap-2 sm:mt-8">
            <button type="button" onClick={() => setModeSheetOpen(true)} aria-haspopup="dialog"
              className="qv-btn qv-btn-secondary">
              Escolher modo
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
            </button>
            <button type="button" onClick={() => openRoom(false)} aria-label="Jogar agora criando uma sala" className="qv-btn-play w-full">
              <span className="qv-btn-play-icon" aria-hidden="true">▶</span>
              <span>Jogar agora</span>
            </button>
            <button type="button" onClick={() => openRoom(true)} aria-label="Entrar com código" className="qv-btn qv-btn-tertiary text-white/85">
              Entrar com código
            </button>
          </div>
          <button type="button"
            onClick={() => { openLocalMode("challenges"); if (featured) setSelectedChallenge(featured); }}
            aria-label={featured ? `Ver o desafio em destaque: ${featured.title}` : "Ver a vitrine de Desafios — novos desafios em breve"}
            className="mt-4 flex min-h-[52px] w-full max-w-md items-center gap-3 rounded-xl border border-white/15 bg-black/35 px-3.5 py-2 text-left backdrop-blur transition hover:bg-black/50 active:scale-[.99]">
            <span className="qv-badge shrink-0 bg-red-600 text-white">{featured ? "Destaque" : "Em breve"}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-extrabold text-[#fdf3e3]">{featured ? featured.title.replace(/^Desafio /, "") : "Desafios"}</span>
              <span className="block truncate text-[13px] text-white/70">{featured ? `${featured.count} perguntas • ${featured.ageLabel}${featured.windowLabel ? ` • ${featured.windowLabel}` : ""}${featuredBest > 0 ? ` • Recorde: ${featuredBest} pts` : ""}` : "Lançamentos exclusivos com janela definida e recorde para bater"}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-white/60">→</span>
          </button>
          <p className="qv-meta qv-num mt-3">{entries.length} temas • {entries.reduce((s, [, q]) => s + q.questions.length, 0).toLocaleString("pt-BR")} perguntas • acertar rápido vale até 1.000 pts</p>
          <p className="qv-meta mt-2 hidden sm:block">Deslize para os lados ou use as setas: Jogar, Maratona{challengesAreMainTab ? ", Desafios" : ""} e Perfil são as abas vizinhas.</p>
        </div>
      </section>

      {/* 📋 Folha de modos: a lista que o botão do Centro abre, com
          temas/categorias e como jogar nos destinos de sempre. */}
      {modeSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog" aria-modal="true" aria-label="Escolher modo de jogo"
          onClick={() => setModeSheetOpen(false)}>
          <div className="qv-modal relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[20px] p-5 shadow-2xl sm:rounded-[20px] sm:p-6"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="qv-ed-eyebrow">Modos de jogo</p>
                <h2 className="qv-headline-sm mt-2">Como você quer jogar?</h2>
              </div>
              <button type="button" onClick={() => setModeSheetOpen(false)} aria-label="Fechar lista de modos" className="qv-close shrink-0">✕</button>
            </div>
            <div className="mt-4 border-b border-white/10">
              {sheetModes.map((m) => (
                <button key={m.id} type="button"
                  onClick={() => { setModeSheetOpen(false); m.action(); }}
                  aria-label={`Entrar no modo ${m.title}`}
                  className="qv-sheet-row">
                  <span className="qv-step-num" aria-hidden="true">{m.num}</span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block text-lg font-extrabold text-[#fdf3e3]">{m.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/65">{m.promise}</span>
                  </span>
                  <span aria-hidden="true" className="text-white/50">→</span>
                </button>
              ))}
              <button type="button"
                onClick={() => { setModeSheetOpen(false); openLocalMode("solo"); }}
                aria-label="Ver temas e categorias no Solo"
                className="qv-sheet-row">
                <span className="qv-step-num" aria-hidden="true">05</span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-lg font-extrabold text-[#fdf3e3]">Temas e categorias</span>
                  <span className="mt-0.5 block text-sm leading-snug text-white/65">Os {entries.length} temas numerados, com busca e filtro por idade, no seletor do Solo.</span>
                </span>
                <span aria-hidden="true" className="text-white/50">→</span>
              </button>
              <button type="button"
                onClick={() => { setModeSheetOpen(false); setHowToOpen(true); }}
                aria-label="Ver como jogar"
                className="qv-sheet-row">
                <span className="qv-step-num" aria-hidden="true">06</span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-lg font-extrabold text-[#fdf3e3]">Como jogar</span>
                  <span className="mt-0.5 block text-sm leading-snug text-white/65">Sala por QR code, ranking ao vivo e pontos por rapidez, em três passos.</span>
                </span>
                <span aria-hidden="true" className="text-white/50">→</span>
              </button>
            </div>
            <button type="button" onClick={() => setModeSheetOpen(false)} className="qv-btn qv-btn-tertiary qv-btn-block mt-3">
              Agora não, voltar ao início
            </button>
          </div>
        </div>
      )}

      {/* ⚙️ Conta e ajustes: único lugar do Sair da conta na Home,
          com preferência de som real e informações do app. */}
      {accountSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog" aria-modal="true" aria-label="Conta e ajustes"
          onClick={() => setAccountSheetOpen(false)}>
          <div className="qv-modal relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[20px] p-5 shadow-2xl sm:rounded-[20px] sm:p-6"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="qv-ed-eyebrow">Conta e ajustes</p>
                <h2 className="qv-headline-sm mt-2">{user ? playerName : "Você está como convidado"}</h2>
                <p className="mt-1 text-sm text-white/65">{user ? (user.email || "Conectado com Google — recordes e jornada salvos na conta.") : "Sem conta dá para jogar tudo. Entrar com Google guarda recordes e jornada na sua conta."}</p>
              </div>
              <button type="button" onClick={() => setAccountSheetOpen(false)} aria-label="Fechar conta e ajustes" className="qv-close shrink-0">✕</button>
            </div>
            <div className="mt-4 border-b border-white/10">
              <div className="qv-sheet-row" style={{ cursor: "default" }}>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-extrabold text-[#fdf3e3]">Sons do jogo</span>
                  <span className="mt-0.5 block text-sm leading-snug text-white/65">Acerto, erro, contagem e vitória. Vale neste aparelho.</span>
                </span>
                <button type="button" role="switch" aria-checked={soundOn} aria-label="Sons do jogo"
                  onClick={() => { const next = !soundOn; setSoundOn(next); try { localStorage.setItem("quizverso_sound", next ? "on" : "off"); } catch (e) {} }}
                  className={`qv-chip shrink-0 ${soundOn ? "qv-chip-on" : ""}`}>{soundOn ? "Ligados" : "Desligados"}</button>
              </div>
              <button type="button" className="qv-sheet-row"
                onClick={() => { setAccountSheetOpen(false); setHowToOpen(true); }}>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-extrabold text-[#fdf3e3]">Como jogar</span>
                  <span className="mt-0.5 block text-sm leading-snug text-white/65">Sala por QR code, ranking ao vivo e pontos por rapidez.</span>
                </span>
                <span aria-hidden="true" className="text-white/50">→</span>
              </button>
              <div className="qv-sheet-row" style={{ cursor: "default" }}>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-extrabold text-[#fdf3e3]">QuizVerso</span>
                  <span className="mt-0.5 block text-sm leading-snug text-white/65">{entries.length} temas • {entries.reduce((sum, [, q]) => sum + q.questions.length, 0).toLocaleString("pt-BR")} perguntas • grátis, sem conta para entrar.</span>
                </span>
              </div>
            </div>
            {!authReady ? (
              <p className="mt-4 text-center text-sm text-white/55" aria-live="polite">Verificando login…</p>
            ) : user ? (
              <button type="button" onClick={() => { setAccountSheetOpen(false); signOutGoogle(); }} className="qv-btn qv-btn-secondary qv-btn-block mt-4">Sair da conta</button>
            ) : (
              <button type="button" onClick={() => { setAccountSheetOpen(false); signInGoogle(); }} className="qv-btn qv-btn-primary qv-btn-block mt-4">Entrar com Google</button>
            )}
            <button type="button" onClick={() => setAccountSheetOpen(false)} className="qv-btn qv-btn-tertiary qv-btn-block mt-2">Voltar ao início</button>
          </div>
        </div>
      )}

      {/* ❓ Como jogar: três passos e o resumo de cada modo */}
      {howToOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog" aria-modal="true" aria-label="Como jogar o QuizVerso"
          onClick={() => setHowToOpen(false)}>
          <div className="qv-modal relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[20px] p-5 shadow-2xl sm:rounded-[20px] sm:p-6"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="qv-ed-eyebrow">Como jogar</p>
                <h2 className="qv-headline-sm mt-2">Entre na sala em três passos</h2>
              </div>
              <button type="button" onClick={() => setHowToOpen(false)} aria-label="Fechar como jogar" className="qv-close shrink-0">✕</button>
            </div>
            <ol className="mt-4 space-y-3 leading-relaxed text-white/85">
              <li><strong className="text-[#fdf3e3]">1. Crie a sala.</strong> O anfitrião toca em Jogar agora, escolhe nome, time e tema, e mostra o QR code ou o código da sala.</li>
              <li><strong className="text-[#fdf3e3]">2. Todo mundo entra.</strong> Cada pessoa entra pelo próprio celular, sem conta, e espera o anfitrião começar.</li>
              <li><strong className="text-[#fdf3e3]">3. Responda rápido.</strong> Acerto vale de 500 a 1.000 pontos conforme a rapidez, com bônus de sequência. Ranking ao vivo a cada pergunta e pódio no final.</li>
            </ol>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="leading-relaxed text-white/75"><strong className="text-white">Solo:</strong> sozinho, no seu ritmo, com explicação a cada resposta e recorde pessoal.</p>
              <p className="mt-2 leading-relaxed text-white/75"><strong className="text-white">Maratona:</strong> um aparelho só, de 2 a 8 jogadores por nome, avançando no tabuleiro de 20 casas.</p>
              <p className="mt-2 leading-relaxed text-white/75"><strong className="text-white">Desafios:</strong> lançamentos exclusivos com janela de 1 mês e ranking de recorde — novos desafios em breve.</p>
            </div>
            <button type="button" onClick={() => { setHowToOpen(false); openRoom(false); }} className="qv-btn qv-btn-primary qv-btn-block mt-6">
              Jogar agora
            </button>
            <button type="button" onClick={() => setHowToOpen(false)} className="qv-btn qv-btn-tertiary qv-btn-block mt-2">
              Agora não, voltar ao início
            </button>
          </div>
        </div>
      )}
    </div>
  );
})()}


{screen === "lobby" && !restoring && lobbyStep === "room" && (
  <div className="bg-[#050814] text-white">
    <ModeHero
      art="assets/arena-horizonte.svg"
      eyebrow={createTv && !isJoining ? "Modo TV • tela de apresentação" : "Multiplayer • PIN + QR"}
      title={createTv && !isJoining ? "Modo TV" : "Arena"}
      promise={createTv && !isJoining ? "Esta tela vira a televisão: pergunta gigante, tempo, placar, código e QR code o tempo todo. Você entra pelo celular, joga e administra a partida do sofá." : isJoining ? "Entre na sala e prepare-se para responder rápido — cada um no seu celular, todo mundo na mesma partida." : "Crie uma sala, chame todo mundo pelo QR code e dispute com ranking ao vivo, times e pódio."}
      back={<button type="button" onClick={() => { setErrorMsg(""); if (roomReturn === "jogar") { setScreen("modes"); } else { setLobbyStep("home"); } scrollToTopNow(); }} className="qv-btn qv-btn-secondary qv-btn-sm backdrop-blur">← Voltar</button>}
    />
    <section className="relative z-[1] mx-auto -mt-16 w-full max-w-xl px-5 pb-16 sm:px-0">
    <div className="qv-card p-6 sm:p-8">
    <div className="space-y-5">
      {createTv && !isJoining && (
        <div className="qv-alert qv-alert-info text-sm leading-relaxed">
          <span><strong>Como funciona:</strong> crie a sala neste computador ligado à TV e mostre o código ou o QR code. Cada jogador entra pelo celular, escreve o nome e responde tocando na alternativa. Quem criou entra também pelo celular e toca em <strong>Administrar pelo celular</strong> para escolher o tema, começar e passar as perguntas do sofá — a partida ainda avança sozinha depois da revelação. Dá para entrar mesmo com a partida já começada.</span>
        </div>
      )}
      {/* Nome */}
      {!(createTv && !isJoining) && (<>
      <div>
        <label htmlFor="player-name" className="qv-ed-label mb-2">Seu nome</label>
        <input
          id="player-name"
          className="input-ghost w-full px-4 py-3.5 rounded-xl text-base text-white placeholder:text-white/40"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Como vão te chamar no ranking?"
          autoComplete="nickname"
          maxLength={30}
        />
      </div>

      {/* Conta Google: botão some quando já está conectado */}
      {!authReady ? (
        <div className="qv-row text-center text-sm text-white/60" aria-live="polite">
          Verificando login…
        </div>
      ) : user ? (
        <div className="flex items-center gap-3 border-y border-white/10 px-1 py-4">
          {user.photoURL ? (
            <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full shrink-0" />
          ) : (
            <span className="w-10 h-10 rounded-full bg-emerald-500/30 grid place-items-center font-bold shrink-0" aria-hidden="true">{(user.displayName || "V").slice(0, 1).toUpperCase()}</span>
          )}
          <div className="flex-1 min-w-0 text-left">
            <div className="font-semibold truncate">{user.displayName || "Conta conectada"}</div>
            <div className="text-xs text-white/60 truncate">{user.email || "Conectado com Google — recordes salvos"}</div>
          </div>
        </div>
      ) : (
        <div>
          <button
            type="button"
            onClick={signInGoogle}
            className="qv-btn qv-btn-secondary qv-btn-block"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="" className="w-5 h-5" />
            Entrar com o Google
          </button>
          <p className="mt-2 text-center text-xs text-white/45">Opcional — serve para salvar seus recordes por tema.</p>
        </div>
      )}

      {/* Time (opcional) */}
      <fieldset>
        <legend className="qv-ed-label mb-2">Jogar em time? <span className="normal-case tracking-normal text-white/40">(opcional)</span></legend>
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Escolha do time">
          <button type="button" onClick={() => setTeam(null)} aria-pressed={team === null} className={`qv-chip ${team === null ? "qv-chip-on" : ""}`}>Sem time</button>
          <button type="button" onClick={() => setTeam("azul")} aria-pressed={team === "azul"} className={`qv-chip ${team === "azul" ? "qv-chip-on" : ""}`}><span className="w-2.5 h-2.5 rounded-full bg-sky-400 shrink-0" />Azul</button>
          <button type="button" onClick={() => setTeam("verde")} aria-pressed={team === "verde"} className={`qv-chip ${team === "verde" ? "qv-chip-on" : ""}`}><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />Verde</button>
        </div>
      </fieldset>

      </>)}
      {/* Código da sala (ao entrar) */}
      {isJoining && (
        <div>
          <label htmlFor="room-code" className="qv-ed-label mb-2">Código da sala</label>
          <input
            id="room-code"
            className="input-ghost w-full px-4 py-3.5 rounded-xl text-center font-mono text-2xl font-bold tracking-[0.35em] uppercase text-[#fdf3e3] placeholder:text-white/30 placeholder:text-base placeholder:tracking-normal"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5))}
            placeholder="Ex.: ABC12"
            autoComplete="off"
            autoCapitalize="characters"
            maxLength={5}
          />
        </div>
      )}

      {!isJoining && selectedQuizKey && QUIZZES[selectedQuizKey] && (
        <div className="qv-alert qv-alert-info text-sm">
          <span>Tema pré-selecionado: <strong>{QUIZZES[selectedQuizKey].name}</strong></span>
          <button type="button" onClick={() => setSelectedQuizKey(null)} className="shrink-0 underline text-white/75 hover:text-white">limpar</button>
        </div>
      )}

      {/* Ação principal */}
      <button
        type="button"
        onClick={isJoining ? handleJoin : handleCreate}
        disabled={busy}
        className="qv-btn qv-btn-primary qv-btn-block text-lg disabled:opacity-60 disabled:cursor-wait"
      >
        {busy ? "Aguarde…" : isJoining ? "Entrar na sala" : createTv ? "Criar sala TV" : "Criar sala na Arena"}
      </button>

      {errorMsg && (
        <div role="alert" className="qv-alert qv-alert-bad text-sm">{errorMsg}</div>
      )}

      {/* Alternar criar / entrar */}
      <div className="text-center text-sm text-white/75">
        {isJoining ? (
          <button type="button" onClick={() => { setIsJoining(false); setCreateTv(false); setErrorMsg(""); }} className="qv-btn qv-btn-tertiary qv-btn-sm">Prefere criar uma nova sala?</button>
        ) : createTv ? (
          <button type="button" onClick={() => { setCreateTv(false); setErrorMsg(""); }} className="qv-btn qv-btn-tertiary qv-btn-sm">Prefere a Arena normal, jogando nesta tela?</button>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <button type="button" onClick={() => { setCreateTv(true); setErrorMsg(""); }} className="qv-btn qv-btn-tertiary qv-btn-sm">Vai mostrar na televisão? Criar sala TV</button>
            <button type="button" onClick={() => { setIsJoining(true); setErrorMsg(""); }} className="qv-btn qv-btn-tertiary qv-btn-sm">Já tem um código? Entrar em uma sala</button>
          </div>
        )}
      </div>
    </div>


    <p className="qv-num mt-6 text-center text-sm text-white/50">{Object.keys(QUIZZES).length} temas • acertar rápido vale até 1.000 pts por pergunta</p>
    </div>
    </section>
    <ConstellationDivider />
    <p className="px-5 pb-10 pt-4 text-center text-sm text-white/55">Sem conta para entrar. O Google é opcional, só para salvar seus recordes.</p>
  </div>
)}


              
{screen === "solo" && (!local || local.kind !== "solo" ? (
                <div className="bg-[#050814] text-white">
                  {secondaryHeader("Escolha o tema", goBackSecondary)}
                  <ModeHero
                    art="assets/treino-horizonte.svg"
                    eyebrow="Sem sala • recorde pessoal"
                    title="Solo"
                    promise="No seu ritmo, sem sala e sem login. Escolha um tema: 20 perguntas, 15 segundos cada, explicação a cada resposta e recorde pessoal para bater."
                    back={<span aria-hidden="true" />}
                  />
                  <section className="relative z-[1] mx-auto -mt-16 w-full max-w-6xl px-5 pb-16 sm:px-10 lg:px-16">
                    <div className="qv-card p-5 sm:p-8">
                      {errorMsg && <div role="alert" className="qv-alert qv-alert-bad mb-4 text-sm">{errorMsg}</div>}
                      {renderThemePicker((key) => startSolo(key), "Começar o Solo", true)}
                    </div>
                    <div className="pt-8"><ConstellationDivider /></div>
                    <p className="pt-4 text-center text-sm text-white/55">Recorde salvo neste aparelho — entrando com o Google, ele acompanha você.</p>
                  </section>
                </div>
              ) : (
                <Card>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="qv-ed-eyebrow">Sem sala • recorde pessoal</p>
                      <h2 className="qv-headline-sm mt-2">Solo</h2>
                    </div>
                    {localBackButton}
                  </div>
                  {local.phase === "end" ? (
                    <div className="text-center">
                      <Confetti count={80} />
                      <p className="qv-ed-eyebrow justify-center">Resultado do Solo</p>
                      <h3 className="qv-headline-sm mt-3">{local.title}</h3>
                      <p className="qv-num mt-3 text-lg">Você acertou <strong>{local.correctCount}</strong> de {local.questions.length} perguntas</p>
                      <p className="qv-points mt-3">{local.points} pts</p>
                      {local.newRecord ? (
                        <p className="qv-record mt-3">Novo recorde pessoal{local.prevBest > 0 ? ` (antes: ${local.prevBest} pts)` : ""}!</p>
                      ) : (
                        <p className="mt-3 text-white/65">Seu recorde neste tema: <strong className="text-white">{Math.max(local.prevBest, local.points)} pts</strong></p>
                      )}
                      {!user && <p className="mt-2 text-xs text-white/45">Recorde salvo neste aparelho. Entrando com o Google, ele acompanha você.</p>}
                      <div className="mt-6 grid gap-3 max-w-sm mx-auto">
                        <Button onClick={() => { trackEvent("jogar_de_novo", { modo: "treino" }); startSolo(local.themeKey); }}>Jogar de novo</Button>
                        <button type="button" onClick={() => setLocal(null)} className="qv-btn qv-btn-secondary qv-btn-block">Trocar de tema</button>
                        <button type="button" onClick={exitLocal} className="qv-btn qv-btn-tertiary qv-btn-block">Voltar ao início</button>
                      </div>
                    </div>
                  ) : renderLocalQuestion()}
                </Card>
              ))}

              {screen === "marathon" && (!local || local.kind !== "marathon" ? (
                <div className="bg-[#050814] text-white">
                  {mainTabHeader("Maratona", true)}
                  <ModeHero
                    art="assets/maratona-horizonte.svg"
                    eyebrow="Passa e joga • tabuleiro de 20 casas"
                    title="Maratona"
                    promise="Todo mundo no mesmo aparelho, passando de mão em mão. Acertou, avança 2 casas — rápido, avança 3. Quem chegar à casa 20 primeiro vence."
                    back={<span aria-hidden="true" />}
                  >
                    <div className="mt-6 flex max-w-md items-center gap-1.5" aria-hidden="true">
                      {Array.from({ length: 20 }, (_, i) => (
                        <span key={i} className={`h-2 flex-1 rounded-full ${i === 19 ? "bg-amber-300" : i % 5 === 4 ? "bg-cyan-300/70" : "bg-white/25"}`} />
                      ))}
                    </div>
                    <p className="qv-num mt-2 text-sm font-semibold text-white/60">Casa 1 → casa 20 • 2 a 8 jogadores • sem conta e sem código</p>
                  </ModeHero>
                  <section className="relative z-[1] mx-auto -mt-16 w-full max-w-6xl px-5 pb-16 sm:px-10 lg:px-16">
                  <div className="qv-card p-5 sm:p-8">
                    <div>
                      {errorMsg && <div role="alert" className="qv-alert qv-alert-bad mb-4 text-sm">{errorMsg}</div>}
                      <div className="grid gap-6 lg:grid-cols-2">
                      <div className="qv-panel p-5">
                      <div className="mb-3 flex items-baseline gap-3"><span className="qv-step-num" aria-hidden="true">01</span><h3 className="text-lg font-extrabold text-[#fdf3e3]">Jogadores</h3></div>
                      <div className="space-y-2 mb-3">
                        {marathonNames.map((n, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <span className={`w-8 h-8 shrink-0 rounded-full ${MARATHON_COLORS[i % MARATHON_COLORS.length]} text-white font-extrabold grid place-items-center`} aria-hidden="true">{(n.trim().slice(0, 1) || (i + 1)).toString().toUpperCase()}</span>
                            <input
                              className="input-ghost flex-1 px-4 py-3 rounded-xl text-base text-white placeholder:text-white/40"
                              value={n}
                              onChange={(e) => setMarathonNames((prev) => prev.map((v, j) => j === i ? e.target.value : v))}
                              placeholder={`Nome do jogador ${i + 1}`}
                              aria-label={`Nome do jogador ${i + 1}`}
                              autoComplete="off"
                              maxLength={20}
                            />
                            {marathonNames.length > 2 && (
                              <button type="button" aria-label={`Remover jogador ${i + 1}`} onClick={() => setMarathonNames((prev) => prev.filter((_, j) => j !== i))}
                                className="qv-close shrink-0" style={{ width: "3rem", height: "3rem" }}>✕</button>
                            )}
                          </div>
                        ))}
                      </div>
                      {marathonNames.length < 8 && (
                        <button type="button" onClick={() => setMarathonNames((prev) => [...prev, ""])} className="qv-btn qv-btn-tertiary qv-btn-sm">+ Adicionar jogador (até 8)</button>
                      )}
                      </div>
                      <div className="qv-panel p-5">
                      <div className="mb-3 flex items-baseline gap-3"><span className="qv-step-num" aria-hidden="true">02</span><h3 className="text-lg font-extrabold text-[#fdf3e3]">Tempo por pergunta</h3></div>
                      <div className="flex flex-wrap gap-2 mb-2" role="group" aria-label="Tempo por pergunta da Maratona">
                        {[
                          { value: 15, label: "15 segundos" },
                          { value: 30, label: "30 segundos" },
                          { value: 0, label: "Sem tempo" },
                        ].map((opt) => (
                          <button key={opt.value} type="button" aria-pressed={marathonSeconds === opt.value}
                            onClick={() => { setMarathonSeconds(opt.value); saveLocalJSON("quizverso_marathon_seconds", opt.value); }}
                            className={`qv-chip ${marathonSeconds === opt.value ? "qv-chip-on" : ""}`}>
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-white/60">{marathonSeconds ? `Com tempo: acerto vale de 500 a 1.000 pts conforme a rapidez (+ bônus de sequência) e avança 2 casas, ou 3 se responder em até 5 segundos.` : "Sem tempo: sem contagem regressiva e sem timeout — as alternativas ficam habilitadas até responder. Acerto vale 750 pts fixos (+ bônus de sequência) e avança 2 casas."}</p>
                      </div>
                      </div>
                      <div className="mb-3 mt-8 flex items-baseline gap-3"><span className="qv-step-num" aria-hidden="true">03</span><h3 className="text-lg font-extrabold text-[#fdf3e3]">Categoria da Maratona</h3></div>
                      {renderMarathonCategoryPicker()}
                    </div>
                  </div>
                  <div className="pt-8"><ConstellationDivider /></div>
                  </section>
                </div>
              ) : (
                <Card>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="qv-ed-eyebrow">Passa e joga</p>
                      <h2 className="qv-headline-sm mt-2">Maratona</h2>
                    </div>
                    {localBackButton}
                  </div>
                  {local.phase === "end" ? (
                    <div className="text-center">
                      <Confetti count={100} />
                      <p className="qv-ed-eyebrow justify-center">Resultado da Maratona</p>
                      {local.winner ? (
                        <h3 className="qv-headline mt-3">{local.winner} venceu!</h3>
                      ) : (
                        <h3 className="qv-headline mt-3">Empate na Maratona!</h3>
                      )}
                      <p className="mt-2 text-white/65">Categoria {local.categoryLabel} • {local.seconds ? `${local.seconds}s por pergunta` : "sem tempo"} • perguntas sorteadas de {local.poolThemes} jogos ({local.poolQuestions.toLocaleString("pt-BR")} no bolo). {local.finishedByBoard ? "Chegou à casa 20 do tabuleiro." : "Resultado ao encerrar: vence quem está mais longe no tabuleiro; desempate por acertos e depois por pontos."}</p>
                      <div className="mt-5 text-left">{renderMarathonBoard()}</div>
                      <div className="mt-6 grid gap-3 max-w-sm mx-auto">
                        <Button onClick={() => { trackEvent("jogar_de_novo", { modo: "maratona" }); startMarathon(local.category, local.seconds); }}>Jogar de novo (mesmos jogadores, categoria e tempo)</Button>
                        <button type="button" onClick={() => setLocal(null)} className="qv-btn qv-btn-secondary qv-btn-block">Nova Maratona (trocar jogadores/categoria)</button>
                        <button type="button" onClick={exitLocal} className="qv-btn qv-btn-tertiary qv-btn-block">Voltar ao início</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {renderLocalQuestion()}
                      <div className="mt-5 text-center">
                        <button type="button" onClick={endMarathonEarly} className="qv-btn qv-btn-tertiary qv-btn-sm">Encerrar a Maratona e ver o resultado</button>
                      </div>
                    </div>
                  )}
                </Card>
              ))}

              {screen === "challenges" && (
                <Card className={!local || local.kind !== "challenge" ? "overflow-hidden !rounded-none !border-0 !p-0 !bg-[#050814] !shadow-none" : ""}>
                  {!local || local.kind !== "challenge" ? (
                    <div className="bg-[#050814] text-white">
                      {errorMsg && <div role="alert" className="m-4 rounded-xl border border-rose-400/50 bg-rose-500/15 px-4 py-3 text-sm text-rose-100">{errorMsg}</div>}
                      {(() => {
                        if (!CHALLENGES.length) {
                          return (
                            <div>
                              {/* 🎬 Hero cinematográfico: vitrine em preparação */}
                              <section className="relative w-full overflow-hidden bg-gradient-to-br from-rose-600 via-red-800 to-slate-950" style={{ height: "min(68svh, 600px)", minHeight: 430 }}>
                                <img src="assets/hero-horizonte.svg" alt="" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/95 via-[#050814]/55 to-transparent" aria-hidden="true" />
                                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050814] to-transparent" aria-hidden="true" />
                                <div className="relative z-[1] flex h-full max-w-2xl flex-col justify-end px-5 pb-10 pt-20 sm:px-10 sm:pb-14 lg:px-16">
                                  <span className="inline-flex w-fit items-center rounded bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white shadow-lg">Em breve</span>
                                  <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] drop-shadow-lg sm:text-6xl">Novos desafios em breve</h2>
                                  <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85 drop-shadow sm:text-lg">Os desafios nascem como lançamentos exclusivos nesta vitrine, cada um com janela definida para pontuar e recorde para bater. Quando a janela fecha, o desafio sai da vitrine — e o seu recorde continua guardado.</p>
                                  <div className="mt-6 flex flex-wrap gap-3">
                                    <button type="button" onClick={() => openLocalMode("solo")} aria-label="Jogar agora no Solo"
                                      className="inline-flex items-center gap-2.5 rounded-md bg-white px-8 py-3.5 text-base font-extrabold uppercase tracking-wide text-black shadow-2xl transition hover:bg-white/85 active:scale-[.98]">
                                      <span aria-hidden="true">▶</span> Jogar no Solo
                                    </button>
                                    <button type="button" onClick={() => openRoom(false)} aria-label="Criar uma sala na Arena"
                                      className="inline-flex items-center gap-2.5 rounded-md border border-white/40 bg-black/40 px-7 py-3.5 text-base font-extrabold uppercase tracking-wide text-white backdrop-blur transition hover:bg-black/60 active:scale-[.98]">
                                      Criar sala na Arena
                                    </button>
                                  </div>
                                </div>
                              </section>
                              <section className="px-5 pb-10 pt-6 sm:px-10 lg:px-16" aria-label="Como vão funcionar os novos desafios">
                                <h3 className="text-xl font-extrabold sm:text-2xl">Como vai funcionar</h3>
                                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <p className="text-2xl" aria-hidden="true">🏆</p>
                                    <h4 className="mt-2 font-extrabold">Lançamento exclusivo</h4>
                                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">Cada desafio novo nasce só aqui na vitrine, com capa, tempo definido e recorde para bater.</p>
                                  </div>
                                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <p className="text-2xl" aria-hidden="true">⏳</p>
                                    <h4 className="mt-2 font-extrabold">Janela definida</h4>
                                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">Cada desafio anuncia até quando fica no ar. Dentro da janela, vale tentar de novo para melhorar o recorde.</p>
                                  </div>
                                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <p className="text-2xl" aria-hidden="true">📱</p>
                                    <h4 className="mt-2 font-extrabold">Recorde guardado</h4>
                                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">Encerrada a janela, o desafio sai da vitrine, mas o seu melhor resultado fica salvo na aba Recordes do Perfil.</p>
                                  </div>
                                </div>
                                <p className="mt-5 text-sm leading-relaxed text-white/55">Enquanto os novos desafios não chegam, nenhum tema saiu do jogo: os 69 temas e as 1.380 perguntas seguem jogáveis na Arena, no Solo e na Maratona. Os recordes já salvos dos desafios antigos ficam guardados na sua conta e neste aparelho.</p>
                              </section>
                            </div>
                          );
                        }
                        const featured = featuredChallengeOfDay(CHALLENGES);
                        const featuredBest = challengeBest[featured.id] || 0;
                        const rows = [
                          { label: "Para 8 a 12 anos", items: CHALLENGES.filter((c) => c.ageLabel === "8 a 12 anos") },
                          { label: "Para 10 a 14 anos", items: CHALLENGES.filter((c) => c.ageLabel === "10 a 14 anos") },
                          { label: "Para toda a família", items: CHALLENGES.filter((c) => c.ageLabel === "Geral") },
                        ].filter((row) => row.items.length > 0);
                        const ageBadge = (ch) => ch.ageLabel === "8 a 12 anos" ? "bg-emerald-500 text-white" : ch.ageLabel === "10 a 14 anos" ? "bg-amber-400 text-black" : "bg-red-600 text-white";
                        const displayTitle = (ch) => ch.title.replace(/^Desafio /, "");
                        return (
                          <div>
                            {/* 🎬 Hero cinematográfico: desafio em destaque do dia */}
                            <section className={`relative w-full overflow-hidden bg-gradient-to-br ${featured.gradient}`} style={{ height: "min(68svh, 600px)", minHeight: 430 }}>
                              <img src={featured.img} alt="" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
                              <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/95 via-[#050814]/55 to-transparent" aria-hidden="true" />
                              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050814] to-transparent" aria-hidden="true" />
                              <div className="relative z-[1] flex h-full max-w-2xl flex-col justify-end px-5 pb-10 pt-20 sm:px-10 sm:pb-14 lg:px-16">
                                <span className="inline-flex w-fit items-center rounded bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white shadow-lg">{featured.badge || "Quiz em Destaque"}</span>
                                <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] drop-shadow-lg sm:text-6xl">{displayTitle(featured)}</h2>
                                <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85 drop-shadow sm:text-lg">{featured.desc}</p>
                                <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-white/75">
                                  <span>◷ {featured.count} perguntas</span>
                                  <span>⏱ {featured.seconds}s por pergunta</span>
                                  <span className={`rounded px-2 py-0.5 text-xs font-extrabold ${ageBadge(featured)}`}>{featured.ageLabel}</span>
                                  {featured.windowLabel && <span className="font-bold text-amber-200">⏳ {featured.windowLabel}</span>}
                                  {featuredBest > 0 && <span className="font-bold text-amber-200">🏆 Recorde: {featuredBest} pts</span>}
                                </p>
                                <div className="mt-6">
                                  <button type="button" onClick={() => setSelectedChallenge(featured)} aria-label={`Jogar desafio em destaque: ${featured.title}`}
                                    className="inline-flex items-center gap-2.5 rounded-md bg-white px-8 py-3.5 text-base font-extrabold uppercase tracking-wide text-black shadow-2xl transition hover:bg-white/85 active:scale-[.98]">
                                    <span aria-hidden="true">▶</span> Jogar agora
                                  </button>
                                </div>
                              </div>
                            </section>

                            {/* 🎞️ Fileiras de catálogo por faixa etária */}
                            <div className="pb-8">
                              {rows.map((row) => (
                                <div key={row.label} className="mt-2 pt-5">
                                  <h3 className="px-5 text-xl font-extrabold sm:px-10 sm:text-2xl lg:px-16">{row.label}</h3>
                                  <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:px-10 lg:px-16" style={{ scrollbarWidth: "none" }}>
                                    {row.items.map((ch) => {
                                      const best = challengeBest[ch.id] || 0;
                                      return (
                                        <button key={ch.id} type="button" onClick={() => setSelectedChallenge(ch)} aria-label={`Ver informações de ${ch.title}`}
                                          className={`group relative aspect-video w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-lg bg-gradient-to-br ${ch.gradient} text-left shadow-2xl ring-1 ring-white/10 transition active:scale-[.98] sm:w-[320px] hover:ring-2 hover:ring-white/60`}>
                                          <img src={ch.img} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                                          <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" aria-hidden="true" />
                                          <span className="absolute inset-x-0 bottom-0 p-4">
                                            <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-extrabold ${ageBadge(ch)}`}>{ch.ageLabel}</span>
                                            <span className="mt-1.5 block text-lg font-extrabold leading-snug drop-shadow">{displayTitle(ch)}</span>
                                            <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[13px] font-medium text-white/75">
                                              <span>{ch.count} perguntas</span>
                                              <span>{ch.seconds}s por pergunta</span>
                                              {ch.windowLabel && <span className="font-bold text-amber-200">{ch.windowLabel}</span>}
                                              {best > 0 && <span className="font-bold text-amber-200">🏆 {best} pts</span>}
                                            </span>
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                              {/* 🌍 Ranking mundial do desafio: primeira pontuação de cada jogador, para acompanhar */}
                              <section aria-label="Ranking mundial do Quiz da Virada" className="mx-auto mt-8 w-full max-w-3xl px-5 sm:px-10">
                                <p className="qv-ed-eyebrow">Ranking mundial</p>
                                <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">Quiz da Virada — primeira tentativa vale</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-white/65">A pontuação que entra no ranking é a da primeira tentativa completa de cada jogador, e ela não muda mais. Tentar de novo melhora só o recorde pessoal.</p>
                                {rankingStatus === "unavailable" ? (
                                  <p className="mt-4 rounded-xl border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">O ranking está sendo ativado. Quem já jogou tem a primeira pontuação guardada neste aparelho e ela entra no ranking assim que ele abrir.</p>
                                ) : rankingStatus !== "ok" ? (
                                  <p className="mt-4 text-sm text-white/55">Carregando o ranking…</p>
                                ) : rankingEntries.length === 0 ? (
                                  <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">Ninguém entrou ainda. Jogue o Quiz da Virada e seja a primeira pessoa do ranking.</p>
                                ) : (
                                  <ol className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                                    {rankingEntries.slice(0, 20).map((e, i) => {
                                      const mine = (myRankingEntry && myRankingEntry.uid && e.uid === myRankingEntry.uid) || (authUser && e.uid === authUser.uid);
                                      return (
                                        <li key={e.uid || i} className={`flex items-center gap-3 px-4 py-3 text-sm ${mine ? "bg-amber-500/15 font-extrabold text-amber-100" : i % 2 ? "bg-white/[.03] text-white/85" : "bg-white/[.06] text-white/85"}`}>
                                          <span className="qv-num w-8 shrink-0 text-white/55">{i + 1}º</span>
                                          <span className="min-w-0 flex-1 truncate">{e.displayName}{mine ? " (você)" : ""}</span>
                                          {typeof e.correct === "number" && <span className="shrink-0 text-white/55">{e.correct}/20</span>}
                                          <span className="qv-num shrink-0 font-extrabold">{e.points} pts</span>
                                        </li>
                                      );
                                    })}
                                  </ol>
                                )}
                                {myRankingPosition && myRankingPosition > 20 && (
                                  <p className="mt-3 text-sm font-bold text-amber-200">Sua posição: {myRankingPosition}º, com {myRankingEntry.points} pts da primeira tentativa.</p>
                                )}
                                {myRankingEntry && myRankingEntry.status !== "registered" && (
                                  <p className="mt-3 text-sm text-white/60">Sua primeira pontuação ({myRankingEntry.points} pts) está guardada neste aparelho e entra no ranking assim que a conexão confirmar.</p>
                                )}
                              </section>
                              <p className="mt-5 px-5 text-center text-sm text-white/45 sm:px-10 lg:px-16">Toque em uma capa para ver as informações do desafio antes de começar. Arraste as fileiras para o lado para ver mais.</p>
                              {selectedChallenge && (() => {
                                const ch = selectedChallenge;
                                const best = challengeBest[ch.id] || 0;
                                const estMin = Math.max(1, Math.round((ch.count * (ch.seconds + 4)) / 60)); // tempo das perguntas + folga de leitura do feedback
                                return (
                                  <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Informações de ${ch.title}`}
                                    onClick={() => setSelectedChallenge(null)}>
                                    <div className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#0b1020] text-white shadow-2xl ring-1 ring-white/15"
                                      onClick={(e) => e.stopPropagation()}>
                                      <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${ch.gradient} sm:h-56`}>
                                        <img src={ch.img} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1020] via-black/25 to-transparent" aria-hidden="true" />
                                        {/* A faixa do título é absoluta e vem depois no DOM:
                                            sem pointer-events-none ela cobre o X (mesmo
                                            transparente à direita) e o toque não fecha. */}
                                        <button type="button" onClick={() => setSelectedChallenge(null)} aria-label="Fechar informações do desafio"
                                          className="absolute right-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-lg font-extrabold text-white ring-1 ring-white/25 transition hover:bg-black/85 active:scale-[.97]">✕</button>
                                        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                                          <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-extrabold ${ageBadge(ch)}`}>{ch.ageLabel}</span>
                                          <h3 className="mt-2 text-3xl font-extrabold leading-tight drop-shadow">{displayTitle(ch)}</h3>
                                        </div>
                                      </div>
                                      <div className="p-5">
                                        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-white/75">
                                          <span>◷ {ch.count} perguntas</span>
                                          <span>⏱ {ch.seconds}s por pergunta</span>
                                          <span>🧒 {ch.ageLabel}</span>
                                          {ch.windowLabel && <span className="font-bold text-amber-200">⏳ {ch.windowLabel}</span>}
                                        </p>
                                        <p className="mt-3 leading-relaxed text-white/85">{ch.desc}</p>
                                        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                                          <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3">
                                            <div className="text-xl font-extrabold">{ch.count}</div>
                                            <div className="text-[11px] uppercase tracking-wide text-white/55">Perguntas</div>
                                          </div>
                                          <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3">
                                            <div className="text-xl font-extrabold">~{estMin}min</div>
                                            <div className="text-[11px] uppercase tracking-wide text-white/55">Duração estimada</div>
                                          </div>
                                          <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3">
                                            <div className="text-xl font-extrabold text-amber-200">{best > 0 ? `${best}` : "—"}</div>
                                            <div className="text-[11px] uppercase tracking-wide text-white/55">{best > 0 ? "Seu recorde (pts)" : "Sem recorde ainda"}</div>
                                          </div>
                                        </div>
                                        {ch.id === RANKING_CHALLENGE_ID && (() => {
                                          const entry = rankingFirst[ch.id] || null;
                                          const typedName = cleanRankingName(rankingName || name || (user && user.displayName) || "");
                                          return (
                                            <div className="mt-4 rounded-xl border border-amber-300/40 bg-amber-500/10 px-4 py-3">
                                              <p className="text-sm font-extrabold text-amber-100">🌍 Ranking mundial: vale a primeira tentativa</p>
                                              {entry && !cleanRankingName(entry.displayName) ? (
                                                <div>
                                                  <p className="mt-1 text-sm leading-relaxed text-white/75">Sua primeira pontuação, <strong className="text-white">{entry.points} pts</strong>, está guardada. Escreva seu nome para ela entrar no ranking.</p>
                                                  <label className="mt-3 block text-sm font-bold text-white/85" htmlFor="ranking-name">Seu nome no ranking</label>
                                                  <Input id="ranking-name" value={rankingName} onChange={(e) => setRankingName(e.target.value)} placeholder={name || "Como você quer aparecer"} maxLength={40} className="mt-1.5" />
                                                  <button type="button" disabled={!typedName} onClick={() => setRankingEntryName(typedName)}
                                                    className="mt-3 w-full rounded-md bg-amber-400 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-black transition enabled:hover:bg-amber-300 enabled:active:scale-[.98] disabled:opacity-40">
                                                    Registrar {entry.points} pts no ranking
                                                  </button>
                                                </div>
                                              ) : entry ? (
                                                <p className="mt-1 text-sm leading-relaxed text-white/75">
                                                  Sua pontuação no ranking é <strong className="text-white">{entry.points} pts</strong>{entry.preRanking ? " (o recorde que você já tinha quando o ranking abriu)" : " (sua primeira tentativa)"} e não muda mais. Jogar de novo melhora só o seu recorde pessoal.
                                                  {entry.status !== "registered" ? " Ela está guardada neste aparelho e entra no ranking assim que a conexão confirmar." : ""}
                                                </p>
                                              ) : best > 0 ? (
                                                <div>
                                                  <p className="mt-1 text-sm leading-relaxed text-white/75">Você já jogou antes do ranking abrir: seu recorde atual, <strong className="text-white">{best} pts</strong>, é a pontuação que entra no ranking, uma única vez. Escreva seu nome e registre.</p>
                                                  <label className="mt-3 block text-sm font-bold text-white/85" htmlFor="ranking-name">Seu nome no ranking</label>
                                                  <Input id="ranking-name" value={rankingName} onChange={(e) => setRankingName(e.target.value)} placeholder={name || "Como você quer aparecer"} maxLength={40} className="mt-1.5" />
                                                  <button type="button" disabled={!typedName} onClick={() => ensurePreRankingEntry(typedName)}
                                                    className="mt-3 w-full rounded-md bg-amber-400 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-black transition enabled:hover:bg-amber-300 enabled:active:scale-[.98] disabled:opacity-40">
                                                    Registrar {best} pts no ranking
                                                  </button>
                                                </div>
                                              ) : (
                                                <div>
                                                  <p className="mt-1 text-sm leading-relaxed text-white/75">A pontuação desta primeira tentativa completa entra no ranking mundial e não muda mais. Depois, tentar de novo melhora só o seu recorde pessoal.</p>
                                                  <label className="mt-3 block text-sm font-bold text-white/85" htmlFor="ranking-name">Seu nome no ranking</label>
                                                  <Input id="ranking-name" value={rankingName} onChange={(e) => setRankingName(e.target.value)} placeholder={name || "Como você quer aparecer"} maxLength={40} className="mt-1.5" />
                                                </div>
                                              )}
                                            </div>
                                          );
                                        })()}
                                        <button type="button" onClick={() => startChallenge(ch)}
                                          disabled={ch.id === RANKING_CHALLENGE_ID && !rankingFirst[ch.id] && !(best > 0) && !cleanRankingName(rankingName || name || (user && user.displayName) || "")}
                                          className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-md bg-white px-8 py-4 text-base font-extrabold uppercase tracking-wide text-black shadow-2xl transition enabled:hover:bg-white/85 enabled:active:scale-[.98] disabled:opacity-40">
                                          <span aria-hidden="true">▶</span> Começar desafio
                                        </button>
                                        <button type="button" onClick={() => setSelectedChallenge(null)}
                                          className="mt-2 w-full rounded-md px-8 py-3 text-sm font-semibold text-white/70 underline transition hover:text-white">
                                          Agora não, voltar à vitrine
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ) : local.phase === "end" ? (
                    <div className="text-center">
                      <Confetti count={80} />
                      <div className="text-5xl mb-2" aria-hidden="true">🏆</div>
                      <h3 className="text-2xl font-extrabold">Parabéns{cleanRankingName((rankingFirst[local.challengeId] || {}).displayName || local.rankingName || name) ? ", " + cleanRankingName((rankingFirst[local.challengeId] || {}).displayName || local.rankingName || name) : ""}!</h3>
                      <p className="mt-1 text-white/65">{local.title}</p>
                      <p className="mt-3 text-lg">Você acertou <strong>{local.correctCount}</strong> de {local.questions.length} perguntas</p>
                      <p className="text-4xl font-extrabold gradient-title mt-2">{local.points} pts</p>
                      {local.newRecord ? (
                        <p className="mt-3 inline-block rounded-full border border-amber-300/50 bg-amber-500/20 px-4 py-1.5 font-bold text-amber-100">🏆 Novo recorde do desafio{local.prevBest > 0 ? ` (antes: ${local.prevBest} pts)` : ""}!</p>
                      ) : (
                        <p className="mt-3 text-white/65">Seu recorde neste desafio: <strong className="text-white">{Math.max(local.prevBest, local.points)} pts</strong> — faltaram {Math.max(0, local.prevBest - local.points + 1)} pts para bater.</p>
                      )}
                      {!user && <p className="mt-2 text-xs text-white/45">Recorde salvo neste aparelho. Entrando com o Google, ele acompanha você.</p>}
                      {local.challengeId === RANKING_CHALLENGE_ID && (() => {
                        const entry = rankingFirst[local.challengeId] || null;
                        return (
                          <div className="mx-auto mt-5 max-w-md rounded-2xl border border-amber-300/40 bg-amber-500/10 px-5 py-4 text-left">
                            <p className="text-center text-sm font-extrabold uppercase tracking-wide text-amber-100">🌍 Ranking mundial</p>
                            {entry ? (
                              <p className="mt-2 text-center text-sm leading-relaxed text-white/80">
                                {local.rankingFirstAttempt
                                  ? <>Esta foi sua primeira tentativa: <strong className="text-white">{entry.points} pts</strong> é a pontuação que vale no ranking, e ela não muda mais.</>
                                  : <>Sua pontuação no ranking continua <strong className="text-white">{entry.points} pts</strong>, da primeira tentativa. Esta partida valeu para o recorde pessoal.</>}
                                {myRankingPosition ? <> Você está em <strong className="text-amber-200">{myRankingPosition}º lugar</strong>.</> : entry.status !== "registered" ? " Sua pontuação está guardada neste aparelho e entra no ranking assim que a conexão confirmar." : " Atualizando sua posição…"}
                              </p>
                            ) : (
                              <p className="mt-2 text-center text-sm text-white/80">Sua primeira pontuação entra no ranking mundial assim que o registro confirmar.</p>
                            )}
                            {rankingEntries.length > 0 && (
                              <ol className="mt-3 overflow-hidden rounded-xl border border-white/10">
                                {rankingEntries.slice(0, 5).map((e, i) => {
                                  const mine = (entry && entry.uid && e.uid === entry.uid) || (authUser && e.uid === authUser.uid);
                                  return (
                                    <li key={e.uid || i} className={`flex items-center gap-3 px-3.5 py-2.5 text-sm ${mine ? "bg-amber-500/15 font-extrabold text-amber-100" : "bg-white/[.04] text-white/85"}`}>
                                      <span className="qv-num w-7 shrink-0 text-white/55">{i + 1}º</span>
                                      <span className="min-w-0 flex-1 truncate">{e.displayName}{mine ? " (você)" : ""}</span>
                                      <span className="qv-num shrink-0 font-extrabold">{e.points} pts</span>
                                    </li>
                                  );
                                })}
                              </ol>
                            )}
                            <p className="mt-3 text-center text-sm leading-relaxed text-white/70">Compartilhe seu resultado e desafie a família: vale a primeira pontuação de cada um.</p>
                            <button type="button" onClick={shareChallengeResult}
                              className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-black shadow-2xl transition hover:bg-white/85 active:scale-[.98]">
                              Compartilhar meu resultado
                            </button>
                          </div>
                        );
                      })()}
                      <div className="mt-6 grid gap-3 max-w-sm mx-auto">
                        <Button onClick={() => { const ch = ALL_CHALLENGES.find((c) => c.id === local.challengeId); if (ch && challengeIsLive(ch)) { trackEvent("jogar_de_novo", { modo: "desafios" }); startChallenge(ch); } else { setLocal(null); } }} className="rounded-full">Tentar de novo</Button>
                        <button type="button" onClick={() => setLocal(null)} className="w-full rounded-full px-5 py-3 font-semibold border border-white/25 bg-white/10 text-white hover:bg-white/20 active:scale-[.99] transition">Ver outros desafios</button>
                        <button type="button" onClick={exitLocal} className="w-full rounded-full px-5 py-3 font-semibold text-white/75 underline hover:text-white">Voltar ao início</button>
                      </div>
                    </div>
                  ) : renderLocalQuestion()}
                </Card>
              )}

              {screen === "waiting" && tvGuest && (
                <Card className="text-center">
                  <p className="qv-ed-eyebrow justify-center">Modo TV • controle{tvAdmin ? " • você administra" : ""}</p>
                  <h2 className="qv-headline mt-3">Você entrou, {(name || "jogador").trim().split(" ")[0]}!</h2>
                  <p className="mx-auto mt-3 max-w-sm leading-relaxed text-white/75">Veja na TV: quando a partida começar, aqui no celular aparecem só as alternativas para tocar — mesma letra, cor e forma da televisão.</p>
                  <p className="qv-num mt-5 text-sm font-bold text-white/60">{visiblePlayers.length} {visiblePlayers.length === 1 ? "jogador na sala" : "jogadores na sala"}</p>
                  {tvAdminPlayer && !tvAdmin && (
                    <p className="mt-3 text-sm leading-relaxed text-white/70">Quem administra pelo celular é <strong className="text-[#fdf3e3]">{tvAdminPlayer.name}</strong>: tema, começo e próxima pergunta ficam com essa pessoa.</p>
                  )}
                  {tvClaimButton}
                  {tvAdmin && <div className="text-left">{renderArenaThemePicker()}</div>}
                  <div className="mt-6 flex justify-center">{leaveButton}</div>
                </Card>
              )}

              {screen === "waiting" && tvHost && (
                <div className="qv-tv-grid min-h-0 flex-1">
                  <Card className="qv-tv-card qv-tv-waiting">
                    <div className="mb-2 flex shrink-0 items-start justify-between gap-3">
                      <div>
                        <p className="qv-ed-eyebrow">Modo TV • sala de espera</p>
                        <h2 className="qv-headline-sm mt-2">Quem já entrou pelo celular</h2>
                      </div>
                      {leaveButton}
                    </div>
                    {visiblePlayers.length === 0 ? (
                      <p className="shrink-0 leading-relaxed text-white/70">Ninguém entrou ainda. Mostre o código ou o QR code ao lado — cada pessoa entra pelo próprio celular, sem conta.</p>
                    ) : (
                      <ul className={tvAdminPlayer
                        ? `grid min-h-0 shrink gap-x-8 overflow-hidden border-b border-white/10 ${visiblePlayers.length > 8 ? "grid-cols-2" : "grid-cols-1"}`
                        : "flex shrink-0 flex-wrap gap-x-6 gap-y-1 overflow-hidden border-b border-white/10 pb-2"}>
                        {visiblePlayers.map((pl) => (
                          <li key={pl.id} className={tvAdminPlayer ? "qv-rank-row qv-tv-rank-row" : "flex items-center gap-2 py-1 text-base"}>
                            <span className="inline-flex min-w-0 items-center gap-2 font-medium"><span className="truncate">{pl.name}</span>{pl.id === roomHostId && <span className="qv-badge shrink-0 border border-[#f2c078]/50 text-[#f2c078]">administra pelo celular</span>}</span>
                            <span className="qv-num shrink-0 font-extrabold">{pl.points} pts</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {tvAdminPlayer ? (
                      <p className="mt-6 flex-1 text-xl leading-relaxed text-white/80"><strong className="text-[#fdf3e3]">{tvAdminPlayer.name}</strong> administra pelo celular: o tema e o começo da partida são escolhidos no aparelho dessa pessoa. Ninguém precisa levantar do sofá.</p>
                    ) : (
                      <>
                        <p className="qv-tv-wait-note mt-4 shrink-0 leading-relaxed text-white/70">Quem criou a sala pode entrar pelo celular e tocar em <strong className="text-[#fdf3e3]">Administrar pelo celular</strong> para comandar a partida do sofá. Sem administrador, dá para escolher o tema e começar por esta tela mesmo.</p>
                        {renderArenaThemePicker()}
                      </>
                    )}
                  </Card>
                  {renderTvPanel()}
                </div>
              )}

              {screen === "waiting" && !tvRoom && (
                <Card>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="qv-ed-eyebrow">Arena</p>
                      <h2 className="qv-headline-sm mt-2">Sala de espera</h2>
                    </div>
                    {leaveButton}
                  </div>
                  <p className="text-white/70 mb-4">Aponte a câmera para o QR code ou digite o código para entrar.</p>
                  <div className="flex flex-col items-center gap-4">
                    <QrCode text={roomLink(room || gameCode)} />
                    <button onClick={copyCode} aria-label="Copiar código da sala" className="relative min-h-[56px] border-y-2 border-dashed border-[#f2c078]/50 px-8 py-4 text-center cursor-pointer active:scale-[.99]">
                      <span className="block text-[13px] font-extrabold uppercase tracking-[0.3em] text-[#f2c078]">Código da sala</span>
                      <span className="block text-5xl font-extrabold tracking-[0.25em] font-mono text-[#fdf3e3]">{room || gameCode}</span>
                      {copied && (<span className="absolute -top-3 right-3 bg-emerald-500 text-white text-xs px-2 py-1 rounded-full shadow">Copiado!</span>)}
                    </button>
                    <button type="button" onClick={shareRoomInvite} className="qv-btn qv-btn-primary">Convidar para a sala</button>
                    <p className="text-center text-sm text-white/60">Manda o convite no WhatsApp: quem recebe abre o link e já cai nesta sala, com o código preenchido.</p>
                    <button onClick={async () => { try { await navigator.clipboard.writeText(roomInviteLink(room || gameCode)); trackEvent("compartilhar", { modo: "arena", tipo: "convite_sala", formato: "copiado" }); setCopied(true); setTimeout(()=>setCopied(false),1500);} catch(e){} }} className="qv-btn qv-btn-tertiary qv-btn-sm">Copiar link de entrada</button>
                  </div>

                  <p className="qv-ed-eyebrow mt-8">Quem já entrou</p>
                  <h3 className="qv-headline-sm mt-2 mb-2">Jogadores na sala <span className="qv-num text-white/60">({visiblePlayers.length})</span></h3>
                  <ul className="border-b border-white/10">
                    {visiblePlayers.map((p) => (
                      <li key={p.id} className="qv-rank-row">
                        <span className="font-medium inline-flex items-center gap-2">{p.team && <span className={`w-2.5 h-2.5 rounded-full ${TEAMS[p.team]?.dot || "bg-white/40"}`} />}{p.name}</span>
                        <span className="qv-num font-extrabold">{p.points} pts</span>
                      </li>
                    ))}
                  </ul>

                  {renderArenaThemePicker()}
                </Card>
              )}

              {screen === "game" && phase === "countdown" && tvHost && (
                <div className="qv-tv-grid min-h-0 flex-1">
                  <Card className="qv-tv-card text-center">
                    <div className="mb-2 flex shrink-0 flex-wrap justify-end gap-2">{quitButton}{abandonButton}</div>
                    <div className="qv-ed-eyebrow mb-2 shrink-0 justify-center">{quiz?.name} • Pergunta {qid + 1} de {total}</div>
                    <div className="flex min-h-0 flex-1 items-center justify-center">
                      <div key={countdown} className="pop-anim qv-num qv-tv-countdown font-extrabold text-white">{countdown > 0 ? countdown : "Vai!"}</div>
                    </div>
                    <div className="mt-2 shrink-0 text-2xl text-white/75">Preparem-se — olhem para a TV, respondam pelo celular.</div>
                  </Card>
                  {renderTvPanel()}
                </div>
              )}

              {screen === "game" && phase === "countdown" && tvGuest && (
                <Card className="py-14 text-center">
                  <p className="qv-ed-eyebrow justify-center">Pergunta {qid + 1} de {total} • Veja na TV</p>
                  <div key={countdown} className="pop-anim qv-num mt-4 text-8xl font-extrabold text-white">{countdown > 0 ? countdown : "Vai!"}</div>
                  <p className="mt-4 text-white/75">Prepare o dedo: as alternativas aparecem aqui.</p>
                  <div className="mt-6 flex justify-center">{abandonButton}</div>
                </Card>
              )}

              {screen === "game" && phase === "countdown" && !tvRoom && (
                <Card className="text-center py-10">
                  <div className="flex flex-wrap justify-end gap-2 mb-2">{quitButton}{abandonButton}</div>
                  <div className="qv-ed-eyebrow mb-4 justify-center">{quiz?.name} • Pergunta {qid + 1} de {total}</div>
                  <div key={countdown} className="pop-anim qv-num text-8xl font-extrabold text-white">{countdown > 0 ? countdown : "Vai!"}</div>
                  <div className="mt-4 text-white/75">Prepare-se — acertar rápido vale mais pontos.</div>
                </Card>
              )}

              {screen === "game" && phase === "ranking" && tvHost && (
                <div className="qv-tv-grid min-h-0 flex-1">
                  <Card className={`qv-tv-card ${tvRevealDensity(current, visiblePlayers.length)}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="qv-ed-eyebrow">Modo TV • revelação</p>
                        <h2 className="qv-headline-sm mt-2">Resposta certa</h2>
                      </div>
                      <div className="flex flex-wrap justify-end gap-2">{quitButton}{abandonButton}</div>
                    </div>
                    {current && (
                      <div className="mt-4 flex shrink-0 items-center gap-5 rounded-3xl p-[clamp(.85rem,2.4vh,1.5rem)] text-white" style={{ background: TV_ALTS[current.c].bg }}>
                        <span className="qv-tv-alt-chip grid shrink-0 place-items-center rounded-2xl bg-black/25 font-extrabold" aria-hidden="true">{TV_ALTS[current.c].letter}</span>
                        <div className="min-w-0">
                          <p className="qv-tv-alt-label font-bold uppercase tracking-widest text-white/85">{TV_ALTS[current.c].icon} {TV_ALTS[current.c].label}</p>
                          <p className="qv-tv-answer-text mt-1 font-extrabold">{current.a[current.c]}</p>
                        </div>
                      </div>
                    )}
                    {current?.why && <p className="qv-tv-why mt-4 shrink-0 text-white/85">{current.why}</p>}
                    <p className="qv-ed-eyebrow mt-5 shrink-0">Placar depois da pergunta {qid + 1} de {total}</p>
                    <ul className={`mt-2 grid min-h-0 flex-1 content-start gap-x-8 overflow-hidden border-b border-white/10 ${visiblePlayers.length > 7 ? "grid-cols-2" : "grid-cols-1"}`}>
                      {visiblePlayers.slice().sort((a,b)=> b.points - a.points).map((pl, i) => {
                        const prev = prevPositions[pl.id];
                        const delta = prev ? prev - (i + 1) : 0;
                        return (
                          <li key={pl.id} className="qv-rank-row qv-tv-rank-row">
                            <div className="flex min-w-0 items-center gap-4">
                              <span className="qv-rank-pos">{String(i + 1).padStart(2, "0")}</span>
                              {pl.team && <span className={`h-3 w-3 shrink-0 rounded-full ${TEAMS[pl.team]?.dot}`} />}
                              <span className="truncate font-bold">{pl.name}</span>
                              {delta > 0 && <span className="text-lg font-bold text-emerald-300">▲ {delta}</span>}
                              {delta < 0 && <span className="text-lg font-bold text-rose-300">▼ {Math.abs(delta)}</span>}
                            </div>
                            <span className="qv-num font-extrabold">{pl.points} pts</span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-4 shrink-0">
                      {isHost ? (
                        <Button onClick={nextFromRanking} className="text-2xl">{qid + 1 >= total ? "Ver o pódio" : "Próxima pergunta"}</Button>
                      ) : (
                        <p className="text-xl font-bold text-white/80" aria-live="polite">{qid + 1 >= total ? "Pódio" : "Próxima pergunta"} em {tvAdvanceLeft}s{tvAdminPlayer ? ` — ou agora, pelo celular de ${tvAdminPlayer.name}` : ""}.</p>
                      )}
                      {isHost && <p className="qv-num mt-3 text-sm font-semibold text-white/55" aria-live="polite">Avança sozinho em {tvAdvanceLeft}s se ninguém tocar.</p>}
                    </div>
                  </Card>
                  {renderTvPanel()}
                </div>
              )}

              {screen === "game" && phase === "ranking" && tvGuest && (() => {
                const sorted = visiblePlayers.slice().sort((a,b)=> b.points - a.points);
                const myPos = sorted.findIndex((pl) => pl.id === pid);
                const me = myPos >= 0 ? sorted[myPos] : null;
                const gotIt = current && picked === current.c;
                return (
                  <Card className="text-center">
                    <p className="qv-ed-eyebrow justify-center">Pergunta {qid + 1} de {total} • resultado</p>
                    <h2 className="qv-headline mt-3">{picked === -1 || picked === null ? "O tempo acabou" : gotIt ? "✓ Você acertou!" : "✕ Não foi dessa vez."}</h2>
                    {lastGain !== null && (
                      <p className={`qv-num mt-3 text-4xl font-extrabold ${lastGain > 0 ? "text-emerald-300" : "text-white/50"}`}>{lastGain > 0 ? `+${lastGain} pts` : "+0 pts"}</p>
                    )}
                    {current && (
                      <p className="mt-4 leading-relaxed text-white/80">A certa era a <strong style={{ color: TV_ALTS[current.c].bg }}>{TV_ALTS[current.c].letter} {TV_ALTS[current.c].icon}</strong> — veja a explicação na TV.</p>
                    )}
                    {me && <p className="qv-num mt-5 text-lg font-bold text-[#fdf3e3]">Você está em {myPos + 1}º com {me.points} pts</p>}
                    {tvAdmin ? (
                      <div className="mt-6">
                        <Button onClick={nextFromRanking} className="text-lg">{qid + 1 >= total ? "Ver o pódio" : "Próxima pergunta"}</Button>
                        <p className="qv-num mt-3 text-sm font-semibold text-white/55" aria-live="polite">Você administra pelo celular. Avança sozinho em {tvAdvanceLeft}s se ninguém tocar.</p>
                      </div>
                    ) : (
                      <p className="qv-num mt-3 text-sm text-white/60" aria-live="polite">{qid + 1 >= total ? "Pódio" : "Próxima pergunta"} em {tvAdvanceLeft}s{tvAdminPlayer ? ` — ou pelo celular de ${tvAdminPlayer.name}` : ""}.</p>
                    )}
                    {tvClaimButton}
                    <div className="mt-6 flex flex-wrap justify-center gap-2">{quitButton}{abandonButton}</div>
                  </Card>
                );
              })()}

              {screen === "game" && phase === "ranking" && !tvRoom && (
                <Card>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="qv-ed-eyebrow">Placar</p>
                      <h2 className="qv-headline-sm mt-2 mb-2">Ranking parcial</h2>
                    </div>
                    <div className="flex flex-wrap justify-end gap-2">{quitButton}{abandonButton}</div>
                  </div>
                  <p className="qv-num mb-4 text-sm text-white/75">Depois da pergunta {qid + 1} de {total}{current ? <> • resposta certa: <span className="text-emerald-300 font-semibold">{SHAPES[current.c]?.icon} {current.a[current.c]}</span></> : null}</p>
                  {current?.why && <p className="qv-ed-row mb-6 py-4 leading-relaxed text-white/85">{current.why}</p>}
                  {(visiblePlayers.some(p => p.team)) && (
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {["azul","verde"].map(t => (
                        <div key={t} className="qv-ed-row py-4">
                          <div className={`text-[13px] font-extrabold uppercase tracking-[.18em] ${TEAMS[t].text}`}>{TEAMS[t].label}</div>
                          <div className="qv-num mt-1 text-3xl font-extrabold">{visiblePlayers.filter(p => p.team === t).reduce((acc,p)=>acc+p.points,0)} pts</div>
                        </div>
                      ))}
                    </div>
                  )}
                  <ul className="border-b border-white/10">
                    {visiblePlayers.slice().sort((a,b)=> b.points - a.points).map((p, i) => {
                      const prev = prevPositions[p.id];
                      const delta = prev ? prev - (i + 1) : 0;
                      return (
                        <li key={p.id} className="qv-rank-row">
                          <div className="flex items-center gap-3">
                            <span className="qv-rank-pos">{String(i + 1).padStart(2, "0")}</span>
                            {p.team && <span className={`w-2.5 h-2.5 rounded-full ${TEAMS[p.team]?.dot}`} />}
                            <span className="font-medium">{p.name}</span>
                            {delta > 0 && <span className="text-emerald-300 text-sm font-bold">▲ {delta}</span>}
                            {delta < 0 && <span className="text-rose-300 text-sm font-bold">▼ {Math.abs(delta)}</span>}
                          </div>
                          <span className="qv-num font-extrabold">{p.points} pts</span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-6 text-center">
                    {isHost ? (
                      <Button onClick={nextFromRanking}>{qid + 1 >= total ? "Ver o pódio" : "Próxima pergunta"}</Button>
                    ) : (
                      <div className="text-sm text-white/75">Aguardando o anfitrião avançar…</div>
                    )}
                  </div>
                </Card>
              )}

              {screen === "game" && phase === "question" && tvHost && (
                <div className="qv-tv-grid min-h-0 flex-1">
                  <Card className={`qv-tv-card ${tvQuestionDensity(current)}`}>
                    <div className="flex shrink-0 items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="truncate text-base font-extrabold uppercase tracking-[.18em] text-white/70">{quiz?.name}</div>
                        <div className="qv-num mt-1 text-2xl font-extrabold">Pergunta {qid + 1} de {total}</div>
                      </div>
                      <div className="flex shrink-0 items-center gap-4">
                        <div className={`qv-num qv-tv-timer-num font-extrabold ${tvTimeLeft <= 5 ? "text-amber-300" : "text-[#fdf3e3]"}`} role="timer" aria-label={`Tempo restante: ${tvTimeLeft} segundos`}>{tvTimeLeft}</div>
                        <div className="flex flex-col items-end gap-1">{quitButton}{abandonButton}</div>
                      </div>
                    </div>
                    <div className="mt-3 h-3 shrink-0 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                      <div className={`h-full rounded-full ${tvTimeLeft <= 5 ? "bg-amber-300" : "bg-cyan-300"}`} style={{ width: `${(tvTimeLeft / 15) * 100}%`, transition: "width 200ms linear" }} />
                    </div>
                    <h2 className="qv-tv-question mt-[clamp(.6rem,2.2vh,1.75rem)] shrink-0 font-extrabold text-[#fdf3e3]">{current?.q || "Carregando pergunta..."}</h2>
                    {current?.imageUrl && (
                      <div className="qv-tv-qimg relative mt-3 min-h-0">
                        <img src={current.imageUrl} alt="Imagem da pergunta" className="absolute inset-0 mx-auto h-full w-full rounded-2xl border border-white/10 object-contain" />
                      </div>
                    )}
                    <div className={`mt-[clamp(.6rem,2.2vh,1.75rem)] grid min-h-0 flex-1 grid-cols-2 ${(current?.a || []).length <= 2 ? "qv-tv-alts-2" : "qv-tv-alts"}`} style={{ gap: "var(--tv-gap)" }}>
                      {current?.a?.map((alt, i) => {
                        const t = TV_ALTS[i % TV_ALTS.length];
                        return (
                          <div key={i} className="qv-tv-alt flex items-center gap-4 rounded-3xl p-[clamp(.7rem,2.2vh,1.5rem)] text-white" style={{ background: t.bg }}>
                            <span className="qv-tv-alt-chip grid shrink-0 place-items-center rounded-2xl bg-black/25 font-extrabold" aria-hidden="true">{t.letter}</span>
                            <div className="min-w-0">
                              <p className="qv-tv-alt-label font-bold uppercase tracking-widest text-white/85">{t.icon} {t.label}</p>
                              <p className="qv-tv-alt-text mt-1 font-extrabold">{alt}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
                      <p className="qv-num text-xl font-bold text-white/80" aria-live="polite">{answeredCount} de {visiblePlayers.length} já responderam pelo celular{tvAdminPlayer ? ` • ${tvAdminPlayer.name} administra pelo celular` : ""}</p>
                      {isHost && <button type="button" onClick={showRanking} className="qv-btn qv-btn-secondary">Revelar resposta agora</button>}
                    </div>
                    {visiblePlayers.length > 0 && (
                      <div className="mt-3 shrink-0 border-t border-white/10 pt-3">
                        <ol className="flex flex-nowrap items-baseline gap-x-6 overflow-hidden" aria-label="Placar ao vivo">
                          <li className="qv-ed-eyebrow shrink-0">Placar</li>
                          {visiblePlayers.slice().sort((a,b)=> b.points - a.points).slice(0, 5).map((pl, i) => (
                            <li key={pl.id} className="qv-num shrink-0 truncate text-xl font-bold text-white/85">{i + 1}º {pl.name} <span className="text-[#f2c078]">{pl.points} pts</span></li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </Card>
                  {renderTvPanel()}
                </div>
              )}

              {screen === "game" && phase === "question" && tvGuest && (
                <Card>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-lg font-extrabold text-[#fdf3e3]">{(name || "Jogador").trim()}</p>
                      <p className="qv-num mt-0.5 text-sm font-bold text-white/60">Pergunta {qid + 1} de {total}</p>
                    </div>
                    <p className="qv-ed-eyebrow shrink-0">Veja na TV</p>
                  </div>
                  <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10" role="timer" aria-label={`Tempo restante: ${tvTimeLeft} segundos`}>
                    <div className={`h-full rounded-full ${tvTimeLeft <= 5 ? "bg-amber-300" : "bg-cyan-300"}`} style={{ width: `${(tvTimeLeft / 15) * 100}%`, transition: "width 200ms linear" }} />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {(current?.a || [0,1,2,3]).map((alt, i) => {
                      const t = TV_ALTS[i % TV_ALTS.length];
                      const isPicked = picked === i;
                      return (
                        <button key={i} type="button" disabled={picked !== null} onClick={() => chooseAnswer(i)}
                          aria-label={`Responder alternativa ${t.letter}, ${t.label}`}
                          aria-pressed={isPicked}
                          className="flex min-h-[34svh] flex-col items-center justify-center gap-2 rounded-3xl text-white transition active:scale-[.98] disabled:cursor-default"
                          style={{ background: t.bg, opacity: picked === null || isPicked ? 1 : 0.35, boxShadow: isPicked ? "inset 0 0 0 5px #fdf3e3" : "none" }}>
                          <span className="text-7xl font-extrabold leading-none" aria-hidden="true">{t.letter}</span>
                          <span className="text-4xl leading-none" aria-hidden="true">{t.icon}</span>
                          {isPicked && <span className="text-base font-extrabold">✓ Registrada</span>}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-5 text-center text-base font-semibold text-white/75" aria-live="polite">
                    {picked === null ? "Toque na alternativa certa — a pergunta está na TV." : picked === -1 ? "O tempo acabou. Veja a revelação na TV." : "Resposta registrada ✓ Veja na TV."}
                  </p>
                  {tvAdmin && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <p className="qv-num text-sm font-bold text-white/70" aria-live="polite">Você administra • {answeredCount} de {visiblePlayers.length} responderam</p>
                      <button type="button" onClick={showRanking} className="qv-btn qv-btn-secondary qv-btn-sm">Revelar resposta agora</button>
                    </div>
                  )}
                  {tvClaimButton}
                  <div className="mt-4 flex flex-wrap justify-center gap-2">{quitButton}{abandonButton}</div>
                </Card>
              )}

              {screen === "game" && phase !== "countdown" && phase !== "ranking" && !tvRoom && (
                <Card>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="text-[13px] font-extrabold uppercase tracking-[.18em] text-white/70">{quiz?.name}</div>
                      <div className="qv-num mt-1 text-lg font-extrabold">Pergunta {qid + 1} de {total}</div>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {streak >= 2 && <div className="qv-num font-extrabold text-amber-300" aria-label={`Sequência de ${streak} acertos`}>Sequência x{streak}</div>}
                      {quitButton}
                      {abandonButton}
                    </div>
                  </div>

                  {/* Barra de tempo */}
                  <div className="mb-6">
                    <div className="qv-timer" role="timer" aria-label={`Tempo restante: ${timeLeft} segundos`}>
                      <div className={`qv-timer-fill ${timeLeft <= 5 ? "qv-timer-low" : ""}`} style={{ width: `${(timeLeft / 15) * 100}%` }} />
                    </div>
                    <p className={`qv-num mt-2 text-right text-sm font-bold ${timeLeft <= 5 ? "text-amber-300" : "text-white/60"}`}>{timeLeft}s</p>
                  </div>

                  <h2 className="qv-question mb-6">{current?.q || "Carregando pergunta..."}</h2>
                  {current?.imageUrl && <img src={current.imageUrl} alt="Imagem da pergunta" className="mb-6 max-h-64 w-auto mx-auto rounded-xl border border-white/10" />}

                  <div className="qv-alts grid grid-cols-1 md:grid-cols-2 gap-x-8">
                    {current?.a?.map((alt, i) => {
                      const isPicked = picked === i;
                      const isCorrect = picked !== null && i === current.c;
                      const shape = SHAPES[i % SHAPES.length];
                      const base = "qv-alt";
                      const state = picked === null ? ""
                        : isCorrect ? "qv-alt-correct"
                        : isPicked ? "qv-alt-wrong" : "qv-alt-dim";
                      const motion = isCorrect ? "pop-anim" : isPicked && !isCorrect ? "shake-anim" : "";
                      return (
                        <button key={i} className={`${base} ${state} ${motion}`} onClick={() => chooseAnswer(i)} aria-label={`${shape.label}: ${alt}`}>
                          <div className="flex items-center gap-3">
                            <span className={`shrink-0 w-10 h-10 grid place-items-center rounded-md text-xl font-bold text-white ${shape.chip}`}>{shape.icon}</span>
                            <span className="flex-1">{alt}</span>
                            {picked !== null && (isCorrect || isPicked) && (<span className={`shrink-0 text-sm font-extrabold ${isCorrect ? "text-emerald-300" : "text-rose-300"}`}>{isCorrect ? "✓ Certa" : "✕ Sua resposta"}</span>)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {/* Feedback com tempo de leitura: nada avança sozinho */}
                  {picked !== null && current && (
                    <div role="status" className={`qv-feedback mt-8 ${picked === current.c ? "qv-feedback-ok" : "qv-feedback-bad"}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="qv-headline-sm">
                          {picked === -1 ? "O tempo acabou" : picked === current.c ? "✓ Você acertou!" : "✕ Não foi dessa vez."}
                        </span>
                        {lastGain !== null && (
                          <span className={`qv-num text-2xl font-extrabold ${lastGain > 0 ? "text-emerald-300" : "text-white/50"}`}>
                            {lastGain > 0 ? `+${lastGain} pts` : "+0 pts"}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 leading-relaxed text-white/85">
                        Resposta certa: <strong className="text-emerald-300">{SHAPES[current.c]?.icon} {current.a[current.c]}</strong>
                        {picked >= 0 && picked !== current.c && <> — você marcou <span className="text-rose-200">{SHAPES[picked]?.icon} {current.a[picked]}</span>.</>}
                      </p>
                      {current.why && <p className="mt-3 leading-relaxed text-white/75">{current.why}</p>}
                      <p className="mt-3 text-sm text-white/60">Leia com calma — a próxima etapa só vem quando o anfitrião avançar.</p>
                    </div>
                  )}

                  <div className="mt-6">
                    <p className="qv-ed-eyebrow">Placar</p>
                    <h3 className="qv-headline-sm mb-3 mt-2">Ranking ao vivo</h3>
                    <ul className="border-b border-white/10">
                      {visiblePlayers.slice().sort((a,b)=> b.points - a.points).map((p, i) => (
                        <li key={p.id} className="qv-card-sm flex min-h-[48px] items-center justify-between px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className="qv-rank-pos">{String(i + 1).padStart(2, "0")}</span>
                            {p.team && <span className={`w-2.5 h-2.5 rounded-full ${TEAMS[p.team]?.dot}`} />}
                            <span className="font-medium">{p.name}</span>
                          </div>
                          <span className="qv-num text-sm font-semibold text-white/75">{p.points} pts</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-2 bg-cyan-300 rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="qv-meta qv-num mt-2">Progresso: {pct}% • acertar rápido vale até 1.000 pts + bônus de sequência</div>
                  </div>

                  <div className="mt-6 text-center">
                    {isHost ? (
                      <div className="space-y-2">
                        <Button onClick={showRanking}>
                          {answeredCount >= visiblePlayers.length && visiblePlayers.length > 0
                            ? "Todos responderam — ver ranking parcial"
                            : `Ver ranking parcial (${answeredCount} de ${visiblePlayers.length} responderam)`}
                        </Button>
                        <div className="qv-meta">Você controla o ritmo: avance só quando todo mundo tiver lido o feedback.</div>
                      </div>
                    ) : (
                      <div className="text-sm text-white/60" aria-live="polite">
                        {picked !== null ? "Aguardando o anfitrião avançar…" : "Responda tocando na alternativa."}
                      </div>
                    )}
                  </div>
                </Card>
              )}

              {screen === "end" && tvHost && (
                <>
                  <Confetti count={100} />
                  <div className="qv-tv-grid relative z-10 min-h-0 flex-1">
                    <Card className="qv-tv-card text-center">
                      <div className="flex shrink-0 justify-end">{leaveButton}</div>
                      <p className="qv-ed-eyebrow shrink-0 justify-center">Modo TV • pódio</p>
                      <h1 className="qv-headline mt-2 shrink-0">Fim de jogo!</h1>
                      <h2 className="mt-2 shrink-0 text-xl text-white/75">
                        O grande vencedor é <span className="qv-headline-sm">{visiblePlayers.slice().sort((a,b)=>b.points-a.points)[0]?.name || "—"}</span>
                      </h2>
                      {(visiblePlayers.some(pl => pl.team)) && (
                        <div className="mx-auto mt-3 grid w-full max-w-md shrink-0 grid-cols-2 gap-3">
                          {["azul","verde"].map(t => (
                            <div key={t} className="qv-ed-row py-2">
                              <div className={`text-[13px] font-extrabold uppercase tracking-[.18em] ${TEAMS[t].text}`}>{TEAMS[t].label}</div>
                              <div className="qv-num text-2xl font-extrabold">{visiblePlayers.filter(pl => pl.team === t).reduce((acc,pl)=>acc+pl.points,0)} pts</div>
                            </div>
                          ))}
                        </div>
                      )}
                      <p className="qv-ed-eyebrow mt-4 shrink-0 justify-center">Placar final</p>
                      <ul className={`mx-auto mt-2 grid min-h-0 w-full max-w-3xl flex-1 content-start gap-x-10 overflow-hidden border-b border-white/10 text-left ${visiblePlayers.length > 7 ? "grid-cols-2" : "grid-cols-1"}`}>
                        {visiblePlayers.slice().sort((a,b)=> b.points - a.points).map((pl, i) => (
                          <li key={pl.id + i} className="qv-rank-row qv-tv-rank-row">
                            <span className="inline-flex min-w-0 items-center gap-3 font-medium"><span className="qv-rank-pos">{String(i + 1).padStart(2, "0")}</span>{pl.team && <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${TEAMS[pl.team]?.dot}`} />}<span className="truncate">{pl.name}</span></span>
                            <span className="qv-num shrink-0 font-extrabold">{pl.points} pts</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mx-auto mt-4 grid w-full max-w-sm shrink-0 gap-2">
                        {isHost ? (
                          <Button variant="secondary" onClick={resetUI}>Voltar à sala de espera</Button>
                        ) : (
                          <p className="text-base leading-relaxed text-white/70">{tvAdminPlayer ? `${tvAdminPlayer.name} administra pelo celular e volta todo mundo para a sala de espera.` : "Aguardando voltar para a sala de espera."}</p>
                        )}
                        <button type="button" onClick={leaveRoom} className="qv-btn qv-btn-tertiary qv-btn-block text-rose-200">Sair da sala</button>
                      </div>
                    </Card>
                    {renderTvPanel()}
                  </div>
                </>
              )}

              {screen === "end" && !tvHost && (
                <>
                  <Confetti count={100} />
                  <Card className="text-center relative z-10">
                    <div className="flex justify-end mb-2">{leaveButton}</div>
                    <p className="qv-ed-eyebrow justify-center">{tvRoom ? "Modo TV • pódio" : "Arena • resultado"}</p>
                    <h1 className="qv-headline mt-3 mb-2">Fim de jogo!</h1>
                    <h2 className="mb-6 text-xl text-white/75">
                      O grande vencedor é <span className="qv-headline-sm">{visiblePlayers.slice().sort((a,b)=>b.points-a.points)[0]?.name || "—"}</span>
                    </h2>
                    {(visiblePlayers.some(p => p.team)) && (
                      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mb-4">
                        {["azul","verde"].map(t => (
                          <div key={t} className="qv-ed-row py-4">
                            <div className={`text-[13px] font-extrabold uppercase tracking-[.18em] ${TEAMS[t].text}`}>{TEAMS[t].label}</div>
                            <div className="qv-num text-2xl font-extrabold">{visiblePlayers.filter(p => p.team === t).reduce((acc,p)=>acc+p.points,0)} pts</div>
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="qv-ed-eyebrow mt-6 justify-center">Placar</p>
                    <h3 className="qv-headline-sm mt-2 mb-2">Placar final</h3>
                    <ul className="mx-auto max-w-md border-b border-white/10 text-left">
                      {visiblePlayers.slice().sort((a,b)=> b.points - a.points).map((p, i) => (
                        <li key={p.id + i} className="qv-rank-row">
                          <span className="font-medium inline-flex items-center gap-3"><span className="qv-rank-pos">{String(i + 1).padStart(2, "0")}</span>{p.team && <span className={`w-2.5 h-2.5 rounded-full ${TEAMS[p.team]?.dot}`} />}{p.name}</span>
                          <span className="qv-num font-extrabold">{p.points} pts</span>
                        </li>
                      ))}
                    </ul>
                   <div className="mt-6 grid gap-3 max-w-sm mx-auto">
  {/* Botão chamativo de compartilhar (a tela da TV não tem resultado próprio) */}
  {!tvHost && (
  <button
    onClick={shareResult}
    className="qv-btn qv-btn-primary qv-btn-block"
  >
    Compartilhar meu resultado
  </button>
  )}

  {/* Voltar / Jogar de novo */}
  {(!tvRoom || isHost) ? (
    <Button variant="secondary" onClick={resetUI}>Voltar à sala de espera</Button>
  ) : (
    <p className="text-sm leading-relaxed text-white/65">{tvAdminPlayer ? `${tvAdminPlayer.name} administra pelo celular e volta todo mundo para a sala de espera.` : "Aguardando voltar para a sala de espera."}</p>
  )}
  <button type="button" onClick={leaveRoom} className="qv-btn qv-btn-tertiary qv-btn-block text-rose-200">Sair da sala</button>

  {/* Mini dica opcional */}
  {!tvHost && (
  <div className="text-xs text-white/60 text-center">
    Dica: compartilhar aumenta a disputa e traz novos jogadores para a sala!
  </div>
  )}
</div>

                  </Card>
                </>
              )}
            </div>

            {/* 🎠 Casca do carrossel lateral: desenho inacabado nas
                bordas com página vizinha, setas no computador e base
                de 7 ícones com a página atual destacada. */}
            {navIndex !== null && (
              <>
                {carouselIndex !== null && carouselIndex > 0 && edgeSketch("left")}
                {carouselIndex !== null && carouselIndex < carouselPages.length - 1 && edgeSketch("right")}
                {carouselIndex !== null && carouselIndex > 0 && (
                  <button type="button" onClick={() => goCarouselPage(carouselIndex - 1)}
                    aria-label={`Página anterior: ${carouselPages[carouselIndex - 1].label}`}
                    className="qv-carousel-arrow qv-carousel-arrow-left">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true"><path d="M14.5 5L8 12l6.5 7" /></svg>
                  </button>
                )}
                {carouselIndex !== null && carouselIndex < carouselPages.length - 1 && (
                  <button type="button" onClick={() => goCarouselPage(carouselIndex + 1)}
                    aria-label={`Próxima página: ${carouselPages[carouselIndex + 1].label}`}
                    className="qv-carousel-arrow qv-carousel-arrow-right">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true"><path d="M9.5 5L16 12l-6.5 7" /></svg>
                  </button>
                )}
                <nav className="qv-bottom-nav qv-carousel-nav" aria-label="Abas principais do QuizVerso">
                  {carouselPages.map((page, i) => (
                    <button key={page.label} type="button" onClick={() => goCarouselPage(i)}
                      aria-label={`Ir para a aba ${page.label}`}
                      aria-current={i === navIndex ? "page" : undefined}
                      className={`qv-bottom-nav-item ${i === navIndex ? "qv-bottom-nav-on" : ""}`}>
                      {page.icon}
                      <span>{page.label}</span>
                      <span className="qv-nav-dot" aria-hidden="true" />
                    </button>
                  ))}
                </nav>
              </>
            )}

            {/* 🎉 Popup de subida de nível: parabéns + compartilhar a conquista */}
            {levelUpPopup && (() => {
              const info = levelInfo(profile.xp, profile.levelFloor);
              const jumped = levelUpPopup.level - levelUpPopup.fromLevel;
              return (
                <div className="fixed inset-0 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6" style={{ zIndex: 90 }}
                  onClick={() => setLevelUpPopup(null)}>
                  <div ref={levelUpDialogRef} tabIndex={-1}
                    className="level-up-pop qv-modal relative w-full max-w-md overflow-hidden shadow-2xl outline-none"
                    role="dialog" aria-modal="true" aria-labelledby="levelup-title" aria-describedby="levelup-desc"
                    onClick={(e) => e.stopPropagation()}>
                    <div className="relative h-36 overflow-hidden" aria-hidden="true">
                      <img src="assets/hero-horizonte.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b1020]" />
                    </div>
                    <button type="button" onClick={() => setLevelUpPopup(null)} aria-label="Fechar parabéns de nível"
                      className="qv-close absolute right-3 top-3 z-10 backdrop-blur">✕</button>
                    <div className="px-6 pb-6 pt-1 text-center">
                      <p className="qv-ed-eyebrow justify-center">Novo nível alcançado</p>
                      <h3 id="levelup-title" className="qv-headline mt-3">Parabéns!<br />Nível {levelUpPopup.level}</h3>
                      <p id="levelup-desc" className="mx-auto mt-3 max-w-sm leading-relaxed text-white/85">
                        {jumped > 1
                          ? <>Você saltou do nível {levelUpPopup.fromLevel} direto para o <strong className="text-white">nível {levelUpPopup.level}</strong>. </>
                          : <>Você saiu do nível {levelUpPopup.fromLevel} para o <strong className="text-white">nível {levelUpPopup.level}</strong>. </>}
                        Faltam {info.toNext.toLocaleString("pt-BR")} XP para o nível {levelUpPopup.level + 1} — cada nível pede mais que o anterior.
                      </p>
                      <div className="mt-6 grid gap-2">
                        <button type="button"
                          onClick={() => { const lvl = levelUpPopup.level; setLevelUpPopup(null); shareLevel(lvl); }}
                          className="qv-btn qv-btn-primary qv-btn-block">
                          Compartilhar conquista
                        </button>
                        <button type="button" data-levelup-continue onClick={() => setLevelUpPopup(null)}
                          className="qv-btn qv-btn-secondary qv-btn-block">
                          Continuar jogando
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ❓ Como funciona o XP: a fórmula saiu da tela do Perfil
                e mora aqui, atrás do botão ? (especificação de UX/UI). */}
            {xpHelpOpen && (() => {
              const info = levelInfo(profile.xp, profile.levelFloor);
              return (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
                  role="dialog" aria-modal="true" aria-label="Como funciona o XP"
                  onClick={() => setXpHelpOpen(false)}>
                  <div className="qv-modal relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[20px] p-5 shadow-2xl sm:rounded-[20px] sm:p-6"
                    onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="qv-ed-eyebrow">Sua jornada</p>
                        <h2 className="qv-headline-sm mt-2">Como funciona o XP</h2>
                      </div>
                      <button type="button" onClick={() => setXpHelpOpen(false)} aria-label="Fechar explicação do XP" className="qv-close shrink-0">✕</button>
                    </div>
                    <div className="mt-4 space-y-3 leading-relaxed text-white/80">
                      <p>Concluir uma partida vale <strong className="text-white">50 XP + 5 XP por acerto</strong> (até 100 XP de acertos).</p>
                      <p>Cada nível pede mais que o anterior: do nível 1 para o 2 são <strong className="text-white">150 XP</strong>, e cada nível seguinte pede <strong className="text-white">100 XP a mais</strong> (250, 350, 450...).</p>
                      <p>{info.floored
                        ? <>Seu nível {info.level} foi mantido na troca da regra — ninguém desce de nível — e o próximo patamar fica a <strong className="text-white">{info.toNext.toLocaleString("pt-BR")} XP</strong>.</>
                        : <>Do seu nível {info.level} para o {info.level + 1} são <strong className="text-white">{info.levelCost.toLocaleString("pt-BR")} XP</strong>; faltam {info.toNext.toLocaleString("pt-BR")} XP.</>}</p>
                      <p>Missão diária resgatada vale 30 XP e semanal, 80 XP. A recompensa de retorno avança na trilha de 7 dias. Faltar um dia não tira nada: a jornada espera por você.</p>
                    </div>
                    <button type="button" onClick={() => setXpHelpOpen(false)} className="qv-btn qv-btn-primary qv-btn-block mt-6">Entendi</button>
                  </div>
                </div>
              );
            })()}

            {/* ✅ Modal de confirmação próprio (desistir, abandonar, sair) */}
            {confirmDialog && (
              <div className="fixed inset-0 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6" style={{ zIndex: 80 }}
                role="dialog" aria-modal="true" aria-label={confirmDialog.title}
                onClick={() => setConfirmDialog(null)}>
                <div className="qv-modal relative w-full max-w-md p-6 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}>
                  <button type="button" onClick={() => setConfirmDialog(null)} aria-label="Fechar confirmação"
                    className="qv-close absolute right-3 top-3 z-10">✕</button>
                  <h3 className="qv-headline-sm pr-12">{confirmDialog.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/85">{confirmDialog.message}</p>
                  <div className="mt-6 grid gap-2">
                    <button type="button"
                      onClick={() => { const fn = confirmDialog.onConfirm; setConfirmDialog(null); if (fn) fn(); }}
                      className="qv-btn qv-btn-danger qv-btn-block">
                      {confirmDialog.confirmLabel}
                    </button>
                    <button type="button" autoFocus onClick={() => setConfirmDialog(null)}
                      className="qv-btn qv-btn-secondary qv-btn-block">
                      {confirmDialog.cancelLabel}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }

      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(<App />);
