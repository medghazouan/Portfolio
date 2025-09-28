import { Github, Linkedin, Mail, Globe, Server, Database, Cpu, Briefcase, GraduationCap } from 'lucide-react';

export const personalInfo = {
    name: "Mohamed Ghazouan",
    title: "Full-Stack Developer",
    tagline: "Turning Ideas Into Digital Reality",
    location: "Marrakech, Morocco",
    email: "ghezouanmohamed02@gmail.com",
    github: "https://github.com/medghazouan",
    linkedin: "https://linkedin.com/in/mohamed-ghazouan",
    cvUrl: "src/assets/Ghazouan_cv.pdf", 
    aboutMe: "I'm a passionate full-stack developer who loves turning complex problems into elegant solutions. My journey in tech started with curiosity and has evolved into a career focused on building impactful web applications. I specialize in building scalable web applications using modern technologies and thrive on collaborative projects where I can implement clean, efficient code.",
    careerGoal: "Seeking a challenging Full-Stack Developer role where I can apply advanced skills in modern frameworks to deliver high-quality, impactful software solutions."
};

export const skillsData = [
    { 
      icon: <Globe className="w-6 h-6" />, 
      name: "Frontend Development", 
      category: "Intermediate",
      techs: ["React", "TypeScript", "Tailwind CSS", "Bootstrap"],
      color: "from-cyan-500 to-blue-500"
    },
    { 
      icon: <Server className="w-6 h-6" />, 
      name: "Backend & APIs", 
      category: "Intermediate",
      techs: ["Laravel", "REST APIs", "JWT Auth", "PHP"],
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: <Database className="w-6 h-6" />, 
      name: "Data & DevOps", 
      category: "Intermediate",
      techs: ["MySQL", "MongoDB", "Git", "Docker", "CI/CD"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      name: "Software Practices",
      category: "Advanced",
      techs: ["Algorithms", "Clean Code", "System Design", "Agile/Scrum", "Testing"],
      color: "from-green-500 to-emerald-500"
    }
];

export const projectsData = [
    {
      title: "GED Platform – Menara Holding",
      description: "Enterprise web platform for electronic document management to centralize, secure, and share company files with role-based access control and audit trails for 500+ users.",
      tech: ["Laravel", "PHP", "MySQL", "JavaScript", "HTML", "CSS"],
      image: "/project-ged-preview.webp", // Add a placeholder image path
      liveLink: null,
      githubLink: null,
      features: ["Secure File Management", "Role-Based Access Control", "Advanced Search", "Audit Trail", "500+ User Scale"],
      type: "Enterprise Application",
      year: "2025"
    },
    {
      title: "Delivery Management System",
      description: "A comprehensive full-stack application for managing delivery operations with real-time order tracking, courier assignment, and status updates, built using modern stack best practices.",
      tech: ["React", "Laravel", "MySQL", "RESTful API", "WebSockets"],
      image: "/project-delivery-preview.webp", // Add a placeholder image path
      liveLink: "", // Example live link
      githubLink: "https://github.com/medghazouan/delivery-management",
      features: ["Real-time Tracking", "Courier Management", "Order Processing Dashboard", "Automated Status Updates"],
      type: "Academic Project",
      year: "2025"
    },
    // Add more projects here!
];

export const timelineData = [
    {
      year: "2025",
      title: "Software Development Intern",
      company: "Menara Holding",
      description: "Built the core components of an enterprise GED platform, resulting in a 30% reduction in document retrieval time for over 500 users.",
      icon: <Briefcase className="w-5 h-5" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      year: "2023-2025",
      title: "Full-Stack Development Degree",
      company: "OFPPT",
      description: "Mastered modern web technologies, software architecture principles, and agile methodologies, focusing on building scalable and maintainable applications.",
      icon: <GraduationCap className="w-5 h-5" />,
      color: "from-cyan-500 to-blue-500"
    }
];