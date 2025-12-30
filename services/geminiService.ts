
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, GeneratedContent } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    headline: { type: Type.STRING, description: "A catchy, conversion-focused H1 headline tailored to the user profile." },
    subheadline: { type: Type.STRING, description: "A supportive H2 that elaborates on the value proposition." },
    ctaText: { type: Type.STRING, description: "Action-oriented button text (e.g., 'Start Coding', 'Organize Now')." },
    heroImagePrompt: { type: Type.STRING, description: "A brief description of the visual mood." },
    features: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          iconName: { type: Type.STRING, enum: ['Zap', 'Shield', 'Users', 'BarChart', 'Globe', 'Cpu'] }
        },
        required: ['title', 'description', 'iconName']
      }
    },
    testimonial: {
      type: Type.OBJECT,
      properties: {
        quote: { type: Type.STRING },
        author: { type: Type.STRING },
        role: { type: Type.STRING },
        company: { type: Type.STRING, description: "A company name that sounds local to the user's country." }
      },
      required: ['quote', 'author', 'role', 'company']
    },
    colorTheme: { 
      type: Type.STRING, 
      enum: ['blue', 'purple', 'emerald', 'rose', 'amber'],
      description: "The primary color theme based on persona psychology and the visual theme (light/dark)."
    },
    pricingHighlight: { type: Type.STRING, description: "Pricing snippet using the LOCAL CURRENCY of the user's country (e.g. £, €, ¥, $)." },
    socialProofLabel: { type: Type.STRING, description: "A localized trust signal (e.g., 'Trusted by 500+ teams in Berlin')." },
    complianceLabel: { type: Type.STRING, description: "A relevant compliance or local trust badge (e.g., 'GDPR Compliant' for EU, 'SOC2 Ready' for US)." }
  },
  required: ['headline', 'subheadline', 'ctaText', 'features', 'testimonial', 'colorTheme', 'pricingHighlight', 'socialProofLabel', 'complianceLabel']
};

export const generatePageContent = async (profile: UserProfile): Promise<GeneratedContent> => {
  const model = "gemini-2.5-flash";
  
  const systemInstruction = `
    You are a world-class Conversion Rate Optimization (CRO) expert and Copywriter.
    Your goal is to dynamically rewrite the content of a landing page for a SaaS product called "Nebula".
    
    You will receive a Visitor Profile containing:
    - Referrer
    - Search Query
    - Device Type
    - Location & Country
    - Persona
    - Preferred UI Theme (Light or Dark)

    Based on this profile, generate high-converting copy that is HIGHLY LOCALIZED.
    
    Localization Rules:
    1. Language: Use American English for US, British English for UK/Australia/Europe.
    2. Currency: Use correct currency symbol for the Country.
    3. Social Proof: Use local locations or companies.
    4. Compliance: EU users get 'GDPR Compliant', US users get 'SOC2 Ready'.
    
    Visual Theme Rules:
    - For 'dark' theme: Suggest cooler or more high-tech color themes (blue, purple).
    - For 'light' theme: Suggest vibrant or trustworthy color themes (emerald, blue, rose).
    
    Persona Rules:
    - Developer: APIs, speed, performance.
    - Marketer: Collaboration, visuals, scheduling.
    - Student: Focus on focus, notes, organization.
  `;

  const prompt = `
    Visitor Profile:
    - Referrer: ${profile.referrer}
    - Search Query: "${profile.searchQuery}"
    - Device: ${profile.deviceType}
    - Location: ${profile.location}
    - Country: ${profile.country}
    - Persona: ${profile.persona}
    - Visual Mode: ${profile.theme}

    Generate the landing page content JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as GeneratedContent;
  } catch (error) {
    console.error("Gemini generation error:", error);
    return {
      headline: "The Workspace for Future Builders",
      subheadline: "Nebula combines your notes, tasks, and communication in one seamless AI-powered platform.",
      ctaText: "Get Started Free",
      heroImagePrompt: "Abstract nebula",
      features: [
        { title: "Fast", description: "Blazing fast performance.", iconName: "Zap" },
        { title: "Secure", description: "Enterprise-grade encryption.", iconName: "Shield" },
        { title: "Collaborative", description: "Work together in real-time.", iconName: "Users" }
      ],
      testimonial: {
        quote: "It changed the way we work forever.",
        author: "Alex D.",
        role: "Product Manager",
        company: "TechCorp"
      },
      colorTheme: "blue",
      pricingHighlight: "Free forever for individuals.",
      socialProofLabel: "Trusted by 10,000+ teams worldwide",
      complianceLabel: "Enterprise Ready"
    };
  }
};
