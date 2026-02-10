export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements?: string[];
  technologies?: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "1",
    role: "Practicante Profesional",
    company: "Banco de la República de Colombia",
    period: "Jul 2023 – Dic 2023",
    description:
      "Participación en proyectos tecnológicos orientados a la automatización de procesos y mejora de la eficiencia organizacional dentro de un entorno institucional.",
    achievements: [
      "Análisis y optimización de procesos operativos mediante automatización",
      "Participación en proyectos tecnológicos bajo metodologías ágiles",
      "Elaboración de casos de uso e historias de usuario",
      "Documentación técnica y creación de manuales de usuario",
    ],
    technologies: [
      "Power Automate",
      "Power Apps",
      "Microsoft 365",
      "SQL Server",
    ],
  },
  {
    id: "2",
    role: "Front-End Developer (Freelance)",
    company: "Proyecto independiente",
    period: "Feb 2023 – Mar 2023",
    description:
      "Desarrollo completo de un sitio web para una institución educativa, desde el diseño hasta la implementación final.",
    achievements: [
      "Diseño e implementación de interfaces centradas en usabilidad y UX",
      "Pruebas de funcionalidad multiplataforma",
      "Entregas iterativas con retroalimentación continua del cliente",
      "Optimización de compatibilidad entre navegadores y dispositivos",
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
    ],
  },
];


export const education = [
  {
    id: "1",
    degree: "Ingeniería de Sistemas",
    institution: "Universidad del Magdalena",
    period: "Diciembre 2024",
    description: "Formación en programación, bases de datos y desarrollo de software.",
  },
];