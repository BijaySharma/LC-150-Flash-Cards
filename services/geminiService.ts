import { GoogleGenAI, Type } from "@google/genai";
import { CardContent, ProblemDetails } from '../types';

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateProblemDetails = async (problemTitle: string): Promise<ProblemDetails> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const prompt = `
    Provide the problem description and a short example for the LeetCode problem: "${problemTitle}".
    
    Return a strictly valid JSON object with:
    1. description: A clear, concise summary of the problem statement. Use \\n for paragraph breaks.
    2. example: A text-based example of input and output. CRITICAL: Use \\n for newlines to separate Input, Output, and Explanation lines clearly. Do not put everything on one line.
    
    Do not include markdown code blocks.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            example: { type: Type.STRING },
          },
          required: ["description", "example"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response");
    
    return JSON.parse(text) as ProblemDetails;
  } catch (error) {
    console.error("Error generating problem details:", error);
    throw error;
  }
};

export const generateCardContent = async (problemTitle: string, topic: string): Promise<CardContent> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const prompt = `
    You are an expert Data Structures and Algorithms tutor.
    Create a detailed study flashcard for the LeetCode problem: "${problemTitle}" (Topic: "${topic}").
    
    Provide the response in JSON format with:
    1. pythonCode: The complete solution in Python 3. CRITICAL: Use actual newline characters (\\n) and standard 4-space indentation. The code MUST be readable and not on a single line.
    2. javaCode: The complete solution in Java. CRITICAL: Use actual newline characters (\\n) and standard indentation.
    3. keyIntuition: A detailed, beginner-friendly explanation. Break it down:
       - What is the core challenge?
       - What is the "Aha!" moment or trick?
       - Briefly walk through the logic step-by-step.
    4. timeComplexity: Big O notation with a 1-sentence explanation.
    5. spaceComplexity: Big O notation with a 1-sentence explanation.
    
    Do not include markdown formatting (like \`\`\`) in the JSON strings.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pythonCode: { type: Type.STRING },
            javaCode: { type: Type.STRING },
            keyIntuition: { type: Type.STRING },
            timeComplexity: { type: Type.STRING },
            spaceComplexity: { type: Type.STRING },
          },
          required: ["pythonCode", "javaCode", "keyIntuition", "timeComplexity", "spaceComplexity"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini");
    }

    return JSON.parse(text) as CardContent;
  } catch (error) {
    console.error("Error generating card content:", error);
    throw error;
  }
};

export const createChatSession = (problemTitle: string, context?: CardContent) => {
  if (!apiKey) throw new Error("API Key is missing");

  const systemInstruction = `
    You are a friendly and expert DSA tutor. 
    The user is currently studying the problem "${problemTitle}".
    
    Context:
    Intuition: ${context?.keyIntuition || 'N/A'}
    Python Solution: ${context?.pythonCode || 'N/A'}
    
    Answer the user's questions. Be concise but thorough. Use Socratic method to help them derive answers when appropriate.
  `;

  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    }
  });
};