import { NextResponse } from 'next/server';
import Groq from "groq-sdk";
import { fetchContent } from '@/lib/ingest';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const { urlA, urlB } = await req.json();

    // Fetch content from URLs
    const contentA = await fetchContent(urlA);
    const contentB = await fetchContent(urlB);

    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an elite Social Media Strategist. Compare these two content pieces. Analyze hooks, visual pacing, and engagement potential. Since one is an Instagram Reel, focus on short-form retention patterns."
        },
        {
          role: "user",
          content: `Compare these two:\nVideo A: ${contentA}\nVideo B: ${contentB}\n\nProvide a 'Winning' verdict and 3 actionable tips.`
        }
      ],
      // Updated model to the currently supported version
      model: "llama-3.3-70b-versatile", 
      stream: true,
    });

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of response) {
            const text = chunk.choices[0]?.delta?.content || "";
            controller.enqueue(new TextEncoder().encode(text));
          }
          controller.close();
        } catch (streamError) {
          controller.error(streamError);
        }
      },
    });

    return new NextResponse(stream);
  } catch (error: any) {
    console.error("Analysis Error:", error);
    return new NextResponse(
      JSON.stringify({ error: error.message || "Failed to analyze content" }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}