import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY_HERE") {
      return NextResponse.json(
        { error: "GEMINI_API_KEY missing hai. .env.local me apni free Gemini key daalein." },
        { status: 400 }
      );
    }

    const { task, data } = await req.json();

    let prompt = "";
    if (task === "summary") {
      prompt = `Write a concise, professional 3-sentence resume summary for this candidate. Return ONLY the summary paragraph, no quotes or labels:\n${JSON.stringify(data)}`;
    } else if (task === "improve") {
      prompt = `Rewrite this resume bullet point to be more impactful, using a strong action verb and realistic metrics. Return ONLY the improved sentence, no quotes:\n"${data.text}"\nRole context: ${data.role || ""}`;
    } else if (task === "ats") {
      prompt = `Analyze this resume for ATS (Applicant Tracking System) readiness. Return strictly valid JSON with this shape: {"score": <number 0-100>, "tips": ["tip 1", "tip 2", "tip 3", "tip 4"]}\nResume:\n${JSON.stringify(data)}`;
    } else {
      return NextResponse.json({ error: "Invalid task" }, { status: 400 });
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: task === "ats" ? { responseMimeType: "application/json" } : undefined,
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return NextResponse.json({ error: `Gemini API error: ${errText}` }, { status: 500 });
    }

      const json = await geminiRes.json();
  let text = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";

  // Markdown code fences (```json ... ```) clean karein
  text = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  return NextResponse.json({ result: text });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "AI request failed" }, { status: 500 });
  }
}