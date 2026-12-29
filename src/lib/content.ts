export const profile = {
  name: "Binayak Mohanta",
  role: "Applied ML & Software",
  location: "Kolkata, West Bengal",
  email: "binayakmohanta3124@gmail.com",
  phone: "+91 9717060310",
  github: "https://github.com/BinayakMohanta",
  linkedin: "https://www.linkedin.com/in/binayakmohanta/",
  resume: "/Binayak_Resume.pdf",
  positioning:
    "I build the tools that take friction out of work — Python, ML and web apps, from an internal portal at Hindustan Aeronautics to a model that reads crop yield from orbit.",
  summary: [
    "I'm a final-year computer science student who likes the part of software other people use every day. At Hindustan Aeronautics I built a centralized HR portal on ASP, Python and Oracle that streamlined internal workflows for the HR department.",
    "Around that: ML pipelines on satellite imagery, an analytics platform that segments customers and predicts churn, and a real-time multiplayer app live on Vercel. I explain models, not just train them — SHAP is how I make the output readable to people who don't read code.",
  ],
};

export const metrics = [
  { value: 0.85, prefix: "R² ", decimals: 2, label: "Crop-yield model accuracy on satellite + climate data" },
  { value: 3, label: "Projects built end to end — analytics, ML and a live real-time app" },
  { value: 8.72, suffix: "/10", decimals: 1, label: "CGPA through sixth semester, BTech CSE" },
  { value: 70, suffix: "+", label: "Problems solved on HackerRank, active on CodeChef" },
];

export const fit = [
  { ask: "Build tools people actually use", proof: "A centralized HR web portal for a non-technical team, on ASP, Python and Oracle — inside legacy infrastructure.", where: "HAL · Developer Intern" },
  { ask: "Script and automate with Python & JS", proof: "Automated Python data pipelines and optimized Oracle queries; a React + Node.js + Socket.IO app; Flask and FastAPI.", where: "HAL · Treasure Hunt" },
  { ask: "Ship it so it's reachable", proof: "Treasure Hunt is live on Vercel, YieldSense runs as a Streamlit dashboard, and this site is deployed too.", where: "Treasure Hunt · YieldSense" },
  { ask: "Explain technical ideas plainly", proof: "SHAP explainability turns model output into drivers a non-ML reader can act on; Power BI dashboards for business users; workshops led at Aaruush.", where: "YieldSense · OmniStyle · Aaruush" },
  { ask: "Let data decide what to fix next", proof: "Customer segmentation and churn prediction surfaced the retention drivers behind OmniStyle's sales.", where: "OmniStyle" },
];

export const experience = [
  {
    org: "Hindustan Aeronautics Limited (HAL)", role: "Developer Intern", period: "Dec 2025 — Jan 2026", place: "Barrackpore, Kolkata",
    points: [
      "Engineered a centralized HR web portal using ASP, Python and Oracle, streamlining internal workflows and speeding up access to organizational data.",
      "Built automated Python data pipelines and optimized Oracle queries, keeping the portal compatible with the organization's legacy infrastructure.",
    ],
  },
  {
    org: "Aaruush, SRM IST", role: "Committee Head", period: "Aug 2024 — Jul 2026", place: "SRM IST",
    points: [
      "Led workshops on business, entrepreneurship and logical thinking, coordinating teams and event operations.",
      "Managed stakeholder communication, planning and execution across multiple activities at SRM's flagship fest.",
    ],
  },
];

export type Project = {
  index: string; title: string; year: string; status: "Live" | "Shipped"; premise: string;
  outcomes: string[]; stack: string[]; github?: string; demo?: string;
};

export const projects: Project[] = [
  {
    index: "01", title: "OmniStyle — customer analytics", year: "2026", status: "Shipped",
    premise: "An analytics platform that turns raw customer and sales data into decisions a retail team can act on.",
    outcomes: [
      "End-to-end platform analysing customer behaviour, sales performance and loyalty trends across Python, MongoDB and SQL.",
      "Power BI dashboards plus ML for customer segmentation and churn prediction, identifying the key retention drivers.",
    ],
    stack: ["Python", "Pandas", "MongoDB", "MySQL", "Power BI"],
    github: "https://github.com/BinayakMohanta/OmniStyle",
  },
  {
    index: "02", title: "YieldSense — crop yield from orbit", year: "2025", status: "Shipped",
    premise: "An ML pipeline that reads Sentinel imagery and climate data to predict crop yield before harvest.",
    outcomes: [
      "Integrated Sentinel-1/2, CHIRPS precipitation and ERA5 climate data via Google Earth Engine, reaching R² ≈ 0.85.",
      "Feature engineering plus SHAP explainability surfaced the drivers — NDVI, rainfall — as interpretable agricultural insight.",
    ],
    stack: ["Python", "Google Earth Engine", "SHAP", "Streamlit"],
    github: "https://github.com/BinayakMohanta/YieldSense-2.0",
  },
  {
    index: "03", title: "Treasure Hunt — real-time game", year: "2025", status: "Live",
    premise: "A full-stack treasure hunt where teams race through QR-coded clues with progress synced live.",
    outcomes: [
      "React frontend and Node.js/Express backend over Socket.IO WebSockets for live team progress.",
      "QR clue validation with camera scanning, MongoDB persistence, game data synced from Google Sheets; deployed on Vercel.",
    ],
    stack: ["React", "Node.js", "Socket.IO", "MongoDB"],
    github: "https://github.com/BinayakMohanta/treasure-hunt-app",
    demo: "https://treasure-hunt-app-swart.vercel.app",
  },
];

export const skillGroups = [
  { label: "Languages & tools", items: ["Python", "SQL", "C / C++", "Java", "Bash", "JavaScript", "Flask", "FastAPI", "React", "Node.js"] },
  { label: "Data analytics", items: ["Power BI", "Excel", "Pandas", "NumPy", "Exploratory analysis", "Data visualisation"] },
  { label: "AI & ML", items: ["Machine learning", "Feature engineering", "Predictive modelling", "SHAP explainability"] },
  { label: "Databases & platforms", items: ["Oracle", "MySQL", "MongoDB", "Google Earth Engine", "Google Colab", "GitHub"] },
];

export const education = { school: "SRM Institute of Science and Technology", degree: "BTech, Computer Science and Engineering", period: "August 2023 — May 2027", detail: "CGPA 8.8 / 10 through sixth semester" };

export const certifications = [
  { name: "NPTEL — Java Programming", issuer: "NPTEL" },
  { name: "NPTEL — Machine Learning", issuer: "NPTEL" },
  { name: "SAP Implementation Consultant — End-to-End Business Processes", issuer: "SAP" },
  { name: "Intel Unnati — Get Started with Generative AI", issuer: "Intel" },
];

export const achievements = [
  { label: "Best Project", body: "TeckNow 2023–24, Dept. of Physics & Nanotechnology, SRM IST." },
  { label: "First Prize", body: "Creative Ingenuity '23, Dept. of Mechanical Engineering, SRM IST." },
  { label: "Competitive coding", body: "70+ problems on HackerRank (C++/Bash); active on CodeChef." },
];
