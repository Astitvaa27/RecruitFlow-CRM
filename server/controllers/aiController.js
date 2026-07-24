import { GoogleGenAI } from "@google/genai";

export const analyzeResume = async (req, res) => {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const { resumeText } = req.body;

    const prompt = `
You are an experienced technical recruiter.

Analyze the resume below.

Return ONLY valid JSON.

Do not use markdown.
Do not use \`\`\`json.
Do not explain anything before or after the JSON.

Return exactly this schema:

{
  "summary": "",
  "keySkills": [],
  "strengths": [],
  "weaknesses": [],
  "recommendation": ""
}

Resume:

${resumeText}
`;

    const response = await ai.models.generateContent({
      model: "models/gemini-3.6-flash",
      contents: prompt,
    });

    console.log("RAW RESPONSE:");
    console.log(response.text);

    let text = response.text.trim();

    // Remove markdown if Gemini wraps JSON in ```json
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let result;

try {
  result = JSON.parse(text);
} catch (parseError) {
  console.error("Failed to parse Gemini response:");
  console.log(text);

  return res.status(500).json({
    message: "Invalid JSON returned by Gemini.",
  });
}

return res.json(result);

    

  } catch (err) {
    console.error("Gemini Error:", err);
    res.status(500).json({
      message: err.message,
    });
  }
};