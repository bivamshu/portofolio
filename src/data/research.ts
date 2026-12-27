
export type ResearchArea = {
    number: string;
    category: string;
    title: string;
    description: string;
    topics: string[];
    status: string;
    // Optional: the title links here when set.
    url?: string;
  };

export const RESEARCH_AREAS: ResearchArea[] = [
    {
      number: "01",
      category: "INTERPRETABILITY · LANGUAGE MODELS",
      title: "PROBE: Who Did What to Whom?",
      description:
        "Do language models understand meaning, or only patterns in the words? We test whether they can tell who acts and who is acted upon in English and Nepali, two languages that mark it in very different ways.",
      topics: ["Probing", "Semantic Roles", "Nepali"],
      status: "Team Research",
    },
    {
      number: "02",
      category: "GRAPH THEORY · COGNITIVE SCIENCE",
      title: "Graphing the Mind",
      description:
        "What does a language look like as a network? We turned word associations into a graph of 24,657 words and 279,410 connections. How the words are wired together told us more than the distance between them.",
      topics: ["Graph Theory", "Network Science", "Word Association"],
      status: "Team Research · Complete",
      url: "https://github.com/strontium-rn/semantic_graph",
    },
    {
      number: "03",
      category: "MODEL COMPRESSION · DISTILLATION",
      title: "Smaller Language Models for Nepali",
      description:
        "Can a large language model be made small enough to run cheaply and still be good at Nepali? We are studying pruning guided by Nepali text, followed by knowledge distillation to recover what was lost.",
      topics: ["Knowledge Distillation", "Pruning", "Low-Resource Languages"],
      status: "Team Research · In Progress",
    },
    {
      number: "04",
      category: "COMPUTER SCIENCE",
      title: "Software Architecture & Systems",
      description:
        "Exploring how software systems are designed, structured, and scaled. Current interests include backend architecture, databases, distributed systems, and the engineering principles behind reliable applications.",
      topics: ["Backend Engineering", "Databases", "System Design"],
      status: "Active Learning",
    },
    {
      number: "05",
      category: "ASTRONOMY & PHYSICS",
      title: "Understanding the Universe",
      description:
        "Studying the mathematical and physical foundations of astronomy, from classical mechanics and orbital motion to astrophysics and planetary exploration.",
      topics: ["Classical Mechanics", "Astrophysics", "Space Exploration"],
      status: "Independent Study",
    },
    {
      number: "06",
      category: "ARTIFICIAL INTELLIGENCE",
      title: "AI & Intelligent Automation",
      description:
        "Investigating how machine learning and AI tools can be applied to practical software problems, research workflows, and creative production systems.",
      topics: ["AI Applications", "Automation", "Machine Learning"],
      status: "Exploration",
    },
    {
      number: "07",
      category: "ENGINEERING",
      title: "Technology & Infrastructure",
      description:
        "Learning about the infrastructure that powers modern technology, including cloud computing, deployment, networking, and the engineering challenges behind large-scale systems.",
      topics: ["Cloud Computing", "DevOps", "Infrastructure"],
      status: "Exploration",
    },
  ];
  