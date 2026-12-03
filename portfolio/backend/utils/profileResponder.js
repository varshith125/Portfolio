const profileData = {
  name: "Varshith",
  role: "Entry-Level Software Engineer",
  intro: "Varshith is a software engineer and 2026 IT graduate who builds full-stack applications with Python, TypeScript, React.js, FastAPI and Django REST Framework, including an OCR document extraction system, an AI prompt management platform and a RAG assistant.",
  location: "Hyderabad, Telangana, India",
  relocation: "Open to relocating",
  email: "varshith6066@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/venkata-varshith-82b2542a5",
    github: "https://github.com/varshith125",
  },
  projects: [
    "DocuLens, a passport and identity document extraction system deployed on AWS (React.js, TypeScript, FastAPI, OpenCV, PP-OCRv6, ONNX Runtime, Tesseract, Docker)",
    "PromptCraft, a full-stack AI prompt manager deployed on AWS (React, Vite, Django REST Framework, PostgreSQL, Gemini, Groq, OpenRouter, JWT, AWS)",
    "AI-Powered RAG Assistant, deployed on AWS (n8n, OpenAI API, Supabase, PostgreSQL, pgvector)"
  ],
  skills: [
    "Languages: Python, JavaScript, TypeScript, Java, SQL",
    "Frontend: React.js, Vite, HTML5, CSS3, Tailwind CSS, Axios",
    "Backend: FastAPI, Django, Django REST Framework, REST APIs, JWT Authentication, OAuth",
    "Databases: PostgreSQL, MySQL, SQLite, Supabase, pgvector",
    "AI & Automation: RAG, Vector Embeddings, Semantic Search, OpenAI API, Google Gemini API, n8n",
    "OCR & Computer Vision: RapidOCR, PP-OCRv6, Tesseract, OpenCV, Pillow, NumPy, ONNX Runtime",
    "AI Tools: Claude, Claude Code, ChatGPT, Google Gemini, Gemini API, prompt engineering, AI-assisted development",
    "Tools: Git, GitHub, Docker, Docker Compose, pytest, Vitest, testing, debugging, SDLC"
  ],
  experience: "Frontend Developer Intern at Bluphlux (Nov 2025 to Apr 2026). Built reusable React.js components, refactored class components into functional components with React Hooks, and managed code with Git and GitHub.",
  education: "B.Tech in Information Technology from Anil Neerukonda Institute of Technology and Sciences, Visakhapatnam (CGPA: 7.60 / 10.0)."
};

function getFallbackResponse(question) {
  const q = (question || "").toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));

  if (has("built", "project", "work", "made", "portfolio")) {
    return `He has built ${profileData.projects.join("; ")}. Scroll to the work section for more details.`;
  }
  if (has("stack", "skill", "tech", "language", "tools", "know")) {
    return profileData.skills.join(". ") + ".";
  }
  if (has("relocat", "location", "where", "based", "hyderabad", "city", "live")) {
    return `He is based in ${profileData.location}. ${profileData.relocation}.`;
  }
  if (has("experience", "intern", "job", "bluphlux", "worked", "company")) {
    return profileData.experience;
  }
  if (has("education", "degree", "college", "study", "cgpa", "graduat", "school")) {
    return profileData.education;
  }
  if (has("contact", "email", "reach", "hire", "linkedin", "github", "message")) {
    return `You can email him at ${profileData.email}, or reach out via LinkedIn (${profileData.links.linkedin}) or GitHub (${profileData.links.github}).`;
  }

  return `${profileData.intro} Feel free to ask about his projects, technical stack, experience, education, or relocation status!`;
}

module.exports = { getFallbackResponse };

