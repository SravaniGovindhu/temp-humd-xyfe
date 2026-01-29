
import { GoogleGenAI, Type } from "@google/genai";
import { SensorDataPoint, Insight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getClimateInsights = async (
  currentTemp: number,
  currentHumidity: number,
  history: SensorDataPoint[]
): Promise<Insight[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a smart home energy and climate expert.
        Analyze the following real-time data from a smart home:
        - Current Temperature: ${currentTemp}°C
        - Current Humidity: ${currentHumidity}%
        - Recent History (last 24h): ${JSON.stringify(history.slice(-5))}
        
        Provide 2 actionable insights for the user to improve energy efficiency, comfort, or health.
        Return the result in JSON format as an array of objects with 'title', 'description', and 'type' (one of: info, warning, success).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['info', 'warning', 'success'] }
            },
            required: ['title', 'description', 'type']
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return [
      {
        title: "Default Insight",
        description: "Everything looks optimal. Consider opening windows for fresh air if outdoor air quality is good.",
        type: "info"
      }
    ];
  }
};
