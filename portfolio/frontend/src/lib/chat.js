import { profile, projects, skillGroups, path } from "../data/profile.js";
// Local, deterministic profile lookup. Never calls an AI service or sends visitor text.
export function answerQuestion(question) {
 const q = question.toLowerCase().replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();
 const matches = re => re.test(q);
 const selected = projects.filter(p => q.includes(p.name.toLowerCase()) || q.split(" ").includes(p.id) || (p.id === "doculens" && matches(/passport|ocr|scanner|document extraction/)) || (p.id === "rag" && matches(/\b(rag|retrieval)\b/)));
 if (selected.length) return selected.map(p=>`${p.name} — ${p.kind}. ${p.summary}\n\n${p.points.join(". ")}.\n\nBuilt with: ${p.stack.join(", ")}.${p.live ? `\nLive demo: ${p.live}` : ""}${p.repo ? `\nGitHub: ${p.repo}` : ""}`).join("\n\n");
 const answers=[];
 if(matches(/certificat|certified|courses/)) answers.push(path[2].text);
 if(matches(/\bai tools?\b|claude|chatgpt|copilot|cursor|\bllms?\b|ai assisted|prompt engineering/)) return (`He is familiar with modern AI tools: ${skillGroups.find(g => g.id === "aitools").items.join(", ")}. He has also integrated models from Gemini, Groq and OpenRouter (PromptCraft) and the OpenAI API (RAG Assistant) into his own projects.`);
 if(matches(/\b(aws|deploy|deployed|deployment|production|hosted|hosting|cloud)\b/)) answers.push(`His projects are live in production:\n${projects.filter(p => p.live).map(p => `${p.name}${p.deploy ? ` (${p.deploy})` : ""}: ${p.live}`).join("\n")}`);
 if(matches(/testing|tests|debugging|pytest|vitest/)) answers.push("DocuLens has 752 unit tests and 23 functional tests passing. His testing experience covers unit, functional and regression testing, with pytest and Vitest.");
 // Any skill named in the question, e.g. "Does he know Java?" or "Has he used React?"
 const padded = ` ${q} `;
 const normalise = s => s.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
 const known = skillGroups.flatMap(g => g.items.map(item => ({ item, group: g.label }))).filter(({ item }) => {
  const name = normalise(item);
  return [name, name.replace(/ js$/, "")].some(n => n && padded.includes(` ${n} `));
 });
 if(known.length) {
  const list = known.map(k => k.item + " (" + k.group + ")").join(", ");
  answers.push(`Yes — ${list} ${known.length > 1 ? "are" : "is"} part of his skill set.`);
 }
 if(matches(/\b(projects?|built|build|made|portfolio)\b/)) answers.push(`His projects include ${projects.map(p=>p.name).join(", ")}. Ask about a project by name for its purpose, implementation, and technologies.`);
 if(matches(/\b(skills?|stack|technologies|technology|languages?|tools|python|react|backend|frontend)\b/)) answers.push(skillGroups.map(g=>`${g.label}: ${g.items.join(", ")}.`).join("\n"));
 if(matches(/relocat|location|where|based|hyderabad|city/)) answers.push(`Varshith is based in ${profile.location}. ${profile.relocation}.`);
 if(matches(/experience|intern|job|bluphlux|worked|work history/)) answers.push(`${path[0].title} at ${path[0].place}, ${path[0].when}. ${path[0].text}`);
 if(matches(/education|degree|college|study|cgpa|graduat|university/)) answers.push(`${path[1].title}, ${path[1].place}. ${path[1].text}`);
 if(matches(/contact|email|reach|hire|linkedin|github/)) answers.push(`Email: ${profile.email}\nLinkedIn: ${profile.links.linkedin}\nGitHub: ${profile.links.github}`);
 if(answers.length) return answers.join("\n\n");
 if(matches(/^(hi|hello|hey|thanks|thank you)\b/)) return `Hi! I can help you explore Varshith's projects, skills, education, experience, and contact information. What would you like to know?`;
 if(matches(/about|who|introduce|yourself|summary/)) return `${profile.fullName} — ${profile.role}. ${profile.intro}`;
 return "That information isn't in Varshith's published profile, so I can't give a verified answer. Try asking about DocuLens, other projects, skills, education, experience, or contact details.";
}
export async function ask(question) { return { text: answerQuestion(question), offline: false }; }

