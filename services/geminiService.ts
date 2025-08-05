
import { GoogleGenAI } from "@google/genai";
import { Material, DesignInput, Weights } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getAIReasoning = async (
    material: Material,
    input: DesignInput,
    weights: Weights
): Promise<{ reasoning: string; risk: string }> => {
  if (!API_KEY) {
    return {
      reasoning: "API key not configured. AI reasoning is unavailable.",
      risk: "Risk assessment requires AI analysis, which is currently unavailable."
    };
  }

  const prompt = `
    Act as a world-class materials science expert. Analyze the following material and design constraints, then provide a concise, expert reasoning and a risk assessment.

    **Design Requirements:**
    - Minimum Tensile Strength: ${input.minStrength} MPa
    - Maximum Cost: $${input.maxCost}/kg
    - Maximum Weight: ${input.maxWeight} kg
    - Operating Environment: ${input.environment}
    - Target Material Type: ${input.materialType}
    - Project Use Case: ${input.useCase}

    **User Priorities (Weights):**
    - Performance: ${weights.performance}%
    - Cost: ${weights.cost}%
    - Sustainability (Recyclability): ${weights.sustainability}%
    - Availability: ${weights.availability}%

    **Selected Material for Analysis:**
    - Name: ${material.name}
    - Type: ${material.type}
    - Tensile Strength: ${material.tensileStrength} MPa
    - Cost: $${material.cost}/kg
    - Recyclability: ${material.recyclability * 100}%
    - Availability: ${material.availability}%
    - Density: ${material.density} g/cm³
    - Thermal Conductivity: ${material.thermalConductivity} W/m·K

    **Your Task:**
    Provide your analysis in a JSON object with two keys: "reasoning" and "risk".

    1.  **reasoning**: In 2-3 sentences, explain why this material is a strong candidate based on the requirements and priorities. Mention its key advantages and how it aligns with the user's weights.
    2.  **risk**: In one sentence, identify the primary trade-off or risk associated with choosing this material (e.g., "High cost but excellent performance," or "Lower strength but highly sustainable and cost-effective.").
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        }
    });

    const text = response.text.trim();
    const result = JSON.parse(text);
    return {
      reasoning: result.reasoning || "AI analysis could not generate reasoning.",
      risk: result.risk || "AI analysis could not determine risk."
    };

  } catch (error) {
    console.error("Error fetching AI reasoning:", error);
    return {
      reasoning: "An error occurred while fetching the AI-powered analysis. The recommendation is based on numerical scoring.",
      risk: "Could not be determined due to an API error."
    };
  }
};
