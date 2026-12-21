import farmaciaImg from '../assets/farmacia.png';
import socketImg from '../assets/sockets_java.png';
import guaraninImg from '../assets/guaranin.png';
import todoImg from '../assets/todolist.png';
import steamImg from '../assets/steamanalytics.png';
import portfolioImg from '../assets/portfolio.png';
import logoImg from '../assets/logo.webp'

export const portfolio = {
  meta:{
    name: 'Gabriel Silva',
    role: 'Software Engineer',
  },
  hero: {
    bio: 'Software engineer focused on backend development with Java and Kotlin. I build scalable, well-tested applications, design relational databases, and explore full stack with React and TypeScript.',
    headline: 'BUILDING ROBUST BACKENDS WITH JAVA, KOTLIN & CLEAN ARCHITECTURE.',
    overline: 'SOFTWARE ENGINEER / JAVA & KOTLIN',
    ctaPrimary: {
      label: 'VIEW PROJECTS',
      href: '#projects'
    },
    ctaSecondary: {
      label: 'CONTACT',
      href: 'mailto:gabriel.silva@email.com'
    },
    imageAlt: 'Gabriel Silva — Software Engineer',
  },
  about: {
    headline: 'ABOUT ME',
    underline: 'GABRIEL SILVA - SOFTWARE ENGINEER',
    description: 'I am a software engineer with a strong foundation in object-oriented programming, data structures, and relational databases. My core stack is Java and Kotlin, with hands-on experience in JavaFX, socket programming, JDBC/SQL, and Gradle-based projects. I am currently expanding into full stack development with React and TypeScript, aiming to build systems that connect clean backend architecture with thoughtful, functional interfaces.',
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
      description: 'A simple task manager built with JavaFX and Gradle, focused on clean UI state and event-driven updates.',
      tech: ['Java', 'JavaFX', 'Gradle'],
      github: 'https://github.com/GabrielGit10110/ToDoListJAVAFX',
      image: todoImg
    },
    {
      id: 5,
      title: "STEAM DATA ANALYZER",
      description: "A Java CLI tool that processes 83k+ SteamCharts records — filtering games by year, month, average players, and name, with CSV export. A hands-on exercise in MVC architecture, Streams, and file I/O.",
      tech: ["Java", "MVC", "Streams", "CSV", "CLI"],
      github: "https://github.com/GabrielGit10110/SteamDataAnalyzer",
      image: steamImg
    },
    {
      id: 6,
      title: 'PORTFOLIO (THIS SITE)',
      description: 'This portfolio: a single-page React app following an editorial design system with a strict palette, flat geometry, and zero-radius components.',
      tech: ['React', 'Vite', 'CSS', 'Design System'],
      github: 'https://github.com/GabrielGit10110/New-Portfolio',
      image: portfolioImg
    }
  ]
};

// Export de conveniência para compatibilidade
export const projects = portfolio.projects;
