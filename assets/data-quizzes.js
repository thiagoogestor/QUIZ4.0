// QuizVerso — catálogo de temas e perguntas (dados, sem código do app).
// 72 temas, 20 perguntas por tema (1.440 perguntas). Editar aqui não exige build:
// basta publicar este arquivo (o build só atualiza o selo de versão
// no index.html). Não renomear as chaves dos temas: recordes, álbum
// e salas usam a chave como identidade do tema.

      // 📚 DATASET DEMO (2 quizes). Você pode adicionar mais quizes aqui.
      const QUIZZES = {
        
        "sistema_solar": {
  "name": "Exploradores do Sistema Solar (10 anos)",
  "questions": [
    { "question": "Qual é o planeta mais próximo do Sol?", "answers": ["Vênus", "Terra", "Marte", "Mercúrio"], "correct": 3 },
    { "question": "Qual planeta é famoso por seus grandes anéis feitos de gelo e poeira?", "answers": ["Júpiter", "Saturno", "Urano", "Netuno"], "correct": 1 },
    { "question": "Qual é o nome do nosso planeta?", answers: ["Marte", "Lua", "Terra", "Vênus"], "correct": 2 },
    { "question": "Qual é o 'Planeta Vermelho'?", "answers": ["Júpiter", "Marte", "Vênus", "Saturno"], "correct": 1 },
    { "question": "Qual é o maior planeta do nosso Sistema Solar?", "answers": ["Júpiter", "Saturno", "Terra", "Sol"], "correct": 0 },
    { "question": "O que é o Sol?", "answers": ["Um planeta gigante", "Um cometa", "Uma estrela", "Uma lua brilhante"], "correct": 2 },
    { "question": "Como se chama o satélite natural que gira ao redor da Terra?", "answers": ["Estrela Cadente", "Lua", "Sputnik", "Marte"], "correct": 1 },
    { "question": "Qual planeta é o mais quente do Sistema Solar, mesmo não sendo o mais próximo do Sol?", "answers": ["Mercúrio", "Vênus", "Marte", "Júpiter"], "correct": 1 },
    { "question": "Quais são os dois maiores 'gigantes gasosos' do Sistema Solar?", "answers": ["Terra e Marte", "Vênus e Mercúrio", "Júpiter e Saturno", "Urano e Netuno"], "correct": 2 },
    { "question": "Como se chama a força que nos mantém presos ao chão da Terra?", "answers": ["Magia", "Velocidade", "Gravidade", "Atmosfera"], "correct": 2 },
    { "question": "Quantos planetas existem no nosso Sistema Solar?", "answers": ["Sete", "Oito", "Nove", "Dez"], "correct": 1 },
    { "question": "Qual planeta anão já foi considerado o nono planeta do Sistema Solar?", "answers": ["Ceres", "Eris", "Makemake", "Plutão"], "correct": 3 },
    { "question": "Como se chama o 'cinturão' de rochas espaciais que fica entre Marte e Júpiter?", "answers": ["Anéis de Saturno", "Cinturão de Asteroides", "Nuvem de Oort", "Cinturão de Fótons"], "correct": 1 },
    { "question": "Qual planeta gira 'deitado' de lado em relação aos outros?", "answers": ["Urano", "Netuno", "Júpiter", "Terra"], "correct": 0 },
    { "question": "Qual é o planeta mais distante do Sol?", "answers": ["Urano", "Saturno", "Plutão", "Netuno"], "correct": 3 },
    { "question": "Como se chamam os objetos brilhantes com caudas longas que viajam pelo espaço?", "answers": ["Asteroides", "Cometas", "Meteoros", "Estrelas Cadentes"], "correct": 1 },
    { "question": "Qual o nome da galáxia onde vivemos?", "answers": ["Andrômeda", "Galáxia do Sombreiro", "Via Láctea", "Centaurus A"], "correct": 2 },
    { "question": "Júpiter tem uma mancha gigante que é, na verdade, uma enorme...", "answers": ["Montanha", "Tempestade", "Cratera", "Oceano"], "correct": 1 },
    { "question": "Qual foi o primeiro ser humano a pisar na Lua?", "answers": ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"], "correct": 1 },
    { "question": "Qual o nome dos veículos robóticos enviados para explorar a superfície de Marte?", "answers": ["Satélites", "Sondas", "Rovers", "Ônibus Espaciais"], "correct": 2 }
  ]
},
        "super_animais": {
  "name": "Super Animais (10 anos)",
  "questions": [
    { "question": "Qual é o maior mamífero do mundo?", "answers": ["Elefante Africano", "Baleia Azul", "Tubarão Baleia", "Rinoceronte"], "correct": 1 },
    { "question": "Qual é o animal terrestre mais rápido do mundo?", "answers": ["Leão", "Cavalo", "Guepardo (Chita)", "Avestruz"], "correct": 2 },
    { "question": "Qual é a única ave que consegue voar para trás?", "answers": ["Beija-flor", "Águia", "Coruja", "Andorinha"], "correct": 0 },
    { "question": "Onde vivem os ursos polares?", "answers": ["No Ártico (Polo Norte)", "Na Antártida (Polo Sul)", "No deserto do Saara", "Na floresta Amazônica"], "correct": 0 },
    { "question": "Qual desses animais é um marsupial, famoso por carregar o filhote em uma bolsa?", "answers": ["Coala", "Urso Panda", "Macaco", "Esquilo"], "correct": 0 },
    { "question": "O que os camelos armazenam em suas corcovas?", "answers": ["Água", "Gordura", "Ossos", "Músculos"], "correct": 1 },
    { "question": "Qual desses animais bota ovos, mas é um mamífero?", "answers": ["Pinguim", "Morcego", "Golfinho", "Ornitorrinco"], "correct": 3 },
    { "question": "Quantos corações tem um polvo?", "answers": ["Um", "Dois", "Três", "Oito"], "correct": 2 },
    { "question": "Qual é o animal mais alto do mundo?", "answers": ["Elefante", "Alce", "Girafa", "Hipopótamo"], "correct": 2 },
    { "question": "Como se chama o processo em que a borboleta se desenvolve a partir da lagarta?", "answers": ["Hibernação", "Metamorfose", "Evolução", "Migração"], "correct": 1 },
    { "question": "Qual desses animais não é um réptil?", "answers": ["Cobra", "Jacaré", "Sapo", "Tartaruga"], "correct": 2 },
    { "question": "Qual o nome do animal que é o 'rei da selva'?", "answers": ["Tigre", "Leão", "Onça", "Guepardo"], "correct": 1 },
    { "question": "Que animal constrói barragens em rios?", "answers": ["Lontra", "Castor", "Capivara", "Rato-do-banhado"], "correct": 1 },
    { "question": "Qual desses animais é conhecido por sua incrível capacidade de mudar de cor?", answers: ["Girafa", "Lagarto", "Sapo", "Camaleão"], "correct": 3 },
    { "question": "Qual é o maior peixe do oceano?", "answers": ["Baleia Azul", "Tubarão-Branco", "Tubarão-Baleia", "Lula Gigante"], "correct": 2 },
    { "question": "Qual desses animais dorme de cabeça para baixo?", "answers": ["Coruja", "Morcego", "Preguiça", "Coala"], "correct": 1 },
    { "question": "O Urso Panda se alimenta principalmente de quê?", "answers": ["Peixe", "Bambu", "Frutas", "Mel"], "correct": 1 },
    { "question": "Como se chama um grupo de lobos?", "answers": ["Manada", "Bando", "Alcateia", "Rebanho"], "correct": 2 },
    { "question": "Qual pássaro é famoso por imitar a fala humana?", "answers": ["Papagaio", "Corvo", "Arara", "Tucano"], "correct": 0 },
    { "question": "Qual desses animais passa a maior parte da vida pendurado de cabeça para baixo em árvores?", "answers": ["Macaco", "Bicho-preguiça", "Coala", "Orangotango"], "correct": 1 }
  ]
},
        "geral": {
                name: "Conhecimentos Gerais",
                questions: [
                    { question: "Qual é a capital do Brasil?", answers: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"], correct: 2 },
                    { question: "Quem pintou a Mona Lisa?", answers: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"], correct: 2 },
                    { question: "Qual o maior animal do mundo?", answers: ["Elefante", "Tubarão Baleia", "Baleia Azul", "Girafa"], correct: 2 },
                    { question: "Quem escreveu 'Dom Quixote'?", answers: ["Machado de Assis", "Miguel de Cervantes", "Shakespeare", "Fernando Pessoa"], correct: 1 },
                    { question: "Em que ano o homem pisou na Lua?", answers: ["1969", "1972", "1965", "1980"], correct: 0 },
                    { question: "Qual é o maior rio do mundo em volume de água?", answers: ["Rio Nilo", "Rio Amazonas", "Rio Mississipi", "Rio Yangtzé"], correct: 1 },
                    { question: "Qual a montanha mais alta do mundo?", answers: ["Monte Everest", "K2", "Kangchenjunga", "Lhotse"], correct: 0 },
                    { question: "Qual a fórmula química da água?", answers: ["CO2", "O2", "H2O2", "H2O"], correct: 3 },
                    { question: "Qual país tem o formato de uma bota?", answers: ["Grécia", "Portugal", "Itália", "Espanha"], correct: 2},
                    { question: "Quem foi o inventor da lâmpada elétrica prática?", answers: ["Nikola Tesla", "Thomas Edison", "Graham Bell", "Santos Dumont"], correct: 1},
                    { question: "Qual a capital de Portugal?", answers: ["Madrid", "Porto", "Roma", "Lisboa"], correct: 3},
                    { question: "Quem comandou a expedição portuguesa que chegou ao Brasil em 1500?", answers: ["Cristóvão Colombo", "Vasco da Gama", "Pedro Álvares Cabral", "Américo Vespúcio"], correct: 2},
                    { question: "Qual a moeda oficial do Japão?", answers: ["Yuan", "Won", "Iene", "Rupia"], correct: 2},
                    { question: "Qual o nome do oceano que banha o Brasil?", answers: ["Pacífico", "Índico", "Atlântico", "Ártico"], correct: 2 },
                    { question: "Qual o maior deserto quente do mundo?", answers: ["Saara", "Atacama", "Arábia", "Gobi"], correct: 0},
                    { question: "Qual o plural de 'cidadão'?", answers: ["Cidadãos", "Cidadões", "Cidades", "Cidadãs"], correct: 0 },
                    { question: "Em que continente fica o Egito?", answers: ["Ásia", "Europa", "África", "Oceania"], correct: 2 },
                    { question: "Qual o coletivo de cães?", answers: ["Manada", "Cardume", "Matilha", "Rebanho"], correct: 2 },
                    { question: "Qual o ponto mais alto do Brasil?", answers: ["Pico da Neblina", "Pico 31 de Março", "Monte Roraima", "Pico da Bandeira"], correct: 0 },
                    { question: "Quantos lados tem um heptágono?", answers: ["5", "6", "7", "8"], correct: 2 }
                ]
            },
        "geral2": {
                name: "Conhecimentos Gerais 2",
                questions: [
                    { question: "Qual livro de Miguel de Cervantes é considerado um dos mais vendidos da história?", answers: ["Dom Quixote", "O Senhor dos Anéis", "O Pequeno Príncipe", "Harry Potter"], correct: 0 },
                    { question: "Qual a nacionalidade de Pablo Picasso?", answers: ["Italiana", "Francesa", "Espanhola", "Portuguesa"], correct: 2 },
                    { question: "Qual o metal mais abundante na crosta terrestre?", answers: ["Ferro", "Cobre", "Ouro", "Alumínio"], correct: 3 },
                    { question: "Em que país nasceu a pizza?", answers: ["Grécia", "Itália", "Estados Unidos", "França"], correct: 1 },
                    { question: "Qual destes planetas não tem anéis?", answers: ["Saturno", "Júpiter", "Vênus", "Urano"], correct: 2 },
                    { question: "Quantas patas tem uma aranha?", answers: ["6", "8", "10", "12"], correct: 1 },
                    { question: "Qual a cidade conhecida como a 'Big Apple'?", answers: ["Los Angeles", "Chicago", "Miami", "Nova York"], correct: 3 },
                    { question: "Quem foi a primeira mulher a ganhar um Prêmio Nobel?", answers: ["Marie Curie", "Rosalind Franklin", "Ada Lovelace", "Dorothy Hodgkin"], correct: 0 },
                    { question: "Qual o nome do maior osso do corpo humano?", answers: ["Tíbia", "Fêmur", "Úmero", "Pelve"], correct: 1 },
                    { question: "Quantos dentes tem um ser humano adulto?", answers: ["28", "30", "32", "26"], correct: 2 },
                    { question: "Qual o nome do processo de conversão de açúcar em álcool?", answers: ["Fotossíntese", "Respiração", "Digestão", "Fermentação"], correct: 3 },
                    { question: "Em que país se encontram as ruínas de Machu Picchu?", answers: ["México", "Chile", "Bolívia", "Peru"], correct: 3 },
                    { question: "Qual a capital da Austrália?", answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2 },
                    { question: "Qual o animal que consegue viver sem beber água, obtendo a umidade dos alimentos?", answers: ["Camelo", "Rato-canguru", "Elefante", "Girafa"], correct: 1 },
                    { question: "Qual o nome do criador do personagem de história em quadrinhos 'Tintim'?", answers: ["Goscinny", "Uderzo", "Hergé", "Franquin"], correct: 2 },
                    { question: "Qual o nome do deus do trovão na mitologia nórdica?", answers: ["Odin", "Loki", "Thor", "Freyr"], correct: 2 },
                    { question: "Qual o oceano mais frio do mundo?", answers: ["Pacífico", "Atlântico", "Índico", "Ártico"], correct: 3 },
                    { question: "Qual a cor que resulta da mistura de azul e amarelo?", answers: ["Roxo", "Laranja", "Verde", "Cinza"], correct: 2 },
                    { question: "Qual o nome da primeira pessoa a viajar para o espaço?", answers: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], correct: 2 },
                    { question: "Qual o animal que tem o maior cérebro em proporção ao seu corpo?", answers: ["Humano", "Golfinho", "Elefante", "Formiga"], correct: 3 }
                ]
            },
        "artes": {
                name: "Artes e Entretenimento",
                questions: [
                    { question: "Qual banda de rock é conhecida como 'The Fab Four'?", answers: ["The Rolling Stones", "The Beatles", "Queen", "Led Zeppelin"], correct: 1 },
                    { question: "Quem escreveu a saga 'Harry Potter'?", answers: ["J. R. R. Tolkien", "J. K. Rowling", "George R. R. Martin", "C. S. Lewis"], correct: 1 },
                    { question: "Qual o nome do vocalista da banda Queen?", answers: ["Freddie Mercury", "Elton John", "David Bowie", "Mick Jagger"], correct: 0 },
                    { question: "Qual destes pintores é famoso por cortar a própria orelha?", answers: ["Pablo Picasso", "Claude Monet", "Salvador Dalí", "Vincent van Gogh"], correct: 3 },
                    { question: "Qual filme ganhou o primeiro Oscar de Melhor Animação?", answers: ["A Bela e a Fera", "O Rei Leão", "Toy Story", "Shrek"], correct: 3 },
                    { question: "Quem é o autor da famosa peça 'Romeu e Julieta'?", answers: ["Machado de Assis", "Charles Dickens", "William Shakespeare", "Dante Alighieri"], correct: 2 },
                    { question: "Qual série de TV se passa em Westeros?", answers: ["The Witcher", "Game of Thrones", "Vikings", "The Last Kingdom"], correct: 1 },
                    { question: "Qual cantor é conhecido como o 'Rei do Pop'?", answers: ["Elvis Presley", "James Brown", "Michael Jackson", "Prince"], correct: 2 },
                    { question: "De qual país o tango é uma dança tradicional?", answers: ["Espanha", "Brasil", "México", "Argentina"], correct: 3 },
                    { question: "Qual o nome do bruxo que é o principal vilão em Harry Potter?", answers: ["Dumbledore", "Snape", "Voldemort", "Sirius Black"], correct: 2 },
                    { question: "Quem dirigiu 'Pulp Fiction'?", answers: ["Steven Spielberg", "Martin Scorsese", "Quentin Tarantino", "James Cameron"], correct: 2},
                    { question: "Qual destes não fez parte da equipe dos Vingadores no filme 'Os Vingadores' (2012)?", answers: ["Capitão América", "Homem-Formiga", "Viúva Negra", "Hulk"], correct: 1},
                    { question: "Quem canta a música 'Like a Virgin'?", answers: ["Whitney Houston", "Cyndi Lauper", "Mariah Carey", "Madonna"], correct: 3},
                    { question: "Qual o nome do boneco de madeira que queria ser um menino de verdade?", answers: ["Gepeto", "Grilo Falante", "Pinóquio", "Figaro"], correct: 2},
                    { question: "Em que cidade se passa a série 'La Casa de Papel'?", answers: ["Barcelona", "Madrid", "Lisboa", "Rio de Janeiro"], correct: 1},
                    { question: "Qual o nome do leão protagonista de 'O Rei Leão'?", answers: ["Mufasa", "Scar", "Simba", "Timão"], correct: 2},
                    { question: "Que artista é conhecido pela obra 'O Grito'?", answers: ["Edvard Munch", "Salvador Dalí", "Frida Kahlo", "Claude Monet"], correct: 0},
                    { question: "Qual o nome do carro de 'De Volta para o Futuro'?", answers: ["Ford Mustang", "Ferrari 250 GTO", "Pontiac Trans Am", "DeLorean"], correct: 3},
                    { question: "Qual o nome da personagem principal da saga 'Jogos Vorazes'?", answers: ["Primrose Everdeen", "Katniss Everdeen", "Gale Hawthorne", "Peeta Mellark"], correct: 1},
                    { question: "Quem compôs 'As Quatro Estações'?", answers: ["Bach", "Mozart", "Beethoven", "Vivaldi"], correct: 3}
                ]
            },
        "filmes": {
                name: "Filmes e Séries",
                questions: [
                    { question: "Qual filme apresenta a frase 'Que a Força esteja com você'?", answers: ["Star Trek", "Star Wars", "Blade Runner", "Duna"], correct: 1 },
                    { question: "Na série 'Breaking Bad', qual é o pseudônimo de Walter White?", answers: ["Cap'n Cook", "Jesse", "Gus", "Heisenberg"], correct: 3 },
                    { question: "Qual o nome da inteligência artificial no filme '2001: Uma Odisseia no Espaço'?", answers: ["J.A.R.V.I.S.", "Skynet", "HAL 9000", "GLaDOS"], correct: 2 },
                    { question: "Quem é o diretor da trilogia 'O Cavaleiro das Trevas'?", answers: ["Tim Burton", "Zack Snyder", "J.J. Abrams", "Christopher Nolan"], correct: 3 },
                    { question: "Qual o nome do navio em 'Piratas do Caribe' comandado por Jack Sparrow?", answers: ["O Vingança da Rainha Ana", "O Holandês Voador", "O Pérola Negra", "O Interceptor"], correct: 2 },
                    { question: "Em 'Friends', qual o nome do café onde o grupo se encontra?", answers: ["The Coffee Shop", "Central Perk", "Monk's Café", "The Grind"], correct: 1 },
                    { question: "Que ator interpreta o Homem de Ferro no Universo Cinematográfico Marvel?", answers: ["Chris Evans", "Chris Hemsworth", "Mark Ruffalo", "Robert Downey Jr."], correct: 3 },
                    { question: "Qual o nome do gerente regional da série 'The Office' (versão EUA)?", answers: ["Dwight Schrute", "Jim Halpert", "Michael Scott", "Andy Bernard"], correct: 2 },
                    { question: "Qual o primeiro filme a cores a ganhar o Oscar de Melhor Filme?", answers: ["O Feiticeiro de Oz", "E Tudo o Vento Levou", "Serenata à Chuva", "Branca de Neve"], correct: 1 },
                    { question: "Qual o nome do mundo fantástico da série 'Game of Thrones'?", answers: ["Terra Média", "Nárnia", "Westeros", "Alagaësia"], correct: 2 },
                    { question: "Como era chamado, nos bastidores, o tubarão mecânico do filme de Steven Spielberg de 1975?", answers: ["Jaws", "Bruce", "Deep Blue", "Moby Dick"], correct: 1},
                    { question: "Na série 'Stranger Things', qual o nome do mundo invertido?", answers: ["The Underneath", "The Abyss", "The Upside Down", "The Nether"], correct: 2},
                    { question: "Qual destes filmes não foi dirigido por Martin Scorsese?", answers: ["Taxi Driver", "O Poderoso Chefão", "Touro Indomável", "Bons Companheiros"], correct: 1},
                    { question: "Qual a cor do sabre de luz de Luke Skywalker em 'O Retorno de Jedi'?", answers: ["Azul", "Vermelho", "Roxo", "Verde"], correct: 3},
                    { question: "Qual o nome da personagem de Keanu Reeves em 'Matrix'?", answers: ["Morpheus", "Cypher", "Neo", "Agente Smith"], correct: 2},
                    { question: "Qual o nome da casa de Hogwarts a que Harry Potter pertence?", answers: ["Sonserina", "Lufa-Lufa", "Grifinória", "Corvinal"], correct: 2},
                    { question: "Qual o nome do palhaço assassino no filme 'It'?", answers: ["Coringa", "Pennywise", "Krusty", "Bozo"], correct: 1},
                    { question: "Quem interpreta a personagem 'Eleven' na série 'Stranger Things'?", answers: ["Sadie Sink", "Millie Bobby Brown", "Maya Hawke", "Natalia Dyer"], correct: 1},
                    { question: "Qual o nome do império do mal em 'Star Wars'?", answers: ["A Primeira Ordem", "A Aliança Rebelde", "O Império Galáctico", "A República"], correct: 2},
                    { question: "Em que filme a personagem diz 'Eu vejo gente morta'?", answers: ["O Exorcista", "O Iluminado", "Poltergeist", "O Sexto Sentido"], correct: 3}
                ]
            },
         "historia_brasil": {
        "name": "História do Brasil",
        "questions": [
            { "question": "Qual foi a primeira capital do Brasil?", "answers": ["Rio de Janeiro", "São Paulo", "Salvador", "Olinda"], "correct": 2 },
            { "question": "A Lei Áurea, que aboliu a escravidão no Brasil, foi assinada em que ano?", "answers": ["1822", "1888", "1889", "1850"], "correct": 1 },
            { "question": "Quem proclamou a Independência do Brasil?", "answers": ["Dom João VI", "Dom Pedro I", "Dom Pedro II", "Marechal Deodoro da Fonseca"], "correct": 1 },
            { "question": "Qual o nome do movimento separatista ocorrido em Minas Gerais no século XVIII?", "answers": ["Guerra dos Mascates", "Revolta de Beckman", "Inconfidência Mineira", "Conjuração Baiana"], "correct": 2 },
            { "question": "O período conhecido como 'Estado Novo' foi uma ditadura liderada por qual presidente?", "answers": ["Juscelino Kubitschek", "Jânio Quadros", "João Goulart", "Getúlio Vargas"], "correct": 3 },
            { "question": "Qual o nome do tratado que dividia as terras recém-descobertas entre Portugal e Espanha?", "answers": ["Tratado de Madri", "Tratado de Tordesilhas", "Tratado de Utrecht", "Tratado de Santo Ildefonso"], "correct": 1 },
            { "question": "A Proclamação da República do Brasil ocorreu em qual data?", "answers": ["7 de Setembro de 1822", "13 de Maio de 1888", "15 de Novembro de 1889", "21 de Abril de 1792"], "correct": 2 },
            { "question": "Qual foi o principal ciclo econômico do Brasil Colonial no século XVIII?", "answers": ["Ciclo do Pau-Brasil", "Ciclo do Açúcar", "Ciclo do Ouro", "Ciclo do Café"], "correct": 2 },
            { "question": "Como ficou conhecida a guerra que envolveu o Brasil, Argentina e Uruguai contra o Paraguai?", "answers": ["Guerra do Chaco", "Guerra do Pacífico", "Guerra da Cisplatina", "Guerra do Paraguai"], "correct": 3 },
            { "question": "Qual presidente foi responsável pela construção de Brasília?", "answers": ["Getúlio Vargas", "Eurico Gaspar Dutra", "Juscelino Kubitschek", "João Goulart"], "correct": 2 },
            { "question": "Quem foi Zumbi dos Palmares?", "answers": ["Um bandeirante famoso", "O último líder do Quilombo dos Palmares", "Um poeta do arcadismo", "Um inconfidente mineiro"], "correct": 1 },
            { "question": "O que foi a 'Revolta da Vacina'?", "answers": ["Um protesto contra a falta de vacinas", "Uma revolta popular contra a vacinação obrigatória", "Uma campanha de vacinação em massa", "Uma guerra por patentes de vacinas"], "correct": 1 },
            { "question": "Qual o nome do movimento político que pedia a volta das eleições diretas durante a Ditadura Militar?", "answers": ["Caras-Pintadas", "Movimento dos Sem Terra", "Diretas Já", "Tropicália"], "correct": 2 },
            { "question": "Qual foi a principal atividade econômica dos primeiros 30 anos da colonização portuguesa no Brasil?", "answers": ["Mineração de ouro", "Cultivo de cana-de-açúcar", "Extração de pau-brasil", "Criação de gado"], "correct": 2 },
            { "question": "O que foram as 'capitanias hereditárias'?", "answers": ["Províncias governadas por militares", "Territórios indígenas demarcados", "Lotes de terra doados pela Coroa a nobres", "Cidades fundadas pelos jesuítas"], "correct": 2 },
            { "question": "Qual imperador brasileiro reinou por quase 50 anos, de 1840 a 1889?", "answers": ["Dom Pedro I", "Dom João VI", "Dom Pedro II", "Dom Sebastião"], "correct": 2 },
            { "question": "A 'Semana de Arte Moderna' de 1922, que revolucionou a cultura brasileira, ocorreu em qual cidade?", "answers": ["Rio de Janeiro", "Salvador", "Recife", "São Paulo"], "correct": 3 },
            { "question": "Qual o nome dado aos exploradores que adentravam o sertão em busca de riquezas e indígenas para escravizar?", "answers": ["Jesuítas", "Tropeiros", "Bandeirantes", "Coronéis"], "correct": 2 },
            { "question": "Qual foi o motivo da transferência da corte portuguesa para o Brasil em 1808?", "answers": ["Uma crise econômica em Portugal", "A busca por ouro no Brasil", "A invasão de Portugal pelas tropas de Napoleão", "A proclamação da república em Portugal"], "correct": 2 },
            { "question": "Qual presidente sofreu impeachment em 1992, após uma grande mobilização popular?", "answers": ["José Sarney", "Fernando Collor de Mello", "Itamar Franco", "Fernando Henrique Cardoso"], "correct": 1 }
        ]
    },
        "historia_brasil_2": {
    "name": "História do Brasil 2",
    "questions": [
      { "question": "Qual foi a maior revolta de escravizados do Brasil, ocorrida em Salvador em 1835 e liderada por muçulmanos?", "answers": ["Balaiada", "Sabinada", "Revolta dos Malês", "Cabanagem"], "correct": 2 },
      { "question": "Como ficou conhecida a expedição liderada por militares que percorreu mais de 25.000 km pelo interior do Brasil entre 1925 e 1927?", "answers": ["Guerra de Canudos", "Coluna Prestes", "Guerra do Contestado", "Revolta da Chibata"], "correct": 1 },
      { "question": "Qual o nome do plano econômico do governo de José Sarney que congelou preços e criou uma nova moeda, o Cruzado?", "answers": ["Plano Real", "Plano Bresser", "Plano Verão", "Plano Cruzado"], "correct": 3 },
      { "question": "A Guerra dos Farrapos, a mais longa revolta brasileira, resultou na proclamação de qual república independente?", "answers": ["República de Canudos", "República de Palmares", "República Rio-Grandense", "República Juliana"], "correct": 2 },
      { "question": "O lema 'É proibido proibir' marcou qual movimento cultural e de contracultura no Brasil no final dos anos 60?", "answers": ["Bossa Nova", "Jovem Guarda", "Tropicália", "Cinema Novo"], "correct": 2 },
      { "question": "Qual era o principal objetivo das Entradas e Bandeiras no período colonial?", "answers": ["Catequizar indígenas", "Demarcar fronteiras", "Capturar indígenas e procurar metais preciosos", "Fundar cidades no litoral"], "correct": 2 },
      { "question": "Quem foi o líder da Revolta da Chibata, que lutou contra os castigos corporais na Marinha do Brasil?", "answers": ["Zumbi dos Palmares", "Tiradentes", "Antônio Conselheiro", "João Cândido"], "correct": 3 },
      { "question": "A criação de qual empresa estatal, em 1953, foi resultado da campanha nacional 'O petróleo é nosso'?", "answers": ["Vale do Rio Doce", "Eletrobras", "Petrobras", "Embraer"], "correct": 2 },
      { "question": "Qual batalha, em 1648 e 1649, foi decisiva para a expulsão dos holandeses de Pernambuco?", "answers": ["Batalha Naval do Riachuelo", "Batalha dos Guararapes", "Batalha do Monte das Tabordas", "Batalha do Jenipapo"], "correct": 1 },
      { "question": "O que foi o 'Ciclo da Borracha' no final do século XIX e início do XX?", "answers": ["A produção de pneus para a indústria automobilística", "A extração de látex na Amazônia para exportação", "A invenção da borracha sintética", "Uma crise na indústria calçadista"], "correct": 1 },
      { "question": "Qual constituição instituiu o voto direto para presidente e a separação entre Igreja e Estado no Brasil?", "answers": ["Constituição da Mandioca", "Constituição Cidadã", "Constituição de 1891", "Constituição do Império"], "correct": 2 },
      { "question": "A 'Noite da Agonia' foi o evento em que Dom Pedro I dissolveu qual órgão político em 1823?", "answers": ["O Senado", "A Câmara dos Deputados", "O Conselho de Estado", "A Assembleia Constituinte"], "correct": 3 },
      { "question": "Qual o nome do movimento messiânico liderado por Antônio Conselheiro no sertão da Bahia?", "answers": ["Guerra do Contestado", "Cangaço", "Guerra de Canudos", "Sedição de Juazeiro"], "correct": 2 },
      { "question": "O que foi a 'Política do Café com Leite' durante a República Velha?", "answers": ["Um incentivo à produção de laticínios", "Um acordo entre as oligarquias de SP e MG para alternar na presidência", "A criação de cafeterias estatais", "Uma lei que proibia a exportação de café e leite"], "correct": 1 },
      { "question": "A Bossa Nova, movimento musical brasileiro, surgiu em qual cidade no final da década de 1950?", "answers": ["São Paulo", "Salvador", "Belo Horizonte", "Rio de Janeiro"], "correct": 3 },
      { "question": "Qual o nome do Tratado de 1750 que redefiniu as fronteiras entre as colônias portuguesas e espanholas na América do Sul?", "answers": ["Tratado de Tordesilhas", "Tratado de Madri", "Tratado de Santo Ildefonso", "Tratado de Utrecht"], "correct": 1 },
      { "question": "A Inconfidência Carioca de 1794, diferentemente da Mineira, foi inspirada por qual evento internacional?", "answers": ["Independência dos EUA", "Revolução Francesa", "Revolução Industrial", "Unificação da Alemanha"], "correct": 1 },
      { "question": "Qual presidente brasileiro renunciou em 1961, após sete meses de mandato?", "answers": ["Getúlio Vargas", "Fernando Collor", "Jânio Quadros", "João Goulart"], "correct": 2 },
      { "question": "Qual foi a 'Lei de Terras' de 1850?", "answers": ["Uma lei que distribuía terras aos imigrantes", "A primeira lei de reforma agrária", "Uma lei que proibia a posse de terra por posse, exigindo a compra", "Uma lei que demarcava terras indígenas"], "correct": 2 },
      { "question": "O que foi o 'Milagre Econômico' (1968-1973)?", "answers": ["Um período de inflação zero", "Um período de alto crescimento do PIB durante a ditadura militar", "A descoberta de grandes reservas de petróleo", "O perdão da dívida externa brasileira"], "correct": 1 }
    ]
  },
         "historia": {
                name: "História do Mundo",
                questions: [
                    { question: "Em que ano começou a Primeira Guerra Mundial?", answers: ["1912", "1914", "1916", "1918"], correct: 1 },
                    { question: "Quem foi o primeiro imperador de Roma?", answers: ["Júlio César", "Nero", "Augusto", "Calígula"], correct: 2 },
                    { question: "Qual civilização antiga construiu Machu Picchu?", answers: ["Astecas", "Maias", "Incas", "Egípcios"], correct: 2 },
                    { question: "A Queda do Muro de Berlim ocorreu em que ano?", answers: ["1985", "1987", "1989", "1991"], correct: 2 },
                    { question: "Quem foi o líder da Revolução Cubana?", answers: ["Che Guevara", "Fulgencio Batista", "Fidel Castro", "Camilo Cienfuegos"], correct: 2 },
                    { question: "Qual o nome do navio em que Charles Darwin viajou?", answers: ["HMS Victory", "HMS Endeavour", "HMS Beagle", "HMS Discovery"], correct: 2 },
                    { question: "Qual o nome da famosa rainha do Egito que se aliou a Roma?", answers: ["Nefertiti", "Hatshepsut", "Cleópatra", "Nefertari"], correct: 2 },
                    { question: "Em que país começou a Renascença?", answers: ["França", "Espanha", "Portugal", "Itália"], correct: 3 },
                    { question: "Quem era o presidente dos EUA durante a Guerra Civil Americana?", answers: ["Thomas Jefferson", "Andrew Jackson", "Abraham Lincoln", "Ulysses S. Grant"], correct: 2 },
                    { question: "Qual o nome da doença que causou a 'Peste Negra' na Europa?", answers: ["Varíola", "Tuberculose", "Peste Bubônica", "Cólera"], correct: 2 },
                    { question: "Qual rainha consorte foi executada durante a Revolução Francesa?", answers: ["Catarina de Médici", "Joana d'Arc", "Maria Antonieta", "Isabel I"], correct: 2},
                    { question: "Em que ano terminou a Segunda Guerra Mundial?", answers: ["1943", "1944", "1945", "1946"], correct: 2},
                    { question: "Qual império foi governado por Gengis Khan?", answers: ["Império Romano", "Império Mongol", "Império Otomano", "Império Persa"], correct: 1},
                    { question: "Qual a cidade que foi soterrada pela erupção do vulcão Vesúvio em 79 d.C.?", answers: ["Roma", "Florença", "Atenas", "Pompeia"], correct: 3},
                    { question: "Quem proferiu a famosa frase 'Eu tenho um sonho'?", answers: ["Nelson Mandela", "Malcolm X", "Martin Luther King Jr.", "Barack Obama"], correct: 2},
                    { question: "A 'Guerra dos Cem Anos' foi travada entre que países?", answers: ["Inglaterra e Espanha", "França e Alemanha", "Inglaterra e França", "Espanha e Portugal"], correct: 2},
                    { question: "Qual o nome da primeira mulher a voar para o espaço?", answers: ["Sally Ride", "Valentina Tereshkova", "Svetlana Savitskaya", "Mae Jemison"], correct: 1},
                    { question: "Qual o nome do código de leis da Babilônia antiga?", answers: ["Código de Hamurabi", "As Doze Tábuas", "As Leis de Manu", "O Livro dos Mortos"], correct: 0},
                    { question: "Qual o nome do movimento liderado por Martinho Lutero no século XVI?", answers: ["A Contrarreforma", "O Iluminismo", "A Reforma Protestante", "O Humanismo"], correct: 2},
                    { question: "Quem foi o líder anti-apartheid que se tornou presidente da África do Sul em 1994?", answers: ["Desmond Tutu", "F. W. de Klerk", "Nelson Mandela", "Thabo Mbeki"], correct: 2}
                ]
            },
        "historia_mundo_novo": {
        "name": "História do Mundo 2",
        "questions": [
            { "question": "Qual império construiu a famosa estrada 'Caminho Real Persa'?", "answers": ["Império Romano", "Império Aquemênida (Persa)", "Império Babilônico", "Império Egípcio"], "correct": 1 },
            { "question": "A Guerra Fria foi um conflito ideológico entre quais duas superpotências?", "answers": ["Alemanha e Japão", "Reino Unido e França", "Estados Unidos e União Soviética", "China e Índia"], "correct": 2 },
            { "question": "Qual foi a invenção de Johannes Gutenberg que revolucionou a disseminação do conhecimento?", "answers": ["O telescópio", "A bússola", "A pólvora", "A prensa de tipos móveis"], "correct": 3 },
            { "question": "Quem foi o líder dos hunos, conhecido como o 'Flagelo de Deus'?", "answers": ["Gengis Khan", "Átila", "Alexandre, o Grande", "Tamerlão"], "correct": 1 },
            { "question": "Em que cidade antiga se localizavam os Jardins Suspensos, uma das Sete Maravilhas do Mundo Antigo?", "answers": ["Atenas", "Roma", "Babilônia", "Alexandria"], "correct": 2 },
            { "question": "Qual evento marcou o início da Idade Média?", "answers": ["A queda do Império Romano do Ocidente", "A descoberta da América", "A invenção da escrita", "A Revolução Francesa"], "correct": 0 },
            { "question": "A Revolução Industrial começou em que país?", "answers": ["França", "Alemanha", "Estados Unidos", "Inglaterra"], "correct": 3 },
            { "question": "Qual filósofo grego foi o mestre de Platão?", "answers": ["Aristóteles", "Sócrates", "Heráclito", "Pitágoras"], "correct": 1 },
            { "question": "O que foi o 'Dia D' durante a Segunda Guerra Mundial?", "answers": ["O ataque a Pearl Harbor", "O desembarque dos Aliados na Normandia", "A rendição da Alemanha", "O lançamento da bomba atômica"], "correct": 1 },
            { "question": "Qual civilização pré-colombiana é famosa por seu avançado conhecimento em astronomia e matemática, incluindo o conceito do zero?", "answers": ["Incas", "Astecas", "Maias", "Olmecas"], "correct": 2 },
            { "question": "Quem foi o primeiro presidente dos Estados Unidos?", "answers": ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], "correct": 2 },
            { "question": "A 'Rota da Seda' era uma rede de rotas comerciais que ligava a China a qual continente?", "answers": ["África", "América", "Europa", "Oceania"], "correct": 2 },
            { "question": "Qual era o principal objetivo das Cruzadas medievais?", "answers": ["Estabelecer novas rotas comerciais", "Conquistar Jerusalém e a Terra Santa", "Espalhar o budismo pela Europa", "Explorar o continente americano"], "correct": 1 },
            { "question": "Qual evento em 1929 desencadeou a 'Grande Depressão'?", "answers": ["O início da Primeira Guerra Mundial", "A quebra da Bolsa de Valores de Nova York", "A Revolução Russa", "A assinatura do Tratado de Versalhes"], "correct": 1 },
            { "question": "O que foi a 'Primavera Árabe'?", "answers": ["Um festival cultural no Oriente Médio", "Uma série de protestos e revoluções populares no mundo árabe", "A descoberta de petróleo na Arábia Saudita", "Um acordo de paz entre Israel e Palestina"], "correct": 1 },
            { "question": "Qual faraó egípcio é famoso por seu túmulo intacto, descoberto em 1922?", "answers": ["Ramsés II", "Cleópatra", "Quéops", "Tutancâmon"], "correct": 3 },
            { "question": "Quem foi o líder da União Soviética durante a Segunda Guerra Mundial?", "answers": ["Lenin", "Trotsky", "Stalin", "Khrushchev"], "correct": 2 },
            { "question": "O que estabeleceu a Magna Carta, assinada na Inglaterra em 1215?", "answers": ["A abolição da monarquia", "A independência das colônias americanas", "Limites ao poder do rei e garantia de direitos", "A criação da Igreja Anglicana"], "correct": 2 },
            { "question": "Em que país ocorreu a Revolução dos Cravos, um golpe militar pacífico em 1974?", "answers": ["Espanha", "Grécia", "Itália", "Portugal"], "correct": 3 },
            { "question": "Qual império governou a Índia antes da colonização britânica?", "answers": ["Império Otomano", "Império Mongol", "Império Gupta", "Império Mogol"], "correct": 3 }
        ]
    },
        "eventos_historicos": {
        "name": "Eventos Históricos",
        "questions": [
            { "question": "A Tomada da Bastilha é o evento que marca o início de qual revolução?", "answers": ["Revolução Russa", "Revolução Americana", "Revolução Francesa", "Revolução Industrial"], "correct": 2 },
            { "question": "A Viagem de Colombo ao 'Novo Mundo' ocorreu em que ano?", "answers": ["1492", "1500", "1488", "1607"], "correct": 0 },
            { "question": "Qual evento deu início à Primeira Guerra Mundial em 1914?", "answers": ["A invasão da Polônia", "O assassinato do arquiduque Francisco Ferdinando", "O afundamento do Lusitania", "A Revolução Russa"], "correct": 1 },
            { "question": "O fim do Apartheid na África do Sul levou à eleição de qual líder em 1994?", "answers": ["Desmond Tutu", "F.W. de Klerk", "Thabo Mbeki", "Nelson Mandela"], "correct": 3 },
            { "question": "Qual foi o propósito da Conferência de Berlim de 1884-1885?", "answers": ["Discutir o fim da escravidão", "Dividir o continente africano entre as potências europeias", "Criar a Liga das Nações", "Estabelecer a paz após a Primeira Guerra Mundial"], "correct": 1 },
            { "question": "A Crise dos Mísseis de Cuba foi um confronto tenso entre quais dois países?", "answers": ["Cuba e Brasil", "Estados Unidos e Cuba", "União Soviética e China", "Estados Unidos e União Soviética"], "correct": 3 },
            { "question": "O Renascimento foi um movimento cultural que floresceu em qual período histórico?", "answers": ["Idade Antiga", "Idade Média", "Idade Moderna", "Idade Contemporânea"], "correct": 2 },
            { "question": "Qual evento de 1969 é considerado um marco na Corrida Espacial?", "answers": ["O lançamento do Sputnik 1", "O primeiro homem no espaço", "A chegada do homem à Lua", "A criação da NASA"], "correct": 2 },
            { "question": "A Batalha de Stalingrado foi um ponto de virada crucial em qual guerra?", "answers": ["Primeira Guerra Mundial", "Guerra do Vietnã", "Segunda Guerra Mundial", "Guerra da Coreia"], "correct": 2 },
            { "question": "O que foi a 'Noite dos Cristais' na Alemanha Nazista?", "answers": ["Uma celebração de Ano Novo", "Um ataque violento contra judeus e suas propriedades", "A assinatura de um acordo de paz", "A inauguração de uma catedral de cristal"], "correct": 1 },
            { "question": "Qual foi o resultado da Batalha de Waterloo em 1815?", "answers": ["A vitória de Napoleão Bonaparte", "A derrota final de Napoleão Bonaparte", "O início da Revolução Francesa", "A unificação da Alemanha"], "correct": 1 },
            { "question": "O que foi a 'Marcha para o Oeste' nos Estados Unidos?", "answers": ["Uma peregrinação religiosa", "A expansão territorial em direção ao Oceano Pacífico", "Uma campanha militar na Europa", "Uma corrida do ouro na África"], "correct": 1 },
            { "question": "A construção do Muro de Berlim em 1961 teve como objetivo:", "answers": ["Proteger a cidade de inundações", "Celebrar a unificação da Alemanha", "Impedir a fuga de pessoas da Alemanha Oriental para a Ocidental", "Criar uma barreira comercial"], "correct": 2 },
            { "question": "A Peste Negra, que devastou a Europa no século XIV, foi causada por:", "answers": ["Um vírus transportado pelo ar", "Uma bactéria transmitida por pulgas de ratos", "Contaminação da água", "Uma maldição divina"], "correct": 1 },
            { "question": "O Massacre da Praça da Paz Celestial em 1989 ocorreu em qual país?", "answers": ["Japão", "Coreia do Sul", "China", "Vietnã"], "correct": 2 },
            { "question": "A Declaração de Independência dos Estados Unidos foi adotada em qual ano?", "answers": ["1776", "1789", "1812", "1865"], "correct": 0 },
            { "question": "O que foi o Iluminismo?", "answers": ["Um movimento artístico", "Um período de descobertas científicas", "Um movimento intelectual que valorizava a razão", "Uma seita religiosa"], "correct": 2 },
            { "question": "A Guerra do Vietnã opôs o Vietnã do Norte, comunista, a qual outro lado?", "answers": ["À China, que invadiu o país", "Aos Estados Unidos e ao Vietnã do Sul", "À União Soviética", "À Coreia do Norte"], "correct": 1 },
            { "question": "O que foi a 'Caça às Bruxas de Salém'?", "answers": ["Um festival de Halloween", "Um período de histeria e perseguição por bruxaria na América colonial", "Uma peça de teatro famosa", "Uma batalha histórica"], "correct": 1 },
            { "question": "O Tratado de Versalhes, assinado em 1919, impôs duras sanções a qual país?", "answers": ["Rússia", "França", "Reino Unido", "Alemanha"], "correct": 3 }
        ]
    },
    "figuras_historicas": {
        "name": "Figuras Históricas",
        "questions": [
            { "question": "Quem foi a rainha egípcia famosa por sua aliança com os líderes romanos Júlio César e Marco Antônio?", "answers": ["Nefertiti", "Hatshepsut", "Cleópatra", "Nefertari"], "correct": 2 },
            { "question": "Qual líder macedônio conquistou um vasto império que se estendia da Grécia à Índia?", "answers": ["Leônidas", "Péricles", "Alexandre, o Grande", "Filipe II"], "correct": 2 },
            { "question": "Quem foi o líder do movimento pelos direitos civis nos Estados Unidos, conhecido pelo discurso 'Eu Tenho um Sonho'?", "answers": ["Malcolm X", "Martin Luther King Jr.", "Rosa Parks", "Nelson Mandela"], "correct": 1 },
            { "question": "Qual cientista desenvolveu a teoria da evolução através da seleção natural?", "answers": ["Gregor Mendel", "Louis Pasteur", "Isaac Newton", "Charles Darwin"], "correct": 3 },
            { "question": "Quem foi a heroína francesa que liderou o exército contra os ingleses durante a Guerra dos Cem Anos?", "answers": ["Maria Antonieta", "Catarina de Médici", "Joana d'Arc", "Eleonor da Aquitânia"], "correct": 2 },
            { "question": "Qual imperador romano é famoso por, supostamente, ter incendiado Roma?", "answers": ["Augusto", "Calígula", "Nero", "Trajano"], "correct": 2 },
            { "question": "Quem liderou a expedição que realizou a primeira circum-navegação da Terra?", "answers": ["Cristóvão Colombo", "Vasco da Gama", "Fernão de Magalhães", "James Cook"], "correct": 2 },
            { "question": "Qual artista e inventor do Renascimento é famoso por pintar a 'Mona Lisa' e 'A Última Ceia'?", "answers": ["Michelangelo", "Rafael", "Donatello", "Leonardo da Vinci"], "correct": 3 },
            { "question": "Quem foi o líder da Revolução Bolchevique na Rússia em 1917?", "answers": ["Stalin", "Trotsky", "Lenin", "Czar Nicolau II"], "correct": 2 },
            { "question": "Qual imperador francês tentou conquistar a Europa no início do século XIX?", "answers": ["Luís XIV", "Carlos Magno", "Napoleão Bonaparte", "Luís XVI"], "correct": 2 },
            { "question": "Quem foi a física e química polonesa-francesa que foi pioneira na pesquisa sobre radioatividade?", "answers": ["Rosalind Franklin", "Marie Curie", "Lise Meitner", "Dorothy Hodgkin"], "correct": 1 },
            { "question": "Qual líder indiano usou a desobediência civil não-violenta para alcançar a independência da Índia?", "answers": ["Jawaharlal Nehru", "Subhas Chandra Bose", "Mahatma Gandhi", "Indira Gandhi"], "correct": 2 },
            { "question": "Quem foi o dramaturgo inglês autor de obras como 'Hamlet' e 'Romeu e Julieta'?", "answers": ["Christopher Marlowe", "Ben Jonson", "William Shakespeare", "John Milton"], "correct": 2 },
            { "question": "Qual líder mongol criou o maior império contíguo da história?", "answers": ["Kublai Khan", "Gengis Khan", "Tamerlão", "Átila, o Huno"], "correct": 1 },
            { "question": "Qual presidente americano assinou a Proclamação de Emancipação, que libertou os escravizados nos estados confederados?", "answers": ["George Washington", "Thomas Jefferson", "Abraham Lincoln", "Theodore Roosevelt"], "correct": 2 },
            { "question": "Qual filósofo alemão é o autor de 'O Capital' e um dos fundadores do comunismo?", "answers": ["Friedrich Nietzsche", "Immanuel Kant", "Karl Marx", "Georg Hegel"], "correct": 2 },
            { "question": "Quem foi o líder sul-africano que lutou contra o Apartheid e se tornou o primeiro presidente negro do país?", "answers": ["Desmond Tutu", "Steve Biko", "Nelson Mandela", "Thabo Mbeki"], "correct": 2 },
            { "question": "Qual rainha da Inglaterra reinou por 63 anos, um período conhecido como a 'Era Vitoriana'?", "answers": ["Elizabeth I", "Maria I", "Rainha Vitória", "Elizabeth II"], "correct": 2 },
            { "question": "Quem foi o líder da Reforma Protestante na Alemanha?", "answers": ["João Calvino", "Henrique VIII", "Martinho Lutero", "Ulrico Zuínglio"], "correct": 2 },
            { "question": "Qual revolucionário argentino foi uma figura chave na Revolução Cubana ao lado de Fidel Castro?", "answers": ["Camilo Cienfuegos", "Ernesto 'Che' Guevara", "Hugo Chávez", "Augusto Pinochet"], "correct": 1 }
        ]
    },
         "qual_veio_primeiro_hard_1": {
    "name": "Qual Veio Primeiro? (Hard - Parte 1)",
    "questions": [
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A publicação de 'A Origem das Espécies' de Darwin", "A Guerra Civil Americana"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A fundação da Universidade de Harvard", "A invenção do cálculo por Newton e Leibniz"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O primeiro voo dos Irmãos Wright", "A inauguração do Canal do Panamá"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A invenção da guilhotina", "A composição de 'Eine kleine Nachtmusik' de Mozart"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A patente do telefone por Alexander Graham Bell", "A Batalha de Little Bighorn"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A construção do Coliseu de Roma", "A erupção do Vesúvio que destruiu Pompeia"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O fim da Dinastia Tudor na Inglaterra", "A fundação de Jamestown, a primeira colônia inglesa permanente na América"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A publicação de 'Frankenstein' de Mary Shelley", "A invenção do estetoscópio"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O lançamento do satélite Sputnik 1", "A criação da Comunidade Econômica Europeia (precursora da UE)"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A morte de Cleópatra", "O nascimento de Jesus Cristo"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A invenção do código Morse", "O início da corrida do ouro na Califórnia"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A primeira apresentação da peça 'Hamlet' de Shakespeare", "A viagem do Mayflower para a América"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A descoberta da penicilina por Fleming", "A quebra da Bolsa de Valores de 1929"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A coroação de Carlos Magno como Imperador", "A fundação da cidade de Bagdá"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A primeira fotografia permanente", "A independência do Brasil"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A publicação do 'Manifesto Comunista'", "A Proclamação da República no Brasil"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A patente do motor a diesel", "A primeira edição dos Jogos Olímpicos modernos"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A descoberta da estrutura do DNA", "A coroação da Rainha Elizabeth II"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O fim da Ordem dos Cavaleiros Templários", "O início da Peste Negra na Europa"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A viagem de Marco Polo à China", "A fundação do Império Otomano"], "correct": 0 }
    ]
  },
  "qual_veio_primeiro_hard_2": {
    "name": "Qual Veio Primeiro? (Hard - Parte 2)",
    "questions": [
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A patente da máquina de fax por Alexander Bain", "A fundação da Itália como um reino unificado"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O nascimento de Platão", "A Guerra do Peloponeso"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A primeira transmissão de rádio transatlântica", "A teoria da relatividade especial de Einstein"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A Batalha de Hastings", "A Primeira Cruzada"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A invenção do submarino movido a energia nuclear", "A descoberta da fissão nuclear"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A escrita de 'O Príncipe' de Maquiavel", "O início da Reforma Protestante por Martinho Lutero"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A construção do Palácio de Versalhes", "A Grande Peste de Londres"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O desenvolvimento da Tabela Periódica por Mendeleiev", "A abertura do Canal de Suez"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O primeiro uso do gás mostarda na guerra", "A entrada dos Estados Unidos na Primeira Guerra Mundial"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A queda de Constantinopla", "A invenção da prensa de Gutenberg"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A fundação da Nintendo (como uma empresa de cartas)", "A construção da Estátua da Liberdade"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A escrita da Magna Carta", "A fundação da Universidade de Oxford"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A criação do personagem Sherlock Holmes", "A invenção da Coca-Cola"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A revolta de Espártaco", "O assassinato de Júlio César"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O primeiro cronômetro marítimo de John Harrison (H1)", "A Guerra dos Sete Anos"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A criação do primeiro videogame (Tennis for Two)", "O discurso 'Eu Tenho um Sonho' de Martin Luther King Jr."], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A publicação de 'Os Lusíadas' de Camões", "A Batalha de Lepanto"], "correct": 1 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["O primeiro transplante de coração bem-sucedido", "O festival de Woodstock"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A invenção do garfo de mesa na Itália", "O fim da Idade Média"], "correct": 0 },
      { "question": "Qual destes eventos veio primeiro?", "answers": ["A descoberta da Antártida", "A Doutrina Monroe"], "correct": 0 }
    ]
  },
         "invencoes_hard_1": {
    "name": "Invenções e Descobrimentos (Hard - Parte 1)",
    "questions": [
      { "question": "Qual cientista é creditado com a invenção do processo de pasteurização?", "answers": ["Robert Koch", "Louis Pasteur", "Joseph Lister", "Alexander Fleming"], "correct": 1 },
      { "question": "A invenção do para-raios é atribuída a qual figura histórica americana?", "answers": ["Thomas Edison", "Nikola Tesla", "Benjamin Franklin", "Alexander Graham Bell"], "correct": 2 },
      { "question": "Qual o nome do processo químico, inventado por Fritz Haber e Carl Bosch, que permite a produção de amônia em larga escala para fertilizantes?", "answers": ["Processo Solvay", "Processo de Contato", "Processo Haber-Bosch", "Processo Hall-Héroult"], "correct": 2 },
      { "question": "Embora Samuel Morse seja famoso pelo código, quem patenteou o primeiro sistema comercial de telégrafo elétrico?", "answers": ["Charles Wheatstone e William Cooke", "Michael Faraday", "James Clerk Maxwell", "Guglielmo Marconi"], "correct": 0 },
      { "question": "Qual material revolucionário, o primeiro plástico totalmente sintético, foi inventado por Leo Baekeland em 1907?", "answers": ["Nylon", "Celuloide", "Baquelite", "Poliéster"], "correct": 2 },
      { "question": "Quem é considerado o 'pai do motor de combustão interna' por ter construído o primeiro motor de quatro tempos bem-sucedido?", "answers": ["Karl Benz", "Henry Ford", "Rudolf Diesel", "Nikolaus Otto"], "correct": 3 },
      { "question": "O parafuso de Arquimedes, usado para transferir água de um nível baixo para um mais alto, é um exemplo de qual máquina simples?", "answers": ["Plano Inclinado", "Alavanca", "Roda e Eixo", "Parafuso"], "correct": 3 },
      { "question": "A primeira vacina, criada por Edward Jenner, combatia qual doença?", "answers": ["Poliomielite", "Raiva", "Varíola", "Tuberculose"], "correct": 2 },
      { "question": "A dinamite, um explosivo mais seguro que a nitroglicerina pura, foi inventada e patenteada por quem?", "answers": ["Richard Gatling", "Hiram Maxim", "Alfred Nobel", "J. Robert Oppenheimer"], "correct": 2 },
      { "question": "Qual matemático e filósofo grego é creditado com a descoberta do princípio do empuxo?", "answers": ["Pitágoras", "Euclides", "Arquimedes", "Ptolomeu"], "correct": 2 },
      { "question": "Quem inventou a World Wide Web (WWW) em 1989, incluindo protocolos como HTTP e HTML?", "answers": ["Bill Gates", "Steve Jobs", "Vint Cerf", "Tim Berners-Lee"], "correct": 3 },
      { "question": "Qual o nome da estrutura molecular do benzeno, um anel de seis carbonos, cuja descoberta foi inspirada por um sonho de Friedrich August Kekulé?", "answers": ["Cadeia linear", "Anel de Kekulé", "Estrutura tetraédrica", "Fulereno"], "correct": 1 },
      { "question": "Quem inventou o revólver com cilindro rotativo que revolucionou as armas de fogo?", "answers": ["John Browning", "Samuel Colt", "Oliver Winchester", "Eliphalet Remington"], "correct": 1 },
      { "question": "A descoberta dos raios-X em 1895 é creditada a qual físico alemão?", "answers": ["Max Planck", "Heinrich Hertz", "Wilhelm Röntgen", "Albert Einstein"], "correct": 2 },
      { "question": "Qual a invenção de Elisha Otis, apresentada em 1854, que tornou os arranha-céus uma realidade segura?", "answers": ["Vigas de aço", "Concreto armado", "Ar condicionado", "O freio de segurança para elevadores"], "correct": 3 },
      { "question": "O transistor, componente fundamental de todos os eletrônicos modernos, foi inventado em qual laboratório?", "answers": ["Xerox PARC", "IBM Research", "Bell Labs", "MIT Lincoln Laboratory"], "correct": 2 },
      { "question": "Quem pediu a primeira patente de um telescópio, em 1608?", "answers": ["Galileu Galilei", "Johannes Kepler", "Isaac Newton", "Hans Lippershey"], "correct": 3 },
      { "question": "Qual foi a grande contribuição de Ignaz Semmelweis para a medicina no século XIX?", "answers": ["A descoberta da anestesia", "A invenção do estetoscópio", "A introdução da antissepsia (lavagem das mãos)", "O desenvolvimento da teoria dos germes"], "correct": 2 },
      { "question": "A invenção do tear mecânico por Edmund Cartwright foi um passo crucial para a mecanização de qual indústria?", "answers": ["Siderúrgica", "Automotiva", "Têxtil", "Alimentícia"], "correct": 2 },
      { "question": "Qual físico italiano inventou a primeira bateria elétrica, a 'pilha voltaica'?", "answers": ["Luigi Galvani", "Alessandro Volta", "Guglielmo Marconi", "Enrico Fermi"], "correct": 1 }
    ]
  },
  "invencoes_hard_2": {
    "name": "Invenções e Descobrimentos (Hard - Parte 2)",
    "questions": [
      { "question": "Qual o nome do processo desenvolvido por Henry Bessemer que permitiu a produção em massa de aço a baixo custo?", "answers": ["Processo de Siemens-Martin", "Processo de Bessemer", "Processo de puddling", "Processo de cadinho"], "correct": 1 },
      { "question": "Quem descobriu as leis da hereditariedade através de seus experimentos com ervilhas?", "answers": ["Charles Darwin", "Alfred Wallace", "Gregor Mendel", "Thomas Morgan"], "correct": 2 },
      { "question": "Quais elementos radioativos foram descobertos por Marie e Pierre Curie?", "answers": ["Urânio", "Tório", "Polônio e Rádio", "Plutônio"], "correct": 2 },
      { "question": "Qual astrônomo polonês desenvolveu o modelo heliocêntrico do universo, tirando a Terra do centro?", "answers": ["Tycho Brahe", "Johannes Kepler", "Galileu Galilei", "Nicolau Copérnico"], "correct": 3 },
      { "question": "A invenção do 'motor a vapor de movimento rotativo' por James Watt foi fundamental para qual evento histórico?", "answers": ["Renascimento", "Revolução Francesa", "Revolução Industrial", "Iluminismo"], "correct": 2 },
      { "question": "Qual foi o primeiro antibiótico descoberto, e quem o descobriu?", "answers": ["Estreptomicina, por Selman Waksman", "Penicilina, por Alexander Fleming", "Sulfanilamida, por Gerhard Domagk", "Tetraciclina, por Benjamin Minge Duggar"], "correct": 1 },
      { "question": "Quem formulou as três leis do movimento e a lei da gravitação universal, fundamentando a mecânica clássica?", "answers": ["Galileu Galilei", "Isaac Newton", "Albert Einstein", "Johannes Kepler"], "correct": 1 },
      { "question": "Qual físico descobriu o elétron em 1897?", "answers": ["Ernest Rutherford", "Niels Bohr", "J.J. Thomson", "James Chadwick"], "correct": 2 },
      { "question": "Na Europa, a prensa com tipos móveis de metal, que permitiu a impressão em massa, é atribuída a quem?", "answers": ["Leonardo da Vinci", "Johannes Gutenberg", "William Caxton", "Bi Sheng"], "correct": 1 },
      { "question": "Qual o nome do médico inglês que descreveu pela primeira vez, com precisão, a circulação sanguínea?", "answers": ["Hipócrates", "Galeno", "Andreas Vesalius", "William Harvey"], "correct": 3 },
      { "question": "Qual matemático é considerado o 'pai da computação' por seu trabalho na Máquina Analítica?", "answers": ["Alan Turing", "John von Neumann", "Charles Babbage", "Blaise Pascal"], "correct": 2 },
      { "question": "A invenção do telefone, embora patenteada por Bell, teve contribuições de qual outro inventor?", "answers": ["Thomas Edison", "Elisha Gray", "Nikola Tesla", "Guglielmo Marconi"], "correct": 1 },
      { "question": "A descoberta da fissão nuclear em 1938 por Otto Hahn e Fritz Strassmann foi crucial para o desenvolvimento de quê?", "answers": ["Reatores de fusão", "Armas nucleares e energia nuclear", "Computadores quânticos", "Aceleradores de partículas"], "correct": 1 },
      { "question": "Qual o nome do sistema de escrita para cegos, baseado em pontos em relevo, inventado por Louis Braille?", "answers": ["Código Morse", "Escrita Cuneiforme", "Sistema Braille", "Alfabeto Fonético"], "correct": 2 },
      { "question": "A invenção do algodão-doce, em 1897, foi surpreendentemente feita por um dentista. Qual era o seu nome?", "answers": ["William Morrison", "John Kellogg", "Charles C. Cretors", "James Dewar"], "correct": 0 },
      { "question": "Quem confirmou observacionalmente a expansão do universo ao observar o desvio para o vermelho na luz de galáxias distantes?", "answers": ["Carl Sagan", "Edwin Hubble", "Albert Einstein", "Stephen Hawking"], "correct": 1 },
      { "question": "A vulcanização, processo que torna a borracha mais resistente e útil, foi descoberta por quem?", "answers": ["John Dunlop", "Charles Goodyear", "Thomas Hancock", "Robert William Thomson"], "correct": 1 },
      { "question": "Qual matemático grego é conhecido como o 'pai da geometria' por sua obra 'Os Elementos'?", "answers": ["Pitágoras", "Arquimedes", "Euclides", "Tales de Mileto"], "correct": 2 },
      { "question": "A invenção do 'daguerreótipo', um dos primeiros processos fotográficos, foi desenvolvida por quem?", "answers": ["Nicéphore Niépce", "Louis Daguerre", "Henry Fox Talbot", "George Eastman"], "correct": 1 },
      { "question": "Qual o nome do biólogo que, junto com Francis Crick, propôs a estrutura de dupla hélice para o DNA?", "answers": ["Rosalind Franklin", "Maurice Wilkins", "Linus Pauling", "James Watson"], "correct": 3 }
    ]
  },
         "citacoes_famosas": {
    "name": "Citações Famosas",
    "questions": [
      { "question": "Quem é o autor da famosa citação filosófica 'Penso, logo existo'?", "answers": ["Sócrates", "Platão", "Aristóteles", "René Descartes"], "correct": 3 },
      { "question": "A frase 'Olho por olho, e o mundo acabará cego' é popularmente atribuída a qual líder pacifista?", "answers": ["Nelson Mandela", "Martin Luther King Jr.", "Mahatma Gandhi", "Dalai Lama"], "correct": 2 },
      { "question": "Qual dramaturgo inglês escreveu a célebre frase 'Ser ou não ser, eis a questão'?", "answers": ["Christopher Marlowe", "William Shakespeare", "Ben Jonson", "George Bernard Shaw"], "correct": 1 },
      { "question": "A afirmação 'O homem nasce livre, e por toda a parte encontra-se a ferros' é de qual filósofo iluminista?", "answers": ["Voltaire", "Montesquieu", "Jean-Jacques Rousseau", "Diderot"], "correct": 2 },
      { "question": "Qual cientista disse 'Se eu vi mais longe, foi por estar sobre ombros de gigantes'?", "answers": ["Albert Einstein", "Galileu Galilei", "Isaac Newton", "Nikola Tesla"], "correct": 2 },
      { "question": "A citação 'A única coisa que devemos temer é o próprio medo' foi dita por qual presidente americano em seu discurso de posse?", "answers": ["Abraham Lincoln", "Theodore Roosevelt", "Franklin D. Roosevelt", "John F. Kennedy"], "correct": 2 },
      { "question": "'Vim, vi, venci' (Veni, vidi, vici) é uma frase célebre atribuída a qual líder militar romano?", "answers": ["Augusto", "Júlio César", "Marco Antônio", "Nero"], "correct": 1 },
      { "question": "Quem disse 'A religião é o ópio do povo'?", "answers": ["Friedrich Nietzsche", "Sigmund Freud", "Karl Marx", "Vladimir Lenin"], "correct": 2 },
      { "question": "A frase 'Navegar é preciso, viver não é preciso' foi popularizada na língua portuguesa por qual poeta?", "answers": ["Luís de Camões", "Carlos Drummond de Andrade", "Fernando Pessoa", "Vinicius de Moraes"], "correct": 2 },
      { "question": "A frase 'O Estado sou eu' (L'État, c'est moi) é popularmente atribuída a qual figura histórica?", "answers": ["Napoleão Bonaparte", "Luís XIV", "Cardeal Richelieu", "Carlos Magno"], "correct": 1 },
      { "question": "A frase 'Que a Força esteja com você' é um bordão de qual famosa franquia de filmes?", "answers": ["Star Trek", "O Senhor dos Anéis", "Harry Potter", "Star Wars"], "correct": 3 },
      { "question": "A frase 'Tudo o que sei é que nada sei', paráfrase registrada por Platão, é popularmente atribuída a qual filósofo?", "answers": ["Platão", "Aristóteles", "Sócrates", "Diógenes"], "correct": 2 },
      { "question": "A frase 'Os fins justificam os meios' é uma interpretação popular das ideias de qual pensador renascentista?", "answers": ["Erasmo de Roterdã", "Thomas More", "Nicolau Maquiavel", "Dante Alighieri"], "correct": 2 },
      { "question": "Qual escritor irlandês é famoso pela citação 'Posso resistir a tudo, exceto à tentação'?", "answers": ["James Joyce", "George Bernard Shaw", "Oscar Wilde", "Samuel Beckett"], "correct": 2 },
      { "question": "A frase 'Um pequeno passo para um homem, um salto gigante para a humanidade' foi dita por quem?", "answers": ["Yuri Gagarin", "John Glenn", "Buzz Aldrin", "Neil Armstrong"], "correct": 3 },
      { "question": "A frase 'Loucura é querer resultados diferentes fazendo tudo exatamente igual' é popularmente atribuída a quem?", "answers": ["Benjamin Franklin", "Thomas Edison", "Albert Einstein", "Sigmund Freud"], "correct": 2 },
      { "question": "A qual primeiro-ministro britânico é atribuída a frase 'Nunca, no campo dos conflitos humanos, tantos deveram tanto a tão poucos'?", "answers": ["Neville Chamberlain", "Clement Attlee", "Winston Churchill", "Margaret Thatcher"], "correct": 2 },
      { "question": "Quem escreveu 'Ao vencedor, as batatas', frase do romance Quincas Borba?", "answers": ["Machado de Assis", "Carlos Drummond de Andrade", "Clarice Lispector", "Padre Fábio de Melo"], "correct": 0 },
      { "question": "A frase 'A imaginação é mais importante que o conhecimento' é de autoria de qual gênio da física?", "answers": ["Stephen Hawking", "Richard Feynman", "Niels Bohr", "Albert Einstein"], "correct": 3 },
      { "question": "Qual pintor é famoso pela frase 'Eu não pinto sonhos ou pesadelos. Pinto a minha própria realidade'?", "answers": ["Salvador Dalí", "Frida Kahlo", "Pablo Picasso", "Vincent van Gogh"], "correct": 1 }
    ]
  },
"geografia 1": {
                name: "Geografia 1",
                questions: [
                    { question: "Qual é o maior oceano do mundo?", answers: ["Atlântico", "Índico", "Pacífico", "Ártico"], correct: 2 },
                    { question: "Qual é a capital da Argentina?", answers: ["Santiago", "Montevidéu", "Bogotá", "Buenos Aires"], correct: 3 },
                    { question: "O Rio Nilo desagua em qual mar?", answers: ["Mar Vermelho", "Mar Mediterrâneo", "Mar Negro", "Mar Cáspio"], correct: 1 },
                    { question: "Qual é o país mais populoso do mundo?", answers: ["Índia", "Estados Unidos", "Indonésia", "China"], correct: 0 },
                    { question: "Qual o nome da cordilheira que atravessa a América do Sul?", answers: ["Himalaias", "Andes", "Alpes", "Montanhas Rochosas"], correct: 1 },
                    { question: "Em que continente se situa a Austrália?", answers: ["Ásia", "América", "África", "Oceânia"], correct: 3 },
                    { question: "Qual é a capital do Canadá?", answers: ["Toronto", "Vancouver", "Montreal", "Ottawa"], correct: 3 },
                    { question: "Qual é o maior deserto do mundo (incluindo desertos polares)?", answers: ["Saara", "Deserto da Arábia", "Deserto Antártico", "Gobi"], correct: 2 },
                    { question: "Qual é o rio que passa por Paris?", answers: ["Tâmisa", "Danúbio", "Sena", "Reno"], correct: 2 },
                    { question: "Qual o ponto mais baixo de terra firme do planeta?", answers: ["Vale da Morte", "Depressão de Afar", "Mar Morto", "Fossa das Marianas"], correct: 2 },
                    { question: "Qual o país com a maior área territorial do mundo?", answers: ["Canadá", "China", "Estados Unidos", "Rússia"], correct: 3 },
                    { question: "Qual país é conhecido como país-continente?", answers: ["Groenlândia", "Austrália", "Madagascar", "Islândia"], correct: 1 },
                    { question: "Qual a capital do Japão?", answers: ["Quioto", "Osaka", "Hiroshima", "Tóquio"], correct: 3 },
                    { question: "Qual o nome do estreito que separa a Ásia da América?", answers: ["Estreito de Gibraltar", "Estreito de Bering", "Canal de Suez", "Canal do Panamá"], correct: 1 },
                    { question: "Qual o país conhecido como 'Terra do Sol Nascente'?", answers: ["China", "Coreia do Sul", "Japão", "Vietnã"], correct: 2 },
                    { question: "Qual a capital da Rússia?", answers: ["São Petersburgo", "Kiev", "Moscou", "Varsóvia"], correct: 2 },
                    { question: "Qual a linha imaginária que divide a Terra em hemisfério norte e sul?", answers: ["Trópico de Câncer", "Círculo Polar Ártico", "Linha do Equador", "Meridiano de Greenwich"], correct: 2 },
                    { question: "Qual o maior lago de água doce do mundo em volume?", answers: ["Lago Superior", "Lago Vitória", "Mar Cáspio", "Lago Baikal"], correct: 3 },
                    { question: "Em que país se encontra o Monte Fuji?", answers: ["China", "Coreia do Sul", "Japão", "Nepal"], correct: 2 },
                    { question: "Qual é o menor país do mundo?", answers: ["Mônaco", "Nauru", "São Marino", "Vaticano"], correct: 3 }
                ]
            },
  "geografia 2": {
    "name": "Geografia 2",
    "questions": [
      { "question": "Qual é a capital da Austrália?", "answers": ["Sydney", "Melbourne", "Canberra", "Brisbane"], "correct": 2 },
      { "question": "Que país é conhecido como a 'Terra dos Mil Lagos'?", "answers": ["Suécia", "Noruega", "Canadá", "Finlândia"], "correct": 3 },
      { "question": "O Monte Everest está localizado em qual cordilheira?", "answers": ["Andes", "Himalaias", "Alpes", "Montanhas Rochosas"], "correct": 1 },
      { "question": "Qual é o maior país da América do Sul em área territorial?", "answers": ["Argentina", "Peru", "Colômbia", "Brasil"], "correct": 3 },
      { "question": "Qual oceano banha a costa leste dos Estados Unidos?", "answers": ["Pacífico", "Índico", "Atlântico", "Ártico"], "correct": 2 },
      { "question": "A Grande Muralha é um famoso ponto turístico de qual país?", "answers": ["Japão", "Índia", "China", "Mongólia"], "correct": 2 },
      { "question": "Qual é a capital da Espanha?", "answers": ["Barcelona", "Lisboa", "Roma", "Madrid"], "correct": 3 },
      { "question": "Qual o rio mais longo da Europa?", "answers": ["Danúbio", "Volga", "Reno", "Sena"], "correct": 1 },
      { "question": "Em que país se encontram as pirâmides de Gizé?", "answers": ["Sudão", "Líbia", "Egito", "Marrocos"], "correct": 2 },
      { "question": "Considerando a Oceania como continente, qual é o menor continente do mundo?", "answers": ["Europa", "Antártida", "América do Sul", "Oceania"], "correct": 3 },
      { "question": "Qual o nome do fenômeno que causa as estações do ano?", "answers": ["Rotação", "Translação", "Precessão", "Nutação"], "correct": 1 },
      { "question": "Qual país tem o maior número de ilhas no mundo?", "answers": ["Indonésia", "Filipinas", "Suécia", "Japão"], "correct": 2 },
      { "question": "A cidade de Istambul está localizada em dois continentes. Quais são eles?", "answers": ["África e Ásia", "Europa e África", "Europa e Ásia", "Ásia e Oceania"], "correct": 2 },
      { "question": "Qual o deserto mais seco do mundo?", "answers": ["Saara", "Gobi", "Atacama", "Kalahari"], "correct": 2 },
      { "question": "Qual a capital da Itália?", "answers": ["Milão", "Nápoles", "Veneza", "Roma"], "correct": 3 },
      { "question": "Que mar separa a Europa da África?", "answers": ["Mar Negro", "Mar Mediterrâneo", "Mar Vermelho", "Mar Adriático"], "correct": 1 },
      { "question": "Qual o ponto mais alto do Brasil?", "answers": ["Pico da Bandeira", "Monte Roraima", "Pico da Neblina", "Pico 31 de Março"], "correct": 2 },
      { "question": "Qual o nome dado à camada de ar que envolve a Terra?", "answers": ["Litosfera", "Hidrosfera", "Atmosfera", "Biosfera"], "correct": 2 },
      { "question": "A Península Ibérica é formada por quais países?", "answers": ["França e Espanha", "Portugal e Marrocos", "Espanha e Portugal", "Itália e Grécia"], "correct": 2 },
      { "question": "Qual o maior arquipélago do mundo?", "answers": ["Filipinas", "Japão", "Maldivas", "Indonésia"], "correct": 3 }
    ]
  },
  "geografia 3": {
    "name": "Geografia 3",
    "questions": [
      { "question": "Qual a capital da Alemanha?", "answers": ["Munique", "Hamburgo", "Frankfurt", "Berlim"], "correct": 3 },
      { "question": "O Canal de Suez conecta quais dois mares?", "answers": ["Mar Negro e Mar Cáspio", "Mar Mediterrâneo e Mar Vermelho", "Mar Báltico e Mar do Norte", "Mar Adriático e Mar Jônico"], "correct": 1 },
      { "question": "Qual é o maior estado dos Estados Unidos em área?", "answers": ["Texas", "Alasca", "Califórnia", "Montana"], "correct": 1 },
      { "question": "Em que continente fica a Groenlândia?", "answers": ["Europa", "Ásia", "América do Norte", "Oceania"], "correct": 2 },
      { "question": "Qual país é o maior produtor de café do mundo?", "answers": ["Colômbia", "Vietnã", "Brasil", "Etiópia"], "correct": 2 },
      { "question": "Qual é o nome do maior vulcão ativo da Europa?", "answers": ["Vesúvio", "Etna", "Stromboli", "Hekla"], "correct": 1 },
      { "question": "Qual cidade é famosa por seus canais e gôndolas?", "answers": ["Amsterdã", "Bruges", "Estocolmo", "Veneza"], "correct": 3 },
      { "question": "Qual é a capital do Egito?", "answers": ["Alexandria", "Luxor", "Cairo", "Gizé"], "correct": 2 },
      { "question": "O rio Amazonas deságua em qual oceano?", "answers": ["Pacífico", "Atlântico", "Índico", "Ártico"], "correct": 1 },
      { "question": "Qual a montanha mais alta do Japão?", "answers": ["Monte Kita", "Monte Fuji", "Monte Okuhotaka", "Monte Aino"], "correct": 1 },
      { "question": "Qual é o nome da linha imaginária a cerca de 180° do Meridiano de Greenwich?", "answers": ["Linha do Equador", "Trópico de Capricórnio", "Linha Internacional de Data", "Círculo Polar Antártico"], "correct": 2 },
      { "question": "Qual país longo e estreito se estende ao longo da costa oeste da América do Sul?", "answers": ["Peru", "Equador", "Colômbia", "Chile"], "correct": 3 },
      { "question": "Qual a capital da Coreia do Sul?", "answers": ["Busan", "Incheon", "Seul", "Daegu"], "correct": 2 },
      { "question": "Qual é a maior ilha do Mar Mediterrâneo?", "answers": ["Sardenha", "Córsega", "Chipre", "Sicília"], "correct": 3 },
      { "question": "A Floresta Amazônica está localizada principalmente em qual país?", "answers": ["Peru", "Colômbia", "Equador", "Brasil"], "correct": 3 },
      { "question": "Qual o país mais visitado do mundo?", "answers": ["Espanha", "Estados Unidos", "China", "França"], "correct": 3 },
      { "question": "Em que país está localizado o Taj Mahal?", "answers": ["Paquistão", "Índia", "Bangladesh", "Nepal"], "correct": 1 },
      { "question": "Qual é o maior lago da África?", "answers": ["Lago Tanganica", "Lago Malawi", "Lago Vitória", "Lago Turkana"], "correct": 2 },
      { "question": "Qual a capital do México?", "answers": ["Guadalajara", "Monterrey", "Cidade do México", "Puebla"], "correct": 2 },
      { "question": "Qual o nome do movimento das placas tectônicas?", "answers": ["Erosão", "Intemperismo", "Tectonismo", "Vulcanismo"], "correct": 2 }
    ]
  },
          "geografia 4": {
          name: "Geografia 4",
          questions: [
            { question: "Qual a capital da Turquia?", answers: ["Istambul", "Ancara", "Izmir", "Bursa"], correct: 1 },
            { question: "O Estreito de Gibraltar separa a Espanha de qual país africano?", answers: ["Argélia", "Líbia", "Egito", "Marrocos"], correct: 3 },
            { question: "Qual o rio mais longo dos Estados Unidos?", answers: ["Mississippi", "Missouri", "Yukon", "Rio Grande"], correct: 1 },
            { question: "Qual o país com a maior costa litorânea do mundo?", answers: ["Rússia", "Austrália", "Indonésia", "Canadá"], correct: 3 },
            { question: "Qual a capital da Tailândia?", answers: ["Chiang Mai", "Phuket", "Bangkok", "Pattaya"], correct: 2 },
            { question: "Segundo a ONU (2025), qual é a maior aglomeração urbana do mundo?", answers: ["Tóquio", "Daca", "São Paulo", "Jacarta"], correct: 3 },
            { question: "A Patagônia é uma região compartilhada por quais dois países?", answers: ["Brasil e Argentina", "Chile e Peru", "Argentina e Chile", "Bolívia e Paraguai"], correct: 2 },
            { question: "Entre os quatro oceanos clássicos, qual é o mais frio do mundo?", answers: ["Atlântico", "Pacífico", "Índico", "Ártico"], correct: 3 },
            { question: "Em que país fica o sítio arqueológico de Machu Picchu?", answers: ["Bolívia", "Equador", "Peru", "Colômbia"], correct: 2 },
            { question: "Qual é o maior país da África em área territorial?", answers: ["Sudão", "República Democrática do Congo", "Argélia", "Líbia"], correct: 2 },
            { question: "Qual o nome da península onde se localizam a Noruega e a Suécia?", answers: ["Península Itálica", "Península Balcânica", "Península Escandinava", "Península da Jutlândia"], correct: 2 },
            { question: "Qual a capital da Nova Zelândia?", answers: ["Auckland", "Christchurch", "Wellington", "Queenstown"], correct: 2 },
            { question: "As Cataratas do Iguaçu fazem fronteira entre o Brasil e qual outro país?", answers: ["Paraguai", "Uruguai", "Bolívia", "Argentina"], correct: 3 },
            { question: "Qual é o maior lago do mundo, localizado entre a Europa e a Ásia?", answers: ["Mar Negro", "Mar Cáspio", "Mar de Aral", "Mar Báltico"], correct: 1 },
            { question: "Qual é a língua mais falada no mundo (como primeira língua)?", answers: ["Inglês", "Mandarim", "Espanhol", "Hindi"], correct: 1 },
            { question: "Qual o nome do processo de transformação de rochas pelo calor e pressão?", answers: ["Sedimentação", "Erosão", "Metamorfismo", "Magmatismo"], correct: 2 },
            { question: "Contando os territórios ultramarinos, qual o país com mais fusos horários?", answers: ["Rússia", "Estados Unidos", "Canadá", "França"], correct: 3 },
            { question: "A cidade de Petra, um famoso sítio arqueológico, fica em qual país?", answers: ["Síria", "Jordânia", "Líbano", "Israel"], correct: 1 },
            { question: "Qual a capital da Irlanda?", answers: ["Belfast", "Cork", "Galway", "Dublin"], correct: 3 },
            { question: "Qual é a ilha mais populosa do mundo?", answers: ["Grã-Bretanha", "Honshu", "Java", "Luzon"], correct: 2 }
          ]
        },
        "ciencia": {
          name: "Ciência e Tecnologia",
          questions: [
            { question: "Qual planeta é conhecido como 'Planeta Vermelho'?", answers: ["Vênus", "Marte", "Júpiter", "Saturno"], correct: 1 },
            { question: "Qual o gás mais abundante na atmosfera terrestre?", answers: ["Oxigênio", "Dióxido de Carbono", "Hidrogênio", "Nitrogênio"], correct: 3 },
            { question: "Quem desenvolveu a teoria da relatividade?", answers: ["Isaac Newton", "Galileu Galilei", "Albert Einstein", "Nikola Tesla"], correct: 2 },
            { question: "Qual foi o primeiro mamífero clonado a partir de uma célula adulta?", answers: ["Cachorro", "Gato", "Ovelha", "Vaca"], correct: 2 },
            { question: "O que mede um sismógrafo?", answers: ["Ventos", "Marés", "Temperatura", "Terremotos"], correct: 3 },
            { question: "Qual o nome do processo que as plantas usam para se alimentar?", answers: ["Respiração", "Transpiração", "Fotossíntese", "Digestão"], correct: 2 },
            { question: "Qual a função dos glóbulos brancos?", answers: ["Transportar oxigênio", "Defender o corpo", "Coagular o sangue", "Produzir hormônios"], correct: 1 },
            { question: "O que é um 'byte'?", answers: ["Unidade de som", "Unidade de cor", "Unidade de informação digital", "Unidade de velocidade"], correct: 2 },
            { question: "Qual desses não é um sistema operacional?", answers: ["Windows", "Linux", "Microsoft Office", "Android"], correct: 2 },
            { question: "Quem patenteou o telefone em 1876?", answers: ["Thomas Edison", "Nikola Tesla", "Santos Dumont", "Alexander Graham Bell"], correct: 3 },
            { question: "Qual o osso mais longo do corpo humano?", answers: ["Tíbia", "Fêmur", "Úmero", "Rádio"], correct: 1 },
            { question: "O que é a 'penicilina'?", answers: ["Um vírus", "Uma bactéria", "Um analgésico", "Um antibiótico"], correct: 3 },
            { question: "Qual o nome do primeiro satélite artificial lançado ao espaço?", answers: ["Apollo 11", "Explorer 1", "Sputnik 1", "Vostok 1"], correct: 2 },
            { question: "De que é feito o vidro?", answers: ["Plástico derretido", "Argila aquecida", "Areia de sílica", "Metal líquido"], correct: 2 },
            { question: "O que significa a sigla 'DNA'?", answers: ["Ácido desoxirribonucleico", "Ácido ribonucleico", "Densidade nuclear atômica", "Digital new age"], correct: 0 },
            { question: "Qual a velocidade do som no ar a 20 °C?", answers: ["Aprox. 343 m/s", "Aprox. 1235 m/s", "Aprox. 3000 m/s", "É instantânea"], correct: 0 },
            { question: "Qual elemento químico tem o símbolo 'Fe'?", answers: ["Flúor", "Hélio", "Ferro", "Fósforo"], correct: 2 },
            { question: "Quem é considerado o 'pai da ciência da computação'?", answers: ["Bill Gates", "Alan Turing", "Steve Jobs", "Tim Berners-Lee"], correct: 1 },
            { question: "O que estuda a entomologia?", answers: ["Rochas", "Pássaros", "Insetos", "Peixes"], correct: 2 },
            { question: "Qual o nome da nossa galáxia?", answers: ["Andrômeda", "Via Láctea", "Centaurus A", "Galáxia do Triângulo"], correct: 1 }
          ]
        },
                              "desporto": {
          name: "Esportes",
          questions: [
            { question: "Quantos jogadores tem um time de basquetebol em campo?", answers: ["5", "6", "7", "11"], correct: 0 },
            { question: "Qual país venceu a primeira Copa do Mundo de Futebol?", answers: ["Brasil", "Argentina", "Itália", "Uruguai"], correct: 3 },
            { question: "Em que esporte se usa um 'puck'?", answers: ["Beisebol", "Críquete", "Polo Aquático", "Hóquei no Gelo"], correct: 3 },
            { question: "Quem é o maior medalhista olímpico de todos os tempos?", answers: ["Usain Bolt", "Carl Lewis", "Larisa Latynina", "Michael Phelps"], correct: 3 },
            { question: "Qual destes famosos estádios de futebol fica em Londres e é a casa da seleção inglesa?", answers: ["Old Trafford", "Anfield", "Wembley", "Stamford Bridge"], correct: 2 },
            { question: "Qual o nome do torneio de tênis mais antigo do mundo?", answers: ["Roland Garros", "US Open", "Australian Open", "Wimbledon"], correct: 3 },
            { question: "Quantos pontos vale um 'touchdown' no futebol americano?", answers: ["3", "6", "7", "2"], correct: 1 },
            { question: "Qual o país de origem do piloto de Fórmula 1, Ayrton Senna?", answers: ["Argentina", "Itália", "Alemanha", "Brasil"], correct: 3 },
            { question: "Qual arte marcial japonesa, criada por Jigoro Kano, é conhecida por projeções e imobilizações?", answers: ["Caratê", "Taekwondo", "Judô", "Kung Fu"], correct: 2 },
            { question: "Qual é a corrida de ciclismo mais famosa do mundo?", answers: ["Giro d'Italia", "Vuelta a España", "Tour de France", "Paris-Roubaix"], correct: 2 },
            { question: "Qual jogador de futebol é conhecido como 'O Rei'?", answers: ["Maradona", "Messi", "Pelé", "Cristiano Ronaldo"], correct: 2 },
            { question: "Quantas casas tem um tabuleiro de xadrez?", answers: ["32", "64", "100", "48"], correct: 1 },
            { question: "No beisebol, como se chama a jogada em que o rebatedor acerta a bola para fora do campo e percorre todas as bases?", answers: ["Strike", "Home run", "Falta", "Roubo de base"], correct: 1 },
            { question: "Qual é a distância oficial de uma maratona?", answers: ["40 km", "42,195 km", "21,1 km", "50 km"], correct: 1 },
            { question: "Qual time da NBA tem mais títulos?", answers: ["Chicago Bulls", "Golden State Warriors", "Los Angeles Lakers", "Boston Celtics"], correct: 3 },
            { question: "Onde foram realizados os primeiros Jogos Olímpicos da era moderna?", answers: ["Paris", "Atenas", "Londres", "Roma"], correct: 1 },
            { question: "Qual o nome do golpe final no voleibol?", answers: ["Manchete", "Serviço", "Bloqueio", "Cortada"], correct: 3 },
            { question: "Qual o surfista com mais títulos mundiais?", answers: ["Gabriel Medina", "Kelly Slater", "Mick Fanning", "Andy Irons"], correct: 1 },
            { question: "Qual a pontuação máxima numa partida de boliche?", answers: ["100", "150", "200", "300"], correct: 3 },
            { question: "Em que esporte se compete na 'corrida das 500 milhas de Indianápolis'?", answers: ["NASCAR", "Fórmula 1", "Motociclismo", "IndyCar Series"], correct: 3 }
          ]
        },
                                            "corpo_humano": {
          name: "Corpo Humano",
          questions: [
            { question: "Qual é o maior órgão do corpo humano?", answers: ["Fígado", "Pele", "Cérebro", "Intestino"], correct: 1 },
            { question: "Quantos ossos tem um ser humano adulto?", answers: ["206", "212", "198", "250"], correct: 0 },
            { question: "Qual músculo é conhecido pela maior força de mordida em proporção ao seu tamanho?", answers: ["Masseter (mandíbula)", "Glúteo", "Quadríceps", "Coração"], correct: 0 },
            { question: "Onde se localizam as papilas gustativas?", answers: ["Nariz", "Pele", "Estômago", "Língua"], correct: 3 },
            { question: "Qual o nome dos vasos sanguíneos que levam o sangue do coração para o resto do corpo?", answers: ["Veias", "Artérias", "Capilares", "Vênulas"], correct: 1 },
            { question: "Qual órgão produz a insulina?", answers: ["Fígado", "Estômago", "Pâncreas", "Rim"], correct: 2 },
            { question: "Qual é o nome da substância que dá cor à nossa pele, cabelo e olhos?", answers: ["Queratina", "Colágeno", "Melanina", "Hemoglobina"], correct: 2 },
            { question: "Quantos dentes tem um adulto, incluindo os dentes do siso?", answers: ["28", "30", "32", "34"], correct: 2 },
            { question: "Como se chama o conjunto de ossos do crânio que protege o cérebro?", answers: ["Mandíbula", "Maxilar", "Caixa craniana", "Clavícula"], correct: 2 },
            { question: "Qual a principal função dos rins?", answers: ["Digerir alimentos", "Bombear sangue", "Filtrar o sangue", "Produzir hormônios"], correct: 2 },
            { question: "A 'maçã de Adão' é formada por qual cartilagem?", answers: ["Hióide", "Cartilagem tiroide", "Epiglote", "Traqueia"], correct: 1 },
            { question: "Qual a parte do olho que ajusta o foco da luz, mudando de forma?", answers: ["Íris", "Retina", "Pupila", "Cristalino"], correct: 3 },
            { question: "Como se chama o processo em que as células produzem energia a partir da glicose e do oxigênio?", answers: ["Fotossíntese", "Respiração celular", "Ventilação", "Hematose"], correct: 1 },
            { question: "Quantos litros de sangue tem, em média, um adulto?", answers: ["2-3 litros", "5-6 litros", "8-10 litros", "1-2 litros"], correct: 1 },
            { question: "Qual o nome do osso do antebraço do lado do polegar?", answers: ["Ulna", "Fêmur", "Tíbia", "Rádio"], correct: 3 },
            { question: "Qual a parte do cérebro responsável pelo equilíbrio e coordenação?", answers: ["Córtex", "Cerebelo", "Tronco cerebral", "Hipocampo"], correct: 1 },
            { question: "O que são os alvéolos?", answers: ["Células nervosas", "Ossos do ouvido", "Sacos de ar nos pulmões", "Células musculares"], correct: 2 },
            { question: "Qual o nome do ácido presente no estômago?", answers: ["Ácido sulfúrico", "Ácido acético", "Ácido cítrico", "Ácido clorídrico"], correct: 3 },
            { question: "Qual a vitamina produzida pelo corpo quando exposto ao sol?", answers: ["Vitamina C", "Vitamina A", "Vitamina D", "Vitamina B12"], correct: 2 },
            { question: "Qual o nome do maior osso do corpo humano?", answers: ["Fêmur", "Tíbia", "Úmero", "Pelve"], correct: 0 }
          ]
        },
                    "reino_animal": {
          name: "Reino Animal",
          questions: [
            { question: "Qual é o mamífero mais rápido do mundo?", answers: ["Leão", "Guepardo", "Cavalo", "Antílope"], correct: 1 },
            { question: "Qual o único mamífero que pode voar?", answers: ["Esquilo-voador", "Galinha", "Morcego", "Pinguim"], correct: 2 },
            { question: "Qual é o maior réptil do mundo?", answers: ["Jacaré-açu", "Crocodilo-de-água-salgada", "Dragão-de-komodo", "Anaconda"], correct: 1 },
            { question: "Entre os vertebrados, qual animal tem a maior longevidade?", answers: ["Tartaruga-das-galápagos", "Baleia-da-Groenlândia", "Tubarão-da-Groenlândia", "Elefante"], correct: 2 },
            { question: "Qual pássaro é conhecido pela sua capacidade de imitar a fala humana?", answers: ["Corvo", "Papagaio", "Coruja", "Gralha"], correct: 1 },
            { question: "Como se chama o macho da abelha?", answers: ["Vespa", "Zangão", "Operário", "Soldado"], correct: 1 },
            { question: "Qual destes animais é um marsupial?", answers: ["Coelho", "Urso", "Canguru", "Rato"], correct: 2 },
            { question: "Qual é o maior peixe do mundo?", answers: ["Tubarão-baleia", "Tubarão-branco", "Baleia-azul", "Atum"], correct: 0 },
            { question: "Qual destes animais consegue dormir em pé?", answers: ["Cão", "Gato", "Cavalo", "Urso"], correct: 2 },
            { question: "De que cor é a pele de um urso polar?", answers: ["Branca", "Amarela", "Cinzenta", "Preta"], correct: 3 },
            { question: "Quantos corações tem um polvo?", answers: ["1", "2", "3", "4"], correct: 2 },
            { question: "Qual o animal terrestre mais alto do mundo?", answers: ["Elefante", "Camelo", "Girafa", "Alce"], correct: 2 },
            { question: "O que é um animal herbívoro?", answers: ["Come carne", "Come plantas", "Come de tudo", "Não come"], correct: 1 },
            { question: "Qual o nome do processo de mudança de pele em cobras?", answers: ["Camuflagem", "Hibernação", "Ecdise", "Metamorfose"], correct: 2 },
            { question: "Qual destes animais é conhecido como o 'rei da selva'?", answers: ["Tigre", "Lobo", "Urso", "Leão"], correct: 3 },
            { question: "Qual é o som que as rãs fazem?", answers: ["Crocitar", "Chiar", "Coaxar", "Grasnar"], correct: 2 },
            { question: "Qual destes animais é peçonhento, ou seja, injeta veneno pela mordida?", answers: ["Sapo", "Rã", "Cobra-coral", "Lagartixa"], correct: 2 },
            { question: "Qual o nome do filhote de um cavalo?", answers: ["Bezerro", "Potro", "Cordeiro", "Pinto"], correct: 1 },
            { question: "Qual o animal que constrói barragens em rios?", answers: ["Lontra", "Capivara", "Castor", "Rato-do-banhado"], correct: 2 },
            { question: "Qual o animal que tem o pescoço mais comprido?", answers: ["Avestruz", "Garça", "Flamingo", "Girafa"], correct: 3 }
          ]
        },
                    "comida_bebida": {
          name: "Comida e Bebida",
          questions: [
            { question: "De que país é originária a pizza?", answers: ["França", "Estados Unidos", "Grécia", "Itália"], correct: 3 },
            { question: "Qual é o principal ingrediente do guacamole?", answers: ["Tomate", "Abacate", "Cebola", "Coentro"], correct: 1 },
            { question: "Qual é o coquetel típico do Brasil, feito com cachaça, limão, açúcar e gelo?", answers: ["Cerveja", "Cachaça", "Caipirinha", "Guaraná"], correct: 2 },
            { question: "O sushi é um prato típico de que país?", answers: ["China", "Japão", "Coreia do Sul", "Tailândia"], correct: 1 },
            { question: "Qual o principal ingrediente do chocolate?", answers: ["Leite", "Açúcar", "Cacau", "Manteiga"], correct: 2 },
            { question: "Qual destes queijos não é italiano?", answers: ["Muçarela", "Parmesão", "Gorgonzola", "Roquefort"], correct: 3 },
            { question: "A paella é um prato tradicional de que país?", answers: ["Portugal", "Espanha", "México", "Itália"], correct: 1 },
            { question: "Contando como fruta e medindo em toneladas produzidas, qual é a fruta mais produzida do mundo?", answers: ["Banana", "Maçã", "Tomate", "Laranja"], correct: 2 },
            { question: "De que é feito o vinho?", answers: ["Maçãs", "Uvas", "Peras", "Morangos"], correct: 1 },
            { question: "Qual o nome do pão achatado e redondo usado em kebabs?", answers: ["Baguete", "Pão pita", "Ciabatta", "Focaccia"], correct: 1 },
            { question: "O ramen japonês é feito principalmente de quê?", answers: ["Arroz", "Massa (macarrão)", "Tofu", "Algas"], correct: 1 },
            { question: "Qual ingrediente é o símbolo mais famoso da culinária de Portugal, preparado de centenas de formas?", answers: ["Francesinha", "Cozido à Portuguesa", "Bacalhau", "Sardinha assada"], correct: 2 },
            { question: "Qual o ingrediente principal da feijoada brasileira?", answers: ["Feijão preto", "Feijão branco", "Grão-de-bico", "Lentilhas"], correct: 0 },
            { question: "O kipferl, precursor do croissant, é originário de qual país?", answers: ["França", "Suíça", "Áustria", "Bélgica"], correct: 2 },
            { question: "Qual a bebida mais popular do mundo, a seguir à água?", answers: ["Café", "Chá", "Suco de laranja", "Coca-Cola"], correct: 1 },
            { question: "Qual o nome do prato mexicano que consiste numa tortilha de trigo fechada e enrolada com recheio?", answers: ["Taco", "Quesadilla", "Burrito", "Nacho"], correct: 2 },
            { question: "Qual o principal ingrediente para fazer pão?", answers: ["Farinha", "Ovos", "Leite", "Manteiga"], correct: 0 },
            { question: "Qual o tipo de massa em forma de laço?", answers: ["Penne", "Spaghetti", "Farfalle", "Fusilli"], correct: 2 },
            { question: "Qual o principal ingrediente do homus?", answers: ["Feijão", "Lentilhas", "Grão-de-bico", "Ervilhas"], correct: 2 },
            { question: "Qual a bebida destilada feita a partir do agave?", answers: ["Rum", "Vodka", "Gin", "Tequila"], correct: 3 }
          ]
        },
                    "marcas": {
          name: "Marcas Famosas",
          questions: [
            { question: "Qual marca tem o slogan 'Just Do It'?", answers: ["Adidas", "Puma", "Reebok", "Nike"], correct: 3 },
            { question: "Qual empresa de tecnologia foi cofundada por Steve Jobs?", answers: ["Microsoft", "Apple", "Google", "Amazon"], correct: 1 },
            { question: "Qual marca de automóveis tem um cavalo preto empinado sobre fundo amarelo como logotipo?", answers: ["Lamborghini", "Porsche", "Ferrari", "Maserati"], correct: 2 },
            { question: "Qual o nome da empresa que criou a personagem Mickey Mouse?", answers: ["Warner Bros.", "Universal", "Disney", "Pixar"], correct: 2 },
            { question: "Qual a marca de refrigerante mais vendida do mundo?", answers: ["Pepsi", "Coca-Cola", "Sprite", "Fanta"], correct: 1 },
            { question: "Qual a empresa de mobiliário sueca conhecida pelas suas lojas enormes?", answers: ["H&M", "Zara Home", "IKEA", "Fnac"], correct: 2 },
            { question: "Qual marca de celulares produz o 'Galaxy'?", answers: ["Apple", "Huawei", "Xiaomi", "Samsung"], correct: 3 },
            { question: "Qual o nome da empresa de streaming com um 'N' vermelho como logotipo?", answers: ["YouTube", "Hulu", "Netflix", "Amazon Prime"], correct: 2 },
            { question: "Qual a marca de brinquedos famosa pelos seus blocos de montar?", answers: ["Playmobil", "LEGO", "Mattel", "Hasbro"], correct: 1 },
            { question: "Qual rede social usava um pássaro azul como logotipo antes de virar X?", answers: ["Facebook", "Instagram", "LinkedIn", "Twitter"], correct: 3 },
            { question: "Qual a marca de fast food cujo slogan é 'I'm Lovin' It'?", answers: ["Burger King", "Wendy's", "KFC", "McDonald's"], correct: 3 },
            { question: "Qual a marca de carros alemã cujo logotipo tem quatro argolas?", answers: ["BMW", "Mercedes-Benz", "Audi", "Volkswagen"], correct: 2 },
            { question: "Qual empresa é dona do mecanismo de busca mais popular do mundo?", answers: ["Microsoft", "Yahoo", "Google", "DuckDuckGo"], correct: 2 },
            { question: "Qual marca de café tem uma sereia verde como logotipo?", answers: ["Costa Coffee", "Dunkin' Donuts", "Nespresso", "Starbucks"], correct: 3 },
            { question: "Qual o nome da empresa de comércio eletrônico fundada por Jeff Bezos?", answers: ["eBay", "Alibaba", "Amazon", "Shopify"], correct: 2 },
            { question: "Qual marca esportiva tem um logotipo com três listras?", answers: ["Puma", "Adidas", "Nike", "Under Armour"], correct: 1 },
            { question: "Qual a marca de chocolate conhecida pelo seu formato triangular?", answers: ["Milka", "Lindt", "Cadbury", "Toblerone"], correct: 3 },
            { question: "Qual empresa de videogames criou o 'Super Mario'?", answers: ["Sony", "Microsoft", "Sega", "Nintendo"], correct: 3 },
            { question: "Qual o nome da empresa de carros elétricos liderada por Elon Musk?", answers: ["Rivian", "Lucid", "Tesla", "Nio"], correct: 2 },
            { question: "Qual a marca de batatas fritas cujo logotipo é um bigode com um laço?", answers: ["Lay's", "Ruffles", "Pringles", "Doritos"], correct: 2 }
          ]
        },
                    "2025_acontecimentos": {
          name: "Retrospectiva 2025",
          questions: [
            { question: "Em 2025, o filme brasileiro 'Ainda Estou Aqui' venceu o Oscar em qual categoria?", answers: ["Melhor Filme", "Melhor Atriz", "Melhor Filme Internacional", "Melhor Direção"], correct: 2 },
            { question: "Qual filme venceu o Oscar de Melhor Filme na cerimônia de 2025?", answers: ["Anora", "O Brutalista", "Ainda Estou Aqui", "Emilia Pérez"], correct: 0 },
            { question: "Após a morte do Papa Francisco em abril de 2025, quem foi eleito papa no conclave de maio?", answers: ["Bento XVI", "Francisco II", "João Paulo III", "Leão XIV"], correct: 3 },
            { question: "Em qual cidade brasileira foi realizada a COP30, a conferência do clima da ONU, em novembro de 2025?", answers: ["Manaus", "Belém", "Salvador", "Brasília"], correct: 1 },
            { question: "O Fluminense chegou à semifinal do Mundial de Clubes da FIFA de 2025, nos Estados Unidos. Qual clube foi o campeão do torneio?", answers: ["Paris Saint-Germain", "Chelsea", "Real Madrid", "Fluminense"], correct: 1 },
            { question: "Qual clube venceu a Champions League de 2025 goleando a Inter de Milão por 5 a 0 na final, em Munique?", answers: ["Real Madrid", "Bayern de Munique", "Barcelona", "Paris Saint-Germain"], correct: 3 },
            { question: "Qual cantora fez um show gratuito na Praia de Copacabana em 3 de maio de 2025?", answers: ["Lady Gaga", "Madonna", "Beyoncé", "Shakira"], correct: 0 },
            { question: "Qual cidade brasileira recebeu da UNESCO o título de Capital Mundial do Livro em 2025, a primeira de língua portuguesa a recebê-lo?", answers: ["São Paulo", "Salvador", "Rio de Janeiro", "Curitiba"], correct: 2 },
            { question: "A Expo 2025, exposição mundial realizada de abril a outubro de 2025, aconteceu em qual cidade japonesa?", answers: ["Tóquio", "Quioto", "Nagoya", "Osaka"], correct: 3 },
            { question: "Qual seleção venceu a Eurocopa Feminina de 2025, disputada na Suíça, batendo a Espanha nos pênaltis na final?", answers: ["Espanha", "Inglaterra", "Alemanha", "França"], correct: 1 },
            { question: "Qual clube foi o campeão do Campeonato Brasileiro de 2025?", answers: ["Palmeiras", "Cruzeiro", "Flamengo", "Botafogo"], correct: 2 },
            { question: "Qual clube venceu a Copa do Brasil de 2025, derrotando o Vasco por 2 a 1 na final no Maracanã?", answers: ["Corinthians", "Flamengo", "Atlético Mineiro", "São Paulo"], correct: 0 },
            { question: "O Prêmio Nobel de Química de 2025 premiou três cientistas pelo desenvolvimento de quê?", answers: ["Estruturas metal-orgânicas, materiais porosos que podem capturar gases", "A edição genética conhecida como CRISPR", "As vacinas de RNA mensageiro", "As baterias de íons de lítio"], correct: 0 },
            { question: "László Krasznahorkai, vencedor do Nobel de Literatura de 2025, é escritor de qual país?", answers: ["Polônia", "Coreia do Sul", "Hungria", "Japão"], correct: 2 },
            { question: "Quem interpretou o Superman no filme de 2025 dirigido por James Gunn?", answers: ["Henry Cavill", "David Corenswet", "Nicholas Hoult", "Brandon Routh"], correct: 1 },
            { question: "No Mundial de Atletismo de 2025, em Tóquio, o brasileiro Caio Bonfim conquistou a medalha de ouro em qual prova?", answers: ["Maratona", "400 metros com barreiras", "Salto com vara", "Marcha atlética de 20 km"], correct: 3 },
            { question: "Em fevereiro de 2025, o tenista brasileiro João Fonseca, aos 18 anos, conquistou seu primeiro título ATP em qual cidade?", answers: ["Rio de Janeiro", "Santiago", "Buenos Aires", "Córdoba"], correct: 2 },
            { question: "Em que data a Nintendo lançou o console Nintendo Switch 2, em 2025?", answers: ["5 de março de 2025", "13 de abril de 2025", "25 de dezembro de 2025", "5 de junho de 2025"], correct: 3 },
            { question: "O que é o 3I/ATLAS, detectado por astrônomos em julho de 2025?", answers: ["Um cometa vindo de fora do Sistema Solar", "Uma nova lua de Júpiter", "Uma sonda enviada pela NASA", "Um asteroide que caiu no oceano"], correct: 0 },
            { question: "Quem foi canonizado em setembro de 2025 e ficou conhecido como o primeiro santo da geração millennial?", answers: ["Pier Giorgio Frassati", "Carlo Acutis", "José Sánchez del Río", "Teresa de Calcutá"], correct: 1 }
          ]
        },
                    "bandeiras_facil": {
          name: "Bandeiras (Fácil)",
          questions: [
            { question: "A que país pertence esta bandeira?", answers: ["Portugal", "Argentina", "Brasil", "Cabo Verde"], correct: 2, imageUrl: "https://flagcdn.com/w160/br.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Reino Unido", "Estados Unidos", "Libéria", "Malásia"], correct: 1, imageUrl: "https://flagcdn.com/w160/us.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Espanha", "Brasil", "Portugal", "Angola"], correct: 2, imageUrl: "https://flagcdn.com/w160/pt.png" },
            { question: "A que país pertence esta bandeira?", answers: ["China", "Japão", "Coreia do Sul", "Vietnã"], correct: 1, imageUrl: "https://flagcdn.com/w160/jp.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Estados Unidos", "Austrália", "Canadá", "Peru"], correct: 2, imageUrl: "https://flagcdn.com/w160/ca.png" },
            { question: "A que país pertence esta bandeira?", answers: ["México", "Irlanda", "Hungria", "Itália"], correct: 3, imageUrl: "https://flagcdn.com/w160/it.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Bélgica", "Áustria", "Alemanha", "Luxemburgo"], correct: 2, imageUrl: "https://flagcdn.com/w160/de.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Países Baixos", "Rússia", "França", "Luxemburgo"], correct: 2, imageUrl: "https://flagcdn.com/w160/fr.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Austrália", "Reino Unido", "Nova Zelândia", "Islândia"], correct: 1, imageUrl: "https://flagcdn.com/w160/gb.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Portugal", "Espanha", "Andorra", "Mônaco"], correct: 1, imageUrl: "https://flagcdn.com/w160/es.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Uruguai", "Paraguai", "Argentina", "Honduras"], correct: 2, imageUrl: "https://flagcdn.com/w160/ar.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Vietnã", "China", "Turquia", "Marrocos"], correct: 1, imageUrl: "https://flagcdn.com/w160/cn.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Japão", "Coreia do Norte", "Coreia do Sul", "Taiwan"], correct: 2, imageUrl: "https://flagcdn.com/w160/kr.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Nova Zelândia", "Reino Unido", "Fiji", "Austrália"], correct: 3, imageUrl: "https://flagcdn.com/w160/au.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Itália", "México", "Honduras", "Espanha"], correct: 1, imageUrl: "https://flagcdn.com/w160/mx.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Eslovênia", "Sérvia", "Eslováquia", "Rússia"], correct: 3, imageUrl: "https://flagcdn.com/w160/ru.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Paquistão", "Índia", "Bangladesh", "Irlanda"], correct: 1, imageUrl: "https://flagcdn.com/w160/in.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Sudão do Sul", "Etiópia", "África do Sul", "Zimbábue"], correct: 2, imageUrl: "https://flagcdn.com/w160/za.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Dinamarca", "Suíça", "Suécia", "Áustria"], correct: 1, imageUrl: "https://flagcdn.com/w160/ch.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Chipre", "Finlândia", "Israel", "Grécia"], correct: 3, imageUrl: "https://flagcdn.com/w160/gr.png" }
          ]
        },
                    "bandeiras_medio": {
          name: "Bandeiras (Médio)",
          questions: [
            { question: "A que país pertence esta bandeira?", answers: ["Dinamarca", "Noruega", "Suécia", "Finlândia"], correct: 2, imageUrl: "https://flagcdn.com/w160/se.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Islândia", "Noruega", "Dinamarca", "Finlândia"], correct: 1, imageUrl: "https://flagcdn.com/w160/no.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Luxemburgo", "França", "Países Baixos", "Rússia"], correct: 2, imageUrl: "https://flagcdn.com/w160/nl.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Itália", "Costa do Marfim", "Irlanda", "Índia"], correct: 2, imageUrl: "https://flagcdn.com/w160/ie.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Panamá", "Porto Rico", "Chile", "Cuba"], correct: 2, imageUrl: "https://flagcdn.com/w160/cl.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Equador", "Venezuela", "Colômbia", "Romênia"], correct: 2, imageUrl: "https://flagcdn.com/w160/co.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Síria", "Iêmen", "Egito", "Iraque"], correct: 2, imageUrl: "https://flagcdn.com/w160/eg.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Tunísia", "Turquia", "Azerbaijão", "Paquistão"], correct: 1, imageUrl: "https://flagcdn.com/w160/tr.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Grécia", "Israel", "Argentina", "Somália"], correct: 1, imageUrl: "https://flagcdn.com/w160/il.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Gana", "África do Sul", "Jamaica", "Brasil"], correct: 2, imageUrl: "https://flagcdn.com/w160/jm.png" },
            { question: "A que país pertence esta bandeira?", answers: ["República Dominicana", "Porto Rico", "Filipinas", "Cuba"], correct: 3, imageUrl: "https://flagcdn.com/w160/cu.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Suécia", "Colômbia", "Ucrânia", "Palau"], correct: 2, imageUrl: "https://flagcdn.com/w160/ua.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Indonésia", "Mônaco", "Polônia", "Áustria"], correct: 2, imageUrl: "https://flagcdn.com/w160/pl.png" },
            { question: "A que país pertence esta bandeira?", answers: ["China", "Vietnã", "Marrocos", "Somália"], correct: 1, imageUrl: "https://flagcdn.com/w160/vn.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Costa Rica", "Malásia", "Tailândia", "Camboja"], correct: 2, imageUrl: "https://flagcdn.com/w160/th.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Polônia", "Áustria", "Letônia", "Peru"], correct: 1, imageUrl: "https://flagcdn.com/w160/at.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Arábia Saudita", "Irã", "Paquistão", "Argélia"], correct: 2, imageUrl: "https://flagcdn.com/w160/pk.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Estados Unidos", "Libéria", "Malásia", "Uruguai"], correct: 2, imageUrl: "https://flagcdn.com/w160/my.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Quênia", "Uganda", "Sudão do Sul", "Etiópia"], correct: 0, imageUrl: "https://flagcdn.com/w160/ke.png" },
            { question: "A que país pertence esta bandeira?", answers: ["Bulgária", "Itália", "Irã", "Hungria"], correct: 3, imageUrl: "https://flagcdn.com/w160/hu.png" }
          ]
        },
            "bandeiras_dificil": {
                name: "Bandeiras (Difícil)",
                questions: [
                    { question: "A que país pertence esta bandeira (tem uma faixa azul mais clara que a do Chade)?", imageUrl: 'https://flagcdn.com/w160/ro.png', answers: ["Romênia", "Chade", "Andorra", "Moldávia"], correct: 0 },
                    { question: "A que país pertence esta bandeira (é mais comprida que a do Mónaco)?", imageUrl: 'https://flagcdn.com/w160/id.png', answers: ["Indonésia", "Mônaco", "Polônia", "Singapura"], correct: 0 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/si.png', answers: ["Rússia", "Eslováquia", "Sérvia", "Eslovênia"], correct: 3 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/ci.png', answers: ["Irlanda", "Costa do Marfim", "Níger", "Itália"], correct: 1 },
                    { question: "A que país pertence esta bandeira (a única não retangular do mundo)?", imageUrl: 'https://flagcdn.com/w160/np.png', answers: ["Índia", "Butão", "Nepal", "China"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/bt.png', answers: ["Mongólia", "Butão", "Malta", "Albânia"], correct: 1 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/sc.png', answers: ["Comores", "Maurício", "Seicheles", "Maldivas"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/bb.png', answers: ["Trinidad e Tobago", "Barbados", "Santa Lúcia", "Bahamas"], correct: 1 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/cy.png', answers: ["Grécia", "Malta", "Chipre", "Kosovo"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/mz.png', answers: ["Angola", "Moçambique", "Zimbábue", "Timor-Leste"], correct: 1 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/bz.png', answers: ["Guatemala", "Honduras", "Belize", "El Salvador"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/lk.png', answers: ["Índia", "Sri Lanka", "Bangladesh", "Nepal"], correct: 1 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/kz.png', answers: ["Uzbequistão", "Turcomenistão", "Quirguistão", "Cazaquistão"], correct: 3 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/lu.png', answers: ["Países Baixos", "Paraguai", "Luxemburgo", "Croácia"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/ee.png', answers: ["Finlândia", "Letônia", "Lituânia", "Estônia"], correct: 3 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/va.png', answers: ["San Marino", "Vaticano", "Malta", "Andorra"], correct: 1 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/pg.png', answers: ["Ilhas Salomão", "Vanuatu", "Papua-Nova Guiné", "Fiji"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/kg.png', answers: ["Cazaquistão", "Quirguistão", "Tadjiquistão", "Mongólia"], correct: 1 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/lv.png', answers: ["Áustria", "Polônia", "Letônia", "Líbano"], correct: 2 },
                    { question: "A que país pertence esta bandeira?", imageUrl: 'https://flagcdn.com/w160/ml.png', answers: ["Senegal", "Guiné", "Mali", "Camarões"], correct: 2 }
                ]
            },
          
            "famosos": {
    name: "Perguntas sobre Famosos",
    questions: [
        { question: "Qual atriz ganhou um Oscar por 'La La Land'?", answers: ["Emma Watson", "Emma Stone", "Jennifer Lawrence", "Scarlett Johansson"], correct: 1 },
        { question: "Qual é o nome verdadeiro do cantor 'The Weeknd'?", answers: ["Aubrey Graham", "Donald Glover", "Abel Tesfaye", "Bruno Mars"], correct: 2 },
        { question: "Que famoso chef britânico é conhecido por programas como 'Hell's Kitchen'?", answers: ["Jamie Oliver", "Gordon Ramsay", "Marco Pierre White", "Heston Blumenthal"], correct: 1 },
        { question: "Qual o nome da cantora conhecida como 'Rainha do Pop'?", answers: ["Beyoncé", "Rihanna", "Madonna", "Lady Gaga"], correct: 2 },
        { question: "Que ator interpretou James Bond antes de Daniel Craig?", answers: ["Sean Connery", "Roger Moore", "Timothy Dalton", "Pierce Brosnan"], correct: 3 },
        { question: "Qual apresentadora de TV americana comandou um talk show diário por 25 anos, encerrado em 2011?", answers: ["Ellen DeGeneres", "Oprah Winfrey", "Tyra Banks", "Wendy Williams"], correct: 1 },
        { question: "De que banda era vocalista Kurt Cobain?", answers: ["Pearl Jam", "Soundgarden", "Nirvana", "Alice in Chains"], correct: 2 },
        { question: "Qual o nome da famosa cantora e compositora espanhola de 'Malamente'?", answers: ["Shakira", "Rosalía", "Camila Cabello", "Natti Natasha"], correct: 1 },
        { question: "Que ator é famoso por interpretar o Capitão Jack Sparrow?", answers: ["Orlando Bloom", "Geoffrey Rush", "Johnny Depp", "Javier Bardem"], correct: 2 },
        { question: "Qual é o nome da meia-irmã mais nova de Kim Kardashian?", answers: ["Kourtney", "Khloé", "Kendall", "Kylie"], correct: 3 },
        { question: "Qual jogador de basquete é apelidado de 'King James'?", answers: ["Michael Jordan", "Kobe Bryant", "LeBron James", "Stephen Curry"], correct: 2 },
        { question: "Qual o nome de um dos cofundadores do Facebook?", answers: ["Bill Gates", "Larry Page", "Jeff Bezos", "Mark Zuckerberg"], correct: 3 },
        { question: "Qual o nome do famoso físico que desenvolveu a teoria da relatividade geral?", answers: ["Isaac Newton", "Galileu Galilei", "Stephen Hawking", "Albert Einstein"], correct: 3 },
        { question: "Qual o nome do diretor de 'Titanic' e 'Avatar'?", answers: ["Steven Spielberg", "George Lucas", "James Cameron", "Christopher Nolan"], correct: 2 },
        { question: "Qual o nome da cantora de 'Rolling in the Deep'?", answers: ["Adele", "Sia", "Amy Winehouse", "Duffy"], correct: 0 },
        { question: "Qual o ator que interpreta 'Thor' nos filmes da Marvel?", answers: ["Chris Evans", "Chris Hemsworth", "Chris Pratt", "Tom Hiddleston"], correct: 1 },
        { question: "Qual o nome da famosa tenista que tem 23 títulos de Grand Slam em simples?", answers: ["Venus Williams", "Serena Williams", "Maria Sharapova", "Naomi Osaka"], correct: 1 },
        { question: "Qual o nome do vocalista da banda Coldplay?", answers: ["Thom Yorke", "Bono", "Chris Martin", "Eddie Vedder"], correct: 2 },
        { question: "Qual o nome do famoso mágico e ilusionista conhecido por ter feito a Estátua da Liberdade desaparecer?", answers: ["David Blaine", "Criss Angel", "Penn & Teller", "David Copperfield"], correct: 3 },
        { question: "Qual o nome do ator que interpretou 'Forrest Gump'?", answers: ["Tom Cruise", "Brad Pitt", "Tom Hanks", "Leonardo DiCaprio"], correct: 2 }
    ]
},
"mpb": {
    name: "Músicas MPB",
    questions: [
        { question: "Qual destes artistas é conhecido como 'O Síndico'?", answers: ["Jorge Ben Jor", "Tim Maia", "Wilson Simonal", "Raul Seixas"], correct: 1 },
        { question: "Quem compôs a música 'Águas de Março'?", answers: ["Tom Jobim", "Vinicius de Moraes", "Chico Buarque", "Caetano Veloso"], correct: 0 },
        { question: "Qual álbum solo de Caetano Veloso, gravado em Londres durante o exílio, foi lançado em 1972?", answers: ["Expresso 2222", "Tropicália", "Transa", "London, London"], correct: 2 },
        { question: "A canção 'O Bêbado e a Equilibrista' tornou-se um hino da anistia no Brasil. Quem a interpretou?", answers: ["Elis Regina", "Gal Costa", "Maria Bethânia", "Simone"], correct: 0 },
        { question: "Qual projeto de 1996 reuniu Alceu Valença, Zé Ramalho, Elba Ramalho e Geraldo Azevedo?", answers: ["Novos Baianos", "Secos & Molhados", "A Cor do Som", "O Grande Encontro"], correct: 3 },
        { question: "De qual álbum dos Tribalistas é a música 'Velha Infância'?", answers: ["Tribalistas (2002)", "Tribalistas (2017)", "Já Sei Namorar", "É Você"], correct: 0 },
        { question: "Na voz de quem 'Sozinho', de Peninha, virou grande sucesso em 1998?", answers: ["Djavan", "Caetano Veloso", "Peninha", "Fábio Jr."], correct: 1 },
        { question: "Qual o nome do movimento musical que revelou artistas como Caetano Veloso, Gilberto Gil e Gal Costa?", answers: ["Bossa Nova", "Jovem Guarda", "Tropicália", "Clube da Esquina"], correct: 2 },
        { question: "A música 'Construção' é uma das obras-primas de qual compositor?", answers: ["Milton Nascimento", "Chico Buarque", "Tom Zé", "Belchior"], correct: 1 },
        { question: "'Como Nossos Pais' é uma canção de Belchior que ficou famosa na voz de quem?", answers: ["Zizi Possi", "Fagner", "Elis Regina", "Amelinha"], correct: 2 },
        { question: "Quais artistas mineiros são figuras centrais do 'Clube da Esquina'?", answers: ["Lô Borges", "Milton Nascimento", "Beto Guedes", "Todos os anteriores"], correct: 3 },
        { question: "Quem é o autor da canção 'País Tropical'?", answers: ["Jorge Ben Jor", "Gilberto Gil", "Toquinho", "Chico Science"], correct: 0 },
        { question: "Qual o nome do grupo formado por Marisa Monte, Arnaldo Antunes e Carlinhos Brown?", answers: ["Os Tribalistas", "Titãs", "Paralamas do Sucesso", "Nação Zumbi"], correct: 0 },
        { question: "A música 'Sampa', de Caetano Veloso, é uma homenagem a qual cidade?", answers: ["Salvador", "Rio de Janeiro", "São Paulo", "Belo Horizonte"], correct: 2 },
        { question: "Qual destes artistas não fez parte do grupo Novos Baianos?", answers: ["Moraes Moreira", "Baby do Brasil", "Pepeu Gomes", "Raul Seixas"], correct: 3 },
        { question: "Quem canta a música 'Oceano'?", answers: ["Caetano Veloso", "Gilberto Gil", "Milton Nascimento", "Djavan"], correct: 3 },
        { question: "Qual o nome da famosa casa de shows de Botafogo, no Rio de Janeiro, palco de muitos shows de MPB?", answers: ["Teatro Municipal", "Canecão", "Teatro Oficina", "Teatro Amazonas"], correct: 1 },
        { question: "Qual canção de Cássia Eller traz o verso 'eu só peço a Deus um pouco de malandragem'?", answers: ["O Segundo Sol", "Malandragem", "Por Enquanto", "All Star"], correct: 1 },
        { question: "Qual o nome do primeiro álbum de Maria Bethânia, lançado em 1965?", answers: ["Carcará", "Maria Bethânia", "Edu e Bethânia", "A Tua Presença"], correct: 1 },
        { question: "Qual o nome da música de Legião Urbana que diz 'os dois se encontravam todo dia'?", answers: ["Eduardo e Mônica", "Faroeste Caboclo", "Tempo Perdido", "Pais e Filhos"], correct: 0 }
    ]
},
"musica_br": {
    name: "Músicas Brasileiras",
    questions: [
        { question: "Qual o gênero musical de Luiz Gonzaga, o 'Rei do Baião'?", answers: ["Samba", "Baião", "Sertanejo", "Bossa Nova"], correct: 1 },
        { question: "Qual dupla sertaneja é conhecida como 'os filhos de Francisco'?", answers: ["Chitãozinho & Xororó", "Leandro & Leonardo", "Zezé Di Camargo & Luciano", "Bruno & Marrone"], correct: 2 },
        { question: "Qual banda de rock brasileira lançou o álbum 'Cabeça Dinossauro'?", answers: ["Legião Urbana", "Titãs", "Paralamas do Sucesso", "Barão Vermelho"], correct: 1 },
        { question: "Qual o nome da cantora que ficou conhecida como 'Rainha do Rock Brasileiro'?", answers: ["Pitty", "Paula Toller", "Cássia Eller", "Rita Lee"], correct: 3 },
        { question: "Qual cantora baiana, ex-vocalista da Banda Eva, é uma das maiores estrelas do Axé Music?", answers: ["Daniela Mercury", "Claudia Leitte", "Ivete Sangalo", "Margareth Menezes"], correct: 2 },
        { question: "Qual o nome do grupo de pagode dos anos 90 que tinha Alexandre Pires como vocalista?", answers: ["Raça Negra", "Só Pra Contrariar", "Exaltasamba", "Art Popular"], correct: 1 },
        { question: "Qual cantora interpretou e popularizou 'Não Deixe o Samba Morrer'?", answers: ["Cartola", "Paulinho da Viola", "Martinho da Vila", "Alcione"], correct: 3 },
        { question: "Qual o nome da cantora que ficou famosa com a música 'Show das Poderosas'?", answers: ["Ludmilla", "Iza", "Pabllo Vittar", "Anitta"], correct: 3 },
        { question: "Qual o nome do rapper brasileiro que é membro do grupo Racionais MC's?", answers: ["Criolo", "Emicida", "Mano Brown", "Projota"], correct: 2 },
        { question: "Qual o nome do gênero musical que mistura maracatu, rock e hip hop?", answers: ["Axé", "Forró Eletrônico", "Funk Carioca", "Manguebeat"], correct: 3 },
        { question: "Qual o nome do cantor e compositor que é considerado o 'Poeta da Vila'?", answers: ["Noel Rosa", "Cartola", "Nelson Cavaquinho", "Adoniran Barbosa"], correct: 0 },
        { question: "Qual dupla popularizou a música 'Evidências'?", answers: ["Zezé Di Camargo & Luciano", "Chitãozinho & Xororó", "Leandro & Leonardo", "Bruno & Marrone"], correct: 1 },
        { question: "Qual o nome do famoso festival de música que acontece no Rio de Janeiro?", answers: ["Lollapalooza", "Rock in Rio", "The Town", "Villa Mix"], correct: 1 },
        { question: "Qual dupla de palhaços fez sucesso com músicas infantis e o programa 'Circo da Alegria', da Bandeirantes, a partir de 1988?", answers: ["Patati Patatá", "Atchim & Espirro", "Teleco & Teco", "Carequinha & Arrelia"], correct: 1 },
        { question: "Qual o nome da cantora que é considerada a 'Madrinha do Samba'?", answers: ["Dona Ivone Lara", "Clara Nunes", "Elza Soares", "Beth Carvalho"], correct: 3 },
        { question: "Qual dupla de funkeiros ficou famosa com a música 'Rap da Felicidade'?", answers: ["MC Marcinho", "Cidinho & Doca", "MC Gorila", "MC Sapão"], correct: 1 },
        { question: "Qual o nome do famoso compositor de 'Garota de Ipanema'?", answers: ["Tom Jobim e Vinicius de Moraes", "Roberto Carlos e Erasmo Carlos", "Lennon e McCartney", "Chico Buarque e Edu Lobo"], correct: 0 },
        { question: "Qual o nome da banda de reggae liderada por Hélio Bentes?", answers: ["Cidade Negra", "Natiruts", "Ponto de Equilíbrio", "Chimarruts"], correct: 2 },
        { question: "Qual o nome do cantor sertanejo que é conhecido como 'O Embaixador'?", answers: ["Luan Santana", "Michel Teló", "Gusttavo Lima", "Wesley Safadão"], correct: 2 },
        { question: "Qual o nome da famosa cantora de 'Amor I Love You'?", answers: ["Adriana Calcanhotto", "Marisa Monte", "Vanessa da Mata", "Ana Carolina"], correct: 1 }
    ]
},
"cantores_br": {
    name: "Tudo sobre Cantores Brasileiros 1",
    questions: [
        { question: "Qual cantor brasileiro era conhecido como 'Maluco Beleza'?", answers: ["Raul Seixas", "Tim Maia", "Belchior", "Chico Science"], correct: 0 },
        { question: "Qual cantora é filha de Elis Regina e César Camargo Mariano?", answers: ["Maria Rita", "Luiza Possi", "Sandy", "Wanessa Camargo"], correct: 0 },
        { question: "Qual destes cantores foi criado em Três Pontas, Minas Gerais?", answers: ["Caetano Veloso", "Gilberto Gil", "Milton Nascimento", "Djavan"], correct: 2 },
        { question: "Qual o nome do cantor que liderou a banda Legião Urbana?", answers: ["Dinho Ouro Preto", "Humberto Gessinger", "Renato Russo", "Cazuza"], correct: 2 },
        { question: "Qual cantor e compositor é famoso pela sua habilidade com o violão e por músicas como 'Oceano'?", answers: ["Toquinho", "Djavan", "João Bosco", "Ivan Lins"], correct: 1 },
        { question: "Quem foi a dançarina loira original do grupo 'É o Tchan!'?", answers: ["Carla Perez", "Ivete Sangalo", "Daniela Mercury", "Claudia Leitte"], correct: 0 },
        { question: "Qual guitarrista e vocalista do Barão Vermelho tocava ao lado de Cazuza na banda?", answers: ["Frejat", "Dinho Ouro Preto", "Herbert Vianna", "Samuel Rosa"], correct: 0 },
        { question: "Qual cantor popularizou a música 'Fogo e Paixão'?", answers: ["Alcione", "Fafá de Belém", "Wando", "Gal Costa"], correct: 2 },
        { question: "Qual cantor e compositor baiano, criador da Tropicália ao lado de Caetano Veloso, compôs 'Aquele Abraço'?", answers: ["Gilberto Gil", "Tom Zé", "Jorge Mautner", "Caetano Veloso"], correct: 0 },
        { question: "Qual o nome da cantora que é irmã de Caetano Veloso?", answers: ["Gal Costa", "Maria Bethânia", "Simone", "Zizi Possi"], correct: 1 },
        { question: "Qual cantor é famoso pela música 'Descobridor dos Sete Mares'?", answers: ["Lulu Santos", "Tim Maia", "Jorge Ben Jor", "Ed Motta"], correct: 1 },
        { question: "Qual cantora é conhecida como 'A Marrom'?", answers: ["Elza Soares", "Clara Nunes", "Alcione", "Beth Carvalho"], correct: 2 },
        { question: "Qual o nome do cantor que liderava a banda Skank?", answers: ["Dinho Ouro Preto", "Samuel Rosa", "Nando Reis", "Humberto Gessinger"], correct: 1 },
        { question: "Qual cantor e compositor cearense é autor de 'A Palo Seco'?", answers: ["Fagner", "Ednardo", "Belchior", "Amelinha"], correct: 2 },
        { question: "Qual o nome do cantor que ficou famoso com a música 'Ai Se Eu Te Pego'?", answers: ["Gusttavo Lima", "Luan Santana", "Michel Teló", "Lucas Lucco"], correct: 2 },
        { question: "Qual cantora é conhecida por sucessos como 'Brasil' e 'Chuva de Prata'?", answers: ["Cássia Eller", "Gal Costa", "Zélia Duncan", "Sandra de Sá"], correct: 1 },
        { question: "Qual cantor e compositor é conhecido como o 'Rei'?", answers: ["Roberto Carlos", "Fábio Jr.", "Amado Batista", "Reginaldo Rossi"], correct: 0 },
        { question: "Qual o nome da cantora que é filha de Zezé Di Camargo?", answers: ["Sandy", "Wanessa Camargo", "Paula Fernandes", "Marília Mendonça"], correct: 1 },
        { question: "Qual o nome do cantor que liderou a banda Charlie Brown Jr.?", answers: ["Chorão", "Champignon", "Thiago Castanho", "Marcão"], correct: 0 },
        { question: "Qual dupla é famosa pela música 'Evidências'?", answers: ["Chitãozinho & Xororó", "Leandro & Leonardo", "Zezé Di Camargo & Luciano", "Daniel"], correct: 0 }
    ]
},
"musica_int": {
    name: "Músicas Internacionais",
    questions: [
        { question: "Qual banda britânica lançou o álbum 'The Dark Side of the Moon'?", answers: ["The Beatles", "Led Zeppelin", "Pink Floyd", "The Rolling Stones"], correct: 2 },
        { question: "Quem é o 'Rei do Pop'?", answers: ["Elvis Presley", "Michael Jackson", "Prince", "James Brown"], correct: 1 },
        { question: "Qual cantora gravou a versão de 'I Will Always Love You' do filme 'O Guarda-Costas'?", answers: ["Mariah Carey", "Whitney Houston", "Celine Dion", "Aretha Franklin"], correct: 1 },
        { question: "Qual banda lançou a música 'Bohemian Rhapsody'?", answers: ["U2", "Queen", "The Eagles", "ABBA"], correct: 1 },
        { question: "De que país é a banda U2?", answers: ["Inglaterra", "Escócia", "Irlanda", "País de Gales"], correct: 2 },
        { question: "Qual o nome do rapper de 'Lose Yourself'?", answers: ["Jay-Z", "Dr. Dre", "Snoop Dogg", "Eminem"], correct: 3 },
        { question: "Qual o nome da banda de Kurt Cobain?", answers: ["Soundgarden", "Pearl Jam", "Nirvana", "Alice in Chains"], correct: 2 },
        { question: "Qual o nome da cantora de 'Like a Virgin'?", answers: ["Cyndi Lauper", "Madonna", "Janet Jackson", "Cher"], correct: 1 },
        { question: "Qual o nome da banda sueca que ficou famosa com 'Dancing Queen'?", answers: ["Roxette", "Ace of Base", "ABBA", "The Cardigans"], correct: 2 },
        { question: "Qual o nome do cantor de 'Shape of You'?", answers: ["Justin Bieber", "Ed Sheeran", "Shawn Mendes", "Bruno Mars"], correct: 1 },
        { question: "Qual o nome da banda de 'Stairway to Heaven'?", answers: ["The Who", "Led Zeppelin", "Deep Purple", "Black Sabbath"], correct: 1 },
        { question: "Qual o nome da cantora de 'Bad Guy'?", answers: ["Lana Del Rey", "Lorde", "Halsey", "Billie Eilish"], correct: 3 },
        { question: "Qual o nome da banda de 'Hotel California'?", answers: ["The Doors", "The Eagles", "Fleetwood Mac", "Creedence Clearwater Revival"], correct: 1 },
        { question: "Quem canta em 'Uptown Funk', sucesso de Mark Ronson?", answers: ["Pharrell Williams", "Justin Timberlake", "Bruno Mars", "The Weeknd"], correct: 2 },
        { question: "Qual o nome da banda de 'Wonderwall'?", answers: ["Blur", "Oasis", "Pulp", "The Verve"], correct: 1 },
        { question: "Qual o nome da cantora de 'Single Ladies (Put a Ring on It)'?", answers: ["Rihanna", "Beyoncé", "Alicia Keys", "Mariah Carey"], correct: 1 },
        { question: "Quem compôs e gravou originalmente a canção 'Hallelujah'?", answers: ["Bob Dylan", "Leonard Cohen", "Jeff Buckley", "Neil Young"], correct: 1 },
        { question: "Qual o nome da banda de 'Alive'?", answers: ["Nirvana", "Pearl Jam", "Soundgarden", "Foo Fighters"], correct: 1 },
        { question: "Qual o nome da cantora de 'Rolling in the Deep'?", answers: ["Duffy", "Amy Winehouse", "Adele", "Florence + The Machine"], correct: 2 },
        { question: "Qual o nome do cantor de 'Purple Rain'?", answers: ["Prince", "Stevie Wonder", "Michael Jackson", "Marvin Gaye"], correct: 0 }
    ]
},
"cantores_int": {
    name: "Tudo sobre Cantores Internacionais 1",
    questions: [
        { question: "Qual o país de origem da cantora Björk?", answers: ["Noruega", "Suécia", "Finlândia", "Islândia"], correct: 3 },
        { question: "Qual cantor era o vocalista da banda The Police?", answers: ["Bono", "Sting", "Phil Collins", "Peter Gabriel"], correct: 1 },
        { question: "Qual destes cantores fazia parte dos Beatles?", answers: ["Elton John", "David Bowie", "Paul McCartney", "Freddie Mercury"], correct: 2 },
        { question: "Qual o nome da cantora que ficou conhecida como a 'Rainha da Soul'?", answers: ["Diana Ross", "Aretha Franklin", "Tina Turner", "Etta James"], correct: 1 },
        { question: "De que país era o cantor Bob Marley?", answers: ["Trinidad e Tobago", "Barbados", "Haiti", "Jamaica"], correct: 3 },
        { question: "Qual o nome do vocalista da banda Rolling Stones?", answers: ["Robert Plant", "Roger Daltrey", "Mick Jagger", "Jim Morrison"], correct: 2 },
        { question: "Qual o nome do famoso pianista e cantor de 'Rocket Man'?", answers: ["Elton John", "Billy Joel", "Stevie Wonder", "Ray Charles"], correct: 0 },
        { question: "Qual cantora é conhecida como 'A Voz'?", answers: ["Mariah Carey", "Whitney Houston", "Celine Dion", "Christina Aguilera"], correct: 1 },
        { question: "Qual destes cantores é de nacionalidade canadense?", answers: ["Ed Sheeran", "Justin Bieber", "Harry Styles", "Bruno Mars"], correct: 1 },
        { question: "Qual o nome do cantor que liderou a banda Queen?", answers: ["David Bowie", "Freddie Mercury", "Elton John", "George Michael"], correct: 1 },
        { question: "Qual cantor popularizou a canção 'My Way'?", answers: ["Elvis Presley", "Frank Sinatra", "Dean Martin", "Tony Bennett"], correct: 1 },
        { question: "Qual o nome da cantora de 'Ironic'?", answers: ["Sheryl Crow", "Alanis Morissette", "Gwen Stefani", "Fiona Apple"], correct: 1 },
        { question: "Qual o nome do famoso cantor de blues conhecido pela sua guitarra 'Lucille'?", answers: ["B.B. King", "Muddy Waters", "John Lee Hooker", "Howlin' Wolf"], correct: 0 },
        { question: "Qual o nome da cantora que é considerada a 'Madrinha do Punk'?", answers: ["Joan Jett", "Debbie Harry", "Patti Smith", "Siouxsie Sioux"], correct: 2 },
        { question: "Qual tenor italiano, um dos Três Tenores, ficou famoso por 'Nessun dorma'?", answers: ["Andrea Bocelli", "Plácido Domingo", "José Carreras", "Luciano Pavarotti"], correct: 3 },
        { question: "Qual o nome da cantora de 'Wuthering Heights'?", answers: ["Kate Bush", "Tori Amos", "Björk", "PJ Harvey"], correct: 0 },
        { question: "Qual o nome do famoso rapper que foi assassinado em 1996?", answers: ["The Notorious B.I.G.", "Tupac Shakur", "Eazy-E", "Big L"], correct: 1 },
        { question: "Qual o nome do famoso cantor de 'What's Going On'?", answers: ["Marvin Gaye", "Stevie Wonder", "Al Green", "Bill Withers"], correct: 0 },
        { question: "Qual o nome da famosa cantora de 'La Vie en Rose'?", answers: ["Edith Piaf", "Brigitte Bardot", "Françoise Hardy", "Juliette Gréco"], correct: 0 },
        { question: "Qual o nome do famoso cantor de 'Imagine'?", answers: ["Paul McCartney", "George Harrison", "Ringo Starr", "John Lennon"], correct: 3 }
    ]
},
    "vencedores_oscar": {
        "name": "Vencedores do Oscar",
        "questions": [
            { "question": "Qual filme foi o grande vencedor do Oscar de Melhor Filme na cerimônia de 2020?", "answers": ["1917", "Coringa", "Parasita", "O Irlandês"], "correct": 2 },
            { "question": "Quantos Oscars o filme 'Titanic' (1997) ganhou?", "answers": ["8", "9", "10", "11"], "correct": 3 },
            { "question": "Qual ator ganhou o Oscar de Melhor Ator por seu papel em 'O Regresso' (2015)?", "answers": ["Tom Hardy", "Michael Fassbender", "Eddie Redmayne", "Leonardo DiCaprio"], "correct": 3 },
            { "question": "Qual foi o primeiro filme de super-herói a ser indicado a Melhor Filme?", "answers": ["O Cavaleiro das Trevas", "Pantera Negra", "Vingadores: Ultimato", "Logan"], "correct": 1 },
            { "question": "Qual diretora se tornou a segunda mulher na história a ganhar o Oscar de Melhor Direção, por 'Nomadland'?", "answers": ["Greta Gerwig", "Sofia Coppola", "Chloé Zhao", "Jane Campion"], "correct": 2 },
            { "question": "Qual filme de animação da Disney foi o primeiro a ser indicado para Melhor Filme?", "answers": ["O Rei Leão", "A Bela e a Fera", "Aladdin", "A Pequena Sereia"], "correct": 1 },
            { "question": "Qual ator ganhou um Oscar póstumo por sua atuação como o Coringa em 'O Cavaleiro das Trevas'?", "answers": ["Jack Nicholson", "Heath Ledger", "Cesar Romero", "Jared Leto"], "correct": 1 },
            { "question": "Qual filme detém o recorde de indicações ao Oscar, com 16, desde a cerimônia de 2026?", "answers": ["Ben-Hur", "A Malvada", "Pecadores", "Titanic"], correct: 2 },
            { "question": "Quais filmes ganharam os 'Cinco Grandes' prêmios do Oscar (Melhor Filme, Direção, Ator, Atriz e Roteiro)?", "answers": ["Um Estranho no Ninho", "Aconteceu Naquela Noite", "O Silêncio dos Inocentes", "Todos os anteriores"], "correct": 3 },
            { "question": "Qual atriz detém o recorde de mais vitórias no Oscar de Melhor Atriz?", "answers": ["Meryl Streep", "Ingrid Bergman", "Bette Davis", "Katharine Hepburn"], "correct": 3 },
            { "question": "Em que ano de cerimônia a atriz brasileira Fernanda Montenegro foi indicada ao Oscar de Melhor Atriz?", "answers": ["1997", "1998", "1999", "2000"], "correct": 2 },
            { "question": "Qual filme de Steven Spielberg sobre o Holocausto ganhou o Oscar de Melhor Filme na cerimônia de 1994?", "answers": ["O Resgate do Soldado Ryan", "A Lista de Schindler", "E.T. - O Extraterrestre", "Tubarão"], "correct": 1 },
            { "question": "Qual ator ganhou seu segundo Oscar consecutivo por 'Forrest Gump - O Contador de Histórias'?", "answers": ["Tom Cruise", "Tom Hanks", "Robin Williams", "Gary Sinise"], "correct": 1 },
            { "question": "Qual o primeiro filme em língua não inglesa a ganhar o Oscar de Melhor Filme?", "answers": ["Roma", "O Tigre e o Dragão", "A Vida é Bela", "Parasita"], "correct": 3 },
            { "question": "Qual filme de Martin Scorsese finalmente lhe rendeu o Oscar de Melhor Diretor?", "answers": ["Touro Indomável", "Os Bons Companheiros", "O Lobo de Wall Street", "Os Infiltrados"], "correct": 3 },
            { "question": "Qual atriz ganhou o Oscar de Melhor Atriz Coadjuvante por '12 Anos de Escravidão'?", "answers": ["Viola Davis", "Octavia Spencer", "Lupita Nyong'o", "Regina King"], "correct": 2 },
            { "question": "Qual filme teve, na cerimônia de 2017, a famosa confusão no anúncio de Melhor Filme, que foi entregue a 'Moonlight'?", "answers": ["La La Land", "A Chegada", "Manchester à Beira-Mar", "Até o Último Homem"], "correct": 0 },
            { "question": "Qual destes filmes de Quentin Tarantino ganhou o Oscar de Melhor Roteiro Original?", "answers": ["Cães de Aluguel", "Kill Bill: Volume 1", "Pulp Fiction: Tempo de Violência", "Bastardos Inglórios"], "correct": 2 },
            { "question": "Qual pessoa mais ganhou Oscars na história?", "answers": ["John Williams", "Alfred Newman", "Hans Zimmer", "Walt Disney"], "correct": 3 },
            { "question": "Qual filme de 2023 foi o grande vencedor na cerimônia de 2024, levando 7 estatuetas, incluindo Melhor Filme?", "answers": ["Pobres Criaturas", "Anatomia de uma Queda", "Zona de Interesse", "Oppenheimer"], "correct": 3 }
        ]
    },
    "ditados_populares": {
        "name": "Ditados Populares",
        "questions": [
            { "question": "Complete o ditado: 'Água mole em pedra dura...'", "answers": ["...tanto fura que seca.", "...tanto bate até que fura.", "...molha a planta toda.", "...desce o rio inteiro."], "correct": 1 },
            { "question": "O que significa o ditado 'Quem tem boca vai a Roma'?", "answers": ["Que falando se consegue chegar a qualquer lugar.", "Que é preciso gritar para ser ouvido.", "Que Roma é um destino fácil de encontrar.", "Que pessoas falantes viajam muito."], "correct": 0 },
            { "question": "Complete o ditado: 'Em terra de cego...'", "answers": ["...todo mundo tropeça.", "...quem tem um olho é rei.", "...a escuridão é normal.", "...se vende óculos escuros."], "correct": 1 },
            { "question": "O que significa a expressão 'Matar dois coelhos com uma cajadada só'?", "answers": ["Ser cruel com os animais.", "Resolver dois problemas de uma só vez.", "Ser muito forte.", "Ter uma pontaria excelente."], "correct": 1 },
            { "question": "Complete o ditado: 'De grão em grão...'", "answers": ["...a galinha enche o papo.", "...se faz um grande deserto.", "...o celeiro fica vazio.", "...o pássaro voa alto."], "correct": 0 },
            { "question": "O que significa o ditado 'A cavalo dado não se olham os dentes'?", "answers": ["Que cavalos velhos não servem para presente.", "Que é preciso verificar a idade de um cavalo.", "Que não se deve questionar a qualidade de um presente.", "Que presentes de animais são complicados."], "correct": 2 },
            { "question": "Complete o ditado: 'Mais vale um pássaro na mão...'", "answers": ["...do que o céu inteiro.", "...do que a gaiola vazia.", "...do que dois voando.", "...do que um gato no telhado."], "correct": 2 },
            { "question": "O que significa a expressão 'A curiosidade matou o gato'?", "answers": ["Que gatos são animais frágeis.", "Que ser curioso pode levar a situações perigosas.", "Que não se deve ter gatos de estimação.", "Que gatos não gostam de pessoas curiosas."], "correct": 1 },
            { "question": "Complete o ditado: 'Casa de ferreiro...'", "answers": ["...espeto de pau.", "...sempre tem fogo.", "...tem muito barulho.", "...a porta é de ferro."], "correct": 0 },
            { "question": "O que significa o ditado 'Pimenta nos olhos dos outros é refresco'?", "answers": ["Que pimenta faz bem para os olhos.", "Que é fácil subestimar o sofrimento alheio.", "Que as pessoas gostam de ver os outros sofrerem.", "Que pimenta e refresco combinam."], "correct": 1 },
            { "question": "Complete o ditado: 'Quem não tem cão...'", "answers": ["...compra um gato.", "...vive sozinho.", "...caça com gato.", "...não gosta de animais."], "correct": 2 },
            { "question": "O que significa a expressão 'Salvar a pele'?", "answers": ["Fazer um tratamento de pele.", "Escapar de uma situação difícil por muito pouco.", "Comprar roupas de couro.", "Ficar muito bronzeado."], "correct": 1 },
            { "question": "Complete o ditado: 'Filho de peixe...'", "answers": ["...sabe nadar.", "...gosta de água.", "...peixinho é.", "...mora no mar."], "correct": 2 },
            { "question": "O que significa o ditado 'Uma andorinha só não faz verão'?", "answers": ["Que o verão precisa de muitos pássaros.", "Que uma pessoa sozinha não consegue mudar uma situação.", "Que andorinhas não gostam do calor.", "Que o verão é uma estação solitária."], "correct": 1 },
            { "question": "Complete o ditado: 'A pressa é...'", "answers": ["...amiga da perfeição.", "...a virtude dos fortes.", "...inimiga da perfeição.", "...o tempero da vida."], "correct": 2 },
            { "question": "O que significa a expressão 'Tirar o cavalinho da chuva'?", "answers": ["Guardar um brinquedo.", "Desistir de uma ideia ou plano.", "Proteger um animal da chuva.", "Dar um banho no cavalo."], "correct": 1 },
            { "question": "Complete o ditado: 'Para bom entendedor...'", "answers": ["...a palavra basta.", "...meia palavra basta.", "...o silêncio é ouro.", "...toda frase é um livro."], "correct": 1 },
            { "question": "O que significa 'Não adianta chorar pelo leite derramado'?", "answers": ["Que não adianta se lamentar por algo que já aconteceu.", "Que leite derramado faz muita sujeira.", "Que é preciso ter cuidado ao servir leite.", "Que chorar não limpa a bagunça."], "correct": 0 },
            { "question": "Complete o ditado: 'Onde há fumaça...'", "answers": ["...há churrasco.", "...o céu está cinzento.", "...há fogo.", "...alguém está cozinhando."], "correct": 2 },
            { "question": "O que significa o ditado 'Cada macaco no seu galho'?", "answers": ["Que macacos são organizados.", "Que cada um deve cuidar da sua própria vida.", "Que os zoológicos devem separar os macacos.", "Que não se deve misturar diferentes espécies."], "correct": 1 }
        ]
    },
    "doencas": {
        "name": "Doenças",
        "questions": [
            { "question": "Qual doença é causada pela falta de insulina ou pela incapacidade do corpo de usá-la eficientemente?", "answers": ["Hipertensão", "Asma", "Diabetes mellitus", "Anemia"], "correct": 2 },
            { "question": "A malária é uma doença transmitida pela picada de qual inseto?", "answers": ["Mosca Tsé-tsé", "Barbeiro", "Mosquito Aedes aegypti", "Mosquito Anopheles"], "correct": 3 },
            { "question": "Qual vitamina é essencial para prevenir o escorbuto?", "answers": ["Vitamina A", "Vitamina B12", "Vitamina C", "Vitamina D"], "correct": 2 },
            { "question": "A tuberculose afeta principalmente qual órgão do corpo humano?", "answers": ["Fígado", "Coração", "Pulmões", "Rins"], "correct": 2 },
            { "question": "Qual destas doenças é viral e pode ser prevenida com a vacina tríplice viral (SRC)?", "answers": ["Catapora", "Sarampo", "Coqueluche", "Difteria"], "correct": 1 },
            { "question": "A febre amarela é uma doença causada por:", "answers": ["Bactéria", "Fungo", "Vírus", "Protozoário"], "correct": 2 },
            { "question": "Qual doença autoimune crônica pode causar inflamação nas articulações, pele, rins e cérebro?", "answers": ["Lúpus", "Fibromialgia", "Esclerose Múltipla", "Artrite Reumatoide"], "correct": 0 },
            { "question": "A Doença de Chagas é causada por um protozoário associado à transmissão por qual inseto?", "answers": ["Carrapato", "Pulga", "Barbeiro", "Piolho"], "correct": 2 },
            { "question": "O que é a hipertensão?", "answers": ["Nível baixo de açúcar no sangue", "Pressão arterial elevada", "Nível alto de colesterol", "Frequência cardíaca lenta"], "correct": 1 },
            { "question": "A AIDS (Síndrome da Imunodeficiência Adquirida) é causada por qual vírus?", "answers": ["HPV", "HIV", "Influenza", "Ebola"], "correct": 1 },
            { "question": "Qual é a principal forma de transmissão da dengue?", "answers": ["Contato com sangue infectado", "Picada do mosquito Aedes aegypti", "Ingestão de água contaminada", "Pelo ar, através da tosse ou espirro"], "correct": 1 },
            { "question": "A Peste Bubônica, ou Peste Negra, que assolou a Europa na Idade Média, é causada por qual tipo de microrganismo?", "answers": ["Vírus", "Bactéria", "Protozoário", "Fungo"], "correct": 1 },
            { "question": "Qual destas condições é caracterizada pela perda progressiva da memória e outras funções cognitivas?", "answers": ["Mal de Parkinson", "Esquizofrenia", "Doença de Alzheimer", "Epilepsia"], "correct": 2 },
            { "question": "A varíola foi a primeira doença humana erradicada do mundo através de qual medida?", "answers": ["Saneamento básico", "Uso de antibióticos", "Vacinação em massa", "Isolamento social"], "correct": 2 },
            { "question": "Qual é o nome da doença inflamatória crônica das vias aéreas, com crises reversíveis de falta de ar e sibilos?", "answers": ["Bronquite", "Pneumonia", "Asma", "Enfisema"], "correct": 2 },
            { "question": "A anemia falciforme é uma doença:", "answers": ["Infecciosa", "Causada por má nutrição", "Genética e hereditária", "Autoimune"], "correct": 2 },
            { "question": "Qual doença é causada por uma bactéria chamada 'Vibrio cholerae' e geralmente transmitida por água ou alimentos contaminados?", "answers": ["Febre Tifoide", "Cólera", "Leptospirose", "Hepatite A"], "correct": 1 },
            { "question": "A poliomielite, também conhecida como paralisia infantil, é uma doença viral que afeta principalmente:", "answers": ["O sistema digestivo", "O sistema nervoso", "O sistema respiratório", "O sistema circulatório"], "correct": 1 },
            { "question": "O que é um AVC (Acidente Vascular Cerebral)?", "answers": ["Um ataque cardíaco", "Uma convulsão", "Uma interrupção ou sangramento que afeta o fluxo de sangue no cérebro", "Um coágulo de sangue na perna"], "correct": 2 },
            { "question": "Qual é a doença caracterizada pelo crescimento descontrolado de células anormais no corpo?", "answers": ["Diabetes", "Câncer", "Arteriosclerose", "Cirrose"], "correct": 1 }
        ]
    },
  "mitologia_hard_1": {
    "name": "Mitologias do Mundo (Hard - Parte 1)",
    "questions": [
      { "question": "Na Epopeia de Gilgamesh, quem foi o sobrevivente do dilúvio que contou sua história ao herói?", "answers": ["Enkidu", "Utnapishtim", "Humbaba", "Lugalbanda"], "correct": 1 },
      { "question": "Qual criatura da mitologia irlandesa era um espírito feminino cujo grito agourento anunciava uma morte na família?", "answers": ["Leprechaun", "Banshee", "Pooka", "Dullahan"], "correct": 1 },
      { "question": "No panteão egípcio, qual deusa era a personificação da escrita, da sabedoria e da medição?", "answers": ["Seshat", "Mafdet", "Taweret", "Meretseger"], "correct": 0 },
      { "question": "Segundo a mitologia asteca, de qual deus Huitzilopochtli era irmão e rival, representando a noite e a feitiçaria?", "answers": ["Quetzalcoatl", "Tlaloc", "Xipe Totec", "Tezcatlipoca"], "correct": 3 },
      { "question": "Qual é o nome do arco divino de Vishnu, que Rama encordoou diante de Parashurama?", "answers": ["Pinaka", "Vijaya", "Sharanga", "Gandiva"], "correct": 2 },
      { "question": "Quem era o deus do trovão e da guerra na mitologia eslava, cujo símbolo era o machado?", "answers": ["Svarog", "Veles", "Perun", "Dazhbog"], "correct": 2 },
      { "question": "Na mitologia japonesa, como se chama o 'kami' (deus) do mar e das tempestades, irmão de Amaterasu?", "answers": ["Tsukuyomi", "Susanoo", "Inari", "Hachiman"], "correct": 1 },
      { "question": "Na mitologia grega, quem foi o arquiteto do Labirinto de Creta?", "answers": ["Ícaro", "Teseu", "Dédalo", "Minos"], "correct": 2 },
      { "question": "Qual dos Quatro Cavaleiros do Apocalipse, segundo a tradição cristã, monta um cavalo vermelho e tem o poder de tirar a paz da Terra?", "answers": ["Peste", "Guerra", "Fome", "Morte"], "correct": 1 },
      { "question": "Na mitologia Tupi-Guarani, quem é a deusa da lua e protetora das plantas e dos amantes?", "answers": ["Iara", "Jaci", "Ceuci", "Anhangá"], "correct": 1 },
      { "question": "Qual é o nome do cavalo de oito patas de Odin na mitologia nórdica?", "answers": ["Gullinbursti", "Hrimfaxi", "Sleipnir", "Skinfaxi"], "correct": 2 },
      { "question": "Na mitologia romana, quem eram os Lares?", "answers": ["Espíritos malignos do submundo", "Deuses das colheitas", "Divindades protetoras do lar e da família", "Sacerdotes do templo de Júpiter"], "correct": 2 },
      { "question": "Qual herói da mitologia persa, do épico 'Shahnameh', derrotou o dragão Aži Dahāka (Zahhak) e o acorrentou no monte Damavand?", "answers": ["Rostam", "Zal", "Fereydun", "Siyavash"], "correct": 2 },
      { "question": "Qual titânide grega era a deusa da memória e mãe das Musas?", "answers": ["Tétis", "Febe", "Reia", "Mnemosine"], "correct": 3 },
      { "question": "Na mitologia chinesa, Nezha é uma divindade protetora conhecida por lutar usando qual arma nos pés?", "answers": ["Botas de Vento e Fogo", "Sandálias de Sete Léguas", "Patins de Jade", "Rodas de Vento e Fogo"], "correct": 3 },
      { "question": "No zoroastrismo, quem é a divindade suprema, o criador não criado, representando a luz e a sabedoria?", "answers": ["Angra Mainyu", "Ahura Mazda", "Mithra", "Zaratustra"], "correct": 1 },
      { "question": "Qual gigante de fogo da mitologia nórdica, governante de Muspelheim, terá um papel crucial no Ragnarok?", "answers": ["Ymir", "Thrym", "Surtr", "Hrym"], "correct": 2 },
      { "question": "Na mitologia grega, de origem fenícia, qual deus ligado à ressurreição passava parte do ano no submundo, simbolizando o ciclo das estações?", "answers": ["Osíris", "Melqart", "Adonis", "El"], "correct": 2 },
      { "question": "Qual figura do folclore eslavo é uma velha bruxa que vive em uma casa com pés de galinha?", "answers": ["Rusalka", "Alkonost", "Baba Yaga", "Gamayun"], "correct": 2 },
      { "question": "Na mitologia dos iorubás, quem é o 'orixá' da justiça, dos raios e do trovão?", "answers": ["Ogum", "Oxóssi", "Exu", "Xangô"], "correct": 3 }
    ]
  },
  "mitologia_hard_2": {
    "name": "Mitologias do Mundo (Hard - Parte 2)",
    "questions": [
      { "question": "Na mitologia nórdica, qual arma de Freyr, que lutava sozinha, ele entregou a Skírnir?", "answers": ["Tyrfing", "Gram", "Sua espada mágica", "Dáinsleif"], "correct": 2 },
      { "question": "No Livro dos Mortos egípcio, o coração do falecido era pesado contra qual objeto para determinar seu destino?", "answers": ["Um Ankh", "Um Escaravelho", "A Pena de Ma'at", "O Olho de Hórus"], "correct": 2 },
      { "question": "Na mitologia grega, quem foi o único dos Sete Contra Tebas a sobreviver ao assalto à cidade?", "answers": ["Tideu", "Capaneu", "Partenopeu", "Adrasto"], "correct": 3 },
      { "question": "Na mitologia hindu, o deus Ganesha tem a cabeça de qual animal?", "answers": ["Macaco", "Elefante", "Tigre", "Boi"], "correct": 1 },
      { "question": "Na mitologia asteca, qual deus com cabeça de cão guiava os mortos em sua jornada por Mictlan, o submundo?", "answers": ["Cipactli", "Xolotl", "Huehuecoyotl", "Mictlantecuhtli"], "correct": 1 },
      { "question": "Na mitologia celta, qual era o nome do 'Outro Mundo', a terra da eterna juventude e do prazer?", "answers": ["Annwn", "Tir na nÓg", "Camelot", "Lyonesse"], "correct": 1 },
      { "question": "Qual o nome da lança de Lugh, um dos Quatro Tesouros dos Tuatha Dé Danann, considerada insuperável em batalha?", "answers": ["Gáe Bulg", "Caladbolg", "Gáe Assail", "Fragarach"], "correct": 2 },
      { "question": "No épico finlandês 'Kalevala', qual é o nome do artefato mágico, um moinho que produzia sal, grãos e ouro, forjado por Ilmarinen?", "answers": ["Sampo", "Kantele", "Otso", "Väinämöinen"], "correct": 0 },
      { "question": "Na mitologia romana, qual deusa era associada à Cloaca Máxima, o grande esgoto de Roma, e à purificação?", "answers": ["Vênus Cloacina", "Cardea", "Carmenta", "Laverna"], "correct": 0 },
      { "question": "Qual o nome do demônio do vento do sudoeste na mitologia mesopotâmica, frequentemente representado com cabeça de leão e asas de águia?", "answers": ["Lamashtu", "Pazuzu", "Asakku", "Humbaba"], "correct": 1 },
      { "question": "Na mitologia grega, após o julgamento de Orestes, as Erínias (Fúrias) passaram a ser chamadas de quê?", "answers": ["As Moiras", "As Graças", "As Górgonas", "As Eumênides"], "correct": 3 },
      { "question": "Qual dos trabalhos de Hércules envolvia limpar os estábulos de Áugias em um único dia?", "answers": ["Quinto Trabalho", "Sexto Trabalho", "Sétimo Trabalho", "Oitavo Trabalho"], "correct": 0 },
      { "question": "Na cosmologia inca, como era chamado o 'mundo superior' ou o reino dos deuses?", "answers": ["Kay Pacha", "Uku Pacha", "Hanan Pacha", "Inti Pacha"], "correct": 2 },
      { "question": "Na mitologia do vodu haitiano, quem é o 'loa' (espírito) que se situa na encruzilhada entre os mundos e abre a comunicação?", "answers": ["Baron Samedi", "Papa Legba", "Damballa", "Erzulie"], "correct": 1 },
      { "question": "Qual o nome do caldeirão mágico do deus galês Brân, o Abençoado, que podia ressuscitar os mortos?", "answers": ["Caldeirão de Dagda", "Caldeirão de Cerridwen", "Caldeirão do Renascimento", "Caldeirão de Gundestrup"], "correct": 2 },
      { "question": "Na demonologia islâmica, quem é o líder dos 'jinn' (gênios), que se recusou a se curvar perante Adão?", "answers": ["Marid", "Ifrit", "Iblis", "Ghul"], "correct": 2 },
      { "question": "Qual herói grego usou um escudo polido como espelho para derrotar a górgona Medusa?", "answers": ["Hércules", "Teseu", "Perseu", "Belerofonte"], "correct": 2 },
      { "question": "Na mitologia aborígene australiana, o que é o 'Tempo do Sonho' (Dreamtime)?", "answers": ["Um festival anual de colheita", "O período sagrado da criação do mundo", "Um estado de transe dos xamãs", "A noite em que as estrelas são mais brilhantes"], "correct": 1 },
      { "question": "Qual o nome do primeiro homem na mitologia persa, análogo a Adão?", "answers": ["Yima", "Gayomartan", "Jamshid", "Zahhak"], "correct": 1 },
      { "question": "Na mitologia grega, Sísifo foi condenado a qual castigo eterno no Tártaro?", "answers": ["Ter seu fígado comido por uma águia", "Ficar eternamente com fome e sede", "Empurrar uma rocha montanha acima", "Tentar encher uma jarra furada"], "correct": 2 }
    ]
  },
  "o_intruso_hard_1": {
    "name": "O Intruso (Hard - Parte 1)",
    "questions": [
      { "question": "Qual destes filósofos é o 'intruso' no grupo de existencialistas?", "answers": ["Baruch Spinoza", "Jean-Paul Sartre", "Albert Camus", "Søren Kierkegaard"], "correct": 0 },
      { "question": "Qual destas batalhas é a 'intrusa' por não ter ocorrido durante as Guerras Napoleônicas?", "answers": ["Batalha de Austerlitz", "Batalha de Trafalgar", "Batalha de Gettysburg", "Batalha de Waterloo"], "correct": 2 },
      { "question": "Qual destes elementos químicos é o 'intruso' no grupo dos gases nobres?", "answers": ["Argônio", "Hidrogênio", "Hélio", "Neônio"], "correct": 1 },
      { "question": "Qual destes diretores de cinema é o 'intruso' no grupo de cineastas italianos?", "answers": ["Federico Fellini", "Luchino Visconti", "Vittorio De Sica", "Ingmar Bergman"], "correct": 3 },
      { "question": "Qual destas obras é a 'intrusa' por não pertencer ao período do Renascimento?", "answers": ["A Criação de Adão", "O Nascimento de Vênus", "A Liberdade Guiando o Povo", "Mona Lisa"], "correct": 2 },
      { "question": "Qual destes instrumentos é o 'intruso' em uma orquestra sinfônica tradicional?", "answers": ["Saxofone", "Trompa", "Violino", "Fagote"], "correct": 0 },
      { "question": "Qual destes impérios é o 'intruso' por não ter sua principal base territorial na Mesopotâmia?", "answers": ["Império Acádio", "Império Babilônico", "Império Assírio", "Império Aquemênida"], "correct": 3 },
      { "question": "Qual destes ossos é o 'intruso' por não fazer parte do braço humano?", "answers": ["Rádio", "Tíbia", "Ulna", "Úmero"], "correct": 1 },
      { "question": "Qual destes planetas é o 'intruso' no grupo dos planetas gigantes?", "answers": ["Netuno", "Marte", "Júpiter", "Saturno"], "correct": 1 },
      { "question": "Qual destes marcos arquitetônicos é o 'intruso' por não ser um Patrimônio Mundial da UNESCO?", "answers": ["Grande Muralha da China", "Machu Picchu", "Pirâmides de Gizé", "Monte Rushmore"], "correct": 3 },
      { "question": "Qual destes prêmios Nobel é o 'intruso' por não ter sido um dos prêmios originais estabelecidos por Alfred Nobel?", "answers": ["Economia", "Física", "Química", "Paz"], "correct": 0 },
      { "question": "Qual destes animais é o 'intruso' no grupo de mamíferos marinhos?", "answers": ["Peixe-boi", "Baleia Azul", "Tubarão-Branco", "Golfinho"], "correct": 2 },
      { "question": "Qual destas linguagens de programação é a 'intrusa' por ser primariamente de marcação e não de programação?", "answers": ["Python", "JavaScript", "Java", "HTML"], "correct": 3 },
      { "question": "Qual destes compostos é o 'intruso' por ser uma base e não um ácido?", "answers": ["Ácido Clorídrico (HCl)", "Hidróxido de Sódio (NaOH)", "Ácido Nítrico (HNO₃)", "Ácido Sulfúrico (H₂SO₄)"], "correct": 1 },
      { "question": "Qual destas capitais é a 'intrusa' por não ser banhada pelo Rio Danúbio?", "answers": ["Belgrado", "Viena", "Praga", "Budapeste"], "correct": 2 },
      { "question": "Qual destas peças de Shakespeare é a 'intrusa' por ser uma comédia e não uma tragédia?", "answers": ["Sonho de uma Noite de Verão", "Hamlet", "Romeu e Julieta", "Macbeth"], "correct": 0 },
      { "question": "Qual destas revoluções é a 'intrusa' por não ter ocorrido no século XVIII?", "answers": ["Revolução Russa", "Revolução Francesa", "Revolução Industrial", "Revolução Americana"], "correct": 0 },
      { "question": "Qual destas células é a 'intrusa' por ser procarionte?", "answers": ["Osteócito", "Neurônio", "Hemácia", "Bactéria"], "correct": 3 },
      { "question": "Qual destes deuses é o 'intruso' no panteão olímpico grego principal?", "answers": ["Zeus", "Hades", "Ares", "Apolo"], "correct": 1 },
      { "question": "Qual destes movimentos artísticos é o 'intruso' por ter surgido no século XX?", "answers": ["Romantismo", "Neoclassicismo", "Cubismo", "Barroco"], "correct": 2 }
    ]
  },
  "o_intruso_hard_2": {
    "name": "O Intruso (Hard - Parte 2)",
    "questions": [
      { "question": "Qual destes autores é o 'intruso' no grupo da 'Geração Perdida' da literatura americana?", "answers": ["Ernest Hemingway", "Jack Kerouac", "F. Scott Fitzgerald", "Gertrude Stein"], "correct": 1 },
      { "question": "Qual destas unidades de medida é a 'intrusa' por não pertencer ao Sistema Internacional (SI)?", "answers": ["Quilograma", "Segundo", "Metro", "Polegada"], "correct": 3 },
      { "question": "Qual destes acordos de paz é o 'intruso' por ter encerrado a Primeira Guerra Mundial?", "answers": ["Pactos de Latrão", "Paz de Vestfália", "Tratado de Versalhes", "Congresso de Viena"], "correct": 2 },
      { "question": "Qual destes tipos de nuvens é o 'intruso' por se formar em altitudes muito elevadas (acima de 6.000m)?", "answers": ["Cirrus", "Cumulus", "Stratus", "Nimbostratus"], "correct": 0 },
      { "question": "Qual destes filósofos é o 'intruso' no grupo dos contratualistas?", "answers": ["John Locke", "Jean-Jacques Rousseau", "Thomas Hobbes", "Platão"], "correct": 3 },
      { "question": "Qual destas vitaminas é a 'intrusa' por ser lipossolúvel?", "answers": ["Vitamina B9 (Ácido Fólico)", "Vitamina A", "Vitamina C", "Vitamina B12"], "correct": 1 },
      { "question": "Qual destes filmes é o 'intruso' por não ter sido dirigido por Alfred Hitchcock?", "answers": ["Cidadão Kane", "Psicose", "Um Corpo que Cai", "Os Pássaros"], "correct": 0 },
      { "question": "Qual destes países é o 'intruso' por não fazer parte da Escandinávia?", "answers": ["Suécia", "Noruega", "Finlândia", "Dinamarca"], "correct": 2 },
      { "question": "Qual destas estruturas celulares é a 'intrusa' por estar presente em células vegetais, mas não em animais?", "answers": ["Membrana Plasmática", "Mitocôndria", "Parede Celular", "Núcleo"], "correct": 2 },
      { "question": "Qual destes imperadores é o 'intruso' na Dinastia Nerva-Antonina de Roma?", "answers": ["Vespasiano", "Trajano", "Adriano", "Marco Aurélio"], "correct": 0 },
      { "question": "Qual destas cordilheiras é a 'intrusa' por não fazer parte do 'Círculo de Fogo do Pacífico'?", "answers": ["Montanhas Rochosas", "Alpes", "Cordilheiras do Japão", "Andes"], "correct": 1 },
      { "question": "Qual destas escalas de medição é a 'intrusa' por não ser usada para medir a intensidade de terremotos?", "answers": ["Escala de Magnitude de Momento", "Escala Richter", "Escala de Mercalli", "Escala de Saffir-Simpson"], "correct": 3 },
      { "question": "Qual destas linguagens é a 'intrusa' no grupo de línguas românicas (derivadas do latim)?", "answers": ["Alemão", "Espanhol", "Francês", "Romeno"], "correct": 0 },
      { "question": "Qual destas escolas é a 'intrusa' no grupo de escolas de pensamento econômico?", "answers": ["Escola Austríaca", "Marxismo", "Estoicismo", "Keynesianismo"], "correct": 2 },
      { "question": "Qual destas partes do cérebro é a 'intrusa' no lobo frontal?", "answers": ["Córtex motor primário", "Córtex pré-frontal", "Área de Broca", "Córtex visual primário"], "correct": 3 },
      { "question": "Qual destes escritores é o 'intruso' no movimento modernista brasileiro?", "answers": ["Oswald de Andrade", "José de Alencar", "Mário de Andrade", "Manuel Bandeira"], "correct": 1 },
      { "question": "Qual destes oceanos é o 'intruso' por não banhar a costa da Ásia?", "answers": ["Índico", "Atlântico", "Ártico", "Pacífico"], "correct": 1 },
      { "question": "Qual destes princípios da física é o 'intruso' nas Leis de Newton?", "answers": ["Princípio da Incerteza", "Princípio da Ação e Reação", "Princípio da Inércia", "Princípio Fundamental da Dinâmica"], "correct": 0 },
      { "question": "Qual destas obras é a 'intrusa' por não ser uma escultura de Michelangelo?", "answers": ["Davi", "Moisés", "O Pensador", "Pietà"], "correct": 2 },
      { "question": "Qual destes países é o 'intruso' no G7 (Grupo dos Sete)?", "answers": ["Japão", "Itália", "Canadá", "Rússia"], "correct": 3 }
    ]
  },
  "literatura_hard_1": {
    "name": "Literatura Clássica (Hard - Brasil)",
    "questions": [
      { "question": "Em 'Dom Casmurro', qual era a profissão de Escobar, amigo de Bentinho e suposto pai de Ezequiel?", "answers": ["Advogado", "Comerciante", "Médico", "Militar"], "correct": 1 },
      { "question": "Qual o nome do movimento literário ao qual pertence o poeta Gregório de Matos, conhecido como 'Boca do Inferno'?", "answers": ["Arcadismo", "Barroco", "Quinhentismo", "Romantismo"], "correct": 1 },
      { "question": "Em 'Vidas Secas', de Graciliano Ramos, como se chama a cachorra que é considerada um membro da família?", "answers": ["Vitória", "Sinha", "Baleia", "Fabiana"], "correct": 2 },
      { "question": "Qual autor de 'O Ateneu' é considerado o único representante do Impressionismo na literatura brasileira?", "answers": ["Aluísio Azevedo", "Raul Pompeia", "Adolfo Caminha", "Inglês de Sousa"], "correct": 1 },
      { "question": "Na primeira fase do Modernismo brasileiro, qual era o objetivo do 'Manifesto Antropófago' de Oswald de Andrade?", "answers": ["Copiar os modelos europeus", "Rejeitar toda influência estrangeira", "Devorar a cultura estrangeira e digeri-la de forma brasileira", "Promover a literatura de cordel"], "correct": 2 },
      { "question": "Em 'Macunaíma', de Mário de Andrade, qual é a principal busca do herói após perder seu amuleto?", "answers": ["O amor de Ci", "O tesouro dos Incas", "A muiraquitã", "A imortalidade"], "correct": 2 },
      { "question": "Qual destas obras não está entre os três primeiros romances de Clarice Lispector?", "answers": ["Perto do Coração Selvagem", "O Lustre", "A Cidade Sitiada", "A Hora da Estrela"], "correct": 3 },
      { "question": "Quem é o autor do poema épico 'Caramuru', uma das obras mais importantes do Arcadismo brasileiro?", "answers": ["Basílio da Gama", "Cláudio Manuel da Costa", "Tomás Antônio Gonzaga", "Santa Rita Durão"], "correct": 3 },
      { "question": "Em 'O Cortiço', de Aluísio Azevedo, quem é o personagem português que é dono da estalagem e representa a ganância capitalista?", "answers": ["Jerônimo", "Miranda", "João Romão", "Botelho"], "correct": 2 },
      { "question": "Qual poeta da terceira geração do Romantismo (condoreira) ficou conhecido como o 'poeta dos escravos'?", "answers": ["Álvares de Azevedo", "Casimiro de Abreu", "Castro Alves", "Fagundes Varela"], "correct": 2 },
      { "question": "Em 'Sagarana', de Guimarães Rosa, qual conto é narrado em grande parte pela conversa dos bois que puxam um carro de bois?", "answers": ["A hora e vez de Augusto Matraga", "Conversa de bois", "Duelo", "Corpo fechado"], "correct": 1 },
      { "question": "Em 'Os Sertões', de Euclides da Cunha, qual episódio histórico é narrado na terceira parte da obra?", "answers": ["Revolta da Armada", "Guerra do Paraguai", "Revolução Federalista", "A Guerra de Canudos"], "correct": 3 },
      { "question": "Qual o movimento literário brasileiro que tinha como lema a 'arte pela arte' e valorizava a forma e o rigor métrico?", "answers": ["Simbolismo", "Parnasianismo", "Realismo", "Naturalismo"], "correct": 1 },
      { "question": "Em 'Grande Sertão: Veredas', Riobaldo narra sua história para qual interlocutor silencioso?", "answers": ["Um doutor", "Um padre", "Um compadre", "Um vaqueiro"], "correct": 0 },
      { "question": "Qual romance de Jorge Amado narra a história de um triângulo amoroso envolvendo Vadinho, Teodoro e a personagem principal?", "answers": ["Gabriela, Cravo e Canela", "Tieta do Agreste", "Dona Flor e Seus Dois Maridos", "Tenda dos Milagres"], "correct": 2 },
      { "question": "Qual poeta simbolista brasileiro é autor de 'Broquéis' e 'Faróis'?", "answers": ["Alphonsus de Guimaraens", "Cruz e Sousa", "Augusto dos Anjos", "Olavo Bilac"], "correct": 1 },
      { "question": "Em 'Memórias de um Sargento de Milícias', de Manuel Antônio de Almeida, qual é o nome do protagonista?", "answers": ["Leonardo (pai)", "Leonardo (filho)", "Major Vidigal", "Tomás"], "correct": 1 },
      { "question": "No romance 'Triste Fim de Policarpo Quaresma', de Lima Barreto, quem é o protagonista nacionalista que acaba internado em um hospício?", "answers": ["Ricardo Coração dos Outros", "Policarpo Quaresma", "Vicente Coleoni", "General Albernaz"], "correct": 1 },
      { "question": "A obra 'Eu', de Augusto dos Anjos, é considerada precursora de qual vanguarda literária no Brasil?", "answers": ["Surrealismo", "Dadaísmo", "Expressionismo", "Futurismo"], "correct": 2 },
      { "question": "Quem escreveu 'A Moreninha', considerado o primeiro romance romântico brasileiro?", "answers": ["José de Alencar", "Machado de Assis", "Joaquim Manuel de Macedo", "Álvares de Azevedo"], "correct": 2 }
    ]
  },
  "literatura_hard_2": {
    "name": "Literatura Clássica (Hard - Mundo)",
    "questions": [
      { "question": "Na 'Odisseia' de Homero, qual o nome do filho de Ulisses que o ajuda a derrotar os pretendentes?", "answers": ["Pátroclo", "Astíanax", "Telêmaco", "Neoptólemo"], "correct": 2 },
      { "question": "Em 'Dom Quixote', de Cervantes, qual o nome do cavalo do protagonista?", "answers": ["Rocinante", "Babieca", "Pegasus", "Bucéfalo"], "correct": 0 },
      { "question": "Qual o nome do primeiro círculo do 'Inferno' na 'Divina Comédia' de Dante, onde residem os pagãos virtuosos?", "answers": ["Pântano Estige", "Vale dos Ventos", "Círculo da Gula", "Limbo"], "correct": 3 },
      { "question": "Em 'Crime e Castigo', de Dostoiévski, qual o nome da agiota que Raskólnikov assassina com um machado?", "answers": ["Sônia Marmeládova", "Aliona Ivánovna", "Pulkhéria Raskólnikova", "Dúnia Raskólnikova"], "correct": 1 },
      { "question": "Qual o nome do capitão do navio baleeiro 'Pequod' no romance 'Moby Dick'?", "answers": ["Ahab", "Ismael", "Queequeg", "Starbuck"], "correct": 0 },
      { "question": "Qual poeta inglês é autor do poema épico 'Paraíso Perdido'?", "answers": ["John Donne", "William Shakespeare", "John Milton", "Geoffrey Chaucer"], "correct": 2 },
      { "question": "No romance 'O Apanhador no Campo de Centeio', qual é o nome do protagonista adolescente?", "answers": ["Jay Gatsby", "Holden Caulfield", "Atticus Finch", "Philip Marlowe"], "correct": 1 },
      { "question": "Em 'O Retrato de Dorian Gray', de Oscar Wilde, quem é o pintor que cria o retrato mágico?", "answers": ["Alan Campbell", "James Vane", "Lord Henry Wotton", "Basil Hallward"], "correct": 3 },
      { "question": "Qual o nome do protagonista de 'A Metamorfose' de Franz Kafka, que acorda transformado em um inseto?", "answers": ["K.", "Josef K.", "Karl Rossmann", "Gregor Samsa"], "correct": 3 },
      { "question": "Em 'Cem Anos de Solidão', de Gabriel García Márquez, qual é o nome da cidade fictícia onde a história se passa?", "answers": ["Santa María", "Macondo", "Comala", "Yoknapatawpha"], "correct": 1 },
      { "question": "Qual dramaturgo norueguês, autor de 'Casa de Bonecas', é considerado o pai do realismo moderno no teatro?", "answers": ["Anton Chekhov", "George Bernard Shaw", "Henrik Ibsen", "August Strindberg"], "correct": 2 },
      { "question": "Em 'Os Miseráveis', de Victor Hugo, qual o número de prisioneiro de Jean Valjean?", "answers": ["24601", "777", "90210", "12345"], "correct": 0 },
      { "question": "Qual destes romances não foi escrito por Jane Austen?", "answers": ["Orgulho e Preconceito", "O Morro dos Ventos Uivantes", "Razão e Sensibilidade", "Emma"], "correct": 1 },
      { "question": "Quem escreveu a 'Eneida', o poema épico que narra a fundação de Roma?", "answers": ["Ovídio", "Horácio", "Homero", "Virgílio"], "correct": 3 },
      { "question": "Qual o nome do monstro criado pelo Dr. Victor Frankenstein no romance de Mary Shelley?", "answers": ["O monstro não tem nome", "Chama-se Frankenstein", "Chama-se Igor", "Chama-se Prometeu"], "correct": 0 },
      { "question": "Na peça 'Édipo Rei', de Sófocles, qual a terrível profecia que o protagonista cumpre?", "answers": ["Destruir Atenas", "Tornar-se um deus", "Matar o pai e casar com a mãe", "Perder o trono para o irmão"], "correct": 2 },
      { "question": "Qual o nome do poeta italiano que escreveu a coletânea 'Canzoniere', dedicada à sua amada Laura?", "answers": ["Boccaccio", "Leopardi", "Petrarca", "Dante Alighieri"], "correct": 2 },
      { "question": "Em 'Guerra e Paz' de Tolstói, qual família nobre russa é uma das famílias centrais da narrativa?", "answers": ["Os Karenin", "Os Rostov", "Os Karamázov", "Os Oblônski"], "correct": 1 },
      { "question": "Qual filósofo e escritor francês é o autor de 'O Estrangeiro'?", "answers": ["Jean-Paul Sartre", "Voltaire", "Marcel Proust", "Albert Camus"], "correct": 3 },
      { "question": "Qual o nome do narrador do romance 'O Grande Gatsby'?", "answers": ["Nick Carraway", "Tom Buchanan", "George Wilson", "Jay Gatsby"], "correct": 0 }
    ]
  },
"curiosidades_hard": {
    "name": "Curiosidades (Hard)",
    "questions": [
      { "question": "O nome do navegador Firefox faz referência a qual animal, conhecido em inglês pelo apelido 'firefox'?", "answers": ["Uma raposa-vermelha", "Um panda-vermelho", "Um lobo-guará", "Um cachorro-vinagre"], "correct": 1 },
      { "question": "Qual estrutura transparente do olho humano não possui vasos sanguíneos e recebe oxigênio diretamente do ar?", "answers": ["A cartilagem da orelha", "As unhas", "O cristalino do olho", "A córnea"], "correct": 3 },
      { "question": "Quem pintou, a partir de 1931, os anúncios da Coca-Cola que popularizaram a imagem moderna do Papai Noel de roupa vermelha?", "answers": ["Norman Rockwell", "Thomas Nast", "Haddon Sundblom", "Andy Warhol"], "correct": 2 },
      { "question": "Qual o nome do fenômeno em que certas plantas só liberam suas sementes após a exposição ao calor de um incêndio florestal?", "answers": ["Serotinia", "Fototropismo", "Geotropismo", "Hidrotropismo"], "correct": 0 },
      { "question": "Qual o nome do medo irracional de palhaços?", "answers": ["Acrofobia", "Agorafobia", "Coulrofobia", "Aracnofobia"], "correct": 2 },
      { "question": "Quantos tentáculos sensoriais tem uma lesma?", "answers": ["Nenhum", "Um", "Dois", "Quatro"], "correct": 3 },
      { "question": "Qual era a principal função das pirâmides do Egito?", "answers": ["Observatórios astronômicos", "Templos de adoração", "Tumbas para os faraós", "Palácios do governo"], "correct": 2 },
      { "question": "O mel é conhecido por durar muito tempo sem estragar. Qual sua principal propriedade conservante?", "answers": ["Alta acidez e baixo teor de água", "Presença de pólen", "Textura viscosa", "Cor escura"], "correct": 0 },
      { "question": "Qual país tem o maior consumo de café per capita do mundo?", "answers": ["Brasil", "Itália", "Estados Unidos", "Finlândia"], "correct": 3 },
      { "question": "Onde, no corpo humano, se localiza o menor osso, o estribo?", "answers": ["No nariz", "Na mão", "No pé", "No ouvido"], "correct": 3 },
      { "question": "Por que o céu, em um dia sem nuvens, é azul?", "answers": ["É o reflexo da cor dos oceanos", "A camada de ozônio tem cor azul", "A atmosfera espalha mais a luz azul do Sol (espalhamento de Rayleigh)", "As nuvens absorvem as outras cores da luz"], "correct": 2 },
      { "question": "Qual é o animal nacional oficial da Escócia?", "answers": ["Águia-real", "Cervo-vermelho", "Gato-escocês", "Unicórnio"], "correct": 3 },
      { "question": "Qual era o nome original da cidade de Nova Iorque?", "answers": ["Nova Amsterdã", "Nova Londres", "Nova Paris", "Nova Roma"], "correct": 0 },
      { "question": "De qual material os Oscars da Academia são feitos principalmente?", "answers": ["Ouro maciço", "Prata banhada a ouro", "Bronze banhado a ouro", "Latão banhado a ouro"], "correct": 2 },
      { "question": "Qual fruta é, na verdade, uma baga (berry) do ponto de vista botânico?", "answers": ["Morango", "Amora", "Framboesa", "Banana"], "correct": 3 },
      { "question": "Quanto tempo a luz do Sol leva para chegar à Terra?", "answers": ["Exatamente 8 minutos", "Aproximadamente 8 minutos e 20 segundos", "9 minutos e 10 segundos", "7 minutos e 40 segundos"], "correct": 1 },
      { "question": "A palavra 'abacate' vem de uma língua asteca (Nahuatl) e significava originalmente...", "answers": ["Fruto verde", "Pera-de-jacaré", "Testículo", "Manteiga da floresta"], "correct": 2 },
      { "question": "Além do mercúrio, qual é o único outro elemento que é líquido à temperatura ambiente?", "answers": ["Chumbo", "Estanho", "Bromo", "Zinco"], "correct": 2 },
      { "question": "Qual animal tem os maiores olhos do reino animal?", "answers": ["Baleia-azul", "Lula-colossal", "Avestruz", "Elefante-africano"], "correct": 1 },
      { "question": "Qual o nome da unidade de medida para o nível de picância das pimentas?", "answers": ["Escala Richter", "Escala Scoville", "Escala Saffir-Simpson", "Escala Mercalli"], "correct": 1 }
    ]
  },
  "curiosidades_expert": {
    "name": "Curiosidades (Expert)",
    "questions": [
      { "question": "Qual é a única letra do alfabeto que não aparece no nome de nenhum estado dos EUA?", "answers": ["Z", "J", "X", "Q"], "correct": 3 },
      { "question": "Quem propôs à Assembleia Nacional francesa, em 1789, o uso da guilhotina como método de execução?", "answers": ["Joseph-Ignace Guillotin", "Maximilien Robespierre", "Antoine Louis", "Charles-Henri Sanson"], "correct": 0 },
      { "question": "É verdade que o 'quack' de um pato não produz eco?", "answers": ["Não: produz eco, só que fraco e difícil de ouvir", "Sim: é um fenômeno acústico único", "Sim: o eco só se forma sobre a água", "Não: o eco volta mais alto que o som original"], "correct": 0 },
      { "question": "A doença da urina de xarope de bordo é causada pela incapacidade do organismo de metabolizar quais nutrientes?", "answers": ["Ácidos graxos de cadeia longa", "Vitaminas lipossolúveis", "Aminoácidos de cadeia ramificada", "Carboidratos complexos"], "correct": 2 },
      { "question": "Segundo uma história popular, a patente do hidrante de incêndio teria sido perdida em qual evento histórico?", "answers": ["Grande Incêndio de Londres", "Incêndio no escritório de patentes de Washington em 1836", "Guerra Civil Americana", "Terremoto de São Francisco de 1906"], "correct": 1 },
      { "question": "No baralho de cartas padrão, qual rei é o único que não tem bigode?", "answers": ["Rei de Espadas", "Rei de Copas", "Rei de Ouros", "Rei de Paus"], "correct": 1 },
      { "question": "Como se chama o ponto no céu diretamente abaixo de um observador (o oposto do zênite)?", "answers": ["Nadir", "Ápice", "Azimute", "Perigeu"], "correct": 0 },
      { "question": "Quantos ossos tem o esqueleto de um tubarão?", "answers": ["Cerca de 200 ossos", "Cerca de 100 ossos", "Cerca de 50 ossos", "Nenhum: é todo de cartilagem"], "correct": 3 },
      { "question": "O efeito de 'olhos vermelhos' em fotografias é causado pelo flash refletindo em qual parte do olho?", "answers": ["Na córnea", "Na íris", "Nos vasos sanguíneos da coroide", "No nervo óptico"], "correct": 2 },
      { "question": "Quantos anos durou a 'Guerra dos Cem Anos' entre a Inglaterra e a França?", "answers": ["99 anos", "100 anos", "116 anos", "125 anos"], "correct": 2 },
      { "question": "Qual o nome do primeiro filme a usar um som de descarga de vaso sanitário?", "answers": ["O Iluminado", "Psicose", "Laranja Mecânica", "O Poderoso Chefão"], "correct": 1 },
      { "question": "Qual animal produz o som mais intenso já medido no reino animal?", "answers": ["Baleia-azul", "Elefante", "Bugio", "Cachalote"], "correct": 3 },
      { "question": "Como se chama o estudo de bandeiras?", "answers": ["Numismática", "Filatelia", "Vexilologia", "Heráldica"], "correct": 2 },
      { "question": "Em 'Alice no País das Maravilhas', o que o Chapeleiro Maluco vende?", "answers": ["Chá", "Relógios", "Tempo", "Chapéus"], "correct": 3 },
      { "question": "Qual era o nome do supercontinente que existiu há cerca de 1 bilhão de anos, muito antes da Pangeia?", "answers": ["Gondwana", "Laurásia", "Rodínia", "Colúmbia"], "correct": 2 },
      { "question": "Qual planeta do nosso sistema solar tem o dia mais longo?", "answers": ["Júpiter", "Marte", "Vênus", "Mercúrio"], "correct": 2 },
      { "question": "O sinal de S.O.S. tornou-se padrão em 1908. O que as letras significam?", "answers": ["Save Our Ship (Salvem Nosso Navio)", "Save Our Souls (Salvem Nossas Almas)", "Send Out Succour (Enviem Socorro)", "Absolutamente nada"], "correct": 3 },
      { "question": "Qual o nome do espaço entre as sobrancelhas?", "answers": ["Filtro", "Glabela", "Trago", "Hélix"], "correct": 1 },
      { "question": "O primeiro produto a ter um código de barras escaneado em um supermercado foi o quê?", "answers": ["Uma lata de sopa", "Um pacote de chicletes", "Uma garrafa de Coca-Cola", "Uma caixa de cereais"], "correct": 1 },
      { "question": "Segundo um estudo de 1999, depois contestado, o cérebro de Albert Einstein tinha uma característica notável: a ausência de uma fissura em qual lobo cerebral?", "answers": ["Lobo frontal", "Lobo temporal", "Lobo parietal", "Lobo occipital"], "correct": 2 }
    ]
  },
   "ciencias_tecnologia_2": {
    "name": "Ciências e Tecnologia 2",
    "questions": [
      { "question": "O que é CRISPR-Cas9, uma das mais importantes descobertas da biologia molecular recente?", "answers": ["Um tipo de telescópio espacial", "Um novo supercondutor", "Um algoritmo de inteligência artificial", "Uma técnica de edição de genes"], "correct": 3 },
      { "question": "No Modelo Padrão da física de partículas, qual bóson é responsável por dar massa às partículas elementares?", "answers": ["Glúon (força forte)", "Bóson de Higgs", "Bóson W (força fraca)", "Fóton (luz)"], "correct": 1 },
      { "question": "Como se chama a camada mais externa da atmosfera do Sol, visível durante um eclipse total?", "answers": ["Coroa", "Zona de convecção", "Cromosfera", "Fotosfera"], "correct": 0 },
      { "question": "O que o Teste de Turing, proposto por Alan Turing, se propõe a avaliar?", "answers": ["Medir a velocidade de processamento de um computador moderno", "Testar a segurança de um sistema criptográfico", "Exibir comportamento inteligente como um humano", "Avaliar a eficiência de um algoritmo de busca"], "correct": 2 },
      { "question": "Grafeno, um material revolucionário, é uma estrutura bidimensional composta por átomos de qual elemento?", "answers": ["Titânio", "Carbono", "Ouro", "Silício"], "correct": 1 },
      { "question": "Qual é a função principal do RNA mensageiro (RNAm) na célula?", "answers": ["Catalisar as reações bioquímicas do metabolismo", "Armazenar a informação genética no núcleo da célula", "Transportar aminoácidos até o ribossomo na tradução", "Levar a cópia de um gene do DNA até o ribossomo"], "correct": 3 },
      { "question": "O que é um 'exoplaneta'?", "answers": ["Um planeta anão localizado no nosso sistema solar", "Uma lua com potencial para abrigar vida extraterrestre", "Planeta que orbita uma estrela fora do Sistema Solar", "Um planeta composto inteiramente de gás e poeira cósmica"], "correct": 2 },
      { "question": "Na química orgânica, qual é o nome do grupo funcional -COOH?", "answers": ["Carboxila", "Aldeído (–CHO)", "Cetona (>C=O)", "Álcool (–OH)"], "correct": 0 },
      { "question": "O que é a 'computação quântica'?", "answers": ["Computação com superposição e emaranhamento quânticos", "Uma rede neural artificial que imita o cérebro humano", "Um supercomputador clássico muito mais rápido que os atuais", "Um computador que funciona na velocidade da luz no vácuo"], "correct": 0 },
      { "question": "Qual o nome do processo pelo qual um buraco negro emite radiação e perde massa ao longo do tempo, teorizado por Stephen Hawking?", "answers": ["Radiação de corpo negro", "Efeito de lente gravitacional", "Radiação Hawking", "Singularidade nua"], "correct": 2 },
      { "question": "O que é o 'Efeito Peltier' na termodinâmica?", "answers": ["A geração de eletricidade a partir de uma diferença de calor", "A resistência elétrica nula de um material supercondutor", "A emissão de luz por um material muito aquecido", "Aquecer ou resfriar uma junção com corrente elétrica"], "correct": 3 },
      { "question": "Qual o nome de uma das sondas lançadas em 1977 que carregam o 'Golden Record', um disco com sons e imagens da Terra?", "answers": ["Cassini", "Voyager 1", "Pioneer 10", "Hubble"], "correct": 1 },
      { "question": "O que são 'extremófilos'?", "answers": ["Partículas subatômicas instáveis de vida curta", "Um tipo de alga tóxica de águas profundas", "Organismos que vivem em condições extremas", "Espécies de plantas carnívoras muito raras"], "correct": 2 },
      { "question": "Qual o princípio por trás da tecnologia de Fibra Óptica para transmissão de dados?", "answers": ["Reflexão interna total da luz", "Difração da luz nas paredes da fibra", "Polarização da luz ao longo da fibra", "Refração total da luz no núcleo da fibra"], "correct": 0 },
      { "question": "Na geologia, como é chamada a camada semi-líquida do manto superior da Terra sobre a qual as placas tectônicas se movem?", "answers": ["Endosfera (núcleo)", "Astenosfera", "Litosfera (crosta)", "Mesosfera (manto)"], "correct": 1 },
      { "question": "O que é o 'Grande Colisor de Hádrons' (LHC)?", "answers": ["O maior telescópio óptico do mundo, no Chile", "Uma estação espacial internacional em órbita", "Um reator experimental de fusão nuclear", "O maior acelerador de partículas do mundo"], "correct": 3 },
      { "question": "Qual o nome do experimento mental da mecânica quântica que envolve um gato que pode estar simultaneamente vivo e morto?", "answers": ["Paradoxo dos Gêmeos", "Paradoxo EPR", "Paradoxo de Fermi", "Gato de Schrödinger"], "correct": 3 },
      { "question": "O que a Lei de Moore, observada na indústria de semicondutores, previa?", "answers": ["Que a inteligência artificial superaria a humana até 2029", "Que a velocidade da internet dobraria a cada dois anos no mundo", "Que o número de transistores em um chip dobraria a cada 2 anos", "Que o custo de armazenamento cairia pela metade a cada ano"], "correct": 2 },
      { "question": "O que são 'micorrizas'?", "answers": ["Associação entre fungos e raízes de plantas", "Um tipo de bactéria benéfica do solo agrícola", "Organelas responsáveis pela respiração celular", "Vírus que infectam fungos e plantas"], "correct": 0 },
      { "question": "Qual tecnologia, base do Bitcoin e outras criptomoedas, é um registro de dados distribuído e imutável?", "answers": ["Computação em Nuvem", "Blockchain", "Internet das Coisas", "Inteligência Artificial"], "correct": 1 }
    ]
  },
"esportes_2": {
    "name": "Esportes 2",
    "questions": [
      { "question": "No rugby, qual o nome da formação em que os jogadores se juntam para disputar a posse de bola após uma infração menor?", "answers": ["Scrum", "Try", "Ruck", "Maul"], "correct": 0 },
      { "question": "Qual o único país a ter participado de todas as edições da Copa do Mundo de Futebol Masculino?", "answers": ["Itália", "Argentina", "Brasil", "Alemanha"], "correct": 2 },
      { "question": "No beisebol, o que é um 'grand slam'?", "answers": ["Vencer a World Series por 4 jogos a 0", "Um home run com as três bases ocupadas, marcando 4 pontos", "Eliminar três jogadores em uma única jogada", "Um arremesso que ultrapassa 160 km/h"], "correct": 1 },
      { "question": "Hoje, qual é a prova mais longa do atletismo nos Jogos Olímpicos?", "answers": ["Marcha atlética", "Decatlo", "Triatlo", "Maratona"], "correct": 3 },
      { "question": "Em Milão-Cortina 2026, Lucas Pinheiro Braathen conquistou a primeira medalha do Brasil em Jogos de Inverno, um ouro. Em qual esporte?", "answers": ["Curling", "Snowboard", "Esqui alpino", "Bobsled"], "correct": 2 },
      { "question": "No críquete, como se chama o jogador que arremessa a bola?", "answers": ["Bowler", "Fielder", "Batsman", "Wicket-keeper"], "correct": 0 },
      { "question": "Qual é o nome da principal liga de hóquei no gelo da América do Norte?", "answers": ["AHL", "KHL", "IIHF", "NHL"], "correct": 3 },
      { "question": "Quantos buracos tem um campo de golfe oficial padrão?", "answers": ["12", "18", "21", "9"], "correct": 1 },
      { "question": "No MMA, qual a duração padrão de um round em uma luta que não vale cinturão?", "answers": ["10 minutos", "5 minutos", "3 minutos", "4 minutos"], "correct": 1 },
      { "question": "Qual o nome da manobra no skate em que o atleta salta com a prancha sem usar as mãos?", "answers": ["Kickflip", "Grind", "Manual", "Ollie"], "correct": 3 },
      { "question": "Qual país é considerado o berço do Judô?", "answers": ["Japão", "Coreia do Sul", "Tailândia", "China"], "correct": 0 },
      { "question": "No xadrez, qual a única peça que pode pular sobre outras peças?", "answers": ["Rainha", "Bispo", "Cavalo", "Torre"], "correct": 2 },
      { "question": "Qual é a pontuação máxima que um único dardo pode marcar em um alvo de dardos padrão?", "answers": ["20", "50", "180", "60"], "correct": 3 },
      { "question": "Qual o nome do evento de ciclismo de estrada mais famoso da Itália, análogo ao Tour de France?", "answers": ["Milão-Sanremo", "Giro d'Italia", "Tour de Suisse", "Vuelta a España"], "correct": 1 },
      { "question": "No handebol, por quantos segundos um jogador pode segurar a bola sem driblar, andar ou arremessar?", "answers": ["Não há limite", "5 segundos", "3 segundos", "7 segundos"], "correct": 2 },
      { "question": "Qual a cor da bola usada em uma partida oficial de sinuca para iniciar o jogo (bola de saída)?", "answers": ["Branca", "Preta", "Vermelha", "Amarela"], "correct": 0 },
      { "question": "Qual o nome da competição de iatismo mais antiga e prestigiada do mundo?", "answers": ["America's Cup", "Vendée Globe", "The Ocean Race", "Volvo Ocean Race"], "correct": 0 },
      { "question": "No badminton, o objeto que é rebatido sobre a rede é chamado de:", "answers": ["Frisbee", "Puck", "Bola", "Peteca"], "correct": 3 },
      { "question": "Qual o esporte em que Michael Jordan se aventurou profissionalmente durante sua primeira aposentadoria do basquete?", "answers": ["Golfe", "Beisebol", "Futebol Americano", "Hóquei"], "correct": 1 },
      { "question": "Em qual década o voleibol de praia se tornou um esporte olímpico?", "answers": ["2000", "2010", "1990", "1980"], "correct": 2 }
    ]
  },
   "capas_de_disco": {
    "name": "Capas de Disco",
    "questions": [
      { "question": "A que banda pertence esta icônica capa com um bebê submerso?", "imageUrl": "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg", "answers": ["Pearl Jam", "Soundgarden", "Nirvana", "Alice in Chains"], "correct": 2 },
      { "question": "Qual álbum dos Beatles apresenta os quatro membros atravessando uma faixa de pedestres?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/The_Beatles_Abbey_Road_album_cover.jpg/250px-The_Beatles_Abbey_Road_album_cover.jpg", "answers": ["Sgt. Pepper's Lonely Hearts Club Band", "The White Album", "Let It Be", "Abbey Road"], "correct": 3 },
      { "question": "Esta capa, com um prisma dispersando a luz, é de qual álbum clássico do Pink Floyd?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f6/The_Dark_Side_of_the_Moon_cover.jpeg/250px-The_Dark_Side_of_the_Moon_cover.jpeg", "answers": ["The Wall", "Wish You Were Here", "Animals", "The Dark Side of the Moon"], "correct": 3 },
      { "question": "Esta capa, com um desenho de dois meninos sentados em um morro, pertence a qual marco da MPB?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/74/Clubedaesquinacover.png/250px-Clubedaesquinacover.png", "answers": ["Elis & Tom", "Tropicália", "Acabou Chorare", "Clube da Esquina"], "correct": 3 },
      { "question": "Qual álbum de Caetano Veloso tem esta capa com o cantor de perfil e cabelo black power?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/ff/Transa.jpg/250px-Transa.jpg", "answers": ["Araçá Azul", "Bicho", "Transa", "Cores, Nomes"], "correct": 2 },
      { "question": "Esta capa, que mostra um cemitério com uma cruz, é de qual álbum da Legião Urbana?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/pt/thumb/7/72/Legi%C3%A3o_Urbana_-_Dois.jpg/250px-Legi%C3%A3o_Urbana_-_Dois.jpg", "answers": ["As Quatro Estações", "Dois", "Que País É Este", "V"], "correct": 1 },
      { "question": "Qual álbum de Michael Jackson tem esta famosa capa onde ele está deitado em um terno branco?", "imageUrl": "https://upload.wikimedia.org/wikipedia/pt/3/30/Michael_Jackson_-_Thriller.jpg", "answers": ["Bad", "Off the Wall", "Dangerous", "Thriller"], "correct": 3 },
      { "question": "Esta capa dramática, com os rostos dos membros sobre um fundo preto, é de qual álbum do Queen?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/4/43/Queen_II_%28album_cover%29.jpg/250px-Queen_II_%28album_cover%29.jpg", "answers": ["A Night at the Opera", "Sheer Heart Attack", "Queen II", "A Day at the Races"], "correct": 2 },
      { "question": "Qual artista aparece com um raio pintado no rosto nesta capa de álbum?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/6/6e/DavisBowieAladdinSane.jpg/250px-DavisBowieAladdinSane.jpg", "answers": ["Elton John", "David Bowie", "Lou Reed", "Iggy Pop"], "correct": 1 },
      { "question": "A famosa banana na capa, com a assinatura de Andy Warhol, é de qual banda?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/0c/Velvet_Underground_and_Nico.jpg/250px-Velvet_Underground_and_Nico.jpg", "answers": ["The Doors", "The Rolling Stones", "The Velvet Underground & Nico", "The Stooges"], "correct": 2 },
      { "question": "Qual álbum do grupo Novos Baianos tem esta capa com os membros reunidos em um sofá?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/93/Album_Acabou_chorare_cover.jpg/250px-Album_Acabou_chorare_cover.jpg", "answers": ["Novos Baianos F.C.", "Acabou Chorare", "Vamos pro Mundo", "Farol da Barra"], "correct": 1 },
      { "question": "A capa deste álbum, um marco da Bossa Nova, mostra apenas os rostos dos dois intérpretes em preto e branco.", "imageUrl": "https://thumb.wikimedia.org/wikipedia/pt/thumb/0/0e/Elis_Regina_-_Elis_%26_Tom.jpg/500px-Elis_Regina_-_Elis_%26_Tom.jpg", "answers": ["Chega de Saudade", "Elis & Tom", "Falso Brilhante", "Construção"], "correct": 1 },
      { "question": "Qual álbum de Chico Buarque tem uma capa que simula a primeira página de um jornal?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/pt/thumb/7/75/Constru%C3%A7%C3%A3o_chico_buarque.jpg/500px-Constru%C3%A7%C3%A3o_chico_buarque.jpg", "answers": ["Meus Caros Amigos", "Chico Buarque de Hollanda", "Construção", "Ópera do Malandro"], "correct": 2 },
      { "question": "A capa deste álbum clássico do rap nacional mostra os quatro membros do grupo em um fundo de tijolos.", "imageUrl": "https://thumb.wikimedia.org/wikipedia/pt/thumb/3/36/Sobrevivendo_no_Inferno.jpg/500px-Sobrevivendo_no_Inferno.jpg", "answers": ["Facção Central - A Marcha Fúnebre", "Racionais MC's - Sobrevivendo no Inferno", "Sabotage - Rap é Compromisso", "Thaíde & DJ Hum - Preste Atenção"], "correct": 1 },
      { "question": "Esta capa minimalista, com manequins em trajes vermelhos, é de qual banda pioneira da música eletrônica?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/7/7f/Kraftwerk_-_The_Man-Machine.png/500px-Kraftwerk_-_The_Man-Machine.png", "answers": ["Daft Punk", "Kraftwerk", "New Order", "Depeche Mode"], "correct": 1 },
      { "question": "A imagem de ondas de rádio de um pulsar estampa a capa de qual álbum de estreia do Joy Division?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5a/UnknownPleasuresVinyl.jpg/500px-UnknownPleasuresVinyl.jpg", "answers": ["Closer", "Substance", "Unknown Pleasures", "Still"], "correct": 2 },
      { "question": "Qual álbum do The Clash tem esta capa com o baixista Paul Simonon quebrando seu instrumento no palco?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/00/TheClashLondonCallingalbumcover.jpg/500px-TheClashLondonCallingalbumcover.jpg", "answers": ["The Clash (álbum)", "Sandinista!", "Combat Rock", "London Calling"], "correct": 3 },
      { "question": "Esta capa, com o retrato desenhado a lápis de Lenine, é de qual álbum?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/pt/thumb/6/68/Capa_de_Carbono.jpg/500px-Capa_de_Carbono.jpg", "answers": ["Titãs - Cabeça Dinossauro", "Sepultura - Roots", "RPM - Rádio Pirata ao Vivo", "Lenine - Carbono"], "correct": 3 },
      { "question": "Esta capa, com uma pintura surrealista de um rosto com um ovo, é do álbum de estreia de qual banda brasileira?", "imageUrl": "https://dam.elcorteingles.es/producto/www-001005113413123-00.jpg", "answers": ["Mutantes", "O Terço", "Secos & Molhados", "A Barca do Sol"], "correct": 2 },
      { "question": "A que dupla de música eletrônica pertence esta capa com os dois membros usando capacetes espaciais?", "imageUrl": "https://thumb.wikimedia.org/wikipedia/en/thumb/2/26/Daft_Punk_-_Random_Access_Memories.png/500px-Daft_Punk_-_Random_Access_Memories.png", "answers": ["Justice", "The Chemical Brothers", "Daft Punk", "Air"], "correct": 2 }
    ]
  },
  "criancas_mundo_magico": {
    "age": "8-12",
    "name": "Mundo Mágico e Divertido",
    "questions": [
      { "question": "Qual princesa da Disney perdeu seu sapatinho de cristal em um baile?", "answers": ["Bela", "Ariel", "Cinderela", "Jasmine"], "correct": 2, "why": "A Cinderela perdeu o sapatinho de cristal no baile do príncipe." },
      { "question": "Na história dos Três Porquinhos, qual material o lobo não conseguiu derrubar com seu sopro?", "answers": ["Tijolos", "Palha", "Madeira", "Algodão"], "correct": 0, "why": "A casa de tijolos era forte e resistiu ao sopro do lobo." },
      { "question": "Qual é o nome do boneco de neve falante do filme 'Frozen'?", "answers": ["Sven", "Kristoff", "Hans", "Olaf"], "correct": 3, "why": "O Olaf é o boneco de neve falante de Frozen, que adora abraços quentinhos." },
      { "question": "Qual super-herói usa um martelo mágico e vem de um lugar chamado Asgard?", "answers": ["Hulk", "Thor", "Homem de Ferro", "Capitão América"], "correct": 1, "why": "O Thor usa um martelo mágico e vem de Asgard." },
      { "question": "Em 'Procurando Nemo', qual é a cor principal do peixinho Nemo?", "answers": ["Azul e amarelo", "Laranja e branco", "Verde e roxo", "Todo preto"], "correct": 1, "why": "O Nemo é um peixe-palhaço laranja e branco." },
      { "question": "Qual personagem dos contos de fada tem um nariz que cresce quando ele mente?", "answers": ["Peter Pan", "Aladdin", "Gepeto", "Pinóquio"], "correct": 3, "why": "O nariz do Pinóquio cresce toda vez que ele mente." },
      { "question": "Qual o nome do melhor amigo de Woody em 'Toy Story'?", "answers": ["Buzz Lightyear", "Sr. Cabeça de Batata", "Slinky", "Rex"], "correct": 0, "why": "O Buzz Lightyear é o patrulheiro espacial e melhor amigo do Woody." },
      { "question": "Na história da Chapeuzinho Vermelho, quem estava na cama da vovó disfarçado?", "answers": ["Um caçador", "Um urso", "O Lobo Mau", "Um lenhador"], "correct": 2, "why": "O Lobo Mau se disfarçou e deitou na cama da vovó." },
      { "question": "Qual o nome da equipe de cachorrinhos heróis que ajuda a cidade da Baía da Aventura?", "answers": ["Super Cães", "Esquadrão Pet", "Amigos da Aventura", "Patrulha Canina"], "correct": 3, "why": "A Patrulha Canina ajuda os moradores da Baía da Aventura." },
      { "question": "Qual o nome da pequena sereia que sonhava em ter pernas para viver na terra?", "answers": ["Bela", "Ariel", "Jasmine", "Moana"], "correct": 1, "why": "A Ariel é a pequena sereia que sonhava em viver na terra." },
      { "question": "Qual é a comida favorita do Garfield?", "answers": ["Pizza", "Hambúrguer", "Lasanha", "Peixe"], "correct": 2, "why": "O Garfield é o gato que adora lasanha." },
      { "question": "Que animal mágico tem um chifre na testa e costuma ser branco?", "answers": ["Unicórnio", "Dragão", "Grifo", "Pégaso"], "correct": 0, "why": "O unicórnio é um animal mágico com um chifre na testa." },
      { "question": "No filme 'O Rei Leão', qual é o nome do filhote de leão que é o personagem principal?", "answers": ["Simba", "Mufasa", "Scar", "Zazu"], "correct": 0, "why": "O Simba é o filhote de leão protagonista de O Rei Leão." },
      { "question": "Qual o nome do menino que nunca cresce e vive na Terra do Nunca?", "answers": ["Capitão Gancho", "Smee", "Peter Pan", "João"], "correct": 2, "why": "O Peter Pan vive na Terra do Nunca e não quer crescer." },
      { "question": "Qual o poder da super-heroína Mulher-Maravilha?", "answers": ["Soltar teias", "Super força e agilidade", "Ficar invisível", "Controlar o gelo"], "correct": 1, "why": "A Mulher-Maravilha tem super força e muita agilidade." },
      { "question": "Qual o nome do ogro verde que vive em um pântano e é amigo de um burro falante?", "answers": ["Fiona", "Lord Farquaad", "Gato de Botas", "Shrek"], "correct": 3, "why": "O Shrek é o ogro verde que vive em um pântano." },
      { "question": "Qual o nome da irmã de Elsa no filme 'Frozen'?", "answers": ["Moana", "Anna", "Merida", "Rapunzel"], "correct": 1, "why": "A Anna é a irmã mais nova da Elsa em Frozen." },
      { "question": "Qual o nome do herói que usa uma roupa de aranha e solta teias?", "answers": ["Homem-Aranha", "Batman", "Superman", "Flash"], "correct": 0, "why": "O Homem-Aranha solta teias e escala paredes." },
      { "question": "Na história 'João e o Pé de Feijão', o que João troca pelas sementes de feijão?", "answers": ["Um saco de moedas", "Sua casa", "Uma galinha", "Sua vaca"], "correct": 3, "why": "O João trocou a vaca da família pelas sementes mágicas de feijão." },
      { "question": "Qual o nome da porquinha rosa mais famosa dos desenhos animados?", "answers": ["Galinha Pintadinha", "Mônica", "Peppa Pig", "Pocoyo"], "correct": 2, "why": "A Peppa Pig é a porquinha rosa famosa dos desenhos animados." }
    ]
  },
  "criancas_pequeno_curioso": {
    "age": "8-12",
    "name": "Descobertas do Pequeno Curioso",
    "questions": [
      { "question": "Qual é o animal mais alto do mundo?", "answers": ["Elefante", "Baleia", "Dinossauro", "Girafa"], "correct": 3, "why": "A girafa, com seu pescoço bem longo, é o animal mais alto do mundo." },
      { "question": "Qual é a estrela que aparece durante o dia e aquece o nosso planeta?", "answers": ["Lua", "Sol", "Marte", "Cometa"], "correct": 1, "why": "O Sol é a estrela que ilumina e aquece o nosso planeta durante o dia." },
      { "question": "No modelo que aprendemos na escola no Brasil, quantos continentes existem?", "answers": ["Seis", "Três", "Cinco", "Sete"], "correct": 0, "why": "No modelo que aprendemos na escola no Brasil, a América é um continente só: são seis continentes." },
      { "question": "Qual animal é conhecido como o 'Rei da Selva'?", "answers": ["Tigre", "Urso", "Leão", "Macaco"], "correct": 2, "why": "O leão é conhecido como o rei da selva por sua força e presença." },
      { "question": "Qual a cor que obtemos quando misturamos o amarelo com o azul?", "answers": ["Vermelho", "Laranja", "Verde", "Roxo"], "correct": 2, "why": "Misturando amarelo com azul, obtemos a cor verde." },
      { "question": "Qual órgão do nosso corpo é responsável por bombear o sangue para todo lugar?", "answers": ["Coração", "Cérebro", "Pulmão", "Estômago"], "correct": 0, "why": "O coração bombeia o sangue para todo o corpo." },
      { "question": "Como se chama a casa das abelhas?", "answers": ["Ninho", "Colmeia", "Toca", "Formigueiro"], "correct": 1, "why": "As abelhas vivem juntas em uma colmeia." },
      { "question": "Qual dinossauro é famoso por ser um caçador gigante com braços bem curtinhos?", "answers": ["Tricerátops", "Braquiossauro", "Velociraptor", "Tiranossauro Rex"], "correct": 3, "why": "O Tiranossauro Rex era um caçador gigante com braços bem curtinhos." },
      { "question": "Como se chama o processo que as plantas usam para produzir seu próprio alimento com a luz do sol?", "answers": ["Fotossíntese", "Chuva", "Vento", "Terra"], "correct": 0, "why": "A fotossíntese é o processo que as plantas usam para produzir alimento com a luz do sol." },
      { "question": "Qual é o maior oceano do nosso planeta?", "answers": ["Atlântico", "Índico", "Pacífico", "Ártico"], "correct": 2, "why": "O Pacífico é o maior oceano do planeta Terra." },
      { "question": "Quantas patas tem uma aranha?", "answers": ["Quatro", "Seis", "Dez", "Oito"], "correct": 3, "why": "Uma aranha tem oito patas. Insetos, como formigas, têm seis." },
      { "question": "Qual planeta é conhecido como 'Planeta Vermelho'?", "answers": ["Vênus", "Marte", "Júpiter", "Saturno"], "correct": 1, "why": "Marte é chamado de Planeta Vermelho por sua cor avermelhada." },
      { "question": "O que os ursos costumam fazer durante o inverno para economizar energia?", "answers": ["Fazem uma festa", "Hibernam", "Viajam para o sul", "Constroem casas de gelo"], "correct": 1, "why": "Na hibernação, os ursos dormem por longos períodos para economizar energia no inverno." },
      { "question": "Como chamamos os ossinhos do peixe que a gente tira antes de comer?", "answers": ["Osso", "Carapaça", "Crânio", "Espinha"], "correct": 3, "why": "As espinhas são os ossinhos finos do peixe que a gente tira antes de comer." },
      { "question": "Qual o nome do satélite natural que gira ao redor da Terra e brilha no céu à noite?", "answers": ["Sol", "Estrela Cadente", "Lua", "Cometa Halley"], "correct": 2, "why": "A Lua é o satélite natural que gira ao redor da Terra." },
      { "question": "Qual o animal que late e é o melhor amigo do homem?", "answers": ["Cachorro", "Gato", "Cavalo", "Coelho"], "correct": 0, "why": "O cachorro é conhecido como o melhor amigo do homem." },
      { "question": "De qual animal obtemos o leite que bebemos?", "answers": ["Da galinha", "Do porco", "Da vaca", "Do pato"], "correct": 2, "why": "O leite que bebemos vem da vaca." },
      { "question": "Como se chama a chuva bem fraquinha?", "answers": ["Tempestade", "Garoa", "Tornado", "Nevasca"], "correct": 1, "why": "A garoa é aquela chuva bem fraquinha." },
      { "question": "Qual é o sentido que usamos para sentir o cheiro das coisas?", "answers": ["Olfato", "Visão", "Audição", "Paladar"], "correct": 0, "why": "O olfato é o sentido que usamos para sentir os cheiros." },
      { "question": "Qual é o nome da maior floresta tropical do mundo, que fica em grande parte no Brasil?", "answers": ["Praia de Copacabana", "Pão de Açúcar", "Cataratas do Iguaçu", "Floresta Amazônica"], "correct": 3, "why": "A Floresta Amazônica é a maior floresta tropical do mundo e fica em grande parte no Brasil." }
    ]
  },
  "dinossauros_facil": {
    "name": "Dinossauros (Exploradores Jurássicos)",
    "questions": [
      { "question": "O que significa o nome 'Tiranossauro Rex'?", "answers": ["Rei dos Lagartos Tiranos", "Lagarto Terrível", "Ladrão Veloz", "Rosto de Três Chifres"], "correct": 0 },
      { "question": "Qual dinossauro é famoso por ter uma fileira de grandes placas nas costas e espigões na cauda?", "answers": ["Tricerátops", "Anquilossauro", "Estegossauro", "Braquiossauro"], "correct": 2 },
      { "question": "O Tricerátops era um dinossauro herbívoro. O que isso significa?", "answers": ["Que ele comia carne", "Que ele comia plantas", "Que ele comia peixes", "Que ele comia de tudo"], "correct": 1 },
      { "question": "Qual evento cataclísmico é a teoria mais aceita para a extinção dos dinossauros?", "answers": ["Uma era do gelo", "Uma grande inundação", "Doenças", "A queda de um asteroide"], "correct": 3 },
      { "question": "Qual dinossauro pescoçudo é um dos maiores animais que já andaram na Terra?", "answers": ["Tiranossauro Rex", "Velociraptor", "Estegossauro", "Braquiossauro"], "correct": 3 },
      { "question": "Como os cientistas que estudam fósseis de dinossauros são chamados?", "answers": ["Arqueólogos", "Paleontólogos", "Geólogos", "Biólogos"], "correct": 1 },
      { "question": "O Velociraptor era um caçador pequeno e ágil. Em que período ele viveu?", "answers": ["Triássico", "Jurássico", "Cretáceo", "Paleogeno"], "correct": 2 },
      { "question": "Qual dinossauro era conhecido como um 'tanque de guerra' vivo, por sua couraça óssea e clava na cauda?", "answers": ["Anquilossauro", "Tricerátops", "Parassaurolofo", "Iguanodonte"], "correct": 0 },
      { "question": "O que são fósseis?", "answers": ["Pedras preciosas", "Restos ou vestígios de seres vivos muito antigos", "Ossos de animais atuais", "Plantas raras"], "correct": 1 },
      { "question": "Qual dinossauro voador é o mais famoso, embora tecnicamente não fosse um dinossauro?", "answers": ["Arqueoptérix", "Dimorfodonte", "Quetzalcoatlus", "Pterodáctilo"], "correct": 3 },
      { "question": "Qual o nome do supercontinente que existia na época em que os primeiros dinossauros surgiram?", "answers": ["Pangeia", "Gondwana", "Laurásia", "Rodínia"], "correct": 0 },
      { "question": "Qual dinossauro tinha três chifres no rosto para se defender?", "answers": ["Estegossauro", "Tiranossauro Rex", "Tricerátops", "Alossauro"], "correct": 2 },
      { "question": "O Espinossauro é famoso por uma característica única nas costas. Qual é?", "answers": ["Placas ósseas", "Espinhos venenosos", "Uma grande 'vela' ou barbatana", "Uma concha"], "correct": 2 },
      { "question": "Os dinossauros botavam ovos. Por isso, são classificados como:", "answers": ["Ovíparos", "Mamíferos", "Anfíbios", "Marsupiais"], "correct": 0 },
      { "question": "Qual desses dinossauros era carnívoro?", "answers": ["Braquiossauro", "Parassaurolofo", "Tricerátops", "Alossauro"], "correct": 3 },
      { "question": "A Era Mesozoica é dividida em três períodos. Qual deles veio primeiro?", "answers": ["Jurássico", "Triássico", "Cretáceo", "Todos ao mesmo tempo"], "correct": 1 },
      { "question": "Qual dinossauro tinha um crânio em forma de cúpula, que possivelmente era usado em disputas de cabeçadas?", "answers": ["Coritossauro", "Iguanodonte", "Diplodoco", "Paquicefalossauro"], "correct": 3 },
      { "question": "Qual dinossauro marinho gigante, embora não fosse um dinossauro, dominou os mares no período Cretáceo?", "answers": ["Plesiossauro", "Ictiossauro", "Mosasassauro", "Tubarão Megalodon"], "correct": 2 },
      { "question": "De acordo com muitos cientistas, qual grupo de animais de hoje são os descendentes diretos dos dinossauros terópodes?", "answers": ["Lagartos", "Aves", "Crocodilos", "Cobras"], "correct": 1 },
      { "question": "Em qual continente foram encontrados os primeiros fósseis de Iguanodonte, um dos primeiros dinossauros a ser descrito?", "answers": ["Europa", "América do Sul", "África", "Ásia"], "correct": 0 }
    ]
  },
"dinossauros_dificil": {
    "name": "Dinossauros (Paleontólogo Expert)",
    "questions": [
      { "question": "Qual clado de dinossauros se caracteriza pela estrutura da pélvis 'semelhante à de um pássaro', com o osso púbico apontado para trás?", "answers": ["Saurísquios", "Ornitísquios", "Terópodes", "Sauropodomorfos"], "correct": 1 },
      { "question": "O que são 'gastrólitos', frequentemente encontrados em fósseis de dinossauros saurópodes?", "answers": ["Ovos fossilizados", "Coprólitos (fezes fossilizadas)", "Marcas de dentes em ossos", "Pedras engolidas para ajudar na digestão"], "correct": 3 },
      { "question": "A 'Guerra dos Ossos' foi uma rivalidade acirrada no final do século XIX entre quais dois paleontólogos americanos?", "answers": ["Barnum Brown e Charles Sternberg", "Roy Chapman Andrews e Paul Sereno", "Othniel Marsh e Edward Cope", "John Ostrom e Robert Bakker"], "correct": 2 },
      { "question": "O Archaeopteryx é um fóssil de transição crucial que demonstra a ligação evolutiva entre dinossauros terópodes e qual grupo de animais?", "answers": ["Aves", "Mamíferos", "Pterossauros", "Crocodilianos"], "correct": 0 },
      { "question": "Qual o nome da abertura (fenestra) extra no crânio, localizada entre a órbita ocular e a narina, que é uma característica dos arcossauros, incluindo os dinossauros?", "answers": ["Fenestra Antorbital", "Fenestra Mandibular", "Fenestra Supratemporal", "Forame Magno"], "correct": 0 },
      { "question": "O Therizinosaurus é um terópode bizarro conhecido por qual característica anatômica desproporcional?", "answers": ["Dentes minúsculos", "Pernas extremamente curtas", "Garras gigantes nas mãos", "Uma cabeça com chifres"], "correct": 2 },
      { "question": "Qual famosa formação geológica na América do Norte é uma das fontes mais ricas de fósseis do Jurássico Superior?", "answers": ["Formação Hell Creek", "Folhelho de Burgess", "Formação Green River", "Formação Morrison"], "correct": 3 },
      { "question": "O Argentinossauro, um dos maiores dinossauros conhecidos, pertence a qual grupo de saurópodes?", "answers": ["Diplodocídeos", "Titanossauros", "Braquiossaurídeos", "Camarasaurídeos"], "correct": 1 },
      { "question": "Como é chamada a clavícula fundida (osso da sorte) encontrada em dinossauros terópodes, uma característica compartilhada com as aves modernas?", "answers": ["Esterno", "Pigoestilo", "Fúrcula", "Coracoide"], "correct": 2 },
      { "question": "Qual o nome do primeiro dinossauro a ser descrito e nomeado cientificamente?", "answers": ["Megalossauro", "Iguanodonte", "Tricerátops", "Hadrossauro"], "correct": 0 },
      { "question": "O que é a tafonomia no campo da paleontologia?", "answers": ["O estudo da classificação dos dinossauros", "O estudo do processo de fossilização, desde a morte até a descoberta", "O estudo de ovos e ninhos de dinossauros", "O estudo da biomecânica do movimento dos dinossauros"], "correct": 1 },
      { "question": "O Giganotossauro, um carnívoro gigante, viveu na América do Sul e pertence a qual família de terópodes?", "answers": ["Tiranossaurídeos", "Abelissaurídeos", "Alossaurídeos", "Carcharodontossaurídeos"], "correct": 3 },
      { "question": "Qual dinossauro 'bico-de-pato' (hadrossaurídeo) é famoso por sua crista oca longa e tubular, curvada para trás, que poderia ser usada para vocalização?", "answers": ["Edmontossauro", "Maiassaura", "Lambeossauro", "Parassaurolofo"], "correct": 3 },
      { "question": "Qual período da Era Mesozoica teve a maior diversidade de espécies de dinossauros?", "answers": ["Triássico Inferior", "Cretáceo Superior", "Jurássico Médio", "Todos tiveram diversidade similar"], "correct": 1 },
      { "question": "Mary Anning, uma das pioneiras da paleontologia, foi famosa por descobrir importantes fósseis de répteis marinhos em qual localidade?", "answers": ["Lyme Regis, Inglaterra", "Solnhofen, Alemanha", "Deserto de Gobi, Mongólia", "Patagônia, Argentina"], "correct": 0 },
      { "question": "O que significa o termo 'dinossauro saurísquio'?", "answers": ["'Lagarto com quadril de ave'", "'Lagarto com pés de ave'", "'Lagarto com quadril de lagarto'", "'Lagarto com chifres'"], "correct": 2 },
      { "question": "Qual pequeno dinossauro, cujo nome significa 'ladrão rápido', é frequentemente (e incorretamente) retratado em filmes como sendo muito maior do que era?", "answers": ["Velociraptor", "Deinonico", "Utahraptor", "Troodonte"], "correct": 0 },
      { "question": "Os fósseis de 'Sue', um dos mais completos T. rex já encontrados, estão em exibição em qual museu?", "answers": ["Museu Americano de História Natural (Nova York)", "Museu Nacional de História Natural (Washington, D.C.)", "Museu de História Natural (Londres)", "Museu Field de História Natural (Chicago)"], "correct": 3 },
      { "question": "O que são 'icnofósseis'?", "answers": ["Fósseis de plantas", "Fósseis de dentes", "Fósseis de vestígios, como pegadas e tocas", "Microfósseis"], "correct": 2 },
      { "question": "Qual o nome do impacto que marca a fronteira K-Pg, associado à extinção dos dinossauros?", "answers": ["Cratera de Vredefort", "Cratera de Chicxulub", "Cratera da Baía de Chesapeake", "Cratera de Manicouagan"], "correct": 1 }
    ]
  },
 "franquia_jurassica": {
    "name": "Franquia Jurássica",
    "questions": [
      { "question": "No primeiro 'Jurassic Park', qual tipo de DNA foi usado para preencher as lacunas nas sequências de genoma dos dinossauros?", "answers": ["DNA de Pássaro", "DNA de Lagarto", "DNA de Sapo", "DNA de Crocodilo"], "correct": 2 },
      { "question": "Qual é o nome do matemático especialista em Teoria do Caos que é convidado para avaliar o parque?", "answers": ["Dr. Ian Malcolm", "Dr. Alan Grant", "John Hammond", "Robert Muldoon"], "correct": 0 },
      { "question": "Em 'O Mundo Perdido: Jurassic Park', a expedição da InGen vai para qual ilha, conhecida como 'Sítio B'?", "answers": ["Ilha Nublar", "Ilha de Galápagos", "Ilha Pena", "Ilha Sorna"], "correct": 3 },
      { "question": "Qual é o nome da principal velociraptor treinada por Owen Grady em 'Jurassic World'?", "answers": ["Delta", "Blue", "Echo", "Charlie"], "correct": 1 },
      { "question": "Qual o nome do primeiro dinossauro híbrido criado pela InGen, que escapa e causa o caos em 'Jurassic World'?", "answers": ["Indoraptor", "Indominus Rex", "Ultimasaurus", "Spinosaurus Rex"], "correct": 1 },
      { "question": "Qual a frase icônica dita pelo Dr. Ian Malcolm que resume a principal falha do parque?", "answers": ["'A vida não pode ser contida'", "'Bem-vindos ao Jurassic Park'", "'Segurem seus traseiros'", "'A vida encontra um meio'"], "correct": 3 },
      { "question": "Em 'Jurassic Park III', qual dinossauro carnívoro gigante derrota um Tiranossauro Rex em uma luta?", "answers": ["Espinossauro", "Giganotossauro", "Alossauro", "Carcharodontossauro"], "correct": 0 },
      { "question": "No filme original, qual dinossauro é o primeiro a ser visto em sua forma completa pelos visitantes do parque?", "answers": ["Tricerátops", "Tiranossauro Rex", "Braquiossauro", "Velociraptor"], "correct": 2 },
      { "question": "Em 'Jurassic World: Reino Ameaçado', o que ameaça destruir todos os dinossauros restantes na Ilha Nublar?", "answers": ["Um furacão", "Uma nova era do gelo", "Uma doença", "Uma erupção vulcânica"], "correct": 3 },
      { "question": "Qual o nome da empresa de bioengenharia fundada por John Hammond?", "answers": ["Masrani Global", "InGen", "BioSyn", "DinoTech"], "correct": 1 },
      { "question": "Qual item Dennis Nedry usa para contrabandear os embriões de dinossauro para fora do parque?", "answers": ["Uma garrafa térmica", "Uma maleta com fundo falso", "Uma lata de creme de barbear", "Um pacote de salgadinhos"], "correct": 2 },
      { "question": "Qual o nome do dinossauro híbrido e extremamente perigoso que é o principal antagonista em 'Jurassic World: Reino Ameaçado'?", "answers": ["Indoraptor", "Indominus Rex", "Scorpios Rex", "Allosinosaurus"], "correct": 0 },
      { "question": "Em 'Jurassic World: Domínio', onde os dinossauros estão vivendo ao lado dos humanos?", "answers": ["Em todo o mundo", "África", "Austrália", "América do Sul"], "correct": 0 },
      { "question": "Qual personagem do filme original retorna para um papel principal em 'Jurassic Park III'?", "answers": ["Ian Malcolm", "Ellie Sattler", "Alan Grant", "John Hammond"], "correct": 2 },
      { "question": "No primeiro filme, o que Nedry desliga, permitindo que o T. rex escape de seu cercado durante a tempestade?", "answers": ["Um terremoto", "O sistema elétrico das cercas", "Uma tempestade tropical", "Os raptores o libertam"], "correct": 1 },
      { "question": "Em 'O Mundo Perdido', o que a equipe de Ian Malcolm tenta impedir que a InGen faça?", "answers": ["Clonar novos dinossauros", "Destruir a Ilha Sorna", "Criar dinossauros híbridos", "Capturar dinossauros e levá-los para o continente"], "correct": 3 },
      { "question": "Qual dinossauro pequeno e venenoso ataca Dennis Nedry em seu jipe?", "answers": ["Compsognato", "Dilofossauro", "Procompsognato", "Celófise"], "correct": 1 },
      { "question": "Qual é a profissão de Owen Grady em 'Jurassic World'?", "answers": ["Treinador de animais (Velociraptors)", "Paleontólogo", "Geneticista", "Chefe de segurança"], "correct": 0 },
      { "question": "Em qual local o Indoraptor é leiloado em 'Jurassic World: Reino Ameaçado'?", "answers": ["Em um cassino de Las Vegas", "Na sede da Masrani Global", "Em uma base militar secreta", "Na Mansão Lockwood"], "correct": 3 },
      { "question": "Qual empresa rival da InGen, liderada por Lewis Dodgson, desempenha um papel importante em 'Jurassic World: Domínio'?", "answers": ["DinoGuard", "Apex Cybernetics", "BioSyn", "GenomaX"], "correct": 2 }
    ]
  },
"aniversario_vitoria": {
    "name": "Vitória (ES)",
    "questions": [
      { "question": "Em que ano a cidade de Vitória foi fundada?", "answers": ["1535", "1612", "1500", "1551"], "correct": 3 },
      { "question": "Junto com Florianópolis e São Luís, Vitória é uma das três capitais brasileiras localizadas em...?", "answers": ["Planaltos", "Ilhas", "Serras", "Vales"], "correct": 1 },
      { "question": "Qual prato é o maior símbolo da gastronomia de Vitória e do Espírito Santo?", "answers": ["Moqueca Capixaba", "Bobó de Camarão", "Torta Capixaba", "Peixada"], "correct": 0 },
      { "question": "O nome 'Vitória' foi adotado em homenagem a uma vitória militar contra qual povo indígena?", "answers": ["Tupiniquins", "Aimorés", "Goitacazes", "Tamoios"], "correct": 2 },
      { "question": "Qual é o nome da famosa ponte, um cartão-postal que conecta Vitória à cidade vizinha de Vila Velha?", "answers": ["Ponte Rio-Niterói", "Ponte Hercílio Luz", "Terceira Ponte", "Segunda Ponte"], "correct": 2 },
      { "question": "O ofício tradicional de Goiabeiras, Patrimônio Cultural do Brasil, é famoso pela produção de quê?", "answers": ["Panelas de barro", "Redes de pesca", "Instrumentos musicais", "Rendas"], "correct": 0 },
      { "question": "Qual o nome da principal e mais extensa praia urbana de Vitória, com um famoso calçadão?", "answers": ["Praia da Costa", "Praia de Camburi", "Praia da Sereia", "Praia do Morro"], "correct": 1 },
      { "question": "A economia de Vitória e de seu entorno é fortemente influenciada por qual atividade?", "answers": ["Turismo religioso", "Produção de café", "Indústria têxtil", "Atividade portuária"], "correct": 3 },
      { "question": "Qual famoso monumento, localizado em Vila Velha, oferece uma vista icônica de Vitória e é o principal marco religioso do estado?", "answers": ["Convento da Penha", "Mosteiro de São Bento", "Catedral da Sé", "Igreja de São Francisco"], "correct": 0 },
      { "question": "Qual parque de Vitória é famoso por sua grande formação rochosa arredondada?", "answers": ["Parque Moscoso", "Parque da Fonte Grande", "Parque Pedra da Cebola", "Parque Gruta da Onça"], "correct": 2 },
      { "question": "No ranking de antiguidade das capitais do Brasil, Vitória ocupa qual posição?", "answers": ["É a mais antiga", "É a segunda mais antiga", "É a quinta mais antiga", "É a terceira mais antiga"], "correct": 3 },
      { "question": "Qual era o nome original de Vitória quando foi fundada?", "answers": ["Vila Rica do Espírito Santo", "Vila Nova do Espírito Santo", "Vila do Mar", "Vila de Santa Cruz"], "correct": 1 },
      { "question": "Qual é a principal universidade pública federal com sede em Vitória?", "answers": ["UFRJ", "UFES", "UFMG", "UNB"], "correct": 1 },
      { "question": "A tradicional área de bares e vida noturna localizada na Praia do Canto é popularmente conhecida como...?", "answers": ["Baixo Gávea", "Lapa", "Vila Madalena", "Triângulo das Bermudas"], "correct": 3 },
      { "question": "Complete o ditado popular local: 'Moqueca é capixaba, o resto é...'", "answers": ["...ensopado.'", "...sopa de peixe.'", "...peixada.'", "...caldeirada.'"], "correct": 2 },
      { "question": "O Complexo de Tubarão, vizinho a Vitória, é um dos maiores portos do mundo na exportação de qual produto?", "answers": ["Minério de ferro", "Açúcar", "Café", "Soja"], "correct": 0 },
      { "question": "A cidade de Vitória é um arquipélago formado por quantas ilhas?", "answers": ["Apenas uma", "Três", "Trinta e quatro", "Dez"], "correct": 2 },
      { "question": "Qual teatro, localizado no centro da cidade, é um importante marco histórico e cultural de Vitória?", "answers": ["Theatro Municipal de São Paulo", "Theatro Carlos Gomes", "Teatro Amazonas", "Teatro Guaíra"], "correct": 1 },
      { "question": "Além de 'Capital do Espírito Santo', qual apelido carinhoso é frequentemente dado a Vitória?", "answers": ["Vix", "Cidade Maravilhosa", "Terra da Garoa", "Cidade Luz"], "correct": 0 },
      { "question": "Em que ano Vitória foi elevada à categoria de cidade, na sua emancipação política?", "answers": ["1551", "1889", "1930", "1823"], "correct": 3 }
    ]
  },
        "kids-animais-natureza": {
          "age": "10-14",
          "name": "Animais e Natureza Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "Qual é a maior floresta tropical do mundo, que fica em grande parte no Brasil?",
              "answers": [
                "Mata Atlântica",
                "Amazônia",
                "Cerrado",
                "Caatinga"
              ],
              "correct": 1,
              "why": "A Amazônia é a maior floresta tropical do planeta e abriga milhões de espécies de plantas e animais."
            },
            {
              "question": "Quantas patas tem uma aranha?",
              "answers": [
                "6 patas",
                "10 patas",
                "8 patas",
                "4 patas"
              ],
              "correct": 2,
              "why": "Aranhas têm 8 patas. Insetos, como formigas e besouros, têm 6."
            },
            {
              "question": "Qual animal é famoso por mudar de cor para se camuflar?",
              "answers": [
                "Camaleão",
                "Zebra",
                "Panda",
                "Flamingo"
              ],
              "correct": 0,
              "why": "O camaleão muda de cor da pele, o que ajuda na camuflagem e na comunicação com outros camaleões."
            },
            {
              "question": "Como se chama o filhote do sapo, que vive na água e tem cauda?",
              "answers": [
                "Larva de borboleta",
                "Filhote de peixe",
                "Sapo bebê sem cauda",
                "Girino"
              ],
              "correct": 3,
              "why": "O girino nasce na água, respira por brânquias e depois se transforma em sapo."
            },
            {
              "question": "Qual é o único mamífero capaz de voar de verdade?",
              "answers": [
                "Esquilo-voador",
                "Pinguim",
                "Morcego",
                "Coruja"
              ],
              "correct": 2,
              "why": "O morcego é um mamífero e voa batendo as asas, que são formadas por uma membrana de pele."
            },
            {
              "question": "O que as abelhas produzem a partir do néctar das flores?",
              "answers": [
                "Mel",
                "Leite",
                "Seda",
                "Manteiga"
              ],
              "correct": 0,
              "why": "As abelhas transformam o néctar das flores em mel, que serve de alimento para a colmeia."
            },
            {
              "question": "Na fotossíntese, o que as plantas usam para produzir seu alimento?",
              "answers": [
                "Apenas terra",
                "Apenas chuva",
                "Luz da Lua",
                "Luz do Sol, água e ar"
              ],
              "correct": 3,
              "why": "Com luz do Sol, água e gás carbônico do ar, a planta produz alimento e libera oxigênio."
            },
            {
              "question": "Qual ave tem um bico enorme e colorido e vive nas florestas da América do Sul?",
              "answers": [
                "Pinguim",
                "Tucano",
                "Avestruz",
                "Galinha"
              ],
              "correct": 1,
              "why": "O tucano usa o bico grande e leve para alcançar frutas nos galhos das árvores."
            },
            {
              "question": "O golfinho é um peixe ou um mamífero?",
              "answers": [
                "Mamífero",
                "Peixe",
                "Anfíbio",
                "Réptil"
              ],
              "correct": 0,
              "why": "O golfinho é mamífero: respira ar, tem sangue quente e amamenta os filhotes."
            },
            {
              "question": "Qual ave não voa, mas nada muito bem e vive principalmente em regiões frias do Hemisfério Sul?",
              "answers": [
                "Águia",
                "Beija-flor",
                "Papagaio",
                "Pinguim"
              ],
              "correct": 3,
              "why": "O pinguim usa as asas como nadadeiras e é um excelente nadador."
            },
            {
              "question": "Qual é o maior felino das Américas, símbolo do Pantanal?",
              "answers": [
                "Leão",
                "Onça-pintada",
                "Tigre",
                "Gato-do-mato"
              ],
              "correct": 1,
              "why": "A onça-pintada é o maior felino das Américas e um dos símbolos do Pantanal."
            },
            {
              "question": "Qual animal passa a maior parte do tempo nas árvores e se move bem devagar?",
              "answers": [
                "Guepardo",
                "Cavalo",
                "Preguiça",
                "Coelho"
              ],
              "correct": 2,
              "why": "A preguiça vive nas copas das árvores e se move lentamente para economizar energia."
            },
            {
              "question": "Onde a tartaruga-marinha coloca seus ovos?",
              "answers": [
                "No fundo do mar",
                "Em cima de pedras no mar",
                "Dentro de conchas",
                "Na areia da praia"
              ],
              "correct": 3,
              "why": "A fêmea volta à praia, cava um buraco na areia e enterra os ovos."
            },
            {
              "question": "Qual árvore, de madeira avermelhada, deu origem ao nome do Brasil?",
              "answers": [
                "Pinheiro",
                "Pau-brasil",
                "Ipê-amarelo",
                "Jacarandá"
              ],
              "correct": 1,
              "why": "O pau-brasil era muito explorado no início da colonização e acabou dando nome ao país."
            },
            {
              "question": "Qual animal usa a tromba para pegar comida e jogar água no corpo?",
              "answers": [
                "Rinoceronte",
                "Hipopótamo",
                "Elefante",
                "Girafa"
              ],
              "correct": 2,
              "why": "A tromba do elefante funciona como nariz e mão ao mesmo tempo."
            },
            {
              "question": "Qual ave de olhos grandes costuma caçar durante a noite?",
              "answers": [
                "Coruja",
                "Galinha",
                "Pato",
                "Peru"
              ],
              "correct": 0,
              "why": "A coruja enxerga muito bem no escuro e voa quase sem fazer barulho."
            },
            {
              "question": "Numa colmeia, qual abelha é responsável por colocar os ovos?",
              "answers": [
                "Abelha-operária",
                "Abelha-rainha",
                "Zangão",
                "Abelha-guarda"
              ],
              "correct": 1,
              "why": "A rainha é a mãe de quase todas as abelhas da colmeia."
            },
            {
              "question": "Qual rio gigante atravessa a Floresta Amazônica?",
              "answers": [
                "Rio São Francisco",
                "Rio Paraná",
                "Rio Tietê",
                "Rio Amazonas"
              ],
              "correct": 3,
              "why": "O rio Amazonas é um dos maiores rios do mundo em volume de água."
            },
            {
              "question": "O que acontece com muitos ursos durante o inverno bem frio?",
              "answers": [
                "Eles hibernam",
                "Eles migram voando",
                "Eles trocam de cor para azul",
                "Eles vivem debaixo da água"
              ],
              "correct": 0,
              "why": "Na hibernação, o corpo do urso economiza energia dormindo por longos períodos."
            },
            {
              "question": "Qual destes animais é um anfíbio, que vive parte da vida na água e parte na terra?",
              "answers": [
                "Lagarto",
                "Tubarão",
                "Sapo",
                "Pato"
              ],
              "correct": 2,
              "why": "Sapos nascem na água como girinos e, adultos, vivem também em terra firme."
            }
          ]
        },
        "kids-espaco-planetas": {
          "age": "10-14",
          "name": "Espaço e Planetas Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "Por que a Lua muda de aparência no céu ao longo do mês?",
              "answers": [
                "A Lua muda de forma de verdade ao longo do mês",
                "Vemos partes diferentes do lado iluminado",
                "As nuvens cortam a Lua em pedaços diferentes",
                "A Lua gira como um pião colorido no céu da noite"
              ],
              "correct": 1,
              "why": "As fases da Lua acontecem porque enxergamos porções diferentes do lado iluminado pelo Sol."
            },
            {
              "question": "O que é um eclipse lunar?",
              "answers": [
                "A Lua apaga por um dia",
                "O Sol passa atrás da Lua",
                "A sombra da Terra cobre a Lua",
                "Uma estrela cai na Lua"
              ],
              "correct": 2,
              "why": "No eclipse lunar, a Terra fica entre o Sol e a Lua e sua sombra cobre a Lua."
            },
            {
              "question": "Qual instrumento usamos para observar planetas e estrelas bem de perto?",
              "answers": [
                "Telescópio",
                "Microscópio",
                "Termômetro",
                "Bússola"
              ],
              "correct": 0,
              "why": "O telescópio amplia a imagem de objetos muito distantes no céu."
            },
            {
              "question": "Como se chama a estação espacial onde astronautas vivem e fazem experimentos?",
              "answers": [
                "Base da Lua",
                "Torre do Espaço",
                "Cidade Orbital",
                "Estação Espacial Internacional"
              ],
              "correct": 3,
              "why": "Astronautas de vários países moram e trabalham na Estação Espacial Internacional."
            },
            {
              "question": "Por que na Lua conseguimos pular bem mais alto do que na Terra?",
              "answers": [
                "Não há chão na Lua",
                "O ar da Lua empurra para cima",
                "A gravidade da Lua é menor",
                "A Lua é feita de borracha"
              ],
              "correct": 2,
              "why": "A gravidade lunar é cerca de 6 vezes menor que a da Terra."
            },
            {
              "question": "O que causa o dia e a noite na Terra?",
              "answers": [
                "A rotação da Terra",
                "A Lua tampando o Sol",
                "O Sol ligando e desligando",
                "As nuvens cobrindo o céu"
              ],
              "correct": 0,
              "why": "A Terra gira em torno de si mesma; o lado virado para o Sol fica de dia."
            },
            {
              "question": "Quanto tempo a Terra leva para dar uma volta completa ao redor do Sol?",
              "answers": [
                "30 dias",
                "24 horas",
                "10 anos",
                "Cerca de 365 dias"
              ],
              "correct": 3,
              "why": "Essa volta, chamada translação, dura cerca de um ano."
            },
            {
              "question": "O que é uma 'estrela cadente'?",
              "answers": [
                "Uma estrela caindo do céu",
                "Um meteoro queimando na atmosfera",
                "Um planeta se apagando",
                "Um satélite com luz"
              ],
              "correct": 1,
              "why": "É um pedacinho de rocha que entra na atmosfera e brilha ao queimar."
            },
            {
              "question": "Qual constelação famosa, com formato de cruz, aparece na bandeira do Brasil?",
              "answers": [
                "Cruzeiro do Sul",
                "Órion",
                "Ursa Maior",
                "Escorpião"
              ],
              "correct": 0,
              "why": "O Cruzeiro do Sul é representado pelas estrelas da bandeira brasileira."
            },
            {
              "question": "Para que servem muitos satélites artificiais que orbitam a Terra?",
              "answers": [
                "Iluminar as ruas das cidades durante a noite",
                "Segurar a Lua no lugar certo do céu",
                "Fazer chover nas plantações dos agricultores",
                "Comunicação, GPS e previsão do tempo"
              ],
              "correct": 3,
              "why": "Satélites ajudam em ligações, mapas, internet e monitoramento do clima."
            },
            {
              "question": "Quem foi o primeiro ser humano a viajar para o espaço, em 1961?",
              "answers": [
                "Neil Armstrong",
                "Yuri Gagarin",
                "Marcos Pontes",
                "Buzz Aldrin"
              ],
              "correct": 1,
              "why": "O soviético Yuri Gagarin deu uma volta ao redor da Terra em 1961."
            },
            {
              "question": "Quem é o astronauta brasileiro que já viajou para a Estação Espacial?",
              "answers": [
                "Santos Dumont",
                "Ayrton Senna",
                "Marcos Pontes",
                "Oscar Niemeyer"
              ],
              "correct": 2,
              "why": "Marcos Pontes viajou ao espaço em 2006 e passou dias na estação espacial."
            },
            {
              "question": "O que é um ano-luz?",
              "answers": [
                "Um ano com muita luz",
                "O tempo de vida de uma estrela",
                "A velocidade de um foguete",
                "Uma medida de distância"
              ],
              "correct": 3,
              "why": "Ano-luz é a distância que a luz percorre em um ano: é enorme!"
            },
            {
              "question": "Qual planeta é conhecido como o 'planeta azul' por causa dos oceanos?",
              "answers": [
                "Netuno",
                "Terra",
                "Urano",
                "Vênus"
              ],
              "correct": 1,
              "why": "Visto do espaço, nosso planeta parece azul por causa da água dos oceanos."
            },
            {
              "question": "Qual é o maior vulcão conhecido do Sistema Solar, que fica em Marte?",
              "answers": [
                "Monte Everest",
                "Vesúvio",
                "Monte Olimpo",
                "Monte Fuji"
              ],
              "correct": 2,
              "why": "O Monte Olimpo, em Marte, é muito mais alto que o Everest."
            },
            {
              "question": "Europa, uma lua de Júpiter, é coberta principalmente por quê?",
              "answers": [
                "Gelo",
                "Areia vermelha",
                "Florestas",
                "Lava"
              ],
              "correct": 0,
              "why": "Europa tem uma crosta de gelo e, embaixo dela, provavelmente um oceano."
            },
            {
              "question": "O que é um buraco negro?",
              "answers": [
                "Um buraco vazio no céu, sem nenhuma estrela por perto",
                "Região com gravidade tão forte que nem a luz escapa",
                "Um planeta todo preto, sem luz e sem vida alguma",
                "Uma nuvem escura e gigante flutuando no espaço"
              ],
              "correct": 1,
              "why": "A gravidade de um buraco negro é tão intensa que nem a luz consegue sair dele."
            },
            {
              "question": "De onde vem a luz que a Lua mostra para nós?",
              "answers": [
                "A Lua produz luz própria",
                "É luz das cidades",
                "É luz das estrelas cadentes",
                "É a luz do Sol refletida"
              ],
              "correct": 3,
              "why": "A Lua não tem luz própria; ela reflete a luz do Sol."
            },
            {
              "question": "Qual planeta completa a volta ao redor do Sol mais rápido, por estar mais perto dele?",
              "answers": [
                "Mercúrio",
                "Marte",
                "Saturno",
                "Netuno"
              ],
              "correct": 0,
              "why": "Mercúrio é o planeta mais próximo do Sol e o mais rápido em sua órbita."
            },
            {
              "question": "O que é um cometa?",
              "answers": [
                "Uma estrela com um rabo de fogo atravessando o céu",
                "Um planeta pequeno e quente girando perto do Sol",
                "Corpo de gelo e poeira que pode formar uma cauda",
                "Um foguete antigo que ficou perdido no espaço"
              ],
              "correct": 2,
              "why": "Ao se aproximar do Sol, o gelo do cometa vira gás e forma uma cauda."
            }
          ]
        },
        "kids-geografia-brasil": {
          "age": "10-14",
          "name": "Geografia do Brasil Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "Qual é a capital do Brasil?",
              "answers": [
                "São Paulo",
                "Brasília",
                "Rio de Janeiro",
                "Salvador"
              ],
              "correct": 1,
              "why": "Brasília, no Distrito Federal, é a capital do país desde 1960."
            },
            {
              "question": "Qual é o maior estado do Brasil em tamanho?",
              "answers": [
                "Pará",
                "Mato Grosso",
                "Amazonas",
                "Bahia"
              ],
              "correct": 2,
              "why": "O Amazonas é o maior estado brasileiro em área."
            },
            {
              "question": "Qual é o menor estado do Brasil?",
              "answers": [
                "Sergipe",
                "Alagoas",
                "Acre",
                "Amapá"
              ],
              "correct": 0,
              "why": "Sergipe é o menor estado do Brasil em área."
            },
            {
              "question": "Quantos estados tem o Brasil, sem contar o Distrito Federal?",
              "answers": [
                "24 estados",
                "27 estados",
                "30 estados",
                "26 estados"
              ],
              "correct": 3,
              "why": "São 26 estados mais o Distrito Federal, onde fica Brasília."
            },
            {
              "question": "Qual é a capital do estado de São Paulo?",
              "answers": [
                "Campinas",
                "Santos",
                "São Paulo",
                "Sorocaba"
              ],
              "correct": 2,
              "why": "A cidade de São Paulo é a capital e a maior cidade do Brasil."
            },
            {
              "question": "Em qual região do Brasil fica a Floresta Amazônica, em sua maior parte?",
              "answers": [
                "Região Norte",
                "Região Sul",
                "Região Sudeste",
                "Região Centro-Oeste"
              ],
              "correct": 0,
              "why": "A maior parte da Amazônia brasileira fica na Região Norte."
            },
            {
              "question": "Qual bioma brasileiro é conhecido por suas plantas adaptadas à seca, como os cactos?",
              "answers": [
                "Pantanal",
                "Mata Atlântica",
                "Pampa",
                "Caatinga"
              ],
              "correct": 3,
              "why": "A Caatinga, no Nordeste, tem vegetação adaptada ao clima seco."
            },
            {
              "question": "Qual é a maior planície alagável do mundo, famosa por onças e jacarés?",
              "answers": [
                "Cerrado",
                "Pantanal",
                "Caatinga",
                "Mata Atlântica"
              ],
              "correct": 1,
              "why": "O Pantanal alaga na época das chuvas e concentra muitos animais."
            },
            {
              "question": "As Cataratas do Iguaçu ficam em qual estado?",
              "answers": [
                "Paraná",
                "Santa Catarina",
                "Rio Grande do Sul",
                "Mato Grosso do Sul"
              ],
              "correct": 0,
              "why": "As Cataratas do Iguaçu ficam em Foz do Iguaçu, no Paraná."
            },
            {
              "question": "Qual é a capital da Bahia?",
              "answers": [
                "Fortaleza",
                "Recife",
                "Natal",
                "Salvador"
              ],
              "correct": 3,
              "why": "Salvador foi a primeira capital do Brasil e hoje é a capital da Bahia."
            },
            {
              "question": "Qual rio famoso corta o Nordeste e é chamado de 'Velho Chico'?",
              "answers": [
                "Rio Amazonas",
                "Rio São Francisco",
                "Rio Paraná",
                "Rio Tocantins"
              ],
              "correct": 1,
              "why": "O São Francisco é muito importante para quem vive no sertão nordestino."
            },
            {
              "question": "Qual é a montanha mais alta do Brasil?",
              "answers": [
                "Pico do Jaraguá",
                "Pão de Açúcar",
                "Pico da Neblina",
                "Monte Roraima"
              ],
              "correct": 2,
              "why": "O Pico da Neblina, no Amazonas, é o ponto mais alto do país."
            },
            {
              "question": "Fernando de Noronha é um arquipélago que pertence a qual estado?",
              "answers": [
                "Bahia",
                "Ceará",
                "Rio Grande do Norte",
                "Pernambuco"
              ],
              "correct": 3,
              "why": "Fernando de Noronha pertence a Pernambuco, mesmo ficando longe da costa."
            },
            {
              "question": "Qual é a capital do Rio Grande do Sul?",
              "answers": [
                "Curitiba",
                "Porto Alegre",
                "Florianópolis",
                "Pelotas"
              ],
              "correct": 1,
              "why": "Porto Alegre fica às margens do lago Guaíba."
            },
            {
              "question": "A linha imaginária do Equador passa por qual parte do Brasil?",
              "answers": [
                "Pelo sul do país",
                "Bem pelo meio de São Paulo",
                "Pelo norte do país",
                "Não passa pelo Brasil"
              ],
              "correct": 2,
              "why": "O Equador cruza estados do Norte, como Amapá, Pará e Amazonas."
            },
            {
              "question": "Qual destas cidades é a capital de Minas Gerais?",
              "answers": [
                "Belo Horizonte",
                "Ouro Preto",
                "Uberlândia",
                "Juiz de Fora"
              ],
              "correct": 0,
              "why": "Belo Horizonte é a capital mineira, planejada no fim do século XIX."
            },
            {
              "question": "Qual idioma é o oficial do Brasil?",
              "answers": [
                "Espanhol",
                "Português",
                "Inglês",
                "Francês"
              ],
              "correct": 1,
              "why": "O português é a língua oficial do Brasil."
            },
            {
              "question": "Qual país da América do Sul NÃO faz fronteira com o Brasil?",
              "answers": [
                "Argentina",
                "Peru",
                "Colômbia",
                "Chile"
              ],
              "correct": 3,
              "why": "Chile e Equador são os únicos países sul-americanos sem fronteira com o Brasil."
            },
            {
              "question": "O Cristo Redentor fica em qual cidade?",
              "answers": [
                "Rio de Janeiro",
                "São Paulo",
                "Brasília",
                "Salvador"
              ],
              "correct": 0,
              "why": "O Cristo Redentor fica no topo do Corcovado, no Rio de Janeiro."
            },
            {
              "question": "Qual bioma de árvores retorcidas e clima com estação seca ocupa grande parte do Brasil central?",
              "answers": [
                "Caatinga",
                "Pantanal",
                "Cerrado",
                "Mata Atlântica"
              ],
              "correct": 2,
              "why": "O Cerrado é conhecido como a savana brasileira e guarda muitas nascentes de rios."
            }
          ]
        },
        "kids-esportes": {
          "age": "10-14",
          "name": "Esportes Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "Quantos jogadores de cada time entram em campo no futebol?",
              "answers": [
                "9 jogadores",
                "11 jogadores",
                "10 jogadores",
                "12 jogadores"
              ],
              "correct": 1,
              "why": "No futebol são 11 contra 11, contando o goleiro."
            },
            {
              "question": "De quantos em quantos anos acontecem os Jogos Olímpicos de verão?",
              "answers": [
                "De 2 em 2 anos",
                "Todo ano",
                "De 4 em 4 anos",
                "De 5 em 5 anos"
              ],
              "correct": 2,
              "why": "As Olimpíadas de verão acontecem a cada 4 anos."
            },
            {
              "question": "Quantos anéis tem o símbolo das Olimpíadas?",
              "answers": [
                "5 anéis",
                "4 anéis",
                "6 anéis",
                "3 anéis"
              ],
              "correct": 0,
              "why": "Os 5 anéis representam os continentes habitados do mundo."
            },
            {
              "question": "No vôlei de quadra, quantos jogadores de cada time ficam em quadra?",
              "answers": [
                "5 jogadores",
                "7 jogadores",
                "4 jogadores",
                "6 jogadores"
              ],
              "correct": 3,
              "why": "No vôlei são 6 contra 6; no vôlei de praia, são duplas."
            },
            {
              "question": "Em qual esporte os jogadores tentam acertar a bola dentro de uma cesta alta?",
              "answers": [
                "Handebol",
                "Tênis",
                "Basquete",
                "Golfe"
              ],
              "correct": 2,
              "why": "No basquete, a cesta fica a mais de 3 metros de altura."
            },
            {
              "question": "Qual é a distância aproximada de uma maratona?",
              "answers": [
                "42 quilômetros",
                "10 quilômetros",
                "21 quilômetros",
                "100 quilômetros"
              ],
              "correct": 0,
              "why": "A maratona tem cerca de 42 km, uma das provas mais longas da corrida."
            },
            {
              "question": "Quantos títulos de Copa do Mundo de futebol o Brasil já conquistou?",
              "answers": [
                "3 títulos",
                "4 títulos",
                "6 títulos",
                "5 títulos"
              ],
              "correct": 3,
              "why": "O Brasil é pentacampeão mundial de futebol."
            },
            {
              "question": "Quem é conhecido como o 'Rei do Futebol'?",
              "answers": [
                "Zico",
                "Pelé",
                "Romário",
                "Ronaldo"
              ],
              "correct": 1,
              "why": "Pelé é considerado um dos maiores jogadores de todos os tempos."
            },
            {
              "question": "No futsal, quantos jogadores de cada time ficam em quadra?",
              "answers": [
                "5 jogadores",
                "6 jogadores",
                "7 jogadores",
                "11 jogadores"
              ],
              "correct": 0,
              "why": "O futsal é jogado com 5 contra 5 em quadra menor."
            },
            {
              "question": "Em qual esporte se usa uma raquete para rebater uma bolinha sobre uma rede, em quadra?",
              "answers": [
                "Golfe",
                "Beisebol",
                "Hóquei",
                "Tênis"
              ],
              "correct": 3,
              "why": "No tênis, a bola precisa passar por cima da rede e cair na quadra adversária."
            },
            {
              "question": "Qual esporte é praticado em cima de uma prancha, deslizando nas ondas do mar?",
              "answers": [
                "Skate",
                "Surfe",
                "Esqui aquático",
                "Remo"
              ],
              "correct": 1,
              "why": "No surfe, o atleta fica em pé na prancha e desliza sobre a onda."
            },
            {
              "question": "O judô é uma arte marcial praticada sobre o quê?",
              "answers": [
                "Uma piscina",
                "Uma pista de gelo",
                "Um tatame",
                "Um ringue de boxe"
              ],
              "correct": 2,
              "why": "No judô, as lutas acontecem sobre o tatame, com muita técnica e respeito."
            },
            {
              "question": "Quantos jogadores de cada time ficam em quadra no handebol?",
              "answers": [
                "5 jogadores",
                "6 jogadores",
                "9 jogadores",
                "7 jogadores"
              ],
              "correct": 3,
              "why": "No handebol são 7 contra 7, contando o goleiro."
            },
            {
              "question": "Qual destes é um esporte praticado na água, nadando de um lado ao outro da piscina?",
              "answers": [
                "Ciclismo",
                "Natação",
                "Atletismo",
                "Ginástica"
              ],
              "correct": 1,
              "why": "A piscina olímpica de natação tem 50 metros de comprimento."
            },
            {
              "question": "No xadrez, quantas casas tem o tabuleiro?",
              "answers": [
                "100 casas",
                "36 casas",
                "64 casas",
                "49 casas"
              ],
              "correct": 2,
              "why": "O tabuleiro de xadrez tem 8 por 8, totalizando 64 casas."
            },
            {
              "question": "Qual esporte usa uma bicicleta e pode ter provas de estrada bem longas?",
              "answers": [
                "Ciclismo",
                "Remo",
                "Motocross",
                "Patinação"
              ],
              "correct": 0,
              "why": "No ciclismo de estrada, os atletas pedalam por muitos quilômetros."
            },
            {
              "question": "A ginástica artística tem aparelhos como barras, argolas e...",
              "answers": [
                "Cesta de basquete",
                "Trave de equilíbrio",
                "Rede de vôlei",
                "Prancha de surfe"
              ],
              "correct": 1,
              "why": "Na ginástica, os atletas fazem acrobacias em aparelhos como a trave e as argolas."
            },
            {
              "question": "De quantos em quantos anos acontece a Copa do Mundo de futebol?",
              "answers": [
                "De 2 em 2 anos",
                "Todo ano",
                "De 10 em 10 anos",
                "De 4 em 4 anos"
              ],
              "correct": 3,
              "why": "A Copa do Mundo de futebol acontece a cada 4 anos."
            },
            {
              "question": "Qual esporte é jogado na areia com raquetes e uma bolinha, parecido com tênis?",
              "answers": [
                "Beach tennis",
                "Vôlei de praia",
                "Tênis de mesa",
                "Futebol de areia"
              ],
              "correct": 0,
              "why": "O beach tennis mistura elementos do tênis e é jogado na areia."
            },
            {
              "question": "No golfe, qual é o objetivo principal?",
              "answers": [
                "Acertar a bola no gol adversário",
                "Derrubar todos os pinos",
                "Colocar a bola no buraco com o menor número de tacadas",
                "Passar a bola por cima da rede"
              ],
              "correct": 2,
              "why": "No golfe, vence quem completa o percurso com menos tacadas."
            }
          ]
        },
        "kids-ciencia-divertida": {
          "age": "10-14",
          "name": "Ciência Divertida Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "A água é formada por quais elementos?",
              "answers": [
                "Carbono e oxigênio",
                "Hidrogênio e oxigênio",
                "Ferro e hidrogênio",
                "Oxigênio e nitrogênio apenas"
              ],
              "correct": 1,
              "why": "A fórmula da água é H2O: dois átomos de hidrogênio e um de oxigênio."
            },
            {
              "question": "Quando a água congela, ela vira...",
              "answers": [
                "Vapor de água",
                "Neve bem fria",
                "Gelo",
                "Vidro"
              ],
              "correct": 2,
              "why": "Ao congelar, a água passa do estado líquido para o sólido."
            },
            {
              "question": "Um ímã atrai principalmente objetos feitos de quê?",
              "answers": [
                "Ferro",
                "Madeira",
                "Plástico",
                "Papel"
              ],
              "correct": 0,
              "why": "Ímãs atraem materiais magnéticos, como o ferro."
            },
            {
              "question": "O que faz o coração dentro do nosso corpo?",
              "answers": [
                "Produz pensamentos",
                "Digere a comida",
                "Guarda o ar que respiramos",
                "Bombeia o sangue"
              ],
              "correct": 3,
              "why": "O coração funciona como uma bomba que empurra o sangue pelas veias e artérias."
            },
            {
              "question": "Qual instrumento serve para medir a temperatura?",
              "answers": [
                "Régua comprida",
                "Balança de pesar",
                "Termômetro",
                "Relógio de parede"
              ],
              "correct": 2,
              "why": "O termômetro mede a temperatura do corpo, do ar e de líquidos."
            },
            {
              "question": "Para enxergar coisas bem pequenas, como bactérias, usamos o...",
              "answers": [
                "Microscópio",
                "Telescópio espacial",
                "Binóculo",
                "Espelho"
              ],
              "correct": 0,
              "why": "O microscópio amplia imagens de seres e objetos minúsculos."
            },
            {
              "question": "Por que uma maçã solta no ar cai no chão?",
              "answers": [
                "Por causa do vento",
                "Porque a maçã quer cair",
                "Por causa do magnetismo da Lua",
                "Por causa da gravidade"
              ],
              "correct": 3,
              "why": "A gravidade da Terra puxa os objetos para o centro do planeta."
            },
            {
              "question": "O que acontece quando misturamos óleo e água?",
              "answers": [
                "Viram um líquido roxo",
                "O óleo fica por cima",
                "O óleo some",
                "A água vira gelo"
              ],
              "correct": 1,
              "why": "Óleo e água não se misturam; o óleo é mais leve e flutua."
            },
            {
              "question": "O arco-íris aparece quando a luz do Sol passa por quê?",
              "answers": [
                "Gotinhas de água",
                "Fumaça de fogueira",
                "Vidro de janela",
                "Nuvens pretas"
              ],
              "correct": 0,
              "why": "As gotas de chuva separam a luz do Sol nas cores do arco-íris."
            },
            {
              "question": "Para que servem as vacinas?",
              "answers": [
                "Para deixar o cabelo crescer",
                "Para curar ossos quebrados na hora",
                "Para dar força aos músculos",
                "Protege contra doenças"
              ],
              "correct": 3,
              "why": "A vacina ensina o corpo a se defender de vírus e bactérias."
            },
            {
              "question": "Qual é a função dos ossos no corpo humano?",
              "answers": [
                "Guardar a comida do corpo",
                "Sustentar e proteger o corpo",
                "Guardar comida para depois",
                "Fazer o coração bater sempre"
              ],
              "correct": 1,
              "why": "O esqueleto sustenta o corpo e protege órgãos como o cérebro e o coração."
            },
            {
              "question": "O que é um fóssil?",
              "answers": [
                "Uma pedra preciosa bem rara",
                "Um osso de animal de hoje",
                "Restos de seres vivos antigos",
                "Um cristal brilhante de caverna"
              ],
              "correct": 2,
              "why": "Fósseis ajudam os cientistas a conhecer animais e plantas do passado, como dinossauros."
            },
            {
              "question": "Painéis solares transformam a luz do Sol em quê?",
              "answers": [
                "Água potável",
                "Combustível líquido",
                "Vento",
                "Energia elétrica"
              ],
              "correct": 3,
              "why": "Os painéis solares geram eletricidade a partir da luz do Sol."
            },
            {
              "question": "As turbinas eólicas geram energia a partir de quê?",
              "answers": [
                "Das ondas do mar apenas",
                "Do vento",
                "Do calor da Terra",
                "Da chuva"
              ],
              "correct": 1,
              "why": "O vento gira as pás da turbina e produz eletricidade."
            },
            {
              "question": "Por que devemos lavar as mãos com sabão?",
              "answers": [
                "Para deixar as mãos cheirosas apenas",
                "Para as unhas crescerem",
                "Eliminar germes e bactérias",
                "Para esquentar as mãos"
              ],
              "correct": 2,
              "why": "Lavar as mãos remove vírus e bactérias invisíveis a olho nu."
            },
            {
              "question": "Qual destes materiais pode ser reciclado?",
              "answers": [
                "Garrafa de vidro",
                "Fralda descartável usada",
                "Papel higiênico usado",
                "Espelho quebrado"
              ],
              "correct": 0,
              "why": "Vidro, papel, metal e muitos plásticos podem ser reciclados."
            },
            {
              "question": "O som é produzido por quê?",
              "answers": [
                "Luz colorida",
                "Vibrações",
                "Calor do Sol",
                "Magnetismo"
              ],
              "correct": 1,
              "why": "Quando algo vibra, empurra o ar ou a água ao redor e produz as ondas do som."
            },
            {
              "question": "Se colocarmos açúcar na água e mexermos bem, o açúcar...",
              "answers": [
                "Flutua para sempre na água",
                "Vira gelo",
                "Some e vira ar",
                "Dissolve-se na água"
              ],
              "correct": 3,
              "why": "O açúcar se dissolve e se espalha pela água."
            },
            {
              "question": "Um vulcão em erupção libera principalmente o quê?",
              "answers": [
                "Lava e cinzas",
                "Água do mar",
                "Neve",
                "Areia da praia"
              ],
              "correct": 0,
              "why": "A lava é rocha derretida que sai de dentro da Terra."
            },
            {
              "question": "Qual parte do corpo comanda os pensamentos, a memória e os movimentos?",
              "answers": [
                "Estômago",
                "Pulmão",
                "Cérebro",
                "Fígado"
              ],
              "correct": 2,
              "why": "O cérebro é o centro de comando do corpo humano."
            }
          ]
        },
        "kids-filmes-desenhos-games": {
          "age": "10-14",
          "name": "Filmes, Desenhos e Games Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "No filme 'Toy Story', qual é o nome do boneco caubói?",
              "answers": [
                "Buzz",
                "Woody",
                "Rex",
                "Slinky"
              ],
              "correct": 1,
              "why": "Woody é o caubói de brinquedo e melhor amigo do Andy."
            },
            {
              "question": "Em 'Procurando Nemo', que tipo de peixe é o Nemo?",
              "answers": [
                "Tubarão",
                "Golfinho",
                "Peixe-palhaço",
                "Peixe-espada"
              ],
              "correct": 2,
              "why": "Nemo é um peixinho-palhaço laranja com listras brancas."
            },
            {
              "question": "Qual é o nome do leãozinho protagonista de 'O Rei Leão'?",
              "answers": [
                "Simba",
                "Mufasa",
                "Scar",
                "Timão"
              ],
              "correct": 0,
              "why": "Simba é o filhote que cresce e se torna o rei da savana."
            },
            {
              "question": "Em 'Frozen', qual personagem tem poderes de gelo e neve?",
              "answers": [
                "Anna",
                "Olaf",
                "Kristoff",
                "Elsa"
              ],
              "correct": 3,
              "why": "Elsa cria gelo e neve com as mãos; Olaf é o boneco de neve falante."
            },
            {
              "question": "Qual é o nome do ogro verde que vive num pântano e tem um burro falante como amigo?",
              "answers": [
                "Hulk",
                "Grinch",
                "Shrek",
                "Yoda"
              ],
              "correct": 2,
              "why": "Shrek é o ogro que vira herói para salvar a princesa Fiona."
            },
            {
              "question": "Qual encanador de bigode e boné vermelho é o herói de muitos jogos da Nintendo?",
              "answers": [
                "Mario",
                "Luigi",
                "Link",
                "Donkey Kong"
              ],
              "correct": 0,
              "why": "Mario é o encanador que pula em plataformas para salvar o Reino Cogumelo."
            },
            {
              "question": "Qual ouriço azul dos games é famoso por correr muito rápido?",
              "answers": [
                "Tails",
                "Knuckles",
                "Shadow",
                "Sonic"
              ],
              "correct": 3,
              "why": "Sonic corre em velocidade altíssima coletando anéis dourados."
            },
            {
              "question": "Qual Pokémon amarelo solta choques elétricos pelas bochechas?",
              "answers": [
                "Charmander",
                "Pikachu",
                "Bulbasaur",
                "Squirtle"
              ],
              "correct": 1,
              "why": "Pikachu é um Pokémon do tipo elétrico, parceiro do Ash."
            },
            {
              "question": "Em qual jogo os jogadores constroem casas e mundos usando blocos?",
              "answers": [
                "Minecraft",
                "Tetris",
                "Pac-Man",
                "FIFA"
              ],
              "correct": 0,
              "why": "No Minecraft, quase tudo é feito de blocos que você pode minerar e montar."
            },
            {
              "question": "Qual herói usa uma roupa de morcego e protege a cidade de Gotham?",
              "answers": [
                "Homem-Aranha",
                "Superman",
                "Flash",
                "Batman"
              ],
              "correct": 3,
              "why": "Batman usa tecnologia e inteligência para combater o crime em Gotham."
            },
            {
              "question": "Qual herói foi picado por uma aranha e ganhou a habilidade de escalar paredes?",
              "answers": [
                "Homem de Ferro",
                "Homem-Aranha",
                "Capitão América",
                "Thor"
              ],
              "correct": 1,
              "why": "Peter Parker virou o Homem-Aranha depois da picada de uma aranha especial."
            },
            {
              "question": "Na Turma da Mônica, qual personagem tem medo de água e foge do banho?",
              "answers": [
                "Cebolinha",
                "Chico Bento",
                "Cascão",
                "Franjinha"
              ],
              "correct": 2,
              "why": "O Cascão faz de tudo para não tomar banho."
            },
            {
              "question": "Qual personagem da Turma da Mônica troca a letra R pela letra L ao falar?",
              "answers": [
                "Magali",
                "Mônica",
                "Denise",
                "Cebolinha"
              ],
              "correct": 3,
              "why": "O Cebolinha fala 'tlês' em vez de 'três', por exemplo."
            },
            {
              "question": "Qual personagem da Turma da Mônica adora comer melancia?",
              "answers": [
                "Mônica",
                "Magali",
                "Marina",
                "Dorinha"
              ],
              "correct": 1,
              "why": "A Magali é famosa pelo apetite enorme, principalmente por melancia."
            },
            {
              "question": "No Sítio do Picapau Amarelo, qual boneca de pano fala e apronta muitas travessuras?",
              "answers": [
                "Narizinho",
                "Dona Benta",
                "Emília",
                "Cuca"
              ],
              "correct": 2,
              "why": "A Emília é a boneca de pano feita pela Tia Nastácia."
            },
            {
              "question": "Em 'Moana', a protagonista viaja pelo oceano para salvar sua ilha. Qual semideus a acompanha na aventura?",
              "answers": [
                "Maui",
                "Um dragão",
                "Um robô",
                "Um pirata fantasma"
              ],
              "correct": 0,
              "why": "Maui é o semideus que ajuda Moana a devolver o coração de Te Fiti."
            },
            {
              "question": "Qual princesa perde um sapatinho de cristal no baile?",
              "answers": [
                "Branca de Neve",
                "Cinderela",
                "Aurora",
                "Rapunzel"
              ],
              "correct": 1,
              "why": "A Cinderela foge à meia-noite e deixa um sapatinho de cristal para trás."
            },
            {
              "question": "Em Mario Kart, o que os jogadores pegam nas caixas para atrapalhar os rivais?",
              "answers": [
                "Moedas douradas brilhantes",
                "Estrelas de velocidade",
                "Cogumelos de crescimento",
                "Casca de banana"
              ],
              "correct": 3,
              "why": "A casca de banana faz o kart do rival escorregar e rodar na pista."
            },
            {
              "question": "Qual herói de capa vermelha voa e tem força sobre-humana, vindo do planeta Krypton?",
              "answers": [
                "Superman",
                "Batman",
                "Aquaman",
                "Lanterna Verde"
              ],
              "correct": 0,
              "why": "O Superman nasceu em Krypton e foi criado na Terra como Clark Kent."
            },
            {
              "question": "No jogo do Mario, o que ele coleta para ganhar uma vida extra?",
              "answers": [
                "Moedas douradas",
                "Estrelas coloridas",
                "Cogumelo verde",
                "Flores de fogo"
              ],
              "correct": 2,
              "why": "O cogumelo verde é o famoso 1-UP: ele dá uma vida extra ao Mario."
            }
          ]
        },
        "kids8-bichos-brasil": {
          "age": "8-12",
          "name": "Bichos do Brasil (8 a 12 anos)",
          "questions": [
            {
              "question": "Qual é o maior roedor do mundo, que vive perto de rios e lagos no Brasil?",
              "answers": [
                "Paca",
                "Capivara",
                "Cutia",
                "Preá-do-campo"
              ],
              "correct": 1,
              "why": "A capivara é o maior roedor do mundo e adora ficar perto da água."
            },
            {
              "question": "Qual ave azul bem grande vive no Pantanal e tem um bico forte para quebrar sementes?",
              "answers": [
                "Andorinha-grande",
                "Canário-da-terra",
                "Arara-azul",
                "Pardal"
              ],
              "correct": 2,
              "why": "A arara-azul é uma das maiores araras do mundo e vive no Pantanal."
            },
            {
              "question": "Qual animal da Amazônia é um golfinho de rio que pode ficar rosado?",
              "answers": [
                "Boto-cor-de-rosa",
                "Tubarão",
                "Peixe-boi-marinho",
                "Jacaré"
              ],
              "correct": 0,
              "why": "O boto-cor-de-rosa vive nos rios da Amazônia e pode ter a pele rosada."
            },
            {
              "question": "Qual macaquinho dourado, com uma juba ao redor da cabeça, vive na Mata Atlântica?",
              "answers": [
                "Sagui",
                "Bugio",
                "Macaco-prego-preto",
                "Mico-leão-dourado"
              ],
              "correct": 3,
              "why": "O mico-leão-dourado tem pelos dourados e está ameaçado de extinção."
            },
            {
              "question": "Qual animal de focinho comprido usa a língua gigante para comer formigas e cupins?",
              "answers": [
                "Anta-brasileira",
                "Tamanduá-bandeira",
                "Tatu",
                "Quati-de-cauda-anelada"
              ],
              "correct": 1,
              "why": "O tamanduá-bandeira não tem dentes e usa a língua comprida para pegar insetos."
            },
            {
              "question": "Qual animal parecido com uma tartaruga vive em terra firme e anda bem devagar?",
              "answers": [
                "Tartaruga-marinha",
                "Jacaré",
                "Jabuti",
                "Lagarto"
              ],
              "correct": 2,
              "why": "O jabuti vive em terra; a tartaruga-marinha vive no mar."
            },
            {
              "question": "Qual réptil grande, parente do crocodilo, vive nos rios e no Pantanal?",
              "answers": [
                "Jacaré",
                "Iguana",
                "Camaleão",
                "Jabuti"
              ],
              "correct": 0,
              "why": "O jacaré passa muito tempo na água esperando suas presas."
            },
            {
              "question": "Qual é o maior mamífero terrestre do Brasil, que tem uma trombinha curta?",
              "answers": [
                "Capivara",
                "Veado",
                "Queixada",
                "Anta"
              ],
              "correct": 3,
              "why": "A anta é o maior mamífero terrestre brasileiro e ajuda a espalhar sementes na floresta."
            },
            {
              "question": "Qual animal do Cerrado tem pernas bem longas e parece um cachorro grande avermelhado?",
              "answers": [
                "Raposa",
                "Lobo-guará",
                "Cachorro-do-mato",
                "Onça-pintada"
              ],
              "correct": 1,
              "why": "As pernas longas do lobo-guará ajudam a enxergar por cima do capim alto do Cerrado."
            },
            {
              "question": "Qual animal parecido com uma lontra grande vive em grupos nos rios da Amazônia e do Pantanal?",
              "answers": [
                "Capivara",
                "Boto",
                "Ariranha",
                "Quati"
              ],
              "correct": 2,
              "why": "A ariranha é uma excelente nadadora e vive em família."
            },
            {
              "question": "Qual mamífero grandão e calmo vive nos rios da Amazônia e come plantas aquáticas?",
              "answers": [
                "Peixe-boi-da-amazônia",
                "Boto",
                "Jacaré",
                "Piranha"
              ],
              "correct": 0,
              "why": "Apesar do nome, o peixe-boi é um mamífero e só come plantas."
            },
            {
              "question": "Qual cobra gigante das águas da Amazônia pode passar de 5 metros?",
              "answers": [
                "Jararaca",
                "Coral",
                "Jiboia",
                "Sucuri"
              ],
              "correct": 3,
              "why": "A sucuri é uma das maiores cobras do mundo e vive perto da água."
            },
            {
              "question": "Qual passarinho bem pequeno consegue voar parado no ar e até de ré?",
              "answers": [
                "Andorinha-do-campo",
                "Beija-flor",
                "Bem-te-vi",
                "Sabiá"
              ],
              "correct": 1,
              "why": "O beija-flor bate as asas tão rápido que consegue ficar parado no ar."
            },
            {
              "question": "Qual ave grande do Cerrado não voa, mas corre muito rápido?",
              "answers": [
                "Arara",
                "Tucano",
                "Ema",
                "Gavião"
              ],
              "correct": 2,
              "why": "A ema é a maior ave do Brasil e usa as pernas fortes para correr."
            },
            {
              "question": "Qual peixinho dos rios brasileiros é famoso pelos dentes afiados?",
              "answers": [
                "Piranha",
                "Lambari",
                "Bagre",
                "Tucunaré"
              ],
              "correct": 0,
              "why": "As piranhas têm dentes triangulares e bem afiados."
            },
            {
              "question": "Qual animalzinho se enrola todinho como uma bola para se proteger?",
              "answers": [
                "Tatu-galinha",
                "Tamanduá",
                "Ouriço",
                "Tatu-bola"
              ],
              "correct": 3,
              "why": "O tatu-bola se fecha em forma de bola, com a carapaça dura por fora."
            },
            {
              "question": "Qual animal de focinho comprido e rabo listrado vive em grupos e adora procurar comida?",
              "answers": [
                "Guaxinim",
                "Quati",
                "Sagui",
                "Preguiça"
              ],
              "correct": 1,
              "why": "O quati usa o focinho comprido para fuçar o chão atrás de comida."
            },
            {
              "question": "Qual caranguejo mora em tocas na lama do manguezal e é catado para comer?",
              "answers": [
                "Siri-azul",
                "Lagosta-vermelha",
                "Caranguejo-uçá",
                "Camarão"
              ],
              "correct": 2,
              "why": "O caranguejo-uçá vive nas tocas de lama do manguezal."
            },
            {
              "question": "Qual macaquinho pequeno, com tufos de pelo branco nas orelhas, é muito comum nas árvores do Brasil?",
              "answers": [
                "Sagui",
                "Mico-leão-dourado",
                "Bugio",
                "Muriqui"
              ],
              "correct": 0,
              "why": "O sagui é pequenino e vive em grupos nas copas das árvores."
            },
            {
              "question": "Qual ave de bico enorme e colorido come frutas nas florestas brasileiras?",
              "answers": [
                "Ema",
                "Pinguim",
                "Coruja",
                "Tucano"
              ],
              "correct": 3,
              "why": "O bico do tucano é grande, mas bem leve, e ajuda a pegar frutas nos galhos."
            }
          ]
        },
        "kids8-matematica-divertida": {
          "age": "8-12",
          "name": "Matemática Divertida (8 a 12 anos)",
          "questions": [
            {
              "question": "Quanto é 7 + 8?",
              "answers": [
                "13",
                "15",
                "14",
                "16"
              ],
              "correct": 1,
              "why": "7 + 8 = 15. Você pode contar 7 e depois mais 8."
            },
            {
              "question": "Quanto é 15 − 6?",
              "answers": [
                "8",
                "10",
                "9",
                "11"
              ],
              "correct": 2,
              "why": "15 − 6 = 9."
            },
            {
              "question": "Quanto é 4 × 3?",
              "answers": [
                "12",
                "7",
                "14",
                "16"
              ],
              "correct": 0,
              "why": "4 × 3 é o mesmo que 4 + 4 + 4, que dá 12."
            },
            {
              "question": "Qual é a metade de 20?",
              "answers": [
                "5",
                "15",
                "40",
                "10"
              ],
              "correct": 3,
              "why": "Metade é dividir em duas partes iguais: 20 ÷ 2 = 10."
            },
            {
              "question": "Qual é o dobro de 9?",
              "answers": [
                "16",
                "18",
                "19",
                "27"
              ],
              "correct": 1,
              "why": "Dobro é somar o número com ele mesmo: 9 + 9 = 18."
            },
            {
              "question": "Quanto é 100 − 40?",
              "answers": [
                "40",
                "50",
                "60",
                "70"
              ],
              "correct": 2,
              "why": "100 − 40 = 60."
            },
            {
              "question": "Uma dúzia tem quantos ovos?",
              "answers": [
                "12 ovos",
                "10 ovos",
                "6 ovos",
                "20 ovos"
              ],
              "correct": 0,
              "why": "Uma dúzia significa 12 unidades."
            },
            {
              "question": "Quantos lados tem um triângulo?",
              "answers": [
                "4 lados",
                "5 lados",
                "6 lados",
                "3 lados"
              ],
              "correct": 3,
              "why": "O triângulo tem 3 lados e 3 cantinhos, chamados vértices."
            },
            {
              "question": "Quantos minutos tem 1 hora?",
              "answers": [
                "30 minutos",
                "60 minutos",
                "100 minutos",
                "90 minutos"
              ],
              "correct": 1,
              "why": "1 hora tem 60 minutos."
            },
            {
              "question": "Quantos dias tem uma semana?",
              "answers": [
                "5 dias",
                "6 dias",
                "7 dias",
                "10 dias"
              ],
              "correct": 2,
              "why": "A semana tem 7 dias, de domingo a sábado."
            },
            {
              "question": "Quantos centímetros tem 1 metro?",
              "answers": [
                "100 centímetros",
                "10 centímetros",
                "50 centímetros",
                "1000 centímetros"
              ],
              "correct": 0,
              "why": "1 metro é igual a 100 centímetros."
            },
            {
              "question": "Quanto é 25 + 25?",
              "answers": [
                "45",
                "55",
                "40",
                "50"
              ],
              "correct": 3,
              "why": "25 + 25 = 50, que é metade de 100."
            },
            {
              "question": "Quanto é 9 × 10?",
              "answers": [
                "19",
                "90",
                "99",
                "80"
              ],
              "correct": 1,
              "why": "9 × 10 são 9 dezenas, ou seja, 90."
            },
            {
              "question": "Se você repartir 12 balas igualmente entre 3 amigos, quantas cada um recebe?",
              "answers": [
                "3 balas",
                "6 balas",
                "4 balas",
                "2 balas"
              ],
              "correct": 2,
              "why": "12 ÷ 3 = 4 balas para cada amigo."
            },
            {
              "question": "Qual destes números é par?",
              "answers": [
                "14",
                "7",
                "9",
                "11"
              ],
              "correct": 0,
              "why": "Números pares terminam em 0, 2, 4, 6 ou 8. O 14 termina em 4."
            },
            {
              "question": "Qual número é maior: 89 ou 98?",
              "answers": [
                "89",
                "79",
                "88",
                "98"
              ],
              "correct": 3,
              "why": "98 é maior que 89, porque tem 9 dezenas e o 89 tem 8 dezenas."
            },
            {
              "question": "Se agora são 2 horas da tarde, que horas serão daqui a 3 horas?",
              "answers": [
                "4 horas da tarde",
                "5 horas da tarde",
                "6 horas da tarde",
                "3 horas da tarde"
              ],
              "correct": 1,
              "why": "2 + 3 = 5 horas da tarde."
            },
            {
              "question": "Duas moedas de 50 centavos juntas valem quanto?",
              "answers": [
                "50 centavos",
                "2 reais",
                "1 real",
                "75 centavos"
              ],
              "correct": 2,
              "why": "50 + 50 = 100 centavos, que é igual a 1 real."
            },
            {
              "question": "Como se chama a figura que tem 5 lados?",
              "answers": [
                "Pentágono",
                "Quadrado",
                "Triângulo",
                "Hexágono"
              ],
              "correct": 0,
              "why": "O pentágono tem 5 lados. O hexágono tem 6."
            },
            {
              "question": "Quanto é 6 × 6?",
              "answers": [
                "12",
                "30",
                "42",
                "36"
              ],
              "correct": 3,
              "why": "6 × 6 = 36."
            }
          ]
        },
        "kids8-historias-contos": {
          "age": "8-12",
          "name": "Histórias e Contos (8 a 12 anos)",
          "questions": [
            {
              "question": "No conto da Chapeuzinho Vermelho, quem ela encontra no caminho da casa da vovó?",
              "answers": [
                "O caçador primeiro",
                "O Lobo Mau",
                "Um dragão",
                "Um gigante"
              ],
              "correct": 1,
              "why": "O Lobo Mau conversa com a Chapeuzinho e corre para a casa da vovó."
            },
            {
              "question": "Na história dos Três Porquinhos, qual casa o lobo não conseguiu derrubar?",
              "answers": [
                "A casa de palha",
                "A casa de madeira",
                "A casa de tijolos",
                "A casa de papel"
              ],
              "correct": 2,
              "why": "A casa de tijolos era forte e o lobo não conseguiu soprar e derrubar."
            },
            {
              "question": "O que a Cinderela perde na escada do palácio à meia-noite?",
              "answers": [
                "Um sapatinho de cristal",
                "Uma coroa",
                "Uma varinha mágica",
                "Um colar"
              ],
              "correct": 0,
              "why": "O príncipe usa o sapatinho de cristal para encontrar a Cinderela."
            },
            {
              "question": "Quantos anões vivem com a Branca de Neve na floresta?",
              "answers": [
                "3 anões",
                "5 anões",
                "10 anões",
                "7 anões"
              ],
              "correct": 3,
              "why": "São sete anões, cada um com seu jeitinho: Dunga, Zangado, Feliz e outros."
            },
            {
              "question": "O que acontece com o nariz do Pinóquio quando ele conta uma mentira?",
              "answers": [
                "Ele encolhe",
                "Ele cresce",
                "Ele muda de cor",
                "Ele desaparece"
              ],
              "correct": 1,
              "why": "O nariz do boneco de madeira cresce a cada mentira que ele conta."
            },
            {
              "question": "Na história de João e Maria, de que é feita a casinha que eles encontram na floresta?",
              "answers": [
                "De pedra",
                "De gelo",
                "De doces",
                "De madeira"
              ],
              "correct": 2,
              "why": "A casa da bruxa era feita de doces para atrair as crianças."
            },
            {
              "question": "No conto do Patinho Feio, no que o patinho se transforma quando cresce?",
              "answers": [
                "Em um cisne bonito",
                "Em um pato gigante",
                "Em uma águia",
                "Em um ganso"
              ],
              "correct": 0,
              "why": "O patinho era na verdade um filhote de cisne e cresceu lindo."
            },
            {
              "question": "Qual princesa tem cabelos bem longos e fica presa numa torre alta?",
              "answers": [
                "Cinderela",
                "Branca de Neve",
                "Bela Adormecida",
                "Rapunzel"
              ],
              "correct": 3,
              "why": "Rapunzel joga suas tranças compridas pela janela da torre."
            },
            {
              "question": "Quem escreveu as histórias do Sítio do Picapau Amarelo?",
              "answers": [
                "Machado de Assis",
                "Monteiro Lobato",
                "Ziraldo",
                "Mauricio de Sousa"
              ],
              "correct": 1,
              "why": "Monteiro Lobato criou a Emília, o Visconde de Sabugosa e toda a turma do Sítio."
            },
            {
              "question": "No Sítio do Picapau Amarelo, quem é a boneca de pano falante?",
              "answers": [
                "Narizinho",
                "Dona Benta",
                "Emília",
                "Cuca"
              ],
              "correct": 2,
              "why": "A Emília é uma boneca de pano muito esperta e falante."
            },
            {
              "question": "Qual personagem do folclore brasileiro tem uma perna só e usa um gorro vermelho?",
              "answers": [
                "Saci-Pererê",
                "Curupira",
                "Boitatá",
                "Boto"
              ],
              "correct": 0,
              "why": "O Saci pula numa perna só e adora fazer travessuras."
            },
            {
              "question": "Qual guardião da floresta tem os pés virados para trás?",
              "answers": [
                "Saci",
                "Iara",
                "Mula sem Cabeça",
                "Curupira"
              ],
              "correct": 3,
              "why": "Os pés virados do Curupira confundem quem tenta seguir suas pegadas."
            },
            {
              "question": "Qual personagem do folclore é uma sereia que vive nos rios da Amazônia?",
              "answers": [
                "Cuca",
                "Iara",
                "Emília",
                "Branca de Neve"
              ],
              "correct": 1,
              "why": "A Iara é conhecida pelo canto bonito que encanta quem passa pelo rio."
            },
            {
              "question": "Na fábula da Lebre e da Tartaruga, quem vence a corrida?",
              "answers": [
                "A lebre",
                "Empata",
                "A tartaruga",
                "Ninguém termina"
              ],
              "correct": 2,
              "why": "A tartaruga vence porque não desiste e segue firme, sem parar."
            },
            {
              "question": "Na fábula da Cigarra e da Formiga, quem trabalha guardando comida para o inverno?",
              "answers": [
                "A formiga",
                "A cigarra",
                "A abelha",
                "O grilo"
              ],
              "correct": 0,
              "why": "A formiga guarda comida enquanto a cigarra só canta no verão."
            },
            {
              "question": "Para onde Peter Pan leva as crianças voando?",
              "answers": [
                "Para o País das Maravilhas",
                "Para Nárnia",
                "Para a Cidade das Esmeraldas",
                "Para a Terra do Nunca"
              ],
              "correct": 3,
              "why": "Na Terra do Nunca, Peter Pan enfrenta o Capitão Gancho."
            },
            {
              "question": "Quem a Alice segue até cair num buraco e chegar ao País das Maravilhas?",
              "answers": [
                "Um gato listrado",
                "Um coelho branco apressado",
                "Uma lagarta azul",
                "Um chapeleiro"
              ],
              "correct": 1,
              "why": "Alice segue o Coelho Branco, que está sempre com pressa."
            },
            {
              "question": "Na história da Bela Adormecida, o que faz a princesa cair num sono bem longo?",
              "answers": [
                "Comer uma maçã",
                "Beber uma poção",
                "Furar o dedo numa roca de fiar",
                "Olhar para o espelho"
              ],
              "correct": 2,
              "why": "A maldição dizia que ela furaria o dedo e dormiria por muito tempo."
            },
            {
              "question": "Qual bruxa do Sítio do Picapau Amarelo tem cara de jacaré?",
              "answers": [
                "Cuca",
                "Emília",
                "Dona Benta",
                "Narizinho"
              ],
              "correct": 0,
              "why": "A Cuca é uma bruxa com cara de jacaré que mora numa caverna."
            },
            {
              "question": "No conto de João, o que nasce dos feijões mágicos?",
              "answers": [
                "Uma árvore cheia de ouro",
                "Uma escada de cristal",
                "Um castelo de gelo",
                "Um pé de feijão gigante"
              ],
              "correct": 3,
              "why": "O pé de feijão cresce até as nuvens, onde mora um gigante."
            }
          ]
        },
        "kids8-corpo-humano": {
          "age": "8-12",
          "name": "Corpo Humano (8 a 12 anos)",
          "questions": [
            {
              "question": "Qual órgão bombeia o sangue para todo o corpo?",
              "answers": [
                "O pulmão",
                "O coração",
                "O estômago",
                "O fígado"
              ],
              "correct": 1,
              "why": "O coração funciona como uma bomba que empurra o sangue pelo corpo."
            },
            {
              "question": "Qual órgão usamos para pensar, lembrar e aprender?",
              "answers": [
                "O coração",
                "O pulmão",
                "O cérebro",
                "O rim"
              ],
              "correct": 2,
              "why": "O cérebro comanda o corpo e guarda nossas memórias."
            },
            {
              "question": "Quais órgãos enchem de ar quando respiramos?",
              "answers": [
                "Os pulmões",
                "Os rins",
                "Os ossos",
                "Os músculos"
              ],
              "correct": 0,
              "why": "Os pulmões pegam o oxigênio do ar que respiramos."
            },
            {
              "question": "Como se chama o conjunto de todos os ossos do corpo?",
              "answers": [
                "Músculos do corpo",
                "Nervos",
                "Veias",
                "Esqueleto"
              ],
              "correct": 3,
              "why": "O esqueleto sustenta o corpo e protege órgãos importantes."
            },
            {
              "question": "O que devemos fazer para manter os dentes fortes e sem cáries?",
              "answers": [
                "Comer muito doce todos os dias",
                "Escovar os dentes todo dia",
                "Nunca ir ao dentista",
                "Beber só refrigerante"
              ],
              "correct": 1,
              "why": "Escovar os dentes e usar fio dental evita cáries e mau hálito."
            },
            {
              "question": "Com qual parte do corpo enxergamos?",
              "answers": [
                "Com os ouvidos",
                "Com o nariz",
                "Com os olhos",
                "Com a língua"
              ],
              "correct": 2,
              "why": "Os olhos captam a luz e o cérebro forma as imagens."
            },
            {
              "question": "Com qual parte do corpo ouvimos os sons?",
              "answers": [
                "Com os ouvidos",
                "Com os olhos",
                "Com as duas mãos",
                "Com os pés"
              ],
              "correct": 0,
              "why": "Os ouvidos captam os sons e mandam o sinal para o cérebro."
            },
            {
              "question": "Com qual parte do corpo sentimos os cheiros?",
              "answers": [
                "Com a língua",
                "Com os olhos",
                "Com as orelhas",
                "Com o nariz"
              ],
              "correct": 3,
              "why": "O nariz sente os cheiros do ar que respiramos."
            },
            {
              "question": "Com qual parte do corpo sentimos o gosto dos alimentos?",
              "answers": [
                "Com o nariz",
                "Com a língua",
                "Com os dentes",
                "Com os lábios"
              ],
              "correct": 1,
              "why": "A língua sente sabores como doce, salgado, azedo e amargo."
            },
            {
              "question": "Qual é a cor do sangue humano?",
              "answers": [
                "Azul",
                "Verde",
                "Vermelho",
                "Roxo escuro"
              ],
              "correct": 2,
              "why": "O sangue é vermelho por causa de uma substância chamada hemoglobina."
            },
            {
              "question": "O que os músculos fazem no nosso corpo?",
              "answers": [
                "Ajudam a gente a se mover",
                "Produzem o ar que respiramos",
                "Guardam as memórias",
                "Produzem os ossos"
              ],
              "correct": 0,
              "why": "Os músculos puxam os ossos e fazem o corpo se mexer."
            },
            {
              "question": "Para onde vai a comida depois que engolimos, para ser digerida?",
              "answers": [
                "Para os pulmões",
                "Para o coração",
                "Para o cérebro",
                "Para o estômago"
              ],
              "correct": 3,
              "why": "No estômago, a comida é misturada e começa a ser quebrada em pedacinhos."
            },
            {
              "question": "Quantos dedos temos nas duas mãos juntos?",
              "answers": [
                "8 dedos",
                "10 dedos",
                "12 dedos",
                "20 dedos"
              ],
              "correct": 1,
              "why": "Cada mão tem 5 dedos; as duas juntas têm 10."
            },
            {
              "question": "O que protege o cérebro dentro da cabeça?",
              "answers": [
                "As costelas",
                "A coluna",
                "O crânio",
                "Os músculos do pescoço"
              ],
              "correct": 2,
              "why": "O crânio é uma caixa de ossos duros que protege o cérebro como um capacete."
            },
            {
              "question": "Por que beber água todos os dias é importante?",
              "answers": [
                "Para o corpo funcionar bem todos os dias",
                "Para crescer mais rápido durante a noite",
                "Para mudar a cor dos olhos devagar",
                "Não é importante para a saúde"
              ],
              "correct": 0,
              "why": "Grande parte do nosso corpo é feita de água, e precisamos repô-la."
            },
            {
              "question": "O que acontece com o coração quando corremos ou brincamos muito?",
              "answers": [
                "Ele para de bater",
                "Ele bate mais devagar",
                "Ele muda de lugar",
                "Ele bate mais rápido"
              ],
              "correct": 3,
              "why": "Ao se exercitar, o coração acelera para mandar mais sangue aos músculos."
            },
            {
              "question": "Qual alimento ajuda a deixar os ossos fortes por ter cálcio?",
              "answers": [
                "Bala",
                "Leite",
                "Refrigerante",
                "Chiclete"
              ],
              "correct": 1,
              "why": "O leite e seus derivados têm cálcio, importante para os ossos."
            },
            {
              "question": "Como sentimos as batidas do coração no pulso?",
              "answers": [
                "Ouvindo com a barriga encostada",
                "Olhando para a palma da mão",
                "Sentindo as pulsações no pulso",
                "Não dá para sentir de jeito nenhum"
              ],
              "correct": 2,
              "why": "Cada batida do coração empurra o sangue e dá para sentir no pulso."
            },
            {
              "question": "Por que dormir bem é importante para as crianças?",
              "answers": [
                "Para crescer, aprender e ter energia",
                "Para ficar acordado a noite inteira",
                "Não faz diferença",
                "Para não precisar comer de manhã"
              ],
              "correct": 0,
              "why": "Durante o sono, o corpo cresce e o cérebro organiza o que aprendeu."
            },
            {
              "question": "Qual é o maior órgão do corpo humano, que cobre todo o corpo?",
              "answers": [
                "O coração",
                "O pulmão",
                "O fígado",
                "A pele"
              ],
              "correct": 3,
              "why": "A pele cobre todo o corpo e protege a gente do mundo lá fora."
            }
          ]
        },
        "kids8-paises-bandeiras": {
          "age": "8-12",
          "name": "Países e Bandeiras (8 a 12 anos)",
          "questions": [
            {
              "question": "Quais são as cores da bandeira do Brasil?",
              "answers": [
                "Vermelho, azul, branco e preto",
                "Verde, amarelo, azul e branco",
                "Verde, branco e vermelho",
                "Preto, vermelho e amarelo"
              ],
              "correct": 1,
              "why": "A bandeira do Brasil tem o retângulo verde, o losango amarelo e o círculo azul com estrelas."
            },
            {
              "question": "Qual país vizinho do Brasil tem bandeira azul-celeste e branca com um sol no meio?",
              "answers": [
                "Chile",
                "Peru",
                "Argentina",
                "Bolívia"
              ],
              "correct": 2,
              "why": "A bandeira da Argentina tem faixas celestes e brancas e o Sol de Maio no centro."
            },
            {
              "question": "Qual país tem uma bandeira branca com um círculo vermelho no meio?",
              "answers": [
                "Japão",
                "China",
                "Coreia do Sul",
                "Tailândia"
              ],
              "correct": 0,
              "why": "O círculo vermelho da bandeira do Japão representa o Sol."
            },
            {
              "question": "Qual país europeu tem bandeira azul, branca e vermelha em faixas verticais e capital Paris?",
              "answers": [
                "Itália",
                "Espanha",
                "Alemanha",
                "França"
              ],
              "correct": 3,
              "why": "Paris é a capital da França, famosa pela Torre Eiffel."
            },
            {
              "question": "Qual país tem bandeira verde, branca e vermelha em faixas verticais e é famoso pela pizza e pelo macarrão?",
              "answers": [
                "México",
                "Itália",
                "Portugal",
                "Grécia"
              ],
              "correct": 1,
              "why": "A Itália é o país da pizza, do macarrão e da cidade de Roma."
            },
            {
              "question": "Qual país tem uma folha de bordo vermelha no meio da bandeira?",
              "answers": [
                "Estados Unidos",
                "Irlanda",
                "Canadá",
                "Austrália"
              ],
              "correct": 2,
              "why": "A folha de bordo é o símbolo mais famoso do Canadá."
            },
            {
              "question": "Qual país tem bandeira com muitas estrelas num canto azul e listras vermelhas e brancas?",
              "answers": [
                "Estados Unidos",
                "Chile",
                "Cuba",
                "Porto Rico"
              ],
              "correct": 0,
              "why": "As estrelas da bandeira dos Estados Unidos representam os estados do país."
            },
            {
              "question": "Qual país fala português, como o Brasil, e fica na Europa?",
              "answers": [
                "Espanha",
                "França",
                "Itália",
                "Portugal"
              ],
              "correct": 3,
              "why": "O português veio de Portugal para o Brasil na época da colonização."
            },
            {
              "question": "Qual país tem bandeira vermelha e amarela e capital Madri?",
              "answers": [
                "Portugal",
                "Espanha",
                "Itália",
                "França"
              ],
              "correct": 1,
              "why": "Madri é a capital da Espanha."
            },
            {
              "question": "Qual país tem bandeira preta, vermelha e amarela em faixas horizontais?",
              "answers": [
                "Bélgica",
                "Holanda",
                "Alemanha",
                "Áustria"
              ],
              "correct": 2,
              "why": "As cores da bandeira da Alemanha são preto, vermelho e dourado."
            },
            {
              "question": "Qual país bem populoso da Ásia tem bandeira vermelha com estrelas amarelas?",
              "answers": [
                "China",
                "Japão",
                "Índia",
                "Coreia do Sul"
              ],
              "correct": 0,
              "why": "A bandeira da China é vermelha com cinco estrelas amarelas no canto."
            },
            {
              "question": "Em qual país ficam as famosas pirâmides de Gizé?",
              "answers": [
                "México",
                "Grécia",
                "Peru",
                "Egito"
              ],
              "correct": 3,
              "why": "As pirâmides do Egito foram construídas há milhares de anos."
            },
            {
              "question": "Qual país é famoso pelos cangurus e coalas?",
              "answers": [
                "Nova Zelândia",
                "Austrália",
                "Canadá",
                "África do Sul"
              ],
              "correct": 1,
              "why": "Cangurus e coalas vivem naturalmente na Austrália."
            },
            {
              "question": "Qual país vizinho dos Estados Unidos tem bandeira verde, branca e vermelha com uma águia no meio?",
              "answers": [
                "Cuba",
                "Guatemala",
                "México",
                "Panamá"
              ],
              "correct": 2,
              "why": "No centro da bandeira do México há uma águia sobre um cacto."
            },
            {
              "question": "Qual país comprido e estreito da América do Sul tem uma estrela branca na bandeira?",
              "answers": [
                "Chile",
                "Peru",
                "Equador",
                "Colômbia"
              ],
              "correct": 0,
              "why": "O Chile é um país bem comprido, entre os Andes e o oceano Pacífico."
            },
            {
              "question": "Qual é a capital do Japão?",
              "answers": [
                "Pequim",
                "Seul",
                "Bangcoc",
                "Tóquio"
              ],
              "correct": 3,
              "why": "Tóquio é a capital do Japão e uma das maiores cidades do mundo."
            },
            {
              "question": "Qual é o maior país do mundo em tamanho?",
              "answers": [
                "China",
                "Rússia",
                "Canadá",
                "Brasil"
              ],
              "correct": 1,
              "why": "A Rússia é o maior país do planeta em extensão de terra."
            },
            {
              "question": "Onde fica o Brasil?",
              "answers": [
                "América do Norte",
                "Europa",
                "América do Sul",
                "África"
              ],
              "correct": 2,
              "why": "O Brasil fica na América do Sul, a parte sul do continente americano, e é o maior país dessa parte."
            },
            {
              "question": "Qual país da América do Sul tem bandeira vermelha e branca em faixas verticais e capital Lima?",
              "answers": [
                "Peru",
                "Chile",
                "Bolívia",
                "Paraguai"
              ],
              "correct": 0,
              "why": "Lima é a capital do Peru, país de Machu Picchu."
            },
            {
              "question": "Qual país europeu é famoso pelos moinhos de vento, tulipas e bicicletas?",
              "answers": [
                "Bélgica",
                "Dinamarca",
                "Suécia",
                "Holanda"
              ],
              "correct": 3,
              "why": "A Holanda, cujo nome oficial é Países Baixos, é conhecida pelos canais, moinhos e campos de tulipas."
            }
          ]
        },
        "kids8-invencoes-descobertas": {
          "age": "8-12",
          "name": "Invenções e Descobertas (8 a 12 anos)",
          "questions": [
            {
              "question": "Quem ficou famoso por aperfeiçoar a lâmpada elétrica?",
              "answers": [
                "Albert Einstein",
                "Thomas Edison",
                "Isaac Newton",
                "Charles Darwin"
              ],
              "correct": 1,
              "why": "Edison criou uma lâmpada que durava muito tempo e podia ser usada nas casas."
            },
            {
              "question": "Qual invenção de Alexander Graham Bell permitiu conversar com pessoas de longe?",
              "answers": [
                "O rádio",
                "A televisão",
                "O telefone",
                "O telégrafo sem fio"
              ],
              "correct": 2,
              "why": "Graham Bell registrou a invenção do telefone em 1876."
            },
            {
              "question": "Qual brasileiro voou com o avião 14-Bis em Paris, em 1906?",
              "answers": [
                "Santos Dumont",
                "Oscar Niemeyer",
                "Monteiro Lobato",
                "Ayrton Senna"
              ],
              "correct": 0,
              "why": "Santos Dumont é um pioneiro da aviação e voou com o 14-Bis diante de uma multidão."
            },
            {
              "question": "Qual invenção bem antiga, redonda, ajudou a criar carros, bicicletas e carroças?",
              "answers": [
                "A lâmpada",
                "O telefone",
                "A televisão",
                "A roda"
              ],
              "correct": 3,
              "why": "A roda foi inventada há milhares de anos e mudou os transportes."
            },
            {
              "question": "Para que serve um termômetro?",
              "answers": [
                "Para medir o peso das coisas",
                "Para medir a temperatura",
                "Para medir a distância",
                "Para medir o tempo"
              ],
              "correct": 1,
              "why": "O termômetro mostra se está quente ou frio, e também mede a febre."
            },
            {
              "question": "Qual invenção ajuda a gente a ver micróbios e coisas bem pequeninas?",
              "answers": [
                "O telescópio",
                "O estetoscópio",
                "O microscópio",
                "O binóculo"
              ],
              "correct": 2,
              "why": "O microscópio amplia imagens de coisas minúsculas, como bactérias."
            },
            {
              "question": "Qual instrumento ajuda a observar planetas e estrelas de longe?",
              "answers": [
                "O telescópio",
                "O microscópio",
                "O termômetro",
                "A bússola"
              ],
              "correct": 0,
              "why": "Galileu foi um dos primeiros a usar o telescópio para estudar o céu."
            },
            {
              "question": "Qual invenção de Gutenberg ajudou a imprimir livros muito mais rápido?",
              "answers": [
                "A máquina de escrever elétrica",
                "O computador",
                "A fotocopiadora",
                "A prensa de tipos móveis"
              ],
              "correct": 3,
              "why": "Com a prensa, os livros ficaram mais baratos e mais pessoas puderam ler."
            },
            {
              "question": "Em qual país antigo o papel foi inventado?",
              "answers": [
                "No Egito",
                "Na China",
                "Na Grécia",
                "No Brasil"
              ],
              "correct": 1,
              "why": "Os chineses inventaram o papel há cerca de 2 mil anos."
            },
            {
              "question": "Para que serve uma bússola?",
              "answers": [
                "Para medir a temperatura",
                "Para ver as estrelas",
                "Mostrar norte e sul",
                "Para pesar objetos"
              ],
              "correct": 2,
              "why": "A agulha da bússola aponta para o norte e ajuda na orientação."
            },
            {
              "question": "Quem descobriu a penicilina, um remédio que combate infecções?",
              "answers": [
                "Alexander Fleming",
                "Louis Pasteur",
                "Marie Curie",
                "Charles Darwin"
              ],
              "correct": 0,
              "why": "Fleming descobriu que um fungo matava bactérias; depois, outros cientistas transformaram isso em remédio."
            },
            {
              "question": "Qual cientista estudou os micróbios e ajudou a criar vacinas e o leite pasteurizado?",
              "answers": [
                "Isaac Newton",
                "Thomas Edison",
                "Galileu Galilei",
                "Louis Pasteur"
              ],
              "correct": 3,
              "why": "O leite pasteurizado leva o nome de Pasteur, que estudou os germes."
            },
            {
              "question": "Qual invenção guarda os alimentos gelados para não estragarem rápido?",
              "answers": [
                "O fogão",
                "A geladeira",
                "O micro-ondas",
                "A torradeira"
              ],
              "correct": 1,
              "why": "A geladeira mantém os alimentos frios e frescos por mais tempo."
            },
            {
              "question": "Qual invenção permite fazer chamada de vídeo com pessoas do outro lado do mundo?",
              "answers": [
                "O rádio antigo de pilhas",
                "A carta de papel",
                "O celular com internet",
                "O telégrafo"
              ],
              "correct": 2,
              "why": "Com internet, o celular conecta pessoas por vídeo em segundos."
            },
            {
              "question": "O que os trens antigos usavam para se mover, soltando fumaça?",
              "answers": [
                "Vapor",
                "Gasolina",
                "Eletricidade solar",
                "Vento nas velas"
              ],
              "correct": 0,
              "why": "As locomotivas a vapor ferviam água para empurrar as rodas do trem."
            },
            {
              "question": "Qual invenção com duas rodas e pedais a gente usa para passear e se exercitar?",
              "answers": [
                "O patinete elétrico",
                "O skate",
                "O triciclo de bebê",
                "A bicicleta"
              ],
              "correct": 3,
              "why": "A bicicleta é movida pela força das nossas pernas nos pedais."
            },
            {
              "question": "Quem propôs que a Terra gira ao redor do Sol, mudando a ideia que todos tinham?",
              "answers": [
                "Isaac Newton",
                "Nicolau Copérnico",
                "Albert Einstein",
                "Charles Darwin"
              ],
              "correct": 1,
              "why": "Copérnico propôs que o Sol, e não a Terra, fica no centro do nosso sistema."
            },
            {
              "question": "Qual invenção tira fotos e guarda imagens para a gente rever depois?",
              "answers": [
                "O gravador de voz antigo",
                "A impressora",
                "A câmera fotográfica",
                "O projetor"
              ],
              "correct": 2,
              "why": "As primeiras câmeras eram grandes caixas; hoje cabem no celular."
            },
            {
              "question": "Para que serve o raio-X nos hospitais?",
              "answers": [
                "Ver os ossos do corpo",
                "Medir a febre do paciente",
                "Para ouvir o coração",
                "Para pesar o paciente"
              ],
              "correct": 0,
              "why": "O raio-X mostra se um osso está quebrado sem precisar abrir o corpo."
            },
            {
              "question": "Qual invenção antiga usa a sombra do Sol para marcar as horas?",
              "answers": [
                "O relógio digital",
                "A ampulheta de areia",
                "O calendário",
                "O relógio de sol"
              ],
              "correct": 3,
              "why": "O relógio de sol marca o tempo pela posição da sombra ao longo do dia."
            }
          ]
        },
        "kids-games-blocos-construcao": {
          "age": "10-14",
          "name": "Mundo dos Blocos e Construção Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "Em Minecraft, qual ferramenta é a ideal para minerar pedra e minérios?",
              "answers": [
                "Machado de madeira",
                "Picareta",
                "Pá de pedra",
                "Tesoura"
              ],
              "correct": 1,
              "why": "A picareta é a ferramenta de minerar: sem ela, muitos minérios nem caem como item."
            },
            {
              "question": "No modo Criativo de Minecraft, o que o jogador pode fazer que não consegue no modo Sobrevivência?",
              "answers": [
                "Dormir numa cama",
                "Plantar trigo",
                "Usar uma fornalha",
                "Voar e pegar blocos sem limite"
              ],
              "correct": 3,
              "why": "No Criativo há voo e blocos infinitos, perfeito para construir sem se preocupar com recursos."
            },
            {
              "question": "Qual material é usado para fazer a primeira picareta em Minecraft, logo no começo do jogo?",
              "answers": [
                "Madeira",
                "Ferro",
                "Ouro",
                "Diamante"
              ],
              "correct": 0,
              "why": "A jornada começa com madeira: tábuas e gravetos viram a primeira picareta, que libera a pedra."
            },
            {
              "question": "Em Minecraft, para que serve uma cama?",
              "answers": [
                "Guardar itens",
                "Cozinhar comida",
                "Dormir e pular a noite",
                "Encantar ferramentas"
              ],
              "correct": 2,
              "why": "Dormir na cama faz a noite passar rápido e marca o ponto onde você renasce."
            },
            {
              "question": "O que é um 'bioma' num jogo de mundo aberto como Minecraft?",
              "answers": [
                "Um tipo de ferramenta",
                "Um monstro da noite",
                "Uma região com clima e paisagem próprios, como deserto ou floresta",
                "Um feitiço de construção"
              ],
              "correct": 2,
              "why": "Biomas são as regiões do mundo: deserto, floresta, neve e oceano têm blocos, plantas e animais diferentes."
            },
            {
              "question": "Em Roblox, qual é o nome da ferramenta oficial para criar os próprios jogos?",
              "answers": [
                "Roblox Studio",
                "Roblox Paint",
                "Roblox Maker Jr.",
                "Roblox Cinema"
              ],
              "correct": 0,
              "why": "No Roblox Studio qualquer pessoa pode montar mundos e programar as regras do próprio jogo."
            },
            {
              "question": "Num jogo do tipo 'obby' no Roblox, qual é o objetivo principal?",
              "answers": [
                "Plantar uma fazenda",
                "Vender itens numa loja",
                "Decorar uma casa",
                "Superar obstáculos pulando de plataforma em plataforma"
              ],
              "correct": 3,
              "why": "Obby vem de 'obstacle course', percurso de obstáculos: pular, desviar e chegar ao fim das fases."
            },
            {
              "question": "Qual linguagem de programação é usada para dar vida aos jogos criados no Roblox Studio?",
              "answers": [
                "Python",
                "Lua",
                "HTML",
                "Java"
              ],
              "correct": 1,
              "why": "Os scripts do Roblox são escritos em Lua, uma linguagem leve e boa para começar a programar."
            },
            {
              "question": "Em Minecraft, qual bloco vermelho funciona como 'eletricidade' para ligar portas, luzes e mecanismos?",
              "answers": [
                "Redstone",
                "Obsidiana",
                "Quartzo",
                "Esmeralda"
              ],
              "correct": 0,
              "why": "A redstone conduz sinal como um fio elétrico e permite criar portas automáticas e máquinas."
            },
            {
              "question": "Qual destes jogos é famoso por construir cidades inteiras, com ruas, casas e até prefeitura?",
              "answers": [
                "Mario Kart",
                "Tetris",
                "SimCity",
                "Pac-Man"
              ],
              "correct": 2,
              "why": "Em SimCity você é o prefeito: zoneia bairros, liga água e energia e cuida do orçamento da cidade."
            },
            {
              "question": "Em The Sims, o que o modo Construção permite fazer?",
              "answers": [
                "Correr de kart",
                "Levantar paredes, colocar portas, janelas e decorar a casa",
                "Lutar contra chefões",
                "Pilotar aviões"
              ],
              "correct": 1,
              "why": "No modo Construção você projeta a casa dos Sims do terreno ao telhado, cômodo por cômodo."
            },
            {
              "question": "Em Animal Crossing: New Horizons, onde o jogador constrói e decora sua nova casa?",
              "answers": [
                "Numa estação espacial",
                "Num castelo medieval",
                "Numa cidade subterrânea",
                "Numa ilha deserta"
              ],
              "correct": 3,
              "why": "O jogo começa numa ilha deserta que você transforma aos poucos, com vizinhos animais e muita decoração."
            },
            {
              "question": "Qual é o nome do modo de Fortnite em que os jogadores criam suas próprias ilhas e minijogos?",
              "answers": [
                "Modo História",
                "Modo Corrida",
                "Modo Fazenda",
                "Modo Criativo"
              ],
              "correct": 3,
              "why": "No Modo Criativo do Fortnite dá para montar ilhas, pistas e minijogos para jogar com amigos."
            },
            {
              "question": "Em Minecraft, qual minério azul e brilhante é um dos mais desejados para fazer ferramentas fortes?",
              "answers": [
                "Carvão",
                "Diamante",
                "Cobre",
                "Sílex"
              ],
              "correct": 1,
              "why": "O diamante fica bem fundo no mundo e rende ferramentas e armaduras muito resistentes."
            },
            {
              "question": "O que significa dizer que um jogo é 'sandbox' (caixa de areia)?",
              "answers": [
                "Ele só funciona na praia",
                "Ele não tem som",
                "Ele dá liberdade para criar e explorar do seu jeito, sem um caminho único",
                "Ele dura só dez minutos"
              ],
              "correct": 2,
              "why": "Sandbox é o jogo-caixa-de-areia: você decide o que construir, explorar e inventar, sem ordem obrigatória."
            },
            {
              "question": "Em Terraria, além de explorar cavernas, o que o jogador precisa construir para os moradores da vila ficarem?",
              "answers": [
                "Casas com parede, porta, luz e móveis",
                "Um shopping",
                "Uma estação de trem",
                "Uma pista de corrida"
              ],
              "correct": 0,
              "why": "Cada morador de Terraria pede uma casinha completa para se mudar para a sua vila."
            },
            {
              "question": "Nos jogos de LEGO, o que acontece quando você quebra objetos do cenário?",
              "answers": [
                "Você perde o jogo",
                "Caem pecinhas e moedas para coletar",
                "O cenário fica preto e branco",
                "Nada acontece"
              ],
              "correct": 1,
              "why": "Quebrar o cenário nos jogos de LEGO espalha pecinhas coloridas que servem para montar e pontuar."
            },
            {
              "question": "Em Minecraft, qual é a ordem certa de força das picaretas, da mais fraca para a mais forte?",
              "answers": [
                "Ferro, madeira, pedra, diamante",
                "Diamante, ouro, pedra, madeira",
                "Pedra, madeira, diamante, ferro",
                "Madeira, pedra, ferro, diamante"
              ],
              "correct": 3,
              "why": "A progressão clássica é madeira, pedra, ferro e diamante — cada uma minera materiais melhores."
            },
            {
              "question": "Qual jogo de construção coloca você para montar parques de diversões com montanhas-russas?",
              "answers": [
                "RollerCoaster Tycoon",
                "FIFA",
                "Street Fighter",
                "Just Dance"
              ],
              "correct": 0,
              "why": "Em RollerCoaster Tycoon você desenha as montanhas-russas e administra o parque inteiro."
            },
            {
              "question": "Em Minecraft, o que um jogador faz ao 'craftar' um item?",
              "answers": [
                "Vende o item para outro jogador",
                "Apaga o item do inventário",
                "Combina materiais na grade de criação para montar um item novo",
                "Troca o item de cor"
              ],
              "correct": 2,
              "why": "Craftar é montar: juntando tábuas e gravetos na grade certa, nasce uma ferramenta, uma cama, uma tocha..."
            }
          ]
        },
        "kids-games-mascotes-classicos": {
          "age": "10-14",
          "name": "Mascotes e Aventuras Clássicas Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "Qual é o nome do irmão mais novo do Mario, que usa boné e roupa verdes?",
              "answers": [
                "Wario",
                "Luigi",
                "Toad",
                "Yoshi"
              ],
              "correct": 1,
              "why": "Luigi é o irmão mais alto e medroso do Mario e estrela seus próprios jogos de mansões assombradas."
            },
            {
              "question": "Em Sonic, o que o ouriço azul coleta correndo pelas fases e que o protege de perder uma vida ao encostar num inimigo?",
              "answers": [
                "Anéis dourados",
                "Estrelas",
                "Corações",
                "Moedas de ouro"
              ],
              "correct": 0,
              "why": "Os anéis dourados são a marca do Sonic: com pelo menos um, ele sobrevive a um golpe."
            },
            {
              "question": "Qual dinossauro verde e simpático serve de montaria para o Mario e come frutas com a língua comprida?",
              "answers": [
                "Donkey Kong",
                "Bowser",
                "Yoshi",
                "Birdo"
              ],
              "correct": 2,
              "why": "O Yoshi carrega o Mario nas costas, engole inimigos e transforma tudo em ovinhos."
            },
            {
              "question": "Na série Pokémon, qual é o objetivo de um Treinador ao sair em jornada?",
              "answers": [
                "Construir uma cidade",
                "Capturar, treinar Pokémon e vencer ginásios",
                "Virar piloto de corrida",
                "Cozinhar para restaurantes"
              ],
              "correct": 1,
              "why": "O Treinador captura Pokémon, monta seu time e desafia líderes de ginásio rumo à Liga Pokémon."
            },
            {
              "question": "Qual personagem amarelo e redondo foge de fantasmas num labirinto comendo pontinhos?",
              "answers": [
                "Kirby",
                "Q*bert",
                "Bomberman",
                "Pac-Man"
              ],
              "correct": 3,
              "why": "Pac-Man nasceu nos fliperamas em 1980 e virou um dos mascotes mais conhecidos dos games."
            },
            {
              "question": "Qual bolinha rosa da Nintendo infla como balão para voar e copia os poderes dos inimigos que engole?",
              "answers": [
                "Toadette",
                "Jigglypuff",
                "Peach",
                "Kirby"
              ],
              "correct": 3,
              "why": "Kirby engole inimigos e copia suas habilidades, como virar espadachim ou soltar fogo."
            },
            {
              "question": "Quem é o gorila grandão da Nintendo que adora bananas e já foi rival do Mario nos fliperamas?",
              "answers": [
                "King K. Rool",
                "Donkey Kong",
                "Cranky Kong",
                "Diddy Kong"
              ],
              "correct": 1,
              "why": "Donkey Kong estreou em 1981 jogando barris no Mario e depois ganhou suas próprias aventuras na selva."
            },
            {
              "question": "Em The Legend of Zelda, qual é o nome do herói de roupa verde que empunha espada e escudo?",
              "answers": [
                "Zelda",
                "Ganondorf",
                "Link",
                "Epona"
              ],
              "correct": 2,
              "why": "O herói é o Link; Zelda é a princesa que dá nome à série."
            },
            {
              "question": "Qual raposa de duas caudas é a melhor amiga e parceira de aventuras do Sonic?",
              "answers": [
                "Tails",
                "Knuckles",
                "Amy",
                "Shadow"
              ],
              "correct": 0,
              "why": "Miles 'Tails' Prower gira as duas caudas como hélice para voar ao lado do Sonic."
            },
            {
              "question": "Em Crash Bandicoot, o que o personagem coleta ao quebrar caixas pelo caminho?",
              "answers": [
                "Anéis",
                "Frutas Wumpa",
                "Moedas de chocolate",
                "Estrelas cadentes"
              ],
              "correct": 1,
              "why": "As frutas Wumpa são o lanche favorito do Crash: juntando 100, ele ganha uma vida extra."
            },
            {
              "question": "Qual é o nome da princesa do Reino Cogumelo que o Mario vive resgatando?",
              "answers": [
                "Daisy",
                "Pauline",
                "Rosalina",
                "Peach"
              ],
              "correct": 3,
              "why": "A Princesa Peach governa o Reino Cogumelo e também pilota kart e joga tênis com a turma."
            },
            {
              "question": "Qual mascote de orelhas pontudas e cauda em forma de raio representa a série Pokémon?",
              "answers": [
                "Pikachu",
                "Snorlax",
                "Charmander",
                "Eevee"
              ],
              "correct": 0,
              "why": "O Pikachu é o Pokémon elétrico mais famoso do mundo, parceiro do Ash no desenho."
            },
            {
              "question": "Em Rayman, qual é a característica mais curiosa do herói?",
              "answers": [
                "Ele tem asas de morcego",
                "Ele é feito de blocos",
                "Ele não tem braços nem pernas ligando as mãos e os pés ao corpo",
                "Ele usa um capacete de astronauta"
              ],
              "correct": 2,
              "why": "As mãos e os pés do Rayman flutuam soltos, sem braços nem pernas — e ele soca de longe!"
            },
            {
              "question": "Qual porco-espinho... ops, qual equidna vermelho guarda a Esmeralda Mestra na ilha flutuante dos jogos do Sonic?",
              "answers": [
                "Shadow",
                "Knuckles",
                "Vector",
                "Espio"
              ],
              "correct": 1,
              "why": "Knuckles é o guardião da Esmeralda Mestra e escala paredes com as garras das luvas."
            },
            {
              "question": "Em Mega Man, o que o herói robô ganha ao derrotar cada chefe robô?",
              "answers": [
                "Uma nova casa",
                "Um carro voador",
                "Um chapéu novo",
                "A arma especial daquele chefe"
              ],
              "correct": 3,
              "why": "Mega Man copia a arma de cada chefe vencido, e cada arma é forte contra outro chefe."
            },
            {
              "question": "Qual é o nome do encanador rival e ganancioso do Mario, de roupa amarela e bigode em zigue-zague?",
              "answers": [
                "Wario",
                "Bowser Jr.",
                "Toadsworth",
                "Waluigi"
              ],
              "correct": 0,
              "why": "O Wario é o rival comilão e interesseiro do Mario, estrela de jogos de minijogos malucos."
            },
            {
              "question": "Na série Spyro, qual é a espécie do herói roxo que cospe fogo e plana com as asinhas?",
              "answers": [
                "Um cavalo",
                "Um dinossauro",
                "Um dragão",
                "Um morcego"
              ],
              "correct": 2,
              "why": "Spyro é um dragãozinho roxo que resgata os outros dragões e coleta gemas brilhantes."
            },
            {
              "question": "Qual personagem da Nintendo usa um aspirador especial para capturar fantasmas numa mansão?",
              "answers": [
                "Mario",
                "Professor E. Gadd",
                "Luigi",
                "Toad"
              ],
              "correct": 2,
              "why": "Nos jogos Luigi's Mansion, o Luigi caça fantasmas com o aspirador Poltergust, morrendo de medo."
            },
            {
              "question": "Em Pac-Man, o que acontece quando ele come um pontinho grande e brilhante nos cantos do labirinto?",
              "answers": [
                "Os fantasmas ficam azuis e podem ser comidos por alguns segundos",
                "O labirinto muda de cor para sempre",
                "Pac-Man ganha asas",
                "O jogo termina na hora"
              ],
              "correct": 0,
              "why": "A bolinha de poder vira o jogo: por poucos segundos, é o Pac-Man quem caça os fantasmas."
            },
            {
              "question": "Qual trio de Pokémon iniciais o jogador escolhe no começo dos jogos clássicos de Kanto?",
              "answers": [
                "Pikachu, Eevee e Meowth",
                "Chikorita, Cyndaquil e Totodile",
                "Treecko, Torchic e Mudkip",
                "Bulbasaur, Charmander e Squirtle"
              ],
              "correct": 3,
              "why": "Em Kanto, a escolha clássica é entre o planta Bulbasaur, o fogo Charmander e a água Squirtle."
            }
          ]
        },
        "kids-games-online-esports": {
          "age": "10-14",
          "name": "Games Online e Esportes Eletrônicos Kids (10 a 14 anos)",
          "questions": [
            {
              "question": "O que significa a sigla 'eSports'?",
              "answers": [
                "Jogos de tabuleiro eletrônicos",
                "Um console novo",
                "Esportes eletrônicos: competições organizadas de videogame",
                "Jogos só para celular"
              ],
              "correct": 2,
              "why": "eSports são os esportes eletrônicos: campeonatos de games com times, torcida, narradores e troféus."
            },
            {
              "question": "Num jogo online, o que é o 'ping' (ou latência)?",
              "answers": [
                "O tempo que a informação leva para ir do seu aparelho até o servidor e voltar",
                "A quantidade de moedas",
                "Um tipo de mapa",
                "O nome do personagem"
              ],
              "correct": 0,
              "why": "Ping baixo significa resposta rápida; ping alto deixa o jogo 'atrasado', o famoso lag."
            },
            {
              "question": "Qual destas atitudes é a certa ao jogar online com outras pessoas?",
              "answers": [
                "Passar seu endereço para novos amigos do jogo",
                "Tratar todo mundo com respeito e não compartilhar dados pessoais",
                "Usar a senha de um amigo para entrar na conta dele",
                "Xingar quem joga mal"
              ],
              "correct": 1,
              "why": "Respeito e privacidade: nunca compartilhe endereço, escola ou senhas com pessoas que só conhece do jogo."
            },
            {
              "question": "Em Rocket League, qual é a mistura maluca que faz o sucesso do jogo?",
              "answers": [
                "Corrida com aviões",
                "Golfe com foguetes",
                "Basquete com robôs gigantes",
                "Futebol com carros"
              ],
              "correct": 3,
              "why": "Rocket League é futebol jogado com carros que pulam e voam para empurrar a bola gigante ao gol."
            },
            {
              "question": "O que é um 'servidor' num jogo online?",
              "answers": [
                "Um computador que conecta os jogadores e guarda o estado da partida",
                "O controle do videogame",
                "Um personagem que serve comida",
                "Um tipo de fase secreta"
              ],
              "correct": 0,
              "why": "O servidor é o computador central que recebe as ações de todos e mantém a partida sincronizada."
            },
            {
              "question": "Qual jogo de futebol virtual é famoso pelos campeonatos mundiais e pelos times com jogadores reais?",
              "answers": [
                "Rocket League",
                "Mario Strikers",
                "FIFA / EA Sports FC",
                "Captain Tsubasa"
              ],
              "correct": 2,
              "why": "A série FIFA, hoje EA Sports FC, recria times e craques reais e tem campeonato mundial próprio."
            },
            {
              "question": "O que faz um 'narrador' (caster) numa transmissão de eSports?",
              "answers": [
                "Conserta os computadores",
                "Conta o que está acontecendo na partida para quem assiste",
                "Joga no lugar dos competidores",
                "Vende ingressos na porta"
              ],
              "correct": 1,
              "why": "Como no futebol da TV, o narrador e o comentarista explicam as jogadas e deixam a partida emocionante."
            },
            {
              "question": "Qual é o nome da competição em que os jogadores vão sendo eliminados rodada a rodada até sobrar um campeão?",
              "answers": [
                "Amistoso",
                "Treino fechado",
                "Aquecimento",
                "Torneio eliminatório (mata-mata)"
              ],
              "correct": 3,
              "why": "No mata-mata, quem perde sai; quem vence avança até a grande final."
            },
            {
              "question": "Em Fall Guys, como os jogadores avançam nas fases malucas e coloridas?",
              "answers": [
                "Correndo, pulando e se equilibrando sem cair, até restar poucos",
                "Cozinhando pratos",
                "Decorando casas",
                "Respondendo perguntas de matemática"
              ],
              "correct": 0,
              "why": "Fall Guys é uma gincana gigante: dezenas de feijõezinhos disputam provas até sobrar o vencedor."
            },
            {
              "question": "O que é o 'chat de voz' num jogo em equipe?",
              "answers": [
                "Uma música do jogo",
                "Um robô que joga sozinho",
                "Um microfone para conversar e combinar jogadas com o time",
                "Um botão para desligar o som"
              ],
              "correct": 2,
              "why": "O chat de voz ajuda o time a se coordenar — e deve ser usado com respeito e só com quem você conhece."
            },
            {
              "question": "Qual país é famoso por lotar arenas em finais de League of Legends e ter times campeões mundiais?",
              "answers": [
                "Brasil",
                "Canadá",
                "Coreia do Sul",
                "Egito"
              ],
              "correct": 2,
              "why": "A Coreia do Sul é uma potência dos eSports, com arenas cheias e vários títulos mundiais de LoL."
            },
            {
              "question": "O que significa 'GG' no fim de uma partida online?",
              "answers": [
                "'Good game': bom jogo, um cumprimento esportivo",
                "'Ganhamos de goleada'",
                "'Game over, geral'",
                "'Guarda o gold'"
              ],
              "correct": 0,
              "why": "GG vem de 'good game' e é o aperto de mão virtual para reconhecer o bom jogo do adversário."
            },
            {
              "question": "Num campeonato de eSports, para que serve o 'técnico' (coach) de um time?",
              "answers": [
                "Para jogar no lugar de todos",
                "Para cuidar da lanchonete",
                "Para narrar a partida",
                "Para montar estratégias, estudar o adversário e treinar a equipe"
              ],
              "correct": 3,
              "why": "O coach prepara o time como no esporte tradicional: tática, treino e análise dos rivais."
            },
            {
              "question": "Qual destes é um cuidado importante antes de uma partida online importante?",
              "answers": [
                "Jogar sem dormir a noite toda",
                "Testar a conexão e deixar o aparelho carregado",
                "Desligar o roteador no meio",
                "Emprestar a conta para um desconhecido"
              ],
              "correct": 1,
              "why": "Conexão estável e bateria cheia evitam cair no meio da partida e prejudicar o time."
            },
            {
              "question": "Em Among Us, qual é a tarefa dos tripulantes da nave?",
              "answers": [
                "Consertar a nave e descobrir quem é o impostor",
                "Construir uma cidade",
                "Correr de kart no espaço",
                "Plantar flores no jardim"
              ],
              "correct": 0,
              "why": "Os tripulantes fazem tarefas e votam para expulsar o impostor escondido entre eles."
            },
            {
              "question": "O que é uma 'partida ranqueada' num jogo online?",
              "answers": [
                "Uma partida sem regras",
                "Uma partida só para assistir",
                "Uma partida que vale pontos e posição num ranking de habilidade",
                "Uma partida de treino contra o computador"
              ],
              "correct": 2,
              "why": "Na ranqueada, vencer sobe sua posição no ranking e você enfrenta jogadores de nível parecido."
            },
            {
              "question": "Qual jogo de dança usa o corpo todo e virou competição em eventos de games?",
              "answers": [
                "Guitar Hero",
                "Just Dance",
                "Tetris Effect",
                "Wii Sports"
              ],
              "correct": 1,
              "why": "Em Just Dance você imita a coreografia da tela e pontua conforme acerta os movimentos."
            },
            {
              "question": "Por que os campeonatos de eSports costumam ter regras de idade mínima para competir?",
              "answers": [
                "Para o jogo ficar mais difícil",
                "Porque crianças não gostam de games",
                "Para vender mais ingressos",
                "Para proteger os jogadores jovens e organizar categorias justas"
              ],
              "correct": 3,
              "why": "A idade mínima protege os mais novos e separa as categorias, como acontece nos esportes tradicionais."
            },
            {
              "question": "O que um jogador deve fazer se alguém no jogo online começar a ofender ou pedir informações pessoais?",
              "answers": [
                "Responder ofendendo de volta",
                "Apagar o jogo e não contar para ninguém",
                "Passar as informações para a pessoa parar",
                "Bloquear, denunciar no jogo e contar para um adulto de confiança"
              ],
              "correct": 3,
              "why": "Bloquear e denunciar dentro do jogo e avisar um adulto é o caminho certo para ficar seguro online."
            },
            {
              "question": "Qual é o nome do troféu mais famoso dos campeonatos mundiais de League of Legends, levantado pelo time campeão?",
              "answers": [
                "Taça das Casas",
                "Troféu do Invocador (Summoner's Cup)",
                "Copa do Mundo de Clubes",
                "Medalha de Ouro Olímpica"
              ],
              "correct": 1,
              "why": "A Summoner's Cup é a taça gigante que o time campeão mundial de LoL levanta no palco."
            }
          ]
        },
      };
