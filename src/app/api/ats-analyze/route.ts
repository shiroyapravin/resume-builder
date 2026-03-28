import { NextRequest, NextResponse } from "next/server";

// Common technical skills for the Skill Match section
const TECH_SKILLS = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "SQL", "AWS", "Docker", "Kubernetes",
  "Java", "C++", "C#", "Go", "Ruby", "PHP", "Swift", "Kotlin", "Flutter", "React Native", "Vue", "Angular",
  "HTML", "CSS", "Tailwind", "Bootstrap", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Firebase",
  "Azure", "GCP", "CI/CD", "Git", "GitHub", "Jira", "Figma", "Redux", "GraphQL", "REST", "Microservices"
];

export async function POST(req: NextRequest) {
  console.log("--- ATS ANALYZE START (PDF-PARSE 1.1.1) ---");
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;
    const jobDescription = formData.get("jobDescription") as string;

    if (!file || !jobDescription) {
      return NextResponse.json({ error: "Missing resume or job description" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    console.log("Parsing PDF...");
    // Direct require of the internal PDF parsing function
    const pdf = require("pdf-parse/lib/pdf-parse.js");
    
    // pdf-parse 1.1.1 expects a buffer and returns a promise
    const data = await pdf(buffer);
    
    console.log(`PDF parsed successfully. Text length: ${data.text?.length}`);

    const resumeText = data.text;
    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json({ error: "No text found in PDF." }, { status: 400 });
    }

    const analysis = analyzeATS(resumeText, jobDescription);
    return NextResponse.json(analysis);

  } catch (error: any) {
    console.error("ATS Analysis Error:", error);
    // Be careful with error message, sometimes it contains Circular refs
    return NextResponse.json({ 
      error: "Analysis Error: " + (error.message || "Unknown error"),
    }, { status: 500 });
  } finally {
    console.log("--- ATS ANALYZE END ---");
  }
}

function analyzeATS(resumeText: string, jobDescription: string) {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // Keyword Matching
  const jdWords = jdLower.split(/\W+/).filter(word => word.length > 3);
  const uniqueJDWords = Array.from(new Set(jdWords));
  const matchedJDWords = uniqueJDWords.filter(word => resumeLower.includes(word));
  const keywordScore = (matchedJDWords.length / uniqueJDWords.length) * 100 || 0;

  // Skill Match
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];
  const skillsInJD = TECH_SKILLS.filter(skill => jdLower.includes(skill.toLowerCase()));
  
  skillsInJD.forEach(skill => {
    if (resumeLower.includes(skill.toLowerCase())) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const skillScore = skillsInJD.length > 0 ? (matchedSkills.length / skillsInJD.length) * 100 : 100;

  // Section Detection
  const sections = ["Summary", "Skills", "Experience", "Education", "Projects"];
  const detectedSections = sections.filter(section => resumeLower.includes(section.toLowerCase()));
  const sectionScore = (detectedSections.length / sections.length) * 100;

  // Formatting (Heuristic)
  const hasBullets = (resumeText.match(/[•\-\*]/g) || []).length > 5;
  const formattingScore = hasBullets ? 100 : 50;

  const finalScore = Math.round(
    (keywordScore * 0.5) + (skillScore * 0.25) + (sectionScore * 0.15) + (formattingScore * 0.1)
  );

  const suggestions: string[] = [];
  if (missingSkills.length > 0) suggestions.push(`Add these missing skills: ${missingSkills.slice(0, 3).join(", ")}`);
  if (!detectedSections.includes("Projects")) suggestions.push("Add a Projects section.");
  if (!hasBullets) suggestions.push("Use more bullet points for readability.");
  if (finalScore < 70) suggestions.push("Mirror more keywords from the job description.");

  return {
    score: finalScore,
    matchedKeywords: matchedSkills,
    missingKeywords: missingSkills,
    suggestions,
    detectedSections
  };
}
