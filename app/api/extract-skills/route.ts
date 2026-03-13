import Groq from "groq-sdk";
import PDFParser from "pdf2json";

export const runtime = "nodejs";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (!contentType.includes("multipart/form-data")) {
      return Response.json(
        { success: false, error: "Invalid Content-Type. Please upload using FormData." },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return Response.json({ success: false, error: "No file uploaded." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // PDF Parsing
    const pdfParser = new PDFParser();

    const parsedText: string = await new Promise((resolve, reject) => {
      pdfParser.on("pdfParser_dataError", (err: any) =>
        reject(err?.parserError || "PDF parsing error")
      );

      pdfParser.on("pdfParser_dataReady", (pdfData: any) => {
        try {
          const content = pdfData.Pages.map((page: any) =>
            page.Texts.map((t: any) => {
              const raw = t.R?.[0]?.T || "";
              try {
                return decodeURIComponent(raw);
              } catch {
                return raw;
              }
            }).join(" ")
          ).join("\n");

          resolve(content);
        } catch {
          reject("Failed to extract text from PDF");
        }
      });

      pdfParser.parseBuffer(buffer);
    });

    // Skill Extraction using Groq Llama3
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Extract only technical skills from resumes."
        },
        {
          role: "user",
          content: `Extract the technical skills from this resume. 
Return ONLY a comma separated list.

Resume:
${parsedText.slice(0, 4000)}`
        }
      ],
      temperature: 0.2
    });

    const skills = completion.choices[0].message.content;

    return Response.json(
      { success: true, skills: skills?.trim() || "" },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("Error extracting skills:", error);

    return Response.json(
      { success: false, error: error.message || "Failed to extract skills" },
      { status: 500 }
    );
  }
}