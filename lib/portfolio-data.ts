export const portfolioData = {
  personal: {
    name: "John Developer",
    title: "Full Stack Developer",
    tagline: "Building the future, one line of code at a time",
    bio: "Passionate full-stack developer with 5+ years of experience creating innovative web applications. I specialize in modern JavaScript frameworks, cloud technologies, and user-centered design.",
    email: "john@developer.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "https://johndeveloper.dev",
    social: {
      github: "https://github.com/johndeveloper",
      linkedin: "https://linkedin.com/in/johndeveloper",
      twitter: "https://twitter.com/johndeveloper",
      instagram: "https://instagram.com/johndeveloper",
    },
  },

  skills: [
    { name: "JavaScript", level: 95, category: "Frontend" },
    { name: "TypeScript", level: 90, category: "Frontend" },
    { name: "React", level: 95, category: "Frontend" },
    { name: "Next.js", level: 90, category: "Frontend" },
    { name: "Vue.js", level: 80, category: "Frontend" },
    { name: "HTML/CSS", level: 95, category: "Frontend" },
    { name: "Tailwind CSS", level: 90, category: "Frontend" },
    { name: "Node.js", level: 85, category: "Backend" },
    { name: "Python", level: 80, category: "Backend" },
    { name: "PostgreSQL", level: 85, category: "Database" },
    { name: "MongoDB", level: 80, category: "Database" },
    { name: "AWS", level: 75, category: "Cloud" },
    { name: "Docker", level: 70, category: "DevOps" },
    { name: "Git", level: 90, category: "Tools" },
  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
      image: "/modern-ecommerce-dashboard.png",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
      liveUrl: "https://ecommerce-demo.com",
      githubUrl: "https://github.com/johndeveloper/ecommerce-platform",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "Collaborative task management application with real-time updates, team collaboration, and project tracking.",
      image: "/task-management-app.png",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
      liveUrl: "https://taskmanager-demo.com",
      githubUrl: "https://github.com/johndeveloper/task-manager",
      featured: true,
    },
    {
      id: 3,
      title: "Weather Analytics Dashboard",
      description:
        "Real-time weather data visualization with interactive charts, forecasting, and location-based insights.",
      image: "/weather-analytics-dashboard-charts.jpg",
      technologies: ["Vue.js", "D3.js", "Python", "FastAPI", "Chart.js"],
      liveUrl: "https://weather-analytics.com",
      githubUrl: "https://github.com/johndeveloper/weather-dashboard",
      featured: false,
    },
    {
      id: 4,
      title: "Social Media API",
      description:
        "RESTful API for social media platform with authentication, real-time messaging, and content management.",
      image: "/api-documentation-interface.png",
      technologies: ["Node.js", "Express", "JWT", "Redis", "PostgreSQL"],
      liveUrl: "https://social-api-docs.com",
      githubUrl: "https://github.com/johndeveloper/social-api",
      featured: false,
    },
  ],

  services: [
    {
      title: "Web Development",
      description: "Custom web applications built with modern frameworks and best practices.",
      icon: "Code",
      features: ["Responsive Design", "Performance Optimization", "SEO Friendly", "Cross-browser Compatibility"],
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      icon: "Smartphone",
      features: ["React Native", "Flutter", "Native iOS/Android", "App Store Deployment"],
    },
    {
      title: "Database Design",
      description: "Scalable database architecture and optimization for high-performance applications.",
      icon: "Database",
      features: ["SQL/NoSQL Design", "Performance Tuning", "Data Migration", "Backup Strategies"],
    },
    {
      title: "Cloud Solutions",
      description: "Cloud infrastructure setup, deployment, and maintenance on AWS, Azure, and GCP.",
      icon: "Cloud",
      features: ["Infrastructure as Code", "Auto Scaling", "Monitoring", "Security Best Practices"],
    },
    {
      title: "API Development",
      description: "RESTful and GraphQL APIs with comprehensive documentation and testing.",
      icon: "Server",
      features: ["REST/GraphQL", "Authentication", "Rate Limiting", "API Documentation"],
    },
    {
      title: "Consulting",
      description: "Technical consulting and code reviews to improve your development processes.",
      icon: "Users",
      features: ["Code Reviews", "Architecture Planning", "Team Training", "Best Practices"],
    },
  ],

  experience: [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description:
        "Lead development of enterprise web applications serving 100k+ users. Architected microservices infrastructure and mentored junior developers.",
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "Remote",
      period: "2020 - 2022",
      description:
        "Built and maintained multiple client projects using React, Node.js, and AWS. Improved application performance by 40% through optimization techniques.",
    },
    {
      title: "Frontend Developer",
      company: "WebAgency Pro",
      location: "Los Angeles, CA",
      period: "2019 - 2020",
      description:
        "Developed responsive websites and web applications for various clients. Collaborated with designers to implement pixel-perfect UI/UX designs.",
    },
  ],

  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of California, Berkeley",
      location: "Berkeley, CA",
      period: "2015 - 2019",
      description:
        "Graduated Magna Cum Laude. Relevant coursework: Data Structures, Algorithms, Database Systems, Software Engineering.",
    },
  ],
}
