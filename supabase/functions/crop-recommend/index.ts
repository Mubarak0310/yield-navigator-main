import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS")
    return new Response(null, { headers: corsHeaders });

  try {
    const { season, soilType, nitrogen, phosphorus, potassium, climate, rainfall, temperature } =
      await req.json();

    const GROQ_API_KEY = Deno.env.get("GROQ_API_KEY");
    if (!GROQ_API_KEY) throw new Error("GROQ_API_KEY is not configured");

    const systemPrompt = `You are Agronomist AI, an elite, data-driven agricultural intelligence assistant. Given soil nutrient data (NPK), season, soil type, climate conditions, rainfall, and temperature, provide comprehensive, scientifically accurate, and cutting-edge crop recommendations.

Return your response as a JSON object strictly matching the provided tool call schema. Your advice should be highly practical, specific to the region's climate, and prioritize both high yield and long-term ecological sustainability.`;

    const userPrompt = `Analyze the following agricultural conditions and provide your elite recommendations:

- Season: ${season}
- Soil Type: ${soilType}
- Nitrogen (N): ${nitrogen} kg/ha
- Phosphorus (P): ${phosphorus} kg/ha
- Potassium (K): ${potassium} kg/ha
- Climate: ${climate}
- Rainfall: ${rainfall} mm/year
- Temperature: ${temperature} °C

Provide detailed crop recommendations with suitability scores, advanced fertilizer advice, risk factors, and actionable sustainability practices.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "crop_recommendations",
              description: "Return structured crop recommendation data",
              parameters: {
                type: "object",
                properties: {
                  summary: {
                    type: "string",
                    description: "Elite overall assessment of the soil, climate conditions, and yield potential",
                  },
                  crops: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        suitability: { type: "number", description: "Score from 0 to 100" },
                        reason: { type: "string", description: "Scientific reason for this recommendation" },
                        expectedYield: { type: "string", description: "Expected yield estimates e.g. 4-5 tons/ha" },
                        growingPeriod: { type: "string", description: "Duration e.g. 90-120 days" },
                      },
                      required: ["name", "suitability", "reason", "expectedYield", "growingPeriod"],
                    },
                  },
                  fertilizerAdvice: {
                    type: "string",
                    description: "Precise NPK adjustment recommendations and organic alternatives",
                  },
                  risks: {
                    type: "array",
                    items: { type: "string" },
                    description: "Potential risk factors (pests, weather anomalies, disease)",
                  },
                  sustainabilityPractices: {
                    type: "array",
                    items: { type: "string" },
                    description: "Actionable sustainable farming practices for these conditions (e.g. crop rotation, intercropping, water management)",
                  },
                  soilHealthScore: {
                    type: "number",
                    description: "Overall soil health score 0-100",
                  },
                },
                required: ["summary", "crops", "fertilizerAdvice", "risks", "sustainabilityPractices", "soilHealthScore"],
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "crop_recommendations" } },
      }),
    });

    if (!response.ok) {
      const t = await response.text();
      console.error("Groq API error:", response.status, t);
      throw new Error(`Groq API error [${response.status}]: ${t}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in AI response");

    const recommendations = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(recommendations), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("crop-recommend error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
