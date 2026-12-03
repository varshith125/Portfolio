export const profile = {
 name: "Varshith", fullName: "Gummadi Venkata Varshith", nameLines: ["Gummadi Venkata", "Varshith"],
 role: "Entry-Level Software Engineer",
 headline: "Python | React.js | TypeScript | FastAPI | Django REST Framework",
 intro: "I'm Gummadi Venkata Varshith, a software engineer and 2026 IT graduate. I build full-stack applications with Python, TypeScript, React, FastAPI and Django REST Framework, including an OCR document extraction system and a RAG assistant. I work productively with modern AI tools such as Claude, Claude Code, ChatGPT and Google Gemini.",
 summary: "Software Engineer and 2026 B.Tech Information Technology graduate with full-stack experience in Python, TypeScript, React.js, FastAPI, and Django REST Framework. Built an OCR document extraction system, an AI prompt management platform, and a RAG assistant. Completed a Frontend Developer internship building reusable React components. Familiar with AI-assisted development using Claude, Claude Code, ChatGPT, and Google Gemini, and with integrating the Gemini and OpenAI APIs into applications.",
 location: "Hyderabad, Telangana, India", relocation: "Open to relocating", status: "Open to work",
 facts: [
  { label: "Based in", value: "Hyderabad, India" },
  { label: "Relocation", value: "Open to relocating" },
  { label: "Education", value: "B.Tech IT, 2026 · CGPA 7.60" },
  { label: "Experience", value: "Frontend Intern, Bluphlux" }
 ],
 email: "varshith6066@gmail.com",
 links: { linkedin: "https://www.linkedin.com/in/venkata-varshith-82b2542a5", github: "https://github.com/varshith125" }
};
export const projects = [
 {id:"doculens",live:"https://doculensapp.duckdns.org",deploy:"AWS",repo:"https://github.com/varshith125/doculens1",name:"DocuLens",kind:"Document intelligence · Full-stack",summary:"An intelligent passport and identity document extraction system that turns document images and PDFs into structured, validated fields using locally deployed OCR models, with no external AI services.",highlight:"99.7% accuracy on generated passports · 752 unit + 23 functional tests · Fully local OCR",points:["Full-stack application built with React.js, TypeScript and FastAPI to process passport and identity document images and PDFs through locally deployed OCR models", "Image-processing and OCR pipeline using OpenCV, PP-OCRv6 and ONNX Runtime, with perspective correction, rotation handling, multilingual field extraction and a Tesseract fallback for low-confidence text", "TD1/TD2/TD3 MRZ parsing, ICAO check-digit validation and cross-field verification", "Containerized with Docker; 99.7% accuracy on generated passports, with 752 unit tests and 23 functional tests passing", "Deployed on AWS"],stack:["React.js","TypeScript","Python","FastAPI","OpenCV","PP-OCRv6","ONNX Runtime","Tesseract","Docker"],tone:"foam"},
 {id:"promptcraft",live:"https://promptcraft-varshith.duckdns.org",deploy:"AWS",repo:"https://github.com/varshith125/promptcraft",name:"PromptCraft",kind:"Full-stack · AI prompt manager",summary:"A full-stack AI prompt manager that helps users create, organise, search, and reuse AI conversations in a personal workspace. Deployed on AWS.",highlight:"Streamed AI responses · Gemini, Groq & OpenRouter models · SHA-256 hash-chained audit log",points:["React and Vite frontend, a Django REST Framework API, and a PostgreSQL database", "Sign-in with Google or JWT authentication", "Streamed AI responses, with the option to compare models from Gemini, Groq, and OpenRouter", "Upload documents, code, and images, and organise saved conversations into categories", "A SHA-256 hash-chained audit log helps users check the integrity of their chat history", "Deployed on AWS"],stack:["React","Vite","Django REST Framework","PostgreSQL","Gemini","Groq","OpenRouter","JWT","AWS"],tone:"ink"},
 {id:"rag",live:"https://varshith-ragagent.duckdns.org/",deploy:"AWS",repo:"https://github.com/varshith125/Rag-agent",name:"AI-Powered RAG Assistant",kind:"AI · Conversational document intelligence",summary:"A conversational document intelligence system that retrieves relevant content with semantic search and uses it to generate context-aware, document-grounded answers.",highlight:"n8n automation · pgvector semantic search · Document-grounded answers",points:["Automated Retrieval-Augmented Generation (RAG) workflow in n8n to ingest, process and retrieve document content for natural-language question answering", "OpenAI embeddings stored in Supabase PostgreSQL with pgvector for semantic similarity search", "Conversational question-answering pipeline that combines retrieved document context with the OpenAI API to produce document-grounded responses", "Deployed on AWS"],stack:["n8n","OpenAI API","Supabase","PostgreSQL","pgvector","Vector Embeddings","RAG"],tone:"tide"}
];
export const skillGroups = [
 {id:"languages",label:"Languages",items:["Python","JavaScript","TypeScript","Java","SQL"]},
 {id:"frontend",label:"Frontend",items:["React.js","Vite","HTML5","CSS3","Tailwind CSS","Axios"]},
 {id:"backend",label:"Backend",items:["FastAPI","Django","Django REST Framework","REST APIs","JWT Authentication","OAuth"]},
 {id:"data",label:"Databases",items:["PostgreSQL","MySQL","SQLite","Supabase","pgvector"]},
 {id:"ai",label:"AI & Automation",items:["Retrieval-Augmented Generation (RAG)","Vector Embeddings","Semantic Search","OpenAI API","Google Gemini API","n8n","Agentic AI (Foundational)"]},
 {id:"vision",label:"OCR & Vision",items:["RapidOCR","PP-OCRv6","Tesseract","OpenCV","Pillow","NumPy","ONNX Runtime"]},
 {id:"aitools",label:"AI Tools",items:["Claude","Claude Code","ChatGPT","Google Gemini","Gemini API","Prompt Engineering","AI-Assisted Development"]},
 {id:"engineering",label:"Tools & Practices",items:["Git","GitHub","Docker","Docker Compose","AWS Deployment","pytest","Vitest","Unit Testing","Functional Testing","Regression Testing","Debugging","SDLC"]}
];
export const path = [
 {when:"Nov 2025 – Apr 2026",title:"Frontend Developer Intern",place:"Bluphlux",text:"Built reusable React.js components for learning projects, refactored class-based components into functional components with React Hooks (useState, useEffect), and managed source code with Git and GitHub.",stack:["React.js","JavaScript","HTML5","CSS3","React Hooks","Git"],points:["Developed React.js components for learning projects following component-based development practices.","Built reusable UI components to keep interfaces consistent and maintainable across projects.","Refactored class-based components into functional components using React Hooks (useState, useEffect).","Managed source code with Git and GitHub throughout the development lifecycle."]},
 {when:"2022 – 2026",title:"B.Tech in Information Technology",place:"Anil Neerukonda Institute of Technology & Sciences, Visakhapatnam",text:"Graduated with a CGPA of 7.60 / 10.0."},
 {when:"Additional learning",title:"Certifications",place:"Web development & cloud computing",text:"Java Full Stack — Besant Technologies; Django Framework — APSSDC; HTML, CSS & JavaScript — IBM (edX); Cloud Computing — NPTEL."}
];
export const starterQuestions = ["Tell me about DocuLens", "What are his skills?", "What is his experience?"];
