export const portfolio = {
  hero: {
    overline: "PORTFOLIO / BACKEND JAVA & KOTLIN",
    title: "ROBUST CODE. CLEAN ARCHITECTURE.",
    description: "Backend developer specialized in Java, Kotlin, and Spring Boot. I build scalable systems, resilient APIs, and clean architectures that solve real business problems.",
    ctaPrimary: { label: "VIEW PROJECTS", href: "#projects" },
    ctaSecondary: { label: "CONTACT", href: "#contact" },
    imageAlt: "Software architecture illustration with layers and data flows"
  },
  about: {
    overline: "ABOUT",
    title: "Software engineering focused on quality",
    description: "With 5+ years of backend experience, I work on the design and implementation of distributed systems, microservices, and CI/CD pipelines. I believe clean code, automated tests, and living documentation are the foundation of lasting products.",
    stack: ["Java 17/21", "Kotlin", "Spring Boot 3", "PostgreSQL", "Redis", "Kafka", "Docker", "Kubernetes", "AWS", "JUnit", "ArchUnit"]
  },
  projects: [
    {
      id: 1,
      title: "Payments Platform",
      description: "High-volume transaction processing system with idempotency, automatic reconciliation, and complete audit trail.",
      tags: ["Java 21", "Spring Boot 3", "PostgreSQL", "Kafka", "Docker"],
      link: "#",
      image: "/assets/project-payments.png"
    },
    {
      id: 2,
      title: "Unified Notifications API",
      description: "Multi-channel gateway (email, SMS, push, WhatsApp) with priority queues, exponential retry, and versioned templates.",
      tags: ["Kotlin", "Spring Boot", "Redis", "RabbitMQ", "Kubernetes"],
      link: "#",
      image: "/assets/project-notifications.png"
    },
    {
      id: 3,
      title: "Distributed Scheduling Engine",
      description: "Fault-tolerant scheduler for recurring and one-off jobs, with partitioning, leader election, and Prometheus metrics.",
      tags: ["Java", "Spring Boot", "PostgreSQL", "Zookeeper", "Prometheus"],
      link: "#",
      image: "/assets/project-scheduler.png"
    }
  ],
  contact: {
    overline: "CONTACT",
    title: "Let's build something robust together?",
    description: "Open to backend opportunities (Java/Kotlin), system architecture, and technical leadership. I respond within 24h.",
    email: "dev@exemplo.com",
    linkedin: "https://linkedin.com/in/exemplo",
    github: "https://github.com/exemplo"
  }
};
