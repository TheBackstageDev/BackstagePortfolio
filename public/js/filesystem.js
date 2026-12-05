// Global Variables

let rootDir = null;
let currentDir = null;

let filesystem = [];

/* 
File = {
    name: "README.TXT",
    type: "FILE",

    parent: null,

    content: "",

    metadata: {
        hidden: false,
        readonly: false,
        created: Date.now(),
        modified: Date.now()
    },

    event: {} //
};

Directory = {
    name: "USER",
    type: "DIRECTORY",

    parent: null,

    children: [],

    metadata: {
        hidden: false,
        readonly: false,
        created: Date.now(),
        modified: Date.now()
    },
};
*/

function printTree(showhidden, callback) // Callback is consoleAdd(text)
{
    callback(`${getPath(currentDir)}:.`);
    traverseDir(currentDir, "", showhidden, callback);
}

function enterDir(name)
{
    if (name === "..")
    {
        if (currentDir.parent)
            currentDir = currentDir.parent;

        return;
    }

    if (name === "/")
    {
        currentDir = rootDir;
        return;
    }

    if (name === "~")
    {
        currentDir = rootDir.children.find(child => child.name === "USER");
        return;
    }

    const directory = currentDir.children.find(child =>
        child.type === "DIRECTORY" &&
        child.name.toLowerCase() === name.toLowerCase()
    );

    if (!directory)
    {
        addMessage(`DIRECTORY NOT FOUND: ${name}`, "error");
        return;
    }

    currentDir = directory;
}

function traverseDir(object, callback)
{
    if (object.type !== "DIRECTORY")
        return;

    for (const child of object.children)
    {
        callback(child);

        if (child.type === "DIRECTORY")
            traverseDir(child, callback);
    }
}

function traverseDir(object, prefix, showhidden, callback)
{
    if (object.type !== "DIRECTORY")
        return;

    const children = object.children.filter(child =>
        showhidden || !child.metadata.hidden
    );

    children.forEach((child, index) =>
    {
        const isLast = index === children.length - 1;

        const branch = isLast ? "`--" : "|--";
        callback(prefix + branch + child.name);

        if (child.type === "DIRECTORY")
        {
            const nextPrefix = prefix + (isLast ? "    " : "|   ");

            traverseDir(child, nextPrefix, showhidden, callback);
        }
    });
}

function calculateSize(object)
{
    if (object.type === "FILE")
        return new TextEncoder().encode(object.content).length;

    let size = 0;

    for (const child of object.children)
        size += calculateSize(child);

    return size;
}

function printChild(object, callback)
{
    const objectSize = calculateSize(object);

    const date = new Date(object.metadata.created);

    const timestamp =
        date.toLocaleDateString("en-US") + " " +
        date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit"
        });

    const type = object.type === "DIRECTORY" ? "<DIR>" : "     ";

    callback(`${timestamp}  ${type}  ${objectSize}  ${object.name}`);
}

function printDir(object, showhidden, callback)
{
    callback(" Volume in drive C is BACKSTAGE");
    callback(" Volume Serial Number is BAKE-CAKE");
    callback(".");
    callback(` Directory of ${getPath(object)}`);
    callback(".");

    object.children.forEach(child =>
    {
        if (!showhidden && child.metadata.hidden)
            return;

        printChild(child, callback);
    });

    callback(".");
}

function printFile(object, callback)
{
    callback(getPath(object));
    callback(".");

    object.content.split("\n").forEach(line => {
        callback(line);
    });

    object.event(callback);

    callback(".");
}

function openFile(name, callback)
{
    const file = currentDir.children.find(child =>
        child.type === "FILE" &&
        child.name === name
    );

    if (!file)
    {
        callback(`FILE NOT FOUND: ${name}`, "error");
        return;
    }

    printFile(file, callback);
}

function createFile(name, parent = null, content = "")
{
    const now = Date.now();

    return {
        name,
        type: "FILE",
        parent,
        content,

        metadata: {
            hidden: name.startsWith("."),
            readonly: false,
            created: now,
            modified: now
        },

        event: {}
    };
}

function createDirectory(name, parent = null)
{
    const now = Date.now();

    return {
        name,
        type: "DIRECTORY",
        parent,
        children: [],

        metadata: {
            hidden: name.startsWith("."),
            readonly: false,
            created: now,
            modified: now
        },
    };
}

function getPath(object)
{
    const parts = [];

    while (object)
    {
        parts.unshift(object.name);
        object = object.parent;
    }

    return parts[0] + "/" + parts.slice(1).join("/");
}

function initFilesystem()
{
    rootDir = createDirectory("C:");
    filesystem = [rootDir];

    const user = createDirectory("USER", rootDir);
    rootDir.children.push(user);

    // USER/ABOUT
    const about = createDirectory("ABOUT", user);
    user.children.push(about);

    about.children.push(
        createFile(
            "PROFILE.TXT",
            about,
            "USER PROFILE\n\nNAME: Gabriel Viegas\nALIAS: THEBACKSTAGEDEV"
        )
    );

    // USER/PROJECTS
    const projects = createDirectory("PROJECTS", user);
    user.children.push(projects);

    const projectNames = [
        "GENESIS",
        "BACKSTAGE_OS",
        "EPK",
        "VULKAN_ENGINE",
        "TARS_AI",
        "TBOR"
    ];

    for (const name of projectNames)
    {
        const project = createDirectory(name, projects);
        projects.children.push(project);
    }

    // USER/DOCUMENTS
    const documents = createDirectory("DOCUMENTS", user);
    user.children.push(documents);

    documents.children.push(
        createFile(
            "README.TXT",
            documents,
            "WELCOME TO BACKSTAGE OS.\n\nTHIS IS YOUR PERSONAL WORKSPACE."
        )
    );

    documents.children.push(
        createFile(
            "NOTES.TXT",
            documents,
            "SOME THINGS ARE BETTER LEFT UNWRITTEN..."
        )
    );

    // USER/.CONFIG
    const config = createDirectory(".CONFIG", user);
    user.children.push(config);

    config.children.push(
        createFile(
            "SETTINGS.INI",
            config,
            "LANGUAGE=en\nTHEME=GREEN\nSOUND=TRUE"
        )
    );

    // SYSTEM
    const system = createDirectory("SYSTEM", rootDir);
    rootDir.children.push(system);

    system.children.push(
        createFile(
            "VERSION.TXT",
            system,
            "BACKSTAGE OS VERSION 1.0.0"
        )
    );

    system.children.push(
        createFile(
            "ABOUT.TXT",
            system,
            "BACKSTAGE OS\nPERSONAL COMPUTER ENVIRONMENT\nDEVELOPED BY THEBACKSTAGEDEV"
        )
    );

    // SYSTEM/LOGS
    const logs = createDirectory("LOGS", system);
    system.children.push(logs);

    logs.children.push(
        createFile(
            "BOOT.LOG",
            logs,
            "[OK] BIOS INITIALIZED\n[OK] MEMORY CHECK PASSED\n[OK] STORAGE CHECK PASSED\n[OK] BACKSTAGE OS STARTED"
        )
    );

    logs.children.push(
        createFile(
            "ERROR.LOG",
            logs,
            "[WARNING] HUMAN DETECTED.\n[WARNING] HUMAN STILL DETECTED.\n[INFO] ACCEPTABLE. CONTINUING..."
        )
    );

        const diary = createDirectory("DIARY", documents);
    documents.children.push(diary);

    diary.children.push(
        createFile(
            "ENTRY_001.TXT",
            diary,
            "DAY 001\n\nTHE SYSTEM IS FINALLY OPERATIONAL.\n\nTHERE IS STILL MUCH TO BE DONE."
        )
    );

    diary.children.push(
        createFile(
            "ENTRY_002.TXT",
            diary,
            "DAY 002\n\nI HEARD SOMETHING INSIDE THE COMPUTER.\n\nPROBABLY NOTHING."
        )
    );

    // USER/DOCUMENTS/IDEAS
    const ideas = createDirectory("IDEAS", documents);
    documents.children.push(ideas);

    ideas.children.push(
        createFile(
            "PROJECT_IDEAS.TXT",
            ideas,
            "POSSIBLE FUTURE PROJECTS:\n\n- AUTONOMOUS ROBOT\n- ORBITAL DEBRIS TRACKER\n- WEATHER BALLOON\n- EXPERIMENTAL ROCKET\n- SOMETHING THAT SHOULD NOT EXIST"
        )
    );

    // USER/DOWNLOADS
    const downloads = createDirectory("DOWNLOADS", user);
    user.children.push(downloads);

    downloads.children.push(
        createFile(
            "IMPORTANT.TXT",
            downloads,
            "YOU PROBABLY SHOULD NOT HAVE OPENED THIS."
        )
    );

    // USER/.SECRET
    const secret = createDirectory(".SECRET", user);
    user.children.push(secret);

    secret.children.push(
        createFile(
            "READ_ME.TXT",
            secret,
            "CONGRATULATIONS.\n\nYOU FOUND THE HIDDEN DIRECTORY.\n\nTHERE IS NOTHING ELSE HERE.\n\nOR IS THERE?"
        )
    );

    secret.children.push(
        createFile(
            "DO_NOT_OPEN.TXT",
            secret,
            "I WARNED YOU."
        )
    );

    // SYSTEM/DRIVERS
    const drivers = createDirectory("DRIVERS", system);
    system.children.push(drivers);

    drivers.children.push(
        createFile(
            "DISPLAY.SYS",
            drivers,
            "BACKSTAGE DISPLAY DRIVER\nVERSION: 1.0.0\nSTATUS: OPERATIONAL"
        )
    );

    drivers.children.push(
        createFile(
            "AUDIO.SYS",
            drivers,
            "BACKSTAGE AUDIO DRIVER\nVERSION: 1.0.0\nSTATUS: OPERATIONAL"
        )
    );

    // SYSTEM/CONFIG
    const sysConfig = createDirectory("CONFIG", system);
    system.children.push(sysConfig);

    sysConfig.children.push(
        createFile(
            "BOOT.INI",
            sysConfig,
            "[BOOT]\nOS=BACKSTAGE\nVERSION=1.0.0\nSAFE_MODE=FALSE\nDEBUG=FALSE"
        )
    );

    sysConfig.children.push(
        createFile(
            "KERNEL.LOG",
            sysConfig,
            "[OK] KERNEL LOADED\n[OK] MEMORY MANAGER INITIALIZED\n[OK] FILESYSTEM MOUNTED\n[OK] USER SESSION CREATED"
        )
    );

    // SYSTEM/LOGS
    logs.children.push(
        createFile(
            "SYSTEM.LOG",
            logs,
            "[OK] SYSTEM INITIALIZED\n[OK] USER SESSION ACTIVE\n[INFO] EVERYTHING IS NORMAL"
        )
    );

    system.children.push(
        createFile(
            ".KERNEL_SECRET",
            system,
            "WHY ARE YOU LOOKING HERE?\n\nTHE KERNEL IS WATCHING."
        )
    );

    rootDir.children.push(
        createFile(
            "AUTOEXEC.BAT",
            rootDir,
            "@ECHO OFF\nREM BACKSTAGE OS STARTUP SCRIPT\nLOAD KERNEL\nSTART USER SESSION"
        )
    );

    rootDir.children.push(
        createFile(
            "README.TXT",
            rootDir,
            "BACKSTAGE OS\n\nA PERSONAL COMPUTER ENVIRONMENT.\n\nTYPE HELP TO VIEW AVAILABLE COMMANDS."
        )
    );

    const forbiddenFile = secret.children.find(
        child => child.name === "DO_NOT_OPEN.TXT"
    );

    forbiddenFile.event = function(callback)
    {
        callback("");
        callback("[SYSTEM WARNING] UNAUTHORIZED FILE ACCESS.");
        callback("[SYSTEM WARNING] PLEASE CLOSE THIS FILE.");
    };

    const importantFile = downloads.children.find(
        child => child.name === "IMPORTANT.TXT"
    );

    importantFile.event = function(callback)
    {
        callback("");
        callback("...");
        callback("WHY DID YOU OPEN IT?");
    };

    logs.children.push(
        createFile(
            "UNKNOWN.LOG",
            logs,
            "[03:14:02] UNKNOWN PROCESS STARTED\n" +
            "[03:14:03] PROCESS HAS NO IDENTIFIER\n" +
            "[03:14:04] PROCESS TERMINATED\n" +
            "[03:14:05] PROCESS STARTED AGAIN"
        )
    );

    currentDir = user;
}