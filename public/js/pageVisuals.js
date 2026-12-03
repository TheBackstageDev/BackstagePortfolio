const pageVisuals = {
    ABOUT: [
        {
            file: "assets/me.png",
            x: 45,
            y: 2,
            color: "#39FF78"
        }
    ],
    CONTACT: [
        {
            file: "assets/contact.png",
            x: 42,
            y: 25,
            color: "#39FF78"
        }
    ],
    BACKSTAGE_OS: [
        {
            file: "assets/metasite.png",
            x: 52,
            y: 25,
            color: "#39FF78"
        }
    ],
    TBOR: [
        {
            file: "assets/tbor.png",
            x: 52,
            y: 25,
            color: "#39FF78"
        }
    ],
};

const projects = [
    {
        name: "GENESIS MD",
        directory: "MOLECULAR_DYNAMICS",
        status: "REWRITING",
        language: "C++",
        link: "github.com/TheBackstageDev/Genesis",
        description: [
            "A MOLECULAR DYNAMICS SIMULATION APPLICATION.",
            "THE PROJECT AIMS TO SIMULATE PARTICLE INTERACTIONS,",
            "WITH SUPPORT FOR CHEMICAL REACTIONS."
        ],
        technologies: ["C++20", "OPENGL", "DearIMGUI", "CMAKE"]
    },
    {
        name: "BACKSTAGE OS",
        directory: "BACKSTAGE_OS",
        status: "IN DEVELOPMENT",
        language: "JAVASCRIPT",
        link: "none",
        description: [
            "AN INTERACTIVE ASCII-BASED PORTFOLIO WEBSITE.",
            "DESIGNED TO RESEMBLE A PERSONAL COMPUTER SYSTEM.",
            "QUITE IRONIC TO BE IN THIS LIST."
        ],
        technologies: ["JAVASCRIPT", "HTML", "CSS", "NODE.JS"]
    },
    {
        name: "EPK",
        directory: "EPK",
        status: "IN DEVELOPMENT",
        language: "C",
        link: "none",
        description: [
            "A PERSONAL KNOWLEDGE DATABASE AND SERVER.",
            "INTENDED TO ORGANIZE, STORE AND RETRIEVE",
            "KNOWLEDGE, RESEARCH AND PERSONAL DOCUMENTATION."
        ],
        technologies: ["C", "TCP/IP", "WINSOCK"]
    },
    {
        name: "VULKAN ENGINE",
        directory: "VULKAN_ENGINE",
        status: "PAUSED",
        language: "C++",
        link: "github.com/TheBackstageDev/TheBackstageOfRealityGame",
        description: [
            "A GRAPHICS ENGINE PROJECT STARTED IN 2025.",
            "AN EXPLORATION OF LOW-LEVEL GRAPHICS",
            "PROGRAMMING AND RENDERING ARCHITECTURE.",
            "I PLAN ON TRANSFORMING IT INTO A GAME."
        ],
        technologies: ["C++", "CMAKE", "VULKAN"]
    },
    {
        name: "TARS AI",
        directory: "TARS_AI",
        status: "ENDED",
        language: "C++",
        link: "https://github.com/TheBackstageDev/Tars-AI",
        description: [
            "STARTED AS A LIBRARY FOR NEURAL NETWORKS.",
            "BECAME THE PROJECT FOR A SCIENCE FAIR.",
            "FEED-FOWARD NEURAL NETWORK THAT READS MNIST NUMBERS.",
            "CHECKERS AIS THAT USE EITHER NEURAL NETWORKS OR MINMAX."
        ],
        technologies: ["C++", "CMAKE", "SFML", "DearIMGUI"]
    },
    {
        name: "The Backstage of Reality (TBOR)",
        directory: "TBOR",
        language: "LUAU",
        status: "ENDED",
        link: "www.roblox.com/games/7554135818",
        description: [
            "MY FIRST TRUE CODING EXPERIENCE (2021 - 2023)",
            "IT IS A GAME ABOUT THE BACKROOMS CREEPY PASTA",
        ],
        technologies: ["Roblox"]
    }
];