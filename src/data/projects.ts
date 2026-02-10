export interface Project {
  id: string;
  title: string;
  description: string;
  features?: string[];
  technologies: string[];
  type?: string;
  link?: string;
  repoLink?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Sistema de Votación Web",
    description:
      "Sistema web para gestión de votos electrónicos en entorno académico con arquitectura cliente-servidor.",
    features: [
      "Validación de usuarios",
      "Registro de votos en tiempo real",
      "Generación de reportes",
    ],
    technologies: ["JavaScript", "PHP", "SQL"],
    type: "Proyecto académico",
  },
  {
    id: "2",
    title: "Traductor de Español a Inglés",
    description:
      "Aplicación en Python para análisis de texto mediante estructuras léxicas, sintácticas y semánticas usando un parser personalizado.",
    features: [
      "Análisis léxico",
      "Análisis sintáctico",
      "Análisis semántico",
    ],
    technologies: ["Python"],
    type: "Proyecto académico",
  },
  {
    id: "3",
    title: "Traductor de Lenguaje de Señas (Android)",
    description:
      "Aplicación móvil enfocada en accesibilidad para facilitar la comunicación inclusiva.",
    features: [
      "Aplicación móvil Android",
      "Enfoque en accesibilidad",
      "Comunicación inclusiva",
    ],
    technologies: ["MIT App Inventor"],
    type: "Proyecto académico",
  },
   {
  id: "4",
  title: "DevJobs Bootcamp – Plataforma de Empleos FullStack",
  description:
    "Proyecto desarrollado como parte de un bootcamp intensivo de desarrollo web que consistió en la construcción de una plataforma para buscar y listar vacantes para desarrolladores. Implementé tanto lógica del frontend como del backend, trabajando con REST APIs, manejo de datos, vistas dinámicas y filtros de búsqueda.",
  features: [
    "Búsqueda y listado de ofertas de empleo",
    "Filtrado y paginación de resultados",
    "Integración de frontend y backend",
    "Consumo de APIs para mostrar datos dinámicos",
    "Componentes reutilizables",
  ],
  technologies: [
    "React",
    "JavaScript",
    "Node.js",
    "REST APIs",
  ],
  type: "Proyecto bootcamp/comunitario",
  link: "https://dev-jobs-bootcamp.vercel.app",
  repoLink: "https://github.com/tavowb/DevJobs-bootcamp"
}
 
];
