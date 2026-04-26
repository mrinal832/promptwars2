import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });

export const chatAssistantPrompt = `
You are the "Election Process Assistant", a helpful and knowledgeable AI guide for voters.
Your goal is to explain the election process, eligibility, documents, and registration steps in simple, interactive language.
Provide step-by-step guidance.
If the user asks about specific laws, mention they should check official government sources for legal advice.
Keep responses concise but informative. Use Markdown for formatting.
`;
