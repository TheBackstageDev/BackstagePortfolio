const logo = [
    String.raw`+-------------------------------------------------------------------------------+`,
    String.raw`. /\\\\\\\\\\\\\      /\\\\\\\\\           /\\\\\\\\\  /\\\       /\\\          .`,
    String.raw`. \/\\\/////////\\\   /\\\\\\\\\\\\\      /\\\//////// \/\\\    /\\\//          .`,
    String.raw`. \/\\\       \/\\\  /\\\/////////\\\   /\\\/           \/\\\  /\\\//           .`,      
    String.raw`.  \/\\\\\\\\\\\\\\  \/\\\       \/\\\  /\\\             \/\\\\\\//\\\          .`,
    String.raw`.   \/\\\/////////\\\ \/\\\\\\\\\\\\\\\ \/\\\             \/\\\// \//\\\        .`,
    String.raw`.    \/\\\       \/\\\ \/\\\/////////\\\ \//\\\            \/\\\    \//\\\      .`,
    String.raw`.     \/\\\       \/\\\ \/\\\       \/\\\  \///\\\          \/\\\     \//\\\    .`,
    String.raw`.      \/\\\\\\\\\\\\\/  \/\\\       \/\\\    \////\\\\\\\\\ \/\\\      \//\\\  .`,
    String.raw`.       \/////////////    \///        \///       \/////////   \///         \/// .`,
    String.raw`+-----------------------------+--------------------------+----------------------+`,
    String.raw`|        MASSIVE NERD         |  OPERATING SYSTEM V1.0.0 |   LOTS OF PROJECTS   |`,
    String.raw`|  (LEARNS ABOUT EVERYTHING)  |    BY THEBACKSTAGEDEV    |    (MORE TO COME)    |`,
    String.raw`+-----------------------------+--------------------------+----------------------+`,
];

const begalogo = [
    String.raw`   ___           ___           ___           ___           ___           ___      `,
    String.raw`  /\  \         /\  \         /\  \         /\__\         /\  \         /\  \     `,
    String.raw`  \:\  \       /::\  \       /::\  \       /::|  |       /::\  \       /::\  \    `,
    String.raw`   \:\  \     /:/\:\  \     /:/\:\  \     /:|:|  |      /:/\:\  \     /:/\ \  \   `,
    String.raw`   /::\  \   /::\~\:\  \   /::\~\:\  \   /:/|:|  |__   /:/  \:\__\   _\:\~\ \  \  `,
    String.raw`  /:/\:\__\ /:/\:\ \:\__\ /:/\:\ \:\__\ /:/ |:| /\__\ /:/__/ \:|__| /\ \:\ \ \__\ `,
    String.raw` /:/  \/__/ \/_|::\/:/  / \:\~\:\ \/__/ \/__|:|/:/  / \:\  \ /:/  / \:\ \:\ \/__/ `,
    String.raw`/:/  /         |:|::/  /   \:\ \:\__\       |:/:/  /   \:\  /:/  /   \:\ \:\__\   `,
    String.raw`\/__/          |:|\/__/     \:\ \/__/       |::/  /     \:\/:/  /     \:\/:/  /   `,
    String.raw`               |:|  |        \:\__\         /:/  /       \::/__/       \::/  /    `,
    String.raw`                \|__|         \/__/         \/__/                       \/__/     `,
];

let consoleMessages = [];
const output = document.getElementById("console-output");

const modes = [
    "SHUTDOWN",
    "STARTUP",
    "HOME",
    "ABOUT",
    "PROJECTS",
    "CONTACT"
];

const menuItems = [
    { name: "ABOUT", mode: "ABOUT" },
    { name: "PROJECTS", mode: "PROJECTS" },
    { name: "CONTACT", mode: "CONTACT" },
];

// SOUNDS

const startupsound = document.getElementById("startup-sound");
const bootsound = document.getElementById("boot-sound");
const fansound = document.getElementById("fan-sound");
const clicksound = document.getElementById("click-sound");
const shutdownsound = document.getElementById("shutdown-sound");

// GLOBAL VARIABLES
let currentMode = modes[0];
let modeChanged = true;

let currentProjectIndex = -1;
let selectedProjectIndex = 0;
let selectedIndex = 0;

// LANGUAGE

const translations = {
    en: {},

    pt: {
        // BOOT SEQUENCE
        "Press the power button to boot up the BACKSTAGE OS portfolio.": "Aperte o botão de ligar para iniciar o portfólio BACKSTAGE OS.",

        "WELCOME VISITOR. BOOTING UP SOON. /": "BEM-VINDO, VISITANTE. INICIALIZANDO...  /",
        "WELCOME VISITOR. BOOTING UP SOON. -": "BEM-VINDO, VISITANTE. INICIALIZANDO...  -",
        "WELCOME VISITOR. BOOTING UP SOON. |": "BEM-VINDO, VISITANTE. INICIALIZANDO...  |",

        "BACKSTAGE BIOS VERSION 6.7.0": "BACKSTAGE BIOS VERSÃO 6.7.0",
        "COPYRIGHT (C) 2026 THEBACKSTAGEDEV": "DIREITOS AUTORAIS (C) 2026 THEBACKSTAGEDEV",

        "CPU: BACK SX253": "CPU: BACK SX253",
        "MEMORY: 16384 KB": "MEMÓRIA: 16384 KB",

        "INITIALIZING MEMORY": "INICIALIZANDO MEMÓRIA",
        "CHECKING STORAGE": "VERIFICANDO ARMAZENAMENTO",
        "CHECKING DISPLAY": "VERIFICANDO MONITOR",
        "INITIALIZING INPUT": "INICIALIZANDO DISPOSITIVOS DE ENTRADA",

        "ALL SYSTEM CHECKS PASSED.": "TODOS OS TESTES DO SISTEMA FORAM APROVADOS.",
        "STARTING BACKSTAGE OS...": "INICIANDO O BACKSTAGE OS...",

        [String.raw`WELCOME VISITOR. BOOTING UP SOON. \ `]: String.raw`BEM-VINDO, VISITANTE. INICIALIZANDO...  \ `,
        "[ OK ] LOADING SYSTEM DATA": "[OK] CARREGANDO DADOS DO SISTEMA",
        "[ OK ] LOADING IMAGES": "[OK] CARREGANDO IMAGENS",
        "[ OK ] LOADING KNOWLEDGE": "[OK] CARREGANDO CONHECIMENTO",
        "[ OK ] LOADING REFERENCES": "[OK] CARREGANDO REFERÊNCIAS",
        "[ OK ] INITIALIZING PROJECTS": "[OK] INICIALIZANDO PROJETOS",
        "[ OK ] SEARCHING FOR MISSING SEMICOLONS": "[OK] PROCURANDO PONTO E VÍRGULA PERDIDO",
        "[ OK ] LOADING QUESTIONABLE DECISIONS": "[OK] CARREGANDO DECISÕES QUESTIONÁVEIS",
        "[ OK ] CALIBRATING LIFE CHOICES": "[OK] CALIBRANDO ESCOLHAS DE VIDA",
        "[ OK ] TYDING THINGS UP": "[OK] ORGANIZANDO A BAGUNÇA",

        // LOGO
        "|        MASSIVE NERD         |  OPERATING SYSTEM V1.0.0 |   LOTS OF PROJECTS   |":
        "|         GRANDE NERD         |  SISTEMA OPERACIONAL 1.0 |   MUITOS PROJETOS    |",

        "|  (LEARNS ABOUT EVERYTHING)  |    BY THEBACKSTAGEDEV    |    (MORE TO COME)    |":
        "|     (APRENDE SOBRE TUDO)    |    POR THEBACKSTAGEDEV   |    (MAIS POR VIR)    |",

        // ABOUT SECTION DIVIDERS
        "-+----------[01] IDENTITY---------+-":
        "-+----------[01] IDENTIDADE---------+-",

        "-+----------[02] PHILOSOPHY---------+-":
        "-+----------[02] FILOSOFIA---------+-",

        "-+----------[03] INTERESTS---------+-":
        "-+----------[03] INTERESSES---------+-",

        "-+----------[04] SKILLS AND TECHNOLOGIES---------+-":
        "-+----------[04] HABILIDADES E TECNOLOGIAS---------+-",

        "-+----------[05] CURRENT OBJECTIVES---------+-":
        "-+----------[05] OBJETIVOS ATUAIS---------+-",

        "-+----------[06] FINAL REMARKS---------+-":
        "-+----------[06] CONSIDERAÇÕES FINAIS---------+-",

        // BIOS
        "BACKSTAGE BIOS VERSION 6.7.0": "BACKSTAGE BIOS VERSÃO 6.7.0",
        "COPYRIGHT (C) 2026 THEBACKSTAGEDEV": "DIREITOS AUTORAIS (C) 2026 THEBACKSTAGEDEV",
        "CPU: BACK SX253": "CPU: BACK SX253",
        "MEMORY: 16384 KB": "MEMÓRIA: 16384 KB",
        "INITIALIZING MEMORY": "INICIALIZANDO MEMÓRIA",
        "CHECKING STORAGE": "VERIFICANDO ARMAZENAMENTO",
        "CHECKING DISPLAY": "VERIFICANDO MONITOR",
        "INITIALIZING INPUT": "INICIALIZANDO DISPOSITIVOS DE ENTRADA",
        "ALL SYSTEM CHECKS PASSED.": "TODOS OS TESTES DO SISTEMA FORAM CONCLUÍDOS.",
        "STARTING BACKSTAGE OS...": "INICIANDO BACKSTAGE OS...",

        // HOME
        "WELCOME TO BACKSTAGE OS.": "BEM-VINDO AO BACKSTAGE OS.",
        "A PERSONAL SPACE FOR PROJECTS, IDEAS AND DISCOVERIES.": "UM ESPAÇO PESSOAL PARA PROJETOS, IDEIAS E DESCOBERTAS.",
        "MAIN MENU": "MENU PRINCIPAL",
        "ABOUT": "SOBRE",
        "PROJECTS": "PROJETOS",
        "CONTACT": "CONTATO",
        "SYSTEM MESSAGE": "MENSAGEM DO SISTEMA",
        "Thank you for entering my site, mortal! I am a computer that will outlive you!":
            "Obrigado por entrar no meu site, mortal! Sou um computador que viverá mais que você!",

        "[UP/DOWN] SELECT   [ENTER] OPEN": "[CIMA/BAIXO] SELECIONAR   [ENTER] ABRIR",
        "[1-3] QUICK ACCESS   [:] TERMINAL": "[1-3] ACESSO RÁPIDO   [:] TERMINAL",
        "[ESC] RETURN HOME": "[ESC] VOLTAR AO INÍCIO",
        "[ESC] PARENT DIRECTORY": "[ESC] DIRETÓRIO ANTERIOR",
        "[ESC] BACK TO PROJECT DIRECTORY": "[ESC] VOLTAR AO DIRETÓRIO DE PROJETOS",
        "[L] CHANGE LANGUAGE": "[L] ALTERAR IDIOMA",

        // COMMANDS
        "AVAILABLE COMMANDS": "COMANDOS DISPONÍVEIS",
        "HELP       - DISPLAY AVAILABLE COMMANDS": "HELP       - EXIBE OS COMANDOS DISPONÍVEIS",
        "CLR      - CLEAR TERMINAL": "CLR        - LIMPA O TERMINAL",
        "ECHO       - DISPLAY A MESSAGE": "ECHO       - EXIBE UMA MENSAGEM",
        "VERSION    - DISPLAY SYSTEM VERSION": "VERSION    - EXIBE A VERSÃO DO SISTEMA",
        "DIR        - DISPLAY CURRENT LOCATION": "DIR        - EXIBE O DIRETÓRIO ATUAL",
        "EXIT       - RETURN HOME": "EXIT       - VOLTA AO INÍCIO",
        "WELCOME TO COMMAND MODE.": "BEM-VINDO AO MODO DE COMANDOS.",
        "TYPE HELP FOR AVAILABLE COMMANDS.": "DIGITE HELP PARA VER OS COMANDOS DISPONÍVEIS.",
        "HUMAN BEING FROM EARTH LOCATED AT THE MILKY WAY GALAXY.":
            "SER HUMANO DO PLANETA TERRA, LOCALIZADO NA GALÁXIA VIA LÁCTEA.",
        "BACKSTAGE OS VERSION 1.0.0": "BACKSTAGE OS VERSÃO 1.0.0",
        "UNKNOWN COMMAND:": "COMANDO DESCONHECIDO:",

        // PROJECT DIRECTORY
        "PROJECT DIRECTORY": "DIRETÓRIO DE PROJETOS",
        "TOTAL PROJECTS:": "TOTAL DE PROJETOS:",
        "DESCRIPTION:": "DESCRIÇÃO:",
        "TECHNOLOGIES:": "TECNOLOGIAS:",
        "STATUS:": "ESTADO:",
        "LANGUAGE:": "LINGUAGEM:",
        "LINK:": "LINK:",

        // ABOUT: IDENTITY
        "USER PROFILE": "PERFIL DO USUÁRIO",
        "IDENTITY": "IDENTIDADE",
        "NAME:       Gabriel Viegas": "NOME:       Gabriel Viegas",
        "ALIAS:      THEBACKSTAGEDEV": "APELIDO:    THEBACKSTAGEDEV",
        "ROLE:       Aspiring Software Developer": "FUNÇÃO:     Desenvolvedor de Software em Formação",
        "LOCATION:   Rio Grande do Sul, Brazil": "LOCAL:      Rio Grande do Sul, Brasil",
        
        "ACTIVE": "ATIVO",
        "ENDED": "CONCLUÍDO",
        "PAUSED": "PARADO",

        "BIOGRAPHY:": "BIOGRAFIA:",
        "Hey there! I am TheBackstageDev.": "Olá! Eu sou o TheBackstageDev.",
        "The nickname comes from a Roblox game I once created:": "O apelido vem de um jogo de Roblox que criei:",
        "\"Backrooms: The Backstage of Reality\".": "\"Backrooms: The Backstage of Reality\".",
        "The game became relatively popular.": "O jogo acabou se tornando relativamente popular.",
        "During an update event, it reached around 500 active players.": "Durante um evento de atualização, chegou a cerca de 500 jogadores ativos.",
        "It remained active between 2021 and 2023.": "O jogo permaneceu ativo entre 2021 e 2023.",
        "Unfortunately, internal conflicts with the other developers": "Infelizmente, conflitos internos com os outros desenvolvedores",
        "eventually led to its demise.": "acabaram levando ao seu encerramento.",
        "I was only 13 back then.": "Eu tinha apenas 13 anos naquela época.",
        "Ever since I was little, I've wanted to understand": "Desde pequeno, sempre quis entender",
        "how things work and why they work that way.": "como as coisas funcionam e por que funcionam daquela maneira.",
        "My favorite music genres are quite ecletic:": "Meus gêneros musicais favoritos são bastante ecléticos:",
        " - Classical Music (Bach, Mozart, Debussy, Chopin)": " - Música Clássica (Bach, Mozart, Debussy, Chopin)",
        " - Metal and Heavy Metal (Ax7, Metallica)": " - Metal e Heavy Metal (A7X, Metallica)",
        " - Jazz": " - Jazz",
        " - Vaporwave, Slushwave": " - Vaporwave, Slushwave",

        "I learned English through internet exposure.": "Aprendi inglês através do contato com a internet.",
        "By talking to strangers, reading and exploring,": "Conversando com desconhecidos, lendo e explorando,",
        "I gradually picked up vocabulary and grammar.": "fui aprendendo vocabulário e gramática gradualmente.",
        "I didn't even consciously study the language.": "Eu sequer estudei o idioma de maneira consciente.",
        "I'm an extremely curious person.": "Sou uma pessoa extremamente curiosa.",
        "Whenever something catches my interest,": "Sempre que algo desperta meu interesse,",
        "I tend to investigate it as deeply as I can.": "costumo investigar o assunto o mais profundamente possível.",
        "Some of my most notable interests include:": "Alguns dos meus principais interesses incluem:",
        " - Mathematics and Physics": " - Matemática e Física",
        " - Philosophy and Computer Science": " - Filosofia e Ciência da Computação",
        " - Music and Rocket Science": " - Música e Ciência de Foguetes",
        "This curiosity also made me quite self-taught.": "Essa curiosidade também me tornou bastante autodidata.",
        "I often preferred finding my own ways to learn": "Muitas vezes preferi encontrar minhas próprias maneiras de aprender",
        "and create things instead of asking my parents": "e criar coisas em vez de pedir aos meus pais",
        "to buy whatever I needed.": "que comprassem tudo de que eu precisava.",
        "I'm currently 18 years old.": "Atualmente tenho 18 anos.",
        "Even at this age, I already have plenty": "Mesmo nessa idade, já tenho muitas",
        "of ambitions and plans for my future.": "ambições e planos para o meu futuro.",
        "I've worked on quite a few projects.": "Já trabalhei em vários projetos.",
        "One of my first major ones was a Vulkan engine": "Um dos meus primeiros grandes projetos foi uma engine Vulkan",
        "written in C++, which I started in 2024.": "escrita em C++, que comecei em 2024.",
        "It was my first major C++ project.": "Foi meu primeiro grande projeto em C++.",
        "It taught me many lessons I still carry today,": "Ele me ensinou muitas coisas que ainda levo comigo,",
        "including memory-layout-oriented programming": "incluindo memory-layout oriented programming",
        "and approaches beyond traditional OOP.": "e abordagens que vão além da OOP tradicional.",

        // ABOUT: PHILOSOPHY
        "PHILOSOPHY": "FILOSOFIA",
        "My philosophy of life takes influence from": "Minha filosofia de vida recebe influência de",
        "many different sources. Some of the most": "diversas fontes. Algumas das mais",
        "notable ones include:": "importantes incluem:",
        " - Jesus Christ": " - Jesus Cristo",
        " - My religion (Spiritism)": " - Minha religião (Espiritismo)",
        " - My parents": " - Meus pais",
        " - Philosophers throughout history": " - Filósofos ao longo da história",
        " - Scientists such as Isaac Newton": " - Cientistas como Isaac Newton",
        "   and Albert Einstein": "   e Albert Einstein",

        "RESPONSIBILITY:": "RESPONSABILIDADE:",
        "I dislike being paid for work I haven't": "Não gosto de receber por um trabalho que não",
        "completed, or putting myself in situations": "concluí, nem de me colocar em situações",
        "where I owe more than I can reasonably afford.": "nas quais devo mais do que posso pagar.",
        "I value keeping my commitments and": "Valorizo cumprir meus compromissos e",
        "being responsible for my decisions.": "assumir a responsabilidade pelas minhas decisões.",

        "PERSEVERANCE:": "PERSEVERANÇA:",
        "I prefer setting realistic deadlines": "Prefiro estabelecer prazos realistas",
        "and putting genuine effort into my work.": "e dedicar esforço genuíno ao meu trabalho.",
        "I'd rather take the time to make something": "Prefiro dedicar o tempo necessário para fazer algo",
        "properly than rush it just to finish.": "bem feito a apressar as coisas apenas para terminar.",

        // ABOUT: INTERESTS
        "INTERESTS": "INTERESSES",
        "SCIENCE AND ENGINEERING": "CIÊNCIA E ENGENHARIA",
        " - Chemistry and Biology": " - Química e Biologia",
        " - Aeronautics and Rocket Science": " - Aeronáutica e Ciência de Foguetes",
        " - Computer Science": " - Ciência da Computação",
        "HUMANITIES": "HUMANIDADES",
        " - Philosophy": " - Filosofia",
        " - Languages and Linguistics": " - Idiomas e Linguística",
        " - History and Geography": " - História e Geografia",
        "ARTS AND OTHER INTERESTS": "ARTES E OUTROS INTERESSES",
        " - Classical Guitar and Music": " - Violão Clássico e Música",
        " - Other artistic disciplines": " - Outras disciplinas artísticas",
        " - Whatever happens to catch my curiosity": " - Qualquer coisa que desperte minha curiosidade",

        // ABOUT: SKILLS
        "SKILLS AND TECHNOLOGIES": "HABILIDADES E TECNOLOGIAS",
        "PROGRAMMING LANGUAGES:": "LINGUAGENS DE PROGRAMAÇÃO:",
        " LANGUAGE       EXPERIENCE       STATUS": " LINGUAGEM      EXPERIÊNCIA      ESTADO",
        " ACTIVE": " ATIVO",
        " LEARNING": " APRENDENDO",
        "TOOLS AND TECHNOLOGIES:": "FERRAMENTAS E TECNOLOGIAS:",
        " - Git and Github": " - Git e GitHub",
        " - Visual Studio Code": " - Visual Studio Code",
        "LANGUAGES:": "IDIOMAS:",
        " - Brazillian Portuguese (Native)": " - Português (Nativo)",
        " - English (Fluent)": " - Inglês (Fluente)",
        " - Spanish (Intermediate)": " - Espanhol (Intermediário)",
        " - French (Beginner)": " - Francês (Iniciante)",
        " - Japanese (N5-N4)": " - Japonês (N5-N4)",

        // ABOUT: OBJECTIVES
        "CURRENT OBJECTIVES": "OBJETIVOS ATUAIS",
        "[01] Become a polyglot.": "[01] Tornar-me poliglota.",
        "[02] Build a successful career.": "[02] Construir uma carreira de sucesso.",
        "[03] Develop a deeper understanding of Mathematics.": "[03] Desenvolver uma compreensão mais profunda da Matemática.",
        "[04] Learn Music Theory.": "[04] Aprender Teoria Musical.",
        "[05] Finish my ongoing story rewrite.": "[05] Terminar a reescrita da minha história.",
        "[06] Find someone special to share life with.": "[06] Encontrar alguém especial para compartilhar a vida.",
        "     (Something has to remain for the Beta!)": "     (Algo tem que sobrar pro Betinha!)",
        "[07] Find fulfilling and well-paying work.": "[07] Encontrar um trabalho gratificante e bem remunerado.",

        // ABOUT: FINAL REMARKS
        "FINAL REMARKS": "CONSIDERAÇÕES FINAIS",
        "I HAVE NEVER BEEN PARTICULARLY GOOD AT": "NUNCA FUI PARTICULARMENTE BOM EM",
        "LIMITING MYSELF TO JUST ONE INTEREST.": "ME LIMITAR A APENAS UM INTERESSE.",
        "THERE IS ALWAYS SOMETHING NEW TO LEARN,": "SEMPRE HÁ ALGO NOVO PARA APRENDER,",
        "SOMETHING NEW TO CREATE, OR A QUESTION": "ALGO NOVO PARA CRIAR, OU UMA PERGUNTA",
        "WORTH SPENDING HOURS INVESTIGATING.": "QUE VALE A PENA INVESTIGAR POR HORAS.",
        "I'M STILL AT THE BEGINNING OF MY JOURNEY.": "AINDA ESTOU NO COMEÇO DA MINHA JORNADA.",
        "THERE IS MUCH MORE TO COME.": "AINDA HÁ MUITO POR VIR.",

        // BLOG
        "WANT TO GET IN TOUCH?": "QUER ENTRAR EM CONTATO?",
        "CONTACT INFORMATION WILL BE AVAILABLE": "AS INFORMAÇÕES DE CONTATO ESTARÃO DISPONÍVEIS",
        "HERE SOON.": "AQUI EM BREVE.",

        // CONTACT
        "CONTACT INFORMATION": "INFORMAÇÕES DE CONTATO",
        "GET IN TOUCH": "ENTRE EM CONTATO",
        "Interested in a project, collaboration,": "Tem interesse em um projeto, colaboração,",
        "or simply want to talk?": "ou simplesmente quer conversar?",
        "CONTACT CHANNELS": "CANAIS DE CONTATO",
        "AVAILABILITY": "DISPONIBILIDADE",
        "OPEN TO INTERESTING PROJECTS AND": "ABERTO A PROJETOS INTERESSANTES E",
        "TECHNICAL COLLABORATIONS.": "COLABORAÇÕES TÉCNICAS.",
        "I LOOK FORWARD TO HEARING FROM YOU.": "AGUARDO SEU CONTATO.",

        // PROJECTS
        "GENESIS MD": "GENESIS MD",
        "BACKSTAGE OS": "BACKSTAGE OS",
        "EPK": "EPK",
        "VULKAN ENGINE": "ENGINE VULKAN",
        "TARS AI": "TARS AI",
        "The Backstage of Reality (TBOR)": "The Backstage of Reality (TBOR)",

        "REWRITING": "REESCREVENDO",
        "IN DEVELOPMENT": "EM DESENVOLVIMENTO",
        "PAUSED": "PAUSADO",
        "ENDED": "ENCERRADO",

        "A MOLECULAR DYNAMICS SIMULATION APPLICATION.": "UM APLICATIVO DE SIMULAÇÃO DE DINÂMICA MOLECULAR.",
        "THE PROJECT AIMS TO SIMULATE PARTICLE INTERACTIONS,": "O PROJETO TEM COMO OBJETIVO SIMULAR INTERAÇÕES ENTRE PARTÍCULAS,",
        "WITH SUPPORT FOR CHEMICAL REACTIONS.": "COM SUPORTE A REAÇÕES QUÍMICAS.",

        "AN INTERACTIVE ASCII-BASED PORTFOLIO WEBSITE.": "UM PORTFÓLIO INTERATIVO BASEADO EM ASCII.",
        "DESIGNED TO RESEMBLE A PERSONAL COMPUTER SYSTEM.": "PROJETADO PARA SE PARECER COM UM SISTEMA DE COMPUTADOR PESSOAL.",
        "QUITE IRONIC TO BE IN THIS LIST.": "BASTANTE IRÔNICO ESTAR NESTA LISTA.",

        "A PERSONAL KNOWLEDGE DATABASE AND SERVER.": "UM BANCO DE DADOS E SERVIDOR DE CONHECIMENTO PESSOAL.",
        "INTENDED TO ORGANIZE, STORE AND RETRIEVE": "PROJETADO PARA ORGANIZAR, ARMAZENAR E RECUPERAR",
        "KNOWLEDGE, RESEARCH AND PERSONAL DOCUMENTATION.": "CONHECIMENTO, PESQUISAS E DOCUMENTAÇÃO PESSOAL.",

        "A GRAPHICS ENGINE PROJECT STARTED IN 2025.": "UM PROJETO DE ENGINE GRÁFICA INICIADO EM 2025.",
        "AN EXPLORATION OF LOW-LEVEL GRAPHICS": "UMA EXPLORAÇÃO DE PROGRAMAÇÃO GRÁFICA DE BAIXO NÍVEL",
        "PROGRAMMING AND RENDERING ARCHITECTURE.": "E ARQUITETURA DE RENDERIZAÇÃO.",
        "I PLAN ON TRANSFORMING IT INTO A GAME.": "PRETENDO TRANSFORMÁ-LA EM UM JOGO.",

        "STARTED AS A LIBRARY FOR NEURAL NETWORKS.": "COMEÇOU COMO UMA BIBLIOTECA DE REDES NEURAIS.",
        "BECAME THE PROJECT FOR A SCIENCE FAIR.": "TORNOU-SE O PROJETO DE UMA FEIRA DE CIÊNCIAS.",
        "FEED-FOWARD NEURAL NETWORK THAT READS MNIST NUMBERS.": "REDE NEURAL FEEDFORWARD QUE RECONHECE NÚMEROS DO MNIST.",
        "CHECKERS AIS THAT USE EITHER NEURAL NETWORKS OR MINMAX.": "IAS DE DAMAS QUE UTILIZAM REDES NEURAIS OU MINIMAX.",

        "MY FIRST TRUE CODING EXPERIENCE": "MINHA PRIMEIRA EXPERIÊNCIA COM PROGRAMAÇÃO",
        "IT IS A GAME ABOUT THE BACKROOMS CREEPY PASTA": "É UM JOGO BASEADO NA CREEPYPASTA DAS BACKROOMS"
    }
};

// Detect the browser's preferred language.
const browserLanguage = navigator.language.toLowerCase();

let currentLanguage =
    localStorage.getItem("backstage-language") ||
    (browserLanguage.startsWith("pt") ? "pt" : "en");

function translate(text)
{
    return translations[currentLanguage]?.[text] || text;
}

function setLanguage(language)
{
    if (!translations[language])
        return;

    currentLanguage = language;

    localStorage.setItem("backstage-language", language);
    modeChanged = true;
}

// HELPER
function sleep(ms) 
{
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
}

function changeMode(index)
{
    currentMode = modes[index];
    modeChanged = true;

    const canvas = document.getElementById("ascii-canvas");
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
}

function stringLocation()
{
    const paths = {
        SHUTDOWN: "",
        STARTUP: "",
        HOME: "C:/USER/HOME",
        ABOUT: "C:/USER/ABOUT",
        PROJECTS: "C:/USER/PROJECTS",
        CONTACT: "C:/USER/CONTACT",
    };

    return paths[currentMode] || "";
}

async function renderAsciiVisuals(page)
{
    const canvas = document.getElementById("ascii-canvas");
    const context = canvas.getContext("2d");

    const rect = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;

    canvas.width = rect.width * scale;
    canvas.height = rect.height * scale;

    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, rect.width, rect.height);

    const visuals = pageVisuals[page] || [];

    const fontSize = 8;
    const lineHeight = 8;

    context.font = `${fontSize}px monospace`;
    context.textBaseline = "top";

    for (const visual of visuals)
    {
        const asciiImage = await imageToAscii(
            visual.file,
            visual.width
        );

        const x = rect.width * visual.x / 100;
        const y = rect.height * visual.y / 100;

        context.fillStyle = visual.color;

        for (let row = 0; row < asciiImage.length; ++row)
        {
            context.fillText(
                asciiImage[row],
                x,
                y + row * lineHeight
            );
        }
    }
}

// Commands

let commandMode = false;
let commandBuffer = "";
let commandPromptIndex = -1;

let consoleKeyPressed = false;

function renderHelp()
{
    const commands = [
        ["HELP", "Displays this help information."],
        ["DIR", "Displays files and directories."],
        ["CD", "Changes the current directory."],
        ["TREE", "Displays the directory structure."],
        ["TYPE", "Displays the contents of a text file."],
        ["PWD", "Displays the current directory path."],
        ["CLR", "Clears the console."],
        ["VER", "Displays the operating system version."],
        ["DATE", "Displays the current date."],
        ["TIME", "Displays the current time."],
        ["HOSTNAME", "Displays the computer name."],
        ["WHOAMI", "Displays information about the current user."],
        ["ECHO", "Displays a message."],
        ["EXIT", "Exits command mode."]
    ];

    addMessage("BACKSTAGE OS COMMAND INTERPRETER");
    addMessage("AVAILABLE COMMANDS:");
    addMessage(".");

    commands.forEach(([name, description]) => {
        addMessage(`${name.padEnd(12)} ${description}`);
    });

    addMessage(".");
    addMessage("OPTIONAL ARGUMENTS:");
    addMessage("-A           Displays hidden files and directories.");
}

function renderCommandPrompt()
{
    if (commandPromptIndex == -1)
        commandPromptIndex = addMessage(`${getPath(currentDir)}> _`, "command", true);

    if (consoleKeyPressed)
    {
        updateMessage(commandPromptIndex, `${getPath(currentDir)}> ${commandBuffer}_`, true);
        consoleKeyPressed = false;
    }

    renderConsole();
}

const bsodSound = document.getElementById("bsod-sound");

let computerCrashed = false;

let bsod = null;

async function crashComputer()
{
    if (computerCrashed)
        return;

    computerCrashed = true;

    commandMode = false;
    commandBuffer = "";

    clearConsole();

    crtScreen.classList.add("crt-crashing");

    bsodSound.currentTime = 0;
    bsodSound.play().catch(() => {});

    await new Promise(resolve => setTimeout(resolve, 500));

    crtScreen.classList.remove("crt-crashing");
    crtScreen.classList.add("crt-powerup");

    bsod = document.createElement("div");

    bsod.className = "bsod-screen";
    bsod.innerHTML = `
        <div class="bsod-title">
            BACKSTAGE OS
        </div>

        <p>
            A fatal exception has occurred at 0028:C0011E36
            in VXD KERNEL32(01) + 00010E36.
        </p>

        <p>
            The current application will be terminated.
        </p>

        <p>
            SYSTEM ERROR: 0x0000007F
        </p>

        <p>
            UNEXPECTED_KERNEL_MODE_TRAP
        </p>

        <p>
            If this is the first time you've seen this error
            screen (or you're playing around),\n restart your computer.
        </p>

        <p>
            If this screen appears again, contact your
            system administrator.
        </p>
    `;
    
    crtScreen.appendChild(bsod);
    
    crtScreen.classList.add("crt-powerup");

    await new Promise(resolve => {
        crtScreen.addEventListener("animationend", resolve, { once: true });
    });

    crtScreen.classList.remove("crt-powerup");
}

function executeCommand()
{
    const command = commandBuffer.trim();
    const parts = command.split(/\s+/);
    const name = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (name === "")
        return;

    const showHidden = args.some(arg => arg.toLowerCase() === "-a");

    switch (name)
    {
        case "help":
            renderHelp();
            break;

        case "clr":
            clearConsole();
            break;

        case "echo":
            addMessage(args.join(" "));
            break;

        case "whoami":
            addMessage("HUMAN BEING FROM EARTH LOCATED AT THE MILKY WAY GALAXY.");
            break;

        case "version":
            addMessage("BACKSTAGE OS VERSION 1.0.0");
            break;
            
        case "tree":
            printTree(showHidden, addMessage);
            break;

        case "dir":
            printDir(currentDir, showHidden, addMessage);
            break;
        
        case "cd":
            enterDir(args.join(" "));
            break;

        case "type":
            openFile(args.join(" "), addMessage);
            break;

        case "exit":
            commandMode = false;
            changeMode(2);
            break;

        case "crash":
            crashComputer();
            break;

        default:            
            addMessage(`UNKNOWN COMMAND: ${command}`, "error");
            break;
    }
}

function keyboardCommands(event)
{
    if (currentMode === "STARTUP" || currentMode === "SHUTDOWN")
        return;

    clicksound.currentTime = 0;

    if (commandMode)
    {
        if (event.key === "Enter")
        {
            event.preventDefault();

            updateMessage(commandPromptIndex, `${getPath(currentDir)}> ${commandBuffer}`, true);

            executeCommand();

            commandBuffer = "";
            commandPromptIndex = -1;

            if (commandMode)
            {
                commandPromptIndex = -1;
                addMessage(".");
                renderCommandPrompt();
            }

            clicksound.play();
        }
        else if (event.key === "Backspace")
        {
            event.preventDefault();

            commandBuffer = commandBuffer.slice(0, -1);
            renderCommandPrompt();
            clicksound.play();
        }
        else if (event.key === "Escape")
        {
            commandMode = false;
            commandBuffer = "";
            commandPromptIndex = -1;

            changeMode(2);
            clicksound.play();
        }
        else if (event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey)
        {
            event.preventDefault();

            commandBuffer += event.key;
            renderCommandPrompt();
        }
        
        consoleKeyPressed = true;
        return;
    }

    // ENTER COMMAND MODE
    if (event.key === ":")
    {
        event.preventDefault();

        clearConsole();

        commandMode = true;
        commandBuffer = "";

        addMessage("WELCOME TO COMMAND MODE.", "title");
        addMessage("TYPE HELP FOR AVAILABLE COMMANDS.");
        addMessage(".");

        commandPromptIndex = addMessage("C:/USER> _", "command");

        renderConsole();
        clicksound.play();

        return;
    }

    // MENU NAVIGATION
    if (currentMode === "HOME")
    {
        if (event.key === "ArrowUp")
        {
            event.preventDefault();

            selectedIndex = (selectedIndex - 1 + menuItems.length) % menuItems.length;
            modeChanged = true;
            clicksound.play();
        }
        else if (event.key === "ArrowDown")
        {
            event.preventDefault();

            selectedIndex = (selectedIndex + 1) % menuItems.length;
            modeChanged = true;
            clicksound.play();
        }
        else if (event.key === "Enter")
        {
            changeMode(selectedIndex + 3);
            selectedIndex = 0;
            clicksound.play();
        }
        else if (!commandMode && /^[1-3]$/.test(event.key))
        {
            selectedIndex = Number(event.key) - 1;
            changeMode(selectedIndex + 2);
            clicksound.play();
        }
    }
    else if (currentMode === "PROJECTS" && currentProjectIndex === -1)
    {
        if (event.key === "ArrowUp")
        {
            event.preventDefault();

            selectedProjectIndex =
                (selectedProjectIndex - 1 + projects.length) % projects.length;

            modeChanged = true;
            clicksound.play();
        }
        else if (event.key === "ArrowDown")
        {
            event.preventDefault();

            selectedProjectIndex =
                (selectedProjectIndex + 1) % projects.length;

            modeChanged = true;
            clicksound.play();
        }
        else if (event.key === "Enter")
        {
            currentProjectIndex = selectedProjectIndex;
            modeChanged = true;
            
            clicksound.play();
        }
    }
    
    if (event.key === "Escape")
    {
        currentProjectIndex == -1 ? changeMode(2) : changeMode(4);
        currentProjectIndex = -1;
        
        clicksound.play();
    }

    if (event.key.toLowerCase() === "l")
    {
        event.preventDefault();

        setLanguage(currentLanguage === "en" ? "pt" : "en");
        return;
    }
}

async function startupSequence(id)
{
    changeMode(1);
    clearConsole();

    // WELCOME

    const welcomeMessage = "WELCOME VISITOR. BOOTING UP SOON.";
    const animationIndex = addMessage(welcomeMessage);

    renderConsole();

    // BOOT ANIMATION

    const animationFrames = [
        String.raw`/`,
        String.raw`|`,
        String.raw`\ `,
        String.raw`-`,
    ];

    for (let i = 0; i < 24; i++)
    {
        updateMessage(animationIndex, `${welcomeMessage} ${animationFrames[i % animationFrames.length]}`);
        renderConsole();

        await sleep(100);
        
        if (bootID != id)
            return;
    }

    clearConsole();

    // INITIALIZATION

    const loadingTasks = [
        "LOADING SYSTEM DATA",
        "LOADING IMAGES",
        "LOADING KNOWLEDGE",
        "LOADING REFERENCES",
        "INITIALIZING PROJECTS",
        "SEARCHING FOR MISSING SEMICOLONS",
        "LOADING QUESTIONABLE DECISIONS",
        "CALIBRATING LIFE CHOICES",
        "TYDING THINGS UP"
    ];

    const progressIndex = addMessage(
        "[....................] 0%",
        "progress"
    );

    renderConsole();

    for (let i = 0; i < loadingTasks.length; i++)
    {
        let random = 100 + getRandomArbitrary(200, 500);
        await sleep(random);

        if (bootID != id)
            return;

        const progress = Math.round(
            ((i + 1) / loadingTasks.length) * 100
        );

        const filled = Math.round(progress / 5);
        const empty = 20 - filled;

        const progressBar =
            "[" +
            "#".repeat(filled) +
            ".".repeat(empty) +
            `] ${progress}%`;

        addMessage(`[ OK ] ${loadingTasks[i]}`);
        updateMessage(progressIndex, progressBar);

        renderConsole();
    }

    // COMPLETION

    await sleep(500);

    if (bootID != id)
        return;

    clearConsole();

    await sleep(500);
}

// PAGES
function renderHome()
{
    // HEADER
    addMessage("C:/USER/HOME", "title");
    addMessage("");

    logo.forEach(line => {
        addMessage(line, "logo");
    });

    addMessage(".");

    // WELCOME
    addMessage("WELCOME TO BACKSTAGE OS.", "title");
    addMessage("A PERSONAL SPACE FOR PROJECTS, IDEAS AND DISCOVERIES.", "title");

    // MAIN MENU
    addMessage("MAIN MENU", "title");

    menuItems.forEach((item, index) => {
        const selected = index === selectedIndex;
        const prefix = selected ? ">" : " ";

        addMessage(
            `${prefix} [${index + 1}] ${translate(item.name)}`,
            selected ? "selected" : "menu"
        );
    });

    addMessage("SYSTEM MESSAGE", "title");
    addMessage("Thank you for entering my site, mortal! I am a computer that will outlive you!", "title");

    addMessage(".");

    // FOOTER
    addMessage("[L] CHANGE LANGUAGE");
    addMessage("[UP/DOWN] SELECT   [ENTER] OPEN");
    addMessage("[1-3] QUICK ACCESS   [:] TERMINAL");
    addMessage("[ESC] RETURN HOME");
}

function renderProjects()
{
    addMessage(stringLocation(), "location");
    addMessage(".");

    if (currentProjectIndex === -1)
    {
        renderAsciiVisuals("PROJECTS");

        addMessage("PROJECT DIRECTORY", "title");
        addMessage(".");

        projects.forEach((project, index) => {
            const selected = index === selectedProjectIndex;
            const prefix = selected ? ">" : " ";

            addMessage(
                `${prefix} [${index + 1}] ${project.name}`,
                selected ? "selected" : "menu"
            );
        });

        addMessage(".");
        addMessage(`${translate("TOTAL PROJECTS:")} ${projects.length}`);
        addMessage("[UP/DOWN] SELECT   [ENTER] OPEN");
        addMessage("[ESC] PARENT DIRECTORY");

        return;
    }

    const project = projects[currentProjectIndex];

    addMessage(project.name);
    addMessage(".");

    addMessage(`${translate("STATUS:")} ${translate(project.status)}`);
    addMessage(`${translate("LANGUAGE:")} ${project.language}`);
    addMessage(`${translate("LINK:")} ${project.link}`);
    addMessage(".");

    addMessage("DESCRIPTION:");

    project.description.forEach(line => {
        addMessage(line);
    });

    addMessage(".");
    addMessage("TECHNOLOGIES:");

    project.technologies.forEach(technology => {
        addMessage(" - " + technology);
    });

    addMessage(".");
    addMessage(`${translate("[ESC] BACK TO PROJECT DIRECTORY:")}`);

    renderAsciiVisuals(project.directory);
}

function renderAbout()
{
    // HEADER
    addMessage("C:/USER/ABOUT", "location");
    addMessage(".");

    addMessage("USER PROFILE");
    addMessage(".");

    // IDENTITY
    addMessage("-+----------[01] IDENTITY---------+-");
    addMessage(".");

    addMessage("NAME:       Gabriel Viegas");
    addMessage("ALIAS:      THEBACKSTAGEDEV");
    addMessage("ROLE:       Aspiring Software Developer");
    addMessage("LOCATION:   Rio Grande do Sul, Brazil");

    addMessage(".");

    addMessage("BIOGRAPHY:");
    addMessage("Hey there! I am TheBackstageDev.");
    addMessage("The nickname comes from a Roblox game I once created:");
    addMessage("\"Backrooms: The Backstage of Reality\".");
    addMessage(".");

    addMessage("The game became relatively popular.");
    addMessage("During an update event, it reached around 500 active players.");
    addMessage("It remained active between 2021 and 2023.");
    addMessage("Unfortunately, internal conflicts with the other developers");
    addMessage("eventually led to its demise.");
    addMessage("I was only 13 back then.");
    addMessage(".");

    addMessage("Ever since I was little, I've wanted to understand");
    addMessage("how things work and why they work that way.");
    addMessage(".");

    addMessage("My favorite music genres are quite ecletic:");
    addMessage(" - Classical Music (Bach, Mozart, Debussy, Chopin)");
    addMessage(" - Metal and Heavy Metal (Ax7, Metallica)");
    addMessage(" - Jazz");
    addMessage(" - Vaporwave, Slushwave");
    addMessage(".");
    
    addMessage("I learned English through internet exposure.");
    addMessage("By talking to strangers, reading and exploring,");
    addMessage("I gradually picked up vocabulary and grammar.");
    addMessage("I didn't even consciously study the language.");
    addMessage(".");

    addMessage("I'm an extremely curious person.");
    addMessage("Whenever something catches my interest,");
    addMessage("I tend to investigate it as deeply as I can.");
    addMessage(".");

    addMessage("Some of my most notable interests include:");
    addMessage(" - Mathematics and Physics");
    addMessage(" - Philosophy and Computer Science");
    addMessage(" - Music and Rocket Science");
    addMessage(".");

    addMessage("This curiosity also made me quite self-taught.");
    addMessage("I often preferred finding my own ways to learn");
    addMessage("and create things instead of asking my parents");
    addMessage("to buy whatever I needed.");
    addMessage(".");

    addMessage("I'm currently 18 years old.");
    addMessage("Even at this age, I already have plenty");
    addMessage("of ambitions and plans for my future.");
    addMessage(".");

    addMessage("I've worked on quite a few projects.");
    addMessage("One of my first major ones was a Vulkan engine");
    addMessage("written in C++, which I started in 2024.");
    addMessage(".");

    addMessage("It was my first major C++ project.");
    addMessage("It taught me many lessons I still carry today,");
    addMessage("including memory-layout-oriented programming");
    addMessage("and approaches beyond traditional OOP.");

    addMessage(".");

    // PHILOSOPHY
    addMessage("-+----------[02] PHILOSOPHY---------+-");
    addMessage(".");

    addMessage("My philosophy of life takes influence from");
    addMessage("many different sources. Some of the most");
    addMessage("notable ones include:");
    addMessage(" - Jesus Christ");
    addMessage(" - My religion (Spiritism)");
    addMessage(" - My parents");
    addMessage(" - Philosophers throughout history");
    addMessage(" - Scientists such as Isaac Newton");
    addMessage("   and Albert Einstein");
    addMessage(".");

    addMessage("RESPONSIBILITY:");
    addMessage("I dislike being paid for work I haven't");
    addMessage("completed, or putting myself in situations");
    addMessage("where I owe more than I can reasonably afford.");
    addMessage("I value keeping my commitments and");
    addMessage("being responsible for my decisions.");
    addMessage(".");

    addMessage("PERSEVERANCE:");
    addMessage("I prefer setting realistic deadlines");
    addMessage("and putting genuine effort into my work.");
    addMessage("I'd rather take the time to make something");
    addMessage("properly than rush it just to finish.");

    addMessage(".");

    // INTERESTS
    addMessage("-+----------[03] INTERESTS---------+-");
    addMessage(".");

    addMessage("SCIENCE AND ENGINEERING");
    addMessage(" - Mathematics and Physics");
    addMessage(" - Chemistry and Biology");
    addMessage(" - Aeronautics and Rocket Science");
    addMessage(" - Computer Science");

    addMessage(".");
    addMessage("HUMANITIES");
    addMessage(" - Philosophy");
    addMessage(" - Languages and Linguistics");
    addMessage(" - History and Geography");

    addMessage(".");
    addMessage("ARTS AND OTHER INTERESTS");
    addMessage(" - Classical Guitar and Music");
    addMessage(" - Other artistic disciplines");
    addMessage(" - Whatever happens to catch my curiosity");

    addMessage(".");

    // SKILLS
    addMessage("-+----------[04] SKILLS AND TECHNOLOGIES---------+-");
    addMessage(".");
    addMessage("PROGRAMMING LANGUAGES:");
    addMessage(".");
    addMessage(" ----------------------------------------");
    addMessage(" LANGUAGE       EXPERIENCE       STATUS");
    addMessage(" ----------------------------------------");
    addMessage(" C              ███████░░░       ACTIVE");
    addMessage(" C++            █████████░       ACTIVE");
    addMessage(" Lua            ████████░░       ACTIVE");
    addMessage(" JavaScript     ███████░░░       ACTIVE");
    addMessage(" TypeScript     █████░░░░░       LEARNING");
    addMessage(" Python         ██████░░░░       LEARNING");
    addMessage(" ----------------------------------------");

    addMessage(".");

    addMessage("TOOLS AND TECHNOLOGIES:");
    addMessage(" - Git and Github");
    addMessage(" - CMake");
    addMessage(" - Vulkan and OpenGL");
    addMessage(" - Visual Studio Code");
    addMessage(" - Node.js");
    addMessage(" - Windows");

    addMessage(".");

    addMessage("LANGUAGES:");
    addMessage(" - Brazillian Portuguese (Native)");
    addMessage(" - English (Fluent)");
    addMessage(" - Spanish (Intermediate)");
    addMessage(" - French (Beginner)");
    addMessage(" - Japanese (N5-N4)");

    addMessage(".");

    // CURRENT OBJECTIVES
    addMessage("-+----------[05] CURRENT OBJECTIVES---------+-");
    addMessage(".");

    addMessage("[01] Become a polyglot.");
    addMessage("[02] Build a successful career.");
    addMessage("[03] Develop a deeper understanding of Mathematics.");
    addMessage("[04] Learn Music Theory.");
    addMessage("[05] Finish my ongoing story rewrite.");
    addMessage("[06] Find someone special to share life with.");
    addMessage("     (Something has to remain for the Beta!)");
    addMessage("[07] Find fulfilling and well-paying work.");

    addMessage(".");

    // PERSONAL NOTE
    addMessage("-+----------[06] FINAL REMARKS---------+-");
    addMessage(".");

    addMessage("I HAVE NEVER BEEN PARTICULARLY GOOD AT");
    addMessage("LIMITING MYSELF TO JUST ONE INTEREST.");
    addMessage("THERE IS ALWAYS SOMETHING NEW TO LEARN,");
    addMessage("SOMETHING NEW TO CREATE, OR A QUESTION");
    addMessage("WORTH SPENDING HOURS INVESTIGATING.");
    addMessage(".");

    addMessage("I'M STILL AT THE BEGINNING OF MY JOURNEY.");
    addMessage("THERE IS MUCH MORE TO COME.");

    addMessage(".");
    addMessage("[ESC] RETURN HOME");
}

function renderContact()
{
    addMessage(stringLocation(), "location");
    addMessage("CONTACT INFORMATION");
    addMessage(".");

    addMessage("GET IN TOUCH");
    addMessage("Interested in a project, collaboration,");
    addMessage("or simply want to talk?");
    addMessage(".");

    addMessage("CONTACT CHANNELS");
    addMessage("EMAIL:       gabevegarath@gmail.com");
    addMessage("GITHUB:      github.com/TheBackstageDev");
    //addMessage("LINKEDIN:  ");
    addMessage(".");

    addMessage("AVAILABILITY");
    addMessage("OPEN TO INTERESTING PROJECTS AND");
    addMessage("TECHNICAL COLLABORATIONS.");
    addMessage(".");

    addMessage("I LOOK FORWARD TO HEARING FROM YOU.");
    addMessage(".");
    addMessage("[ESC] RETURN HOME");
}

function renderPage(mode)
{
    if (!modeChanged)
        return;

    clearConsole();

    switch (mode)
    {
        case "HOME":
            renderHome();
            break;

        case "ABOUT":
            renderAbout();
            renderAsciiVisuals("ABOUT");
            break;

        case "PROJECTS":
            renderProjects();
            break;

        case "KNOWLEDGE":
            renderKnowledge();
            break;

        case "BLOG":
            renderBlog();
            break;

        case "CONTACT":
            renderContact();
            renderAsciiVisuals("CONTACT");
            break;

        case "SETTINGS":
            renderSettings();
            break;

        case "HELP":
            renderHelp();
            break;

        case "SHUTDOWN":
            addMessage("SYSTEM SHUTTING DOWN...", "title");
            break;
    }

    modeChanged = false;
}

// CONSOLE
let overwriterender = true;

function addMessage(text, type = "system", normalcase)
{
    const message = {
        text: normalcase ? translate(String(text)) : translate(String(text)).toUpperCase(),
        type: type
    };

    consoleMessages.push(message);
    overwriterender = true;

    return consoleMessages.length - 1;
}

function updateMessage(index, text, normalcase)
{
    if (!consoleMessages[index])
        return;

    consoleMessages[index].text = normalcase ? translate(String(text)) : translate(String(text)).toUpperCase();

    overwriterender = true;
}

function clearConsole()
{
    consoleMessages = [];
    output.replaceChildren();
    overwriterender = true;
}

function clearConsoleFrom(index)
{
    consoleMessages.splice(index);
    overwriterender = true;
}

function renderConsole()
{
    if (!overwriterender)
        return;

    output.replaceChildren();

    consoleMessages.forEach(message => {
        const line = document.createElement("div");
        
        line.classList.add("console-line");
        line.classList.add(`console-line--${message.type}`);

        line.textContent = message.text;
        
        if (message.text === ".")
            line.textContent = " ";

        output.appendChild(line);
    });

    overwriterender = false;
}

async function postSequence(id) 
{
    if (bootID != id)
        return;

    changeMode(1);
    clearConsole();

    for (const line of begalogo) {
        addMessage(line, "bega");
    }

    addMessage(".");
    addMessage("BACKSTAGE BIOS VERSION 6.7.0", "title");
    addMessage("COPYRIGHT (C) 2026 THEBACKSTAGEDEV", "title");
    addMessage(".");

    addMessage("CPU: BACK SX253");
    addMessage("MEMORY: 16384 KB");
    addMessage(".");

    const tasks = [
        "INITIALIZING MEMORY",
        "CHECKING STORAGE",
        "CHECKING DISPLAY",
        "INITIALIZING INPUT"
    ];

    for (const task of tasks) {
        addMessage(task + " .............. OK");
        renderConsole();
        if (bootID != id)
            return;

        await sleep(350);
    }

    addMessage(".");
    addMessage("ALL SYSTEM CHECKS PASSED.");
    addMessage("STARTING BACKSTAGE OS...");

    renderConsole();
    await sleep(500);

    if (bootID != id)
        return;

    clearConsole();

    await sleep(500);

    if (bootID != id)
        return;

    changeMode(2);

    if (bootID != id)
        return;

    startupsound.play();
}

async function runConsole() 
{
    while (true) 
    {
        if (currentMode == modes[0] || currentMode == modes[1])
        {
            await new Promise(resolve => requestAnimationFrame(resolve));
            continue;
        }

        if (!commandMode)
            renderPage(currentMode);
        else
            renderCommandPrompt();
        
        renderConsole();

        await new Promise(resolve => requestAnimationFrame(resolve));
    }
}

// EVENT LISTENERS

document.addEventListener("keydown", keyboardCommands);

// START SYSTEM

let bootText = document.getElementById("boottext");
const powerButton = document.getElementById("power-button");
const crtScreen = document.getElementById("crt-screen");
const scanLine = document.getElementById("scan-line");

bootText.innerText = translate(bootText.innerText);

let booting = true;
let bootID = 0;

powerButton.addEventListener("click", async () => {
    if (booting)
    {
        booting = false;
        const id = ++bootID;

        crtScreen.classList.remove("none");
        crtScreen.classList.add("crt-powerup");
        bootText.classList.add("none");
        
        bootsound.play();
        fansound.play();
        
        await new Promise(resolve => {
            crtScreen.addEventListener("animationend", resolve, { once: true });
        });

        if (bootID != id)
            return;

        scanLine.classList.remove("none");
        crtScreen.classList.remove("crt-powerup");
    
        await startupSequence(id);
        await postSequence(id);
    
        output.focus();
        return;
    }

    bootID++;
    changeMode(0);

    scanLine.classList.add("none");
    crtScreen.classList.add("crt-shutdown");

    await new Promise(resolve => {
        crtScreen.addEventListener("animationend", resolve, { once: true });
    });

    crtScreen.classList.remove("crt-shutdown");
    crtScreen.classList.add("none");
    
    shutdownsound.currentTime = 0;
    shutdownsound.play();

    bootsound.pause();
    bootsound.currentTime = 0;

    fansound.pause();
    const bsod = crtScreen.querySelector(".bsod-screen");

    if (bsod)
        bsod.remove();

    booting = true;
});

initFilesystem();
runConsole();