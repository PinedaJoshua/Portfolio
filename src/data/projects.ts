export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Nutritional Meal Classifier",
    description:
      "AI-powered application for classifying meals based on nutritional content. Built with React, Node.js, and TensorFlow.",
    tags: ["React", "Node.js", "TensorFlow", "Python"],
    github: "https://github.com/PinedaJoshua/Nutritional-Meal-Classifier",
    live: "https://nutritional-meal-classifier.vercel.app/",
  },
  {
    id: 2,
    title: "Real-Time Chat App",
    description:
      "WebSocket-powered chat application with rooms, direct messages, and online presence indicators.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com/joshuapineda",
  },
  {
    id: 3,
    title: "Task Management API",
    description:
      "RESTful API with JWT auth, role-based access control, and real-time notifications via webhooks.",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis"],
    github: "https://github.com/joshuapineda",
    live: "https://example.com",
  },
  {
    id: 4,
    title: "Dev Portfolio Builder",
    description:
      "Drag-and-drop portfolio generator that exports to a static site. Supports custom themes and domains.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/joshuapineda",
    live: "https://example.com",
  },
];
