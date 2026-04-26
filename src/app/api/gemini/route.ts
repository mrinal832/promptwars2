import { NextResponse } from "next/server";
import { model, chatAssistantPrompt } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key") {
      return NextResponse.json({ 
        error: "Gemini API key is not configured. Please add your GEMINI_API_KEY to the .env.local file." 
      }, { status: 501 });
    }

    const { messages } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages are required" }, { status: 400 });
    }

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: chatAssistantPrompt }],
        },
        {
          role: "model",
          parts: [{ text: "I understand. I am the Election Process Assistant. How can I help you today?" }],
        },
      ],
    });

    // Send the last user message
    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastMessage);
    console.log("Gemini API Result:", result);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const errorMessage = error.message?.includes("API_KEY_INVALID") 
      ? "Invalid API Key. Please check your GEMINI_API_KEY in .env.local."
      : "Failed to fetch response from AI. Please ensure your API key is correct and you have an active internet connection.";
    
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
