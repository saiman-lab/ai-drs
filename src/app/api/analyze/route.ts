import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60; // Allow up to 60 seconds for video processing

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_api_key_here") {
      return NextResponse.json({ fallback: true, message: "No API key configured. Using mock logic." });
    }

    const ai = new GoogleGenAI({}); // Automatically picks up process.env.GEMINI_API_KEY
    const { base64Data, mimeType } = await req.json();

    if (!base64Data || !mimeType) {
      return NextResponse.json({ error: "Missing file data" }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            data: base64Data,
            mimeType: mimeType
          }
        },
        `You are the world's most accurate cricket Third Umpire. 
        Perform a frame-by-frame visual analysis of the provided evidence (video or image).
        
        Follow these strict umpiring rules:
        1. LBW (Leg Before Wicket): Check if the ball hits the pad first. If it looks like it's hitting in line with the stumps and crashing into the stumps, it's OUT. If there is a clear bat deflection first, it is NOT OUT.
        2. BOWLED: If the bails are completely dislodged from the stumps by the ball, it's OUT.
        3. CATCH: If the ball is held securely in the fielder's hands WITHOUT touching the grass, it is a VALID CATCH (OUT). If the ball bounces first, it's an INVALID CATCH (NOT OUT).
        4. WIDE: If the ball passes far outside the batter's reach (past the wide line), it's a WIDE.
        
        Analyze the visual evidence deeply. Do not guess. Look for exact points of impact, shadows, and dislodged bails.
        
        Respond STRICTLY in JSON format with exactly three keys:
        - "decision": Must be exactly one of: "OUT", "NOT OUT", "WIDE", "FAIR DELIVERY", "VALID CATCH", or "INVALID CATCH".
        - "confidence": An integer between 0 and 100 representing how certain you are based on visual clarity.
        - "reason": A single, highly technical sentence explaining exactly what you see in the frame(s) that led to your decision (e.g., "Clear gap visible between bat and ball before pad impact," or "Bails are completely dislodged with ball trajectory passing through middle stump").`
      ],
      config: {
        responseMimeType: "application/json",
        temperature: 0.1, // Very low temperature for highly deterministic, analytical output
        topP: 0.8,
      }
    });

    return NextResponse.json({ result: response.text });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ fallback: true, error: error.message || "Failed to process AI" });
  }
}
