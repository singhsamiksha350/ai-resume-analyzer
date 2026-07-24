import { NextResponse } from "next/server";
import pdf from "pdf-parse";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
  try {
    const formData = await request.formData();

    const file = formData.get("resume");
    const jobDescription = formData.get("jobDescription");

    if (!file || !jobDescription) {
      return NextResponse.json(
        { error: "Resume and Job Description are required." },
        { status: 400 }
      );
    }

    // Read PDF
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const pdfData = await pdf(buffer);
    const resumeText = pdfData.text;

    // Gemini Prompt
    const prompt = `
You are a professional resume reviewer.

Return ONLY valid JSON.

Format:

{
  "improvedBullets":[
    "...",
    "...",
    "..."
  ],
  "missingSkills":[
    "...",
    "..."
  ]
}

Resume:

${resumeText}

Job Description:

${jobDescription}

Rewrite 3-5 resume bullet points to sound stronger.

Then list skills from the job description that are missing from the resume.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    let aiResult;

    try {
      aiResult = JSON.parse(response.text);
    } catch (err) {
      console.error(response.text);

      return NextResponse.json(
        {
          error: "Gemini returned invalid JSON.",
        },
        {
          status: 500,
        }
      );
    }

    // Match %
    const jdWords =
      jobDescription.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];

    const resumeWords = new Set(
      resumeText.toLowerCase().match(/\b[a-z]{4,}\b/g) || []
    );

    const uniqueJdWords = [...new Set(jdWords)];

    const matchedWords = uniqueJdWords.filter((w) =>
      resumeWords.has(w)
    );

    const matchPercent =
      uniqueJdWords.length === 0
        ? 0
        : Math.round(
            (matchedWords.length / uniqueJdWords.length) * 100
          );

    const atsScore = calculateAtsScore(resumeText);

    return NextResponse.json({
      improvedBullets: aiResult.improvedBullets,
      missingSkills: aiResult.missingSkills,
      matchPercent,
      atsScore,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        error: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}

function calculateAtsScore(text) {
  let score = 0;

  const lower = text.toLowerCase();

  const sections = [
    "experience",
    "education",
    "skills",
  ];

  sections.forEach((section) => {
    if (lower.includes(section)) {
      score += 40 / sections.length;
    }
  });

  if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text)) {
    score += 20;
  }

  const actionVerbs = [
    "led",
    "built",
    "developed",
    "created",
    "managed",
    "optimized",
    "designed",
    "improved",
  ];

  const found = actionVerbs.filter((v) =>
    lower.includes(v)
  );

  score += Math.min(40, found.length * 10);

  return Math.round(score);
}