export interface Skill {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate" | "Beginner";
  category: "Frontend" | "Backend" | "Databases" | "Data" | "Tools" | "Automation" | "Soft Skills";
}

export const skills: Skill[] = [
  // Frontend
  { name: "React.js", level: "Advanced", category: "Frontend" },
  { name: "Next.js", level: "Intermediate", category: "Frontend" },
  { name: "JavaScript", level: "Advanced", category: "Frontend" },
  { name: "Tailwind CSS", level: "Intermediate", category: "Frontend" },
  { name: "HTML", level: "Advanced", category: "Frontend" },
  { name: "CSS", level: "Advanced", category: "Frontend" },

  // Backend
  { name: "Node.js", level: "Beginner", category: "Backend" }, // en formación
  { name: "PHP", level: "Intermediate", category: "Backend" },
  { name: "Java", level: "Intermediate", category: "Backend" },
  { name: "C#", level: "Beginner", category: "Backend" },
  { name: "Python", level: "Intermediate", category: "Backend" },

  // Databases
  { name: "MySQL", level: "Intermediate", category: "Databases" },
  { name: "SQL Server", level: "Intermediate", category: "Databases" },
  { name: "Oracle", level: "Beginner", category: "Databases" },

  // Data & Analytics
  { name: "Power BI", level: "Intermediate", category: "Data" },
  { name: "NumPy", level: "Beginner", category: "Data" },
  { name: "OpenCV", level: "Beginner", category: "Data" },

  // APIs & Tools
  { name: "Git", level: "Advanced", category: "Tools" },
  { name: "Postman", level: "Intermediate", category: "Tools" },
  { name: "Consumo de APIs REST", level: "Intermediate", category: "Tools" },
  { name: "JSON", level: "Intermediate", category: "Tools" },

  // Automation & Platforms
  { name: "Power Automate", level: "Intermediate", category: "Automation" },
  { name: "Power Apps", level: "Intermediate", category: "Automation" },
  { name: "Microsoft 365", level: "Intermediate", category: "Automation" },
];
