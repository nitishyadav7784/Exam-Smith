import { GoogleGenAI, Type } from "@google/genai";
import { GenerationConfig, QuestionPaper, Language } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing. Please set it in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const generateExamPaper = async (config: GenerationConfig): Promise<QuestionPaper> => {
  const {
    subject,
    topic,
    grade,
    difficulty,
    questionCount,
    selectedTypes,
    includeAnswerKey,
    language
  } = config;

  const languageInstruction = language === Language.Bilingual
    ? "Generate ALL content (Titles, Instructions, Questions, Options) in both English and Hindi. Format: 'English Text / हिंदी टेक्स्ट'."
    : `Generate ALL content in ${language}.`;

  const prompt = `
    Create a professional school examination paper.
    
    Subject: ${subject}
    Topic: ${topic}
    Target Audience: Grade ${grade} students
    Difficulty Level: ${difficulty}
    Approximate Number of Questions: ${questionCount}
    Question Types to Include: ${selectedTypes.join(", ")}
    Output Language: ${language}
    
    Requirements:
    1. ${languageInstruction}
    2. Create a realistic title for the exam.
    3. Estimate total marks and time duration based on complexity.
    4. Provide general instructions for the students at the top.
    5. Group questions into logical sections (e.g., "Section A: Multiple Choice", "Section B: Theory").
    6. Ensure questions are relevant to the grade level and topic.
    ${includeAnswerKey ? "7. Include a brief answer key or correct answer for each question." : ""}
    
    Output MUST be strictly JSON following the defined schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Title of the exam paper" },
            subject: { type: Type.STRING },
            grade: { type: Type.STRING },
            totalMarks: { type: Type.INTEGER },
            timeAllowedMinutes: { type: Type.INTEGER },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Section title" },
                  instructions: { type: Type.STRING, description: "Specific instructions for this section" },
                  questions: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.INTEGER },
                        text: { type: Type.STRING, description: "The question text" },
                        type: { type: Type.STRING, description: "Type of question" },
                        marks: { type: Type.INTEGER },
                        options: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                          description: "Options for multiple choice questions, null otherwise"
                        },
                        answerKey: { type: Type.STRING, description: "The correct answer" }
                      },
                      required: ["id", "text", "type", "marks"]
                    }
                  }
                },
                required: ["title", "questions"]
              }
            }
          },
          required: ["title", "subject", "totalMarks", "sections"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as QuestionPaper;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Error generating exam:", error);
    throw error;
  }
};