// app/api/generate-report/route.ts
import Groq from "groq-sdk";

export const runtime = "nodejs";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { transcript, targetRole } = await req.json();

    if (!transcript || transcript.length === 0) {
      return Response.json(
        { success: false, error: "No transcript provided." },
        { status: 400 }
      );
    }

    const formattedTranscript = transcript
      .map((line: string, i: number) => `${i % 2 === 0 ? "Interviewer" : "Candidate"}: ${line}`)
      .join("\n");

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content: `You are an expert technical interviewer and career coach. 
Analyze mock interview transcripts and return ONLY valid JSON with no extra text, no markdown, no backticks.`,
        },
        {
          role: "user",
          content: `Analyze this mock interview for the role of "${targetRole}".

Transcript:
${formattedTranscript}

Return ONLY a JSON object in exactly this format:
{
  "overallScore": <number 0-100>,
  "grade": "<A/B/C/D/F>",
  "summary": "<2-3 sentence overall assessment>",
  "categoryScores": {
    "communicationSkills": <number 0-100>,
    "technicalKnowledge": <number 0-100>,
    "problemSolving": <number 0-100>,
    "confidenceAndClarity": <number 0-100>,
    "roleRelevance": <number 0-100>
  },
  "strengths": [
    "<specific strength 1>",
    "<specific strength 2>",
    "<specific strength 3>"
  ],
  "weaknesses": [
    "<specific weakness 1>",
    "<specific weakness 2>",
    "<specific weakness 3>"
  ],
  "suggestions": [
    "<actionable suggestion 1>",
    "<actionable suggestion 2>",
    "<actionable suggestion 3>",
    "<actionable suggestion 4>"
  ],
  "hiringRecommendation": "<Strong Yes / Yes / Maybe / No>"
}`,
        },
      ],
    });

    const raw = completion.choices[0].message.content || "";
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const report = JSON.parse(cleaned);

    return Response.json({ success: true, report }, { status: 200 });
  } catch (error: any) {
    console.error("Report generation error:", error);
    return Response.json(
      { success: false, error: error.message || "Failed to generate report." },
      { status: 500 }
    );
  }
}