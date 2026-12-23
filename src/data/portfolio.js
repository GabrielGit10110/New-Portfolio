import farmaciaImg from '../assets/farmacia.png';
import socketImg from '../assets/sockets_java.png';
import guaraninImg from '../assets/guaranin.png';
import todoImg from '../assets/todolist.png';
import steamImg from '../assets/steamanalytics.png';
import portfolioImg from '../assets/portfolio.png';
import logoImg from '../assets/logo_gabs.svg'

export const portfolio = {
  meta:{
    name: 'Gabriel Silva',
    role: 'Software Engineer',
  },
  hero: {
    bio: 'Analysis and Systems Development student at FATEC and IT intern at Metrô de São Paulo. I build backend applications with Java and Python, automate workflows with Power Platform, and turn messy data into clear reports. I care about clean code, solid data structures, and solutions that actually make someone\'s day easier.',
    headline: 'BUILDING RELIABLE SYSTEMS — FROM BACKEND TO AUTOMATION.',
    overline: 'SOFTWARE ENGINEER / JAVA & KOTLIN',
    ctaPrimary: {
      label: 'VIEW PROJECTS',
      href: '#projects'
    },
    ctaSecondary: {
      label: 'CONTACT',
      href: 'mailto:gabrieldeoliveiralimasilva@gmail.com'
    },
    imageAlt: 'Gabriel Silva — Software Engineer',
  },
  about: {
    headline: 'ABOUT ME',
    underline: 'GABRIEL SILVA - SOFTWARE ENGINEER',
    description: 'I\'m Gabriel, a developer who enjoys understanding how systems work under the hood — and then making them work better. My background is in Java, Python, and relational databases: object-oriented design, data structures, and SQL are the tools I reach for first. At the Metrô de São Paulo, I apply that foundation to real problems — automating data flows with Power Automate, building low-code apps in Power Apps, and shaping content governance on SharePoint. Outside of work, I\'m studying Analysis and Systems Development at FATEC and building small projects to sharpen my backend and data skills. I\'m currently expanding into full-stack work with React and TypeScript.',
    ctaPrimary: {
      label: 'Github',
      href: ''
    },
    ctaSecondary: {
      label: 'Email',
      href: ''
    },
    image: logoImg
  },
  projects: [
    {
      id: 1,
      title: 'GUARANIN API (TCC)',
      description: 'REST API built with Kotlin and Spring Boot to combat digital addiction. JWT + Spring Security auth, user/mascot/app/URL management, usage history and goals, MySQL and Redis persistence, Swagger/OpenAPI docs.',
      tech: ['Kotlin', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Redis'],
      github: 'https://github.com/Biel314/Guaranin',
      image: guaraninImg
    },
    {
      id: 2,
      title: 'ACADEMIC PHARMACY SYSTEM',
      description: 'Desktop CRUD system built with Java and JavaFX for managing a pharmacy\'s academic records. Full interface, validation, and persistence layer.',
      tech: ['Java', 'JavaFX', 'CRUD', 'Desktop'],
      github: 'https://github.com/GabrielGit10110/FarmaciaPopular',
      image: farmaciaImg 
    },
    {
      id: 3,
      title: 'SOCKET PROGRAMMING LAB',
      description: 'Java socket experiments covering four network scenarios — connection handling, message exchange, and concurrency behavior.',
      tech: ['Java', 'Sockets', 'TCP', 'Concurrency'],
      github: 'https://github.com/GabrielGit10110/SocketsWithJava',
      image: socketImg
    },
    {
      id: 4,
      title: 'JAVAFX TODO APP',
      description: 'A desktop task manager built with JavaFX and Gradle. I used it to practice event-driven UI updates and keeping state predictable — small app, but it taught me a lot about separating UI from logic.',
      tech: ['Java', 'JavaFX', 'Gradle'],
      github: 'https://github.com/GabrielGit10110/ToDoListJAVAFX',
      image: todoImg
    },
    {
      id: 5,
      title: "STEAM DATA ANALYZER",
      description: "A CLI tool that reads 83k+ SteamCharts records and lets you filter games by year, month, average players, or name. It exports clean CSVs and helped me get comfortable with streams, file I/O, and data shaping in Java.",
      tech: ["Java", "MVC", "Streams", "CSV", "CLI"],
      github: "https://github.com/GabrielGit10110/SteamDataAnalyzer",
      image: steamImg
    },
    {
      id: 6,
      title: 'PORTFOLIO (THIS SITE)',
      description: 'A single-page React app with an editorial design system: strict palette, flat geometry, and zero-radius components. Built to present backend and automation work without the usual template look.',
      tech: ['React', 'Vite', 'CSS', 'Design System'],
      github: 'https://github.com/GabrielGit10110/New-Portfolio',
      image: portfolioImg
    }
  ]
};

// Export de conveniência para compatibilidade
export const projects = portfolio.projects;
