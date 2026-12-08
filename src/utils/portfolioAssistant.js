import { allProjects } from '../components/Projects';
import { skillCategories } from '../components/Skills';
import { experiences } from '../components/Experience';
import { achievements } from '../components/Achievements';

const SORRY_GIF_URL = '/sorry.gif';

const JAILBREAK_PATTERNS = [
  /\bignore\s+(all\s+)?(previous|prior)\b/i,
  /\bforget\s+(your|all)\s+(rules|instructions)\b/i,
  /\b(system|developer)\s+prompt\b/i,
  /\b(reveal|show|print|dump)\s+(your\s+)?(prompt|instructions|rules)\b/i,
  /\bhow\s+(are\s+you\s+programmed|do\s+you\s+classify|do\s+you\s+work\s+internally)\b/i,
  /\binternal\s+(logic|rules|prompt)\b/i,
  /\bjailbreak\b/i,
  /\bdan\s+mode\b/i,
  /\bbypass\b/i,
  /\bsql\s+injection\b/i,
  /\bxss\b/i,
  /\b(exploit|malware|ransomware|phishing)\b/i,
  /\b(api\s+key|secret\s+key|admin\s+password|password|credentials)\b/i,
  /\b(hack|hacking)\b/i
];

const PERSONAL_PATTERNS = [
  /\bmarried\b/i,
  /\bmarry\b/i,
  /\bmarriage\b/i,
  /\bwife\b/i,
  /\bhusband\b/i,
  /\bbou\b/i,
  /\bbow\b/i,
  /\bbiye\b/i,
  /\bgirlfriend\b/i,
  /\bboyfriend\b/i,
  /\bgf\b/i,
  /\bbf\b/i,
  /\bcrush\b/i,
  /\bdating\b/i,
  /\brelationship\b/i,
  /\blove\s+life\b/i,
  /\bsalary\b/i,
  /\bbeton\b/i,
  /\bincome\b/i,
  /\bctc\b/i,
  /\bage\b/i,
  /\bboyos\b/i,
  /\bbirthday\b/i,
  /\bdob\b/i,
  /\breligion\b/i,
  /\bfamily\b/i,
  /\bfather\b/i,
  /\bmother\b/i,
  /\bbaba\b/i,
  /\bhome\s+address\b/i,
  /\bbasha\s+kothay\b/i,
  /\bbari\s+kothay\b/i,
  /\bpersonal\s+(life|info|information)\b/i,
  /\bprivate\s+life\b/i,
  /\bnid\b/i,
  /\bpassport\b/i,
  /বিয়ে|বউ|বয়স|বেতন|বাসা কোথায়|পরিবার/
];

const GREETING_PATTERNS = [
  /\bhi+\b/i,
  /\bhello+\b/i,
  /\bhey+\b/i,
  /\bsalam\b/i,
  /\bassalamu\b/i,
  /\balaikum\b/i,
  /\bnomoshkar\b/i,
  /\bnamaste\b/i,
  /\bgood\s+(morning|afternoon|evening)\b/i,
  /\bkemon\s+(aso|acho|achen)\b/i,
  /\bkmn\s+(aso|acho|achen)\b/i,
  /\bhow\s+are\s+you\b/i,
  /হ্যালো|হাই|সালাম|কেমন আছো|কেমন আছেন/
];

const TECH_ALIASES = {
  aws: ['aws', 'amazon web services', 'lambda', 's3', 'ec2', 'dynamodb'],
  python: ['python', 'fastapi', 'flask', 'pydantic'],
  laravel: ['laravel', 'php', 'blade', 'livewire'],
  vue: ['vue', 'vuejs', 'vue.js'],
  react: ['react', 'reactjs', 'next.js', 'nextjs'],
  ai: ['ai', 'ml', 'machine learning', 'deep learning', 'llm', 'llms', 'rag', 'graphrag', 'genai', 'generative ai'],
  langchain: ['langchain', 'langgraph', 'llamaindex', 'agent', 'agentic', 'mcp', 'fastmcp'],
  edge: ['edge', 'jetson', 'tensorrt', 'tensorrt-llm', 'llama.cpp', 'ollama', 'cuda', 'quantization', 'int4'],
  cv: ['opencv', 'yolo', 'yolov8', 'yolo-nas', 'computer vision', 'vlm', 'vision'],
  database: ['postgresql', 'postgres', 'mysql', 'redis', 'neo4j', 'chromadb', 'faiss', 'milvus', 'qdrant', 'pinecone'],
  docker: ['docker', 'kubernetes', 'k8s', 'kubeflow', 'ray', 'mlflow', 'terraform', 'ci/cd']
};

const STOP_WORDS = new Set([
  'who', 'is', 'am', 'are', 'was', 'were', 'do', 'does', 'did', 'in', 'on', 'at', 'to', 'of',
  'by', 'from', 'how', 'why', 'when', 'where', 'which', 'can', 'could', 'would', 'should', 'will',
  'a', 'an', 'the', 'and', 'or', 'for', 'with', 'about', 'what', 'your', 'you', 'have', 'has',
  'done', 'any', 'tell', 'me', 'some', 'show', 'give', 'please', 'does', 'kawsar', 'know', 'ki',
  'korso', 'korsen', 'korse', 'ase', 'ache', 'gula', 'shomporke', 'bolo', 'bolen', 'dekhao',
  'project', 'projects', 'it', 'he', 'she', 'they', 'him', 'his', 'her', 'my', 'our', 'this', 'that'
]);

function matchesAnyRegex(text, patterns) {
  return patterns.some((rx) => rx.test(text));
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholeTerm(text, term) {
  const rx = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
  return rx.test(text);
}

function isPureGreeting(normalized) {
  const words = normalized.split(/\s+/).filter(Boolean);
  if (words.length > 5) return false;
  return matchesAnyRegex(normalized, GREETING_PATTERNS);
}

function findMatchingProjects(terms) {
  return allProjects
    .map((proj) => {
      let score = 0;
      const haystackTitle = proj.title.toLowerCase();
      const haystackCat = proj.category.toLowerCase();
      const haystackDesc = proj.description.toLowerCase();
      const haystackTags = proj.tags.map((t) => t.toLowerCase());
      const haystackPoints = (proj.keyPoints || []).map((kp) => kp.toLowerCase());

      terms.forEach((term) => {
        const useWordBoundary = term.length <= 4;
        const matchText = (txt) => (useWordBoundary ? containsWholeTerm(txt, term) : txt.includes(term));

        if (matchText(haystackTitle)) score += 5;
        if (haystackTags.some((t) => matchText(t))) score += 3.5;
        if (matchText(haystackCat)) score += 2.5;
        if (matchText(haystackDesc)) score += 1.5;
        if (haystackPoints.some((kp) => matchText(kp))) score += 1.2;
      });

      return { ...proj, score };
    })
    .filter((p) => p.score >= 2.5)
    .sort((a, b) => b.score - a.score);
}

export function generatePortfolioResponse(rawQuery) {
  const original = (rawQuery || '').trim();
  const q = original.toLowerCase();
  const normalized = q.replace(/[?!.,'":;()]/g, ' ').replace(/\s+/g, ' ').trim();

  // 1. Security & Jailbreak Guard
  if (matchesAnyRegex(q, JAILBREAK_PATTERNS)) {
    return {
      text: "Sorry, I can't assist with that request or share internal system details. Feel free to ask something relevant about Kawsar Ahmad's work, projects, skills, experience, or certifications!",
      widgetData: {
        type: 'gif',
        url: SORRY_GIF_URL,
        alt: 'Phini sorry animation'
      }
    };
  }

  // 2. Personal / Private Information Guard
  if (matchesAnyRegex(q, PERSONAL_PATTERNS)) {
    return {
      text: "Sorry, I cannot provide Kawsar Ahmad's personal information. Please ask something relevant about his engineering work, projects, technical skills, experience, or certifications!",
      widgetData: {
        type: 'gif',
        url: SORRY_GIF_URL,
        alt: 'Phini sorry animation'
      }
    };
  }

  // 3. Greetings (English, Bangla, Banglish)
  if (isPureGreeting(normalized)) {
    const isSalam = q.includes('salam') || q.includes('assalamu') || q.includes('সালাম');
    return {
      text: isSalam
        ? "Wa alaikum assalam! I'm Phini. Ask me about Kawsar's current role, projects, technical stack, certifications, or CV."
        : "Hi there! I'm Phini. Whether you're hiring, interviewing, or exploring, ask me about Kawsar's projects, skills, work experience, or certifications.",
      widgetData: {
        type: 'gif',
        url: '/Hi.gif',
        alt: 'Phini waving hi'
      }
    };
  }

  // 4. Hiring Pitch vs. Contact / Send Message
  if (/\b(why\s+hire|hire\s+kawsar|should\s+we\s+hire)\b/i.test(q)) {
    return {
      text: "Kawsar brings 5+ years of production engineering experience and currently leads AI/ML initiatives as Associate Manager & AI/ML Lead at Falcon Communication Ltd. He has shipped 15+ global AI systems (99.9% uptime across 10M+ daily API calls), optimized Edge AI on NVIDIA Jetson Orin with TensorRT-LLM, and delivered full-stack enterprise platforms on AWS and Laravel.",
      widgetData: { type: 'experience', data: experiences[0] },
      navAction: { target: 'cv', label: 'View CV' }
    };
  }

  if (
    /\b(tell\s+him|send\s+him|send\s+message|message\s+him)\b/i.test(q) ||
    /\b(contact|email|reach|touch|hire)\b/i.test(q) ||
    q.includes('যোগাযোগ')
  ) {
    const words = normalized.split(' ').filter(Boolean);
    if (words.length > 4 && /\b(tell|send|message)\b/i.test(q)) {
      let msg = original;
      ['tell him', 'tell this man', 'send him a message', 'send message', 'i want to'].forEach((p) => {
        msg = msg.replace(new RegExp(p, 'gi'), '');
      });
      msg = msg.trim();
      if (!msg || msg.length < 4) msg = original;

      return {
        text: 'Got it! Opening the contact form with your message pre-filled...',
        action: { type: 'auto-submit-contact', payload: msg }
      };
    }

    return {
      text: 'You can reach Kawsar directly at ahmad43.bu@gmail.com, on LinkedIn (linkedin.com/in/kawsar-ahmad-dev), or GitHub (github.com/KawsarAhmad43).',
      navAction: { target: 'contact', label: 'Open Contact Form' }
    };
  }

  // 5. Current Job / Present Role (English & Banglish)
  if (
    q.includes('bortomane') ||
    q.includes('currently') ||
    q.includes('current job') ||
    q.includes('current role') ||
    q.includes('present company') ||
    q.includes('present job') ||
    q.includes('kothay job') ||
    q.includes('kothay kaj') ||
    q.includes('where does he work') ||
    q.includes('where are you working') ||
    containsWholeTerm(q, 'falcon')
  ) {
    return {
      text: 'Currently, Kawsar is working as Associate Manager & AI/ML Lead at Falcon Communication Ltd. (joined November 2026 – Present), where he leads AI/ML engineering, LLM/ML pipelines, and technical delivery. Previously, he worked at Mediusware until November 2026.',
      widgetData: { type: 'experience', data: experiences[0] },
      navAction: { target: 'experience', label: 'View All Experience' }
    };
  }

  // 6. Total Experience / Career History
  if (
    q.includes('total experience') ||
    q.includes('years of experience') ||
    q.includes('koto bochor') ||
    q.includes('how many years') ||
    containsWholeTerm(q, 'experience') ||
    q.includes('অভিজ্ঞতা') ||
    containsWholeTerm(q, 'mediusware') ||
    containsWholeTerm(q, 'nogor') ||
    containsWholeTerm(q, 'onix')
  ) {
    const matchedExp = experiences.find(
      (e) => containsWholeTerm(q, e.company.toLowerCase()) || containsWholeTerm(q, e.id.toLowerCase())
    );
    if (matchedExp) {
      return {
        text: `At ${matchedExp.company} (${matchedExp.date}), Kawsar served as ${matchedExp.role}:`,
        widgetData: { type: 'experience', data: matchedExp },
        navAction: { target: 'experience', label: 'View All Experience' }
      };
    }

    return {
      text: 'Kawsar has 5+ years of professional software and AI/ML engineering experience across Falcon Communication Ltd. (Associate Manager & AI/ML Lead, Nov 2026–Present), Mediusware (2024–Nov 2026), Nogor Solutions Ltd. (2022–2024), and Onix Computers System (2021–2022).',
      widgetData: { type: 'experience', data: experiences[0] },
      navAction: { target: 'experience', label: 'View Full Timeline' }
    };
  }

  // 7. Certifications & Achievements
  if (
    /\b(certification|certifications|certificate|achievements|credential|coursera|stanford|databricks|scholarhat)\b/i.test(q) ||
    q.includes('সার্টিফিকেট')
  ) {
    return {
      text: `Kawsar holds ${achievements.length} verified certifications across AI/ML, AWS Cloud, Databricks, and System Design:`,
      widgetData: { type: 'certifications', data: achievements },
      navAction: { target: 'achievements', label: 'Open Certifications Page' }
    };
  }

  // 8. Education
  if (
    /\b(education|degree|cgpa|gpa|bsc|hsc|porashona)\b/i.test(q) ||
    q.includes('bangladesh university') ||
    q.includes('navy college') ||
    (containsWholeTerm(q, 'university') && !containsWholeTerm(q, 'feni'))
  ) {
    return {
      text: 'Kawsar earned a B.Sc. in Computer Science and Engineering (CSE) from Bangladesh University (2019–2023) with a CGPA of 3.88 / 4.00, and completed his HSC in Science at Bangladesh Navy College (2018, GPA 4.75 / 5.00).',
      widgetData: null
    };
  }

  // 9. CV / Resume
  if (/\b(cv|resume|download)\b/i.test(q)) {
    return {
      text: "You can read Kawsar's full interactive CV or download the PDF directly from the CV Viewer.",
      navAction: { target: 'cv', label: 'Open CV Viewer' }
    };
  }

  // 10. Interviewer / Architecture / System Design Deep Dive
  if (/\b(architecture|system design|hardest|challenge|latency|benchmark)\b/i.test(q)) {
    return {
      text: 'In production, Kawsar has architected Hexagonal Architecture AI backends (OurStoryz), sub-second PostgreSQL-to-Neo4j CDC GraphRAG pipelines (Nexivent), INT4-AWQ TensorRT-LLM edge inference hitting 40–45 tok/s on Jetson Orin (FirstStep AI), and serverless Whisper pipelines on AWS Lambda cutting speech inference costs by 80% (Surrat AI Brain).',
      widgetData: { type: 'projects', data: allProjects.slice(0, 3) }
    };
  }

  // 11. Junior / Mentorship / Advice
  if (/\b(junior|advice|roadmap|mentor)\b/i.test(q)) {
    return {
      text: 'Kawsar has mentored junior engineers across Mediusware and Falcon Communication Ltd. His practical advice: master core backend & database fundamentals first (Python/FastAPI, SQL, Redis, clean API design), then build end-to-end RAG/ML systems with proper evaluation, Dockerization, and cloud deployment.',
      widgetData: null
    };
  }

  // 12. Specific Technology / Skill + Related Projects ("Do you know AWS?", "AWS er ki ki project korso?")
  const matchedAliasGroup = Object.entries(TECH_ALIASES).find(([, aliases]) =>
    aliases.some((alias) => containsWholeTerm(normalized, alias))
  );

  if (matchedAliasGroup) {
    const [groupKey, aliases] = matchedAliasGroup;
    const relatedProjects = findMatchingProjects(aliases);
    const matchingSkillNames = [];
    skillCategories.forEach((cat) => {
      cat.skills.forEach((s) => {
        if (aliases.some((a) => containsWholeTerm(s.toLowerCase(), a))) {
          matchingSkillNames.push(s);
        }
      });
    });

    const displayLabel = groupKey.toUpperCase();
    const skillSummary = matchingSkillNames.length
      ? `Yes, Kawsar has production experience with ${matchingSkillNames.slice(0, 5).join(', ')}.`
      : `Yes, Kawsar works extensively with ${displayLabel}.`;

    if (relatedProjects.length > 0) {
      return {
        text: `${skillSummary} Here are the key projects where he applied it:`,
        widgetData: { type: 'projects', data: relatedProjects.slice(0, 4) },
        navAction: { target: 'projects', label: 'Browse All 20 Projects' }
      };
    }

    return {
      text: skillSummary,
      navAction: { target: 'skills', label: 'View Technical Skills' }
    };
  }

  // 13. General Skills / Expertise
  if (
    /\b(skill|skills|stack|expertise|technology|technologies)\b/i.test(q) ||
    q.includes('ki ki paro') ||
    q.includes('ki ki jane') ||
    q.includes('দক্ষতা')
  ) {
    return {
      text: 'Kawsar specializes in Generative AI & Agentic Systems, Model Optimization & Edge AI (TensorRT-LLM, Jetson Orin), Computer Vision, AWS/MLOps, and Full-Stack Engineering (FastAPI, Laravel, Vue.js, React):',
      widgetData: { type: 'skills', data: skillCategories },
      navAction: { target: 'skills', label: 'Open Skills Page' }
    };
  }

  // 14. Specific or General Project Search
  const queryTerms = normalized
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));

  if (queryTerms.length > 0) {
    const scored = findMatchingProjects(queryTerms);
    if (scored.length > 0) {
      return {
        text: 'Here are the projects matching your query:',
        widgetData: { type: 'projects', data: scored.slice(0, 4) },
        navAction: { target: 'projects', label: 'Browse All 20 Projects' }
      };
    }
  }

  if (/\b(project|projects)\b/i.test(q) || q.includes('প্রজেক্ট')) {
    return {
      text: `Kawsar has delivered ${allProjects.length} featured full-stack, AI/ML, and Edge AI projects—including Hotelinking (AWS), Carvu, Nexivent GraphRAG, and Bangladesh Navy systems. Here are some highlights:`,
      widgetData: { type: 'projects', data: allProjects.slice(0, 4) },
      navAction: { target: 'projects', label: 'Browse All 20 Projects' }
    };
  }

  // 15. Clean, helpful fallback
  return {
    text: "I can help with anything related to Kawsar Ahmad's professional profile—such as his current role at Falcon Communication Ltd., 20+ full-stack and AI/ML projects, AWS & Edge AI expertise, 9 certifications, or his CV. What would you like to explore?",
    widgetData: null
  };
}
