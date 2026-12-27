
export type Project = {
    number: string;
    category: string;
    title: string;
    subtitle: string;
    description: string;
    technologies: string[];
    status: string;
    theme: "burgundy" | "ink" | "muted";
    // Optional: a screenshot in public/projects, shown in place of the big title.
    image?: { src: string; alt: string };
    // Optional: links only appear on the card when set.
    githubUrl?: string;
    demoUrl?: string;
  };

export const PROJECTS: Project[] = [
    {
      number: "01",
      category: "Game · Web",
      title: "Checkmate",
      subtitle: "A story about chess, and the people you play it with",
      description:
        "A chess story told in episodes, with a town to explore, tournaments, puzzles and opponents powered by Stockfish. It needs no account and keeps working offline.",
      technologies: ["TypeScript", "React", "Stockfish"],
      status: "In Development",
      theme: "ink",
      image: { src: "/projects/checkmate.webp", alt: "A chess game in progress" },
      githubUrl: "https://github.com/bivamshu/Checkmate",
    },
    {
      number: "02",
      category: "Game · Godot",
      title: "PASAL",
      subtitle: "A small Nepali shop you run by hand",
      description:
        "Buy supplies, fold momo, toss chow mein, look after your regulars and make the rent across a 21-day story. Festivals like Dashain, Tihar and Holi change the street and the shop.",
      technologies: ["Godot", "GDScript"],
      status: "Playable",
      theme: "ink",
      image: { src: "/projects/pasal.webp", alt: "The shop decorated for Holi" },
      githubUrl: "https://github.com/bivamshu/pasal",
    },
    {
      number: "03",
      category: "Game · Chess Engine",
      title: "chessPygame",
      subtitle: "A chess game with an engine I wrote myself",
      description:
        "Play against eight versions of my own chess engine. It also trains puzzles, openings and endgames, and reviews your games to turn mistakes into practice.",
      technologies: ["Python", "Pygame", "Stockfish"],
      status: "In Development",
      theme: "ink",
      image: { src: "/projects/chess-pygame.webp", alt: "A game against the engine, with the move list" },
      githubUrl: "https://github.com/bivamshu/chessPygame",
    },
    {
      number: "04",
      category: "Web · Dashboard",
      title: "SportSphere",
      subtitle: "A football dashboard",
      description:
        "Simulated live matches, league tables, player profiles and a predictor. A design demo with made-up scores.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      status: "Demo",
      theme: "ink",
      image: { src: "/projects/sportsphere.webp", alt: "The dashboard with live matches" },
    },
    {
      number: "05",
      category: "Backend Engineering · Fintech",
      title: "FinCore",
      subtitle: "A backend-focused fintech application",
      description:
        "A simulated digital wallet, at an early stage: deposits, withdrawals and a transaction history in plain Java. A Spring Boot API and PostgreSQL come next.",
      technologies: ["Java"],
      status: "In Development",
      theme: "burgundy",
    },
    {
      number: "06",
      category: "Full-Stack Development · Platform",
      title: "KU Placement Cell",
      subtitle: "Connecting students with opportunities",
      description:
        "A university placement platform designed to connect students and companies. Its features include student and company profiles, CV uploads, matching, chat, and an administrative review process for company registrations.",
      technologies: ["TypeScript", "Express", "PostgreSQL", "Supabase", "Redis"],
      status: "In Development",
      theme: "ink",
      githubUrl: "https://github.com/bivamshu/KUPlacementCell",
    },
    {
      number: "07",
      category: "DevOps · CI/CD & Monitoring",
      title: "KUPC Delivery",
      subtitle: "A pipeline that practises its own rollback",
      description:
        "Every change to KU Placement Cell is tested, packed into Docker images and started like a real release. The pipeline then ships a broken version to check the site rolls back, and stops a service to check an alert arrives. Built with AI assistance; a live server comes next.",
      technologies: ["GitHub Actions", "Docker", "Prometheus", "Grafana"],
      status: "In Development",
      theme: "ink",
      image: { src: "/projects/kupc-monitoring.webp", alt: "The Grafana dashboard during a test release" },
      githubUrl: "https://github.com/bivamshu/KUPlacementCell",
    },
    {
      number: "08",
      category: "Full-Stack · Machine Learning",
      title: "Book Tracker",
      subtitle: "A private library, reader and recommender",
      description:
        "Reads EPUBs and PDFs, tracks what you have read, and suggests books from your own ratings. It works offline and syncs between computer and phone.",
      technologies: ["Python", "React", "TypeScript", "SQLite"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/books.webp", alt: "Book recommendations based on past ratings" },
      githubUrl: "https://github.com/bivamshu/book-recommender",
    },
    {
      number: "09",
      category: "Web · Security",
      title: "Vault Key",
      subtitle: "A password manager that stays on your device",
      description:
        "Keeps logins in a vault encrypted with AES-256, opened by one master password. It generates strong passwords, spots weak ones, and has no account or server.",
      technologies: ["React", "JavaScript", "Web Crypto"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/vault-key.webp", alt: "The vault with example logins" },
      githubUrl: "https://github.com/bivamshu/Vault-Key-",
    },
    {
      number: "10",
      category: "Simulation · Physics",
      title: "N-Body Simulator",
      subtitle: "Gravity in the browser",
      description:
        "Colliding galaxies, planets and three-body orbits, using the Barnes-Hut method to handle thousands of bodies. Written without any libraries.",
      technologies: ["JavaScript", "Canvas"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/n-body.webp", alt: "Two galaxies colliding" },
      githubUrl: "https://github.com/bivamshu/n-body-simulator",
    },
    {
      number: "11",
      category: "Simulation · Statistics",
      title: "Galton Board",
      subtitle: "A thousand balls build a bell curve",
      description:
        "Every ball is a physics body, and nothing tells it where to land. The board compares the result with the binomial distribution.",
      technologies: ["Godot", "GDScript"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/galton.webp", alt: "A finished run beside the binomial curve" },
      githubUrl: "https://github.com/bivamshu/Galton-Board-simulation",
    },
    {
      number: "12",
      category: "Simulation · Physics",
      title: "Perpetual Motion",
      subtitle: "The desk toy that seems to run for ever",
      description:
        "A ball that keeps circling, until you reveal the electromagnet hidden in the base and switch it off. A graph follows its energy.",
      technologies: ["Godot", "GDScript"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/perpetual.webp", alt: "The machine with its hidden magnet showing" },
      githubUrl: "https://github.com/bivamshu/Perpetual-Motion-",
    },
    {
      number: "13",
      category: "Desktop · Finance",
      title: "Expense Manager",
      subtitle: "A desktop app for keeping track of money",
      description:
        "Accounts, income and expenses with monthly totals, categories, search and CSV export. Everything is stored on your own computer.",
      technologies: ["Python", "Tkinter", "SQLite"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/expenses.webp", alt: "The main window with example data" },
      githubUrl: "https://github.com/bivamshu/expenseManager",
    },
    {
      number: "14",
      category: "Game · Team Project",
      title: "Typescape",
      subtitle: "Type to run, type to jump",
      description:
        "A typing game set in a cave, where every word keeps you moving before the time runs out. Built with three teammates.",
      technologies: ["Godot", "GDScript"],
      status: "Complete",
      theme: "ink",
      image: { src: "/projects/typescape.webp", alt: "Running through the first level" },
      githubUrl: "https://github.com/bivamshu/TypescapeN",
    },
  ];
  