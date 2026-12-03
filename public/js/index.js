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
    String.raw`      ___           ___           ___           ___           ___           ___ `,
    String.raw`     /\  \         /\  \         /\  \         /\__\         /\  \         /\  \ `,
    String.raw`     \:\  \       /::\  \       /::\  \       /::|  |       /::\  \       /::\  \ `,
    String.raw`      \:\  \     /:/\:\  \     /:/\:\  \     /:|:|  |      /:/\:\  \     /:/\ \  \ `,
    String.raw`      /::\  \   /::\~\:\  \   /::\~\:\  \   /:/|:|  |__   /:/  \:\__\   _\:\~\ \  \ `,
    String.raw`     /:/\:\__\ /:/\:\ \:\__\ /:/\:\ \:\__\ /:/ |:| /\__\ /:/__/ \:|__| /\ \:\ \ \__\ `,
    String.raw`    /:/  \/__/ \/_|::\/:/  / \:\~\:\ \/__/ \/__|:|/:/  / \:\  \ /:/  / \:\ \:\ \/__/ `,
    String.raw`   /:/  /         |:|::/  /   \:\ \:\__\       |:/:/  /   \:\  /:/  /   \:\ \:\__\ `,
    String.raw`   \/__/          |:|\/__/     \:\ \/__/       |::/  /     \:\/:/  /     \:\/:/  / `,
    String.raw`                  |:|  |        \:\__\         /:/  /       \::/__/       \::/  / `,
    String.raw`                   \|__|         \/__/         \/__/                       \/__/ `,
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

// GLOBAL VARIABLES
let currentMode = modes[0];
let modeChanged = true;

let currentProjectIndex = -1;
let selectedProjectIndex = 0;
let selectedIndex = 0;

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

function renderHelp()
{
    addMessage("AVAILABLE COMMANDS", "title");
    addMessage(".");

    addMessage("HELP       - DISPLAY AVAILABLE COMMANDS");
    addMessage(".");

    addMessage("CLR      - CLEAR TERMINAL");
    addMessage("ECHO       - DISPLAY A MESSAGE");
    addMessage("VERSION    - DISPLAY SYSTEM VERSION");
    addMessage("DIR        - DISPLAY CURRENT LOCATION");
    addMessage("EXIT       - RETURN HOME");
}

function renderCommandPrompt()
{
    if (commandPromptIndex === -1)
        commandPromptIndex = addMessage("", "command");

    updateMessage(
        commandPromptIndex,
        `C:/USER> ${commandBuffer}_`
    );

    renderConsole();
}

function executeCommand()
{
    const command = commandBuffer.trim();
    const parts = command.split(/\s+/);
    const name = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (name === "")
        return;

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
            
        case "pwd":
            addMessage(stringLocation() || "C:/USER");
            break;

        case "exit":
            commandMode = false;
            commandPromptIndex = -1;
            changeMode(2);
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

    clicksound.pause();

    if (commandMode)
    {
        if (event.key === "Enter")
        {
            event.preventDefault();

            updateMessage(
                commandPromptIndex,
                `C:/USER> ${commandBuffer}`
            );

            executeCommand();

            commandBuffer = "";
            commandPromptIndex = -1;

            if (commandMode)
                renderCommandPrompt();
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
            clicksound.play();
        }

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
        addMessage("");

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
}

async function startupSequence()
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
        let random = 300 + getRandomArbitrary(200, 500);
        await sleep(random);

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

    await sleep(1000);

    clearConsole();

    await sleep(1000);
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
            `${prefix} [${index + 1}] ${item.name}`,
            selected ? "selected" : "menu"
        );
    });

    addMessage("SYSTEM MESSAGE", "title");
    addMessage("Thank you for entering my site, mortal! I am a computer that will outlive you!", "title");

    addMessage(".");

    // FOOTER
    addMessage("[UP/DOWN] SELECT   [ENTER] OPEN");
    addMessage("[1-3] QUICK ACCESS   [:] TERMINAL");
    addMessage("[ESC] RETURN HOME");
}

function renderAbout()
{
    addMessage(stringLocation(), "title");
    addMessage("ABOUT", "title");
    addMessage(".");

    addMessage("A DEVELOPER AND LIFELONG LEARNER.");
    addMessage("INTERESTED IN SOFTWARE, SCIENCE,");
    addMessage("ENGINEERING, MATHEMATICS AND LANGUAGES.");
    addMessage(".");

    addMessage("THIS WEBSITE IS A SMALL REPRESENTATION");
    addMessage("OF MY PROJECTS, INTERESTS AND IDEAS.");
    addMessage(".");

    addMessage("MORE INFORMATION COMING SOON.");
    addMessage("");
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
        addMessage("TOTAL PROJECTS: " + projects.length);
        addMessage("[UP/DOWN] SELECT   [ENTER] OPEN");
        addMessage("[ESC] PARENT DIRECTORY");

        return;
    }

    const project = projects[currentProjectIndex];

    addMessage(project.name);
    addMessage(".");

    addMessage("STATUS: " + project.status);
    addMessage("LANGUAGE: " + project.language);
    addMessage("LINK: " + project.link);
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
    addMessage("[ESC] BACK TO PROJECT DIRECTORY");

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
    addMessage(" C              █████░░░░░       ACTIVE");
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

function renderBlog()
{
    addMessage(stringLocation(), "title");
    addMessage("CONTACT", "title");

    addMessage("WANT TO GET IN TOUCH?");
    addMessage("CONTACT INFORMATION WILL BE AVAILABLE");
    addMessage("HERE SOON.");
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
    addMessage("LINKEDIN:    YOUR_LINKEDIN_HERE");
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

function addMessage(text, type = "system")
{
    const message = {
        text: text.toUpperCase(),
        type: type
    };

    consoleMessages.push(message);
    overwriterender = true;

    return consoleMessages.length - 1;
}

function updateMessage(index, text)
{
    if (!consoleMessages[index])
        return;

    consoleMessages[index].text = String(text);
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

async function postSequence() 
{
    changeMode(1);
    clearConsole();

    for (const line of begalogo) {
        addMessage(line, "bega");
    }

    addMessage(".");
    addMessage("BACKSTAGE BIOS VERSION 6.7.0", "title");
    addMessage("COPYRIGHT (C) 2026 THEBACKSTAGEDEV");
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
        await sleep(350);
    }

    addMessage(".");
    addMessage("ALL SYSTEM CHECKS PASSED.");
    addMessage("STARTING BACKSTAGE OS...");

    renderConsole();
    await sleep(1000);

    clearConsole();

    await sleep(1000);
    changeMode(2);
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

const powerButton = document.getElementById("power-button");
const bootText = document.getElementById("boottext");
const crtScreen = document.getElementById("crt-screen");
const scanLine = document.getElementById("scan-line");

powerButton.addEventListener("click", async () => {
    powerButton.disabled = true;

    crtScreen.classList.remove("none");
    scanLine.classList.remove("none");

    crtScreen.classList.add("crt-powerup");
    bootText.classList.add("none");

    bootsound.play();
    fansound.play();

    await new Promise(resolve => {
        crtScreen.addEventListener("animationend", resolve, { once: true });
    });

    await startupSequence();
    await postSequence();
    startupsound.play();
});

runConsole();