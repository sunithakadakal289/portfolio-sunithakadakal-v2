import {
  profile,
  experience,
  skillGroups,
  tools,
  projects,
  education,
  certifications,
  stats,
} from "./data";

function firstName() {
  return profile.name.split(" ")[0];
}

function matches(text: string, keywords: string[]) {
  return keywords.some((k) => text.includes(k));
}

export function answerQuestion(raw: string): string {
  const q = raw.toLowerCase().trim();

  if (!q) {
    return `Hi! I'm ${firstName()}'s assistant. Ask me about her skills, experience at GSK, projects, education, or how to get in touch.`;
  }

  if (matches(q, ["hi", "hello", "hey", "yo"]) && q.length < 12) {
    return `Hey there 👋 Ask me anything about ${firstName()}'s skills, GSK experience, projects, education, or contact info.`;
  }

  if (matches(q, ["contact", "email", "phone", "reach", "hire", "linkedin", "github", "connect"])) {
    return `You can reach ${firstName()} at ${profile.email} or ${profile.phone}. LinkedIn: ${profile.linkedin} · GitHub: ${profile.github}. She's based in ${profile.location} and open to AI/ML & Computer Vision roles. There's a contact form further down the page too!`;
  }

  if (matches(q, ["resume", "cv", "download"])) {
    return `You can download ${firstName()}'s resume using the "Download Resume" button in the hero section at the top of the page — it's a fully up-to-date PDF.`;
  }

  if (matches(q, ["education", "college", "degree", "study", "cgpa", "university", "school"])) {
    const lines = education
      .map((e) => `• ${e.degree} — ${e.school} (${e.period}, ${e.detail})`)
      .join("\n");
    return `${firstName()}'s education:\n${lines}`;
  }

  if (matches(q, ["certificat", "certification", "course"])) {
    const lines = certifications.map((c) => `• ${c.title} — ${c.org} (${c.date})`).join("\n");
    return `Certifications:\n${lines}`;
  }

  if (matches(q, ["experience", "work", "job", "career", "gsk", "company", "role"])) {
    const lines = experience
      .map((e) => `• ${e.role} at ${e.company} (${e.period})`)
      .join("\n");
    return `${firstName()}'s experience:\n${lines}\n\nHer current work focuses on deep learning image segmentation (Rota, Rubella), a 5-method drift detection system, and CFU colony detection at GSK GCC's Vision CoE.`;
  }

  if (matches(q, ["stat", "achievement", "result", "impact", "dice", "accuracy"])) {
    const lines = stats.map((s) => `• ${s.value}${s.suffix} ${s.label} — ${s.note}`).join("\n");
    return `A few highlights:\n${lines}`;
  }

  if (matches(q, ["skill", "tech stack", "technolog", "tool", "stack", "know", "proficient"])) {
    const groupHit = skillGroups.find((g) => q.includes(g.title.toLowerCase()));
    if (groupHit) {
      return `${groupHit.title} skills: ${groupHit.items.join(", ")}.`;
    }
    const lines = skillGroups.map((g) => `• ${g.title}: ${g.items.slice(0, 4).join(", ")}${g.items.length > 4 ? "…" : ""}`).join("\n");
    return `${firstName()}'s core skill areas:\n${lines}\n\nTools: ${tools.slice(0, 8).join(", ")}…`;
  }

  if (matches(q, ["project"])) {
    const hit = projects.find((p) => q.includes(p.title.toLowerCase()) || q.includes(p.id.replace("-", " ")));
    if (hit) {
      return `${hit.title} (${hit.subtitle}): ${hit.description} Key result: ${hit.metric} ${hit.metricLabel}. Stack: ${hit.stack.join(", ")}. Click "View details" on the project card to see the full breakdown.`;
    }
    const lines = projects.map((p) => `• ${p.title} — ${p.metric} ${p.metricLabel}`).join("\n");
    return `${firstName()}'s featured projects:\n${lines}\n\nAsk me about any one by name, or scroll to the Projects section and click "View details" for the full write-up.`;
  }

  // check individual project titles directly
  const directProject = projects.find((p) => q.includes(p.title.toLowerCase().split(" ")[0].toLowerCase()));
  if (directProject && q.length > 3) {
    return `${directProject.title}: ${directProject.description} Key result: ${directProject.metric} ${directProject.metricLabel}. Stack: ${directProject.stack.join(", ")}.`;
  }

  if (matches(q, ["who are you", "who is sunitha", "about", "yourself", "intro"])) {
    return `${profile.summary}`;
  }

  if (matches(q, ["location", "based", "where", "bangalore", "bengaluru"])) {
    return `${firstName()} is based in ${profile.location}, and is open to remote or on-site AI/ML & Computer Vision roles.`;
  }

  if (matches(q, ["available", "open to work", "hiring", "opportunit"])) {
    return `Yes — ${firstName()} is open to full-time AI Engineering, Computer Vision, and Full Stack roles. Best way to reach out is through the contact form below or via ${profile.email}.`;
  }

  if (matches(q, ["thank", "thanks", "bye"])) {
    return `You're welcome! Feel free to reach out to ${firstName()} directly via the contact section if you'd like to talk further.`;
  }

  return `I'm not totally sure about that one — but I can tell you about ${firstName()}'s skills, GSK experience, projects, education, or how to contact her. Try one of the quick buttons below!`;
}
