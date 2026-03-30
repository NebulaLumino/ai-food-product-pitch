import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { product, audience, stage } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Create a compelling food product launch pitch for: "${product}". Target audience: ${audience}. Business stage: ${stage}.\n\nInclude:\n1. **Brand Story** - Origin story, mission, what makes this product special\n2. **Product Pitch Deck Narrative** - The problem, your solution, market opportunity, traction\n3. **Unique Value Proposition** - Why buyers/consumers should care\n4. **Competitive Positioning** - How this product stands out in the market\n5. **Target Market Size** - TAM/SAM/SOM for investors, or category/aisle analysis for retailers\n6. **Pricing & Margin Strategy**\n7. **Key Selling Points** for ${audience} specifically\n8. **Call to Action**\n\nFormat for maximum persuasiveness. Use markdown headers.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1800, temperature: 0.8 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No pitch generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
