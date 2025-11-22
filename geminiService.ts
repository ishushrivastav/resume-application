
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData } from "../types";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment");
  }
  return new GoogleGenAI({ apiKey });
};

export const optimizeResumeSection = async (text: string, sectionType: 'summary' | 'experience' | 'project'): Promise<string> => {
  const ai = getAIClient();
  
  const prompt = `
    You are an expert professional resume writer specializing in ATS (Applicant Tracking System) optimization.
    
    Task: Rewrite the following ${sectionType} description to be more professional, impactful, and ATS-friendly.
    
    Guidelines:
    - Use strong action verbs (e.g., Spearheaded, Orchestrated, Engineered).
    - Quantify results where possible.
    - Remove passive voice.
    - Keep it concise but descriptive.
    - Return ONLY the rewritten text, no explanations.
    
    Text to rewrite:
    "${text}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Error optimizing text:", error);
    throw error;
  }
};

export const parseResumeText = async (rawText: string): Promise<Partial<ResumeData>> => {
  const ai = getAIClient();

  const prompt = `
    You are a resume parser. Extract structured data from the resume text into JSON.
    
    Requirements:
    1. "skills" should be grouped by category (e.g., "Languages", "Frameworks", "Tools"). 
       If skills are listed flatly, try to group them logically.
    2. Extract "projects" if present.
    3. Extract "certifications" if present.
    4. Extract spoken "languages" if present.
    
    Resume Text:
    ${rawText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            linkedin: { type: Type.STRING },
            website: { type: Type.STRING },
            location: { type: Type.STRING },
            summary: { type: Type.STRING },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  company: { type: Type.STRING },
                  position: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  description: { type: Type.STRING },
                }
              }
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  school: { type: Type.STRING },
                  degree: { type: Type.STRING },
                  field: { type: Type.STRING },
                  graduationDate: { type: Type.STRING },
                  location: { type: Type.STRING },
                }
              }
            },
            skills: {
              type: Type.ARRAY,
              items: {
                 type: Type.OBJECT,
                 properties: {
                    category: { type: Type.STRING, description: "e.g., Languages & Databases, Tools, Libraries" },
                    items: { type: Type.STRING, description: "Comma separated list of skills" }
                 }
              }
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  technologies: { type: Type.STRING },
                  link: { type: Type.STRING }
                }
              }
            },
            certifications: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  issuer: { type: Type.STRING },
                  date: { type: Type.STRING }
                }
              }
            },
            languages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  language: { type: Type.STRING },
                  proficiency: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    
    // Post-processing to add IDs
    const addIds = (arr: any[]) => arr?.map((item: any) => ({
      ...item,
      id: Math.random().toString(36).substr(2, 9)
    })) || [];

    if (parsed.experience) {
      parsed.experience = parsed.experience.map((exp: any) => ({
        ...exp,
        id: Math.random().toString(36).substr(2, 9),
        current: !exp.endDate || exp.endDate.toLowerCase() === 'present',
      }));
    }

    parsed.education = addIds(parsed.education);
    parsed.skills = addIds(parsed.skills);
    parsed.projects = addIds(parsed.projects);
    parsed.certifications = addIds(parsed.certifications);
    parsed.languages = addIds(parsed.languages);

    return parsed;
  } catch (error) {
    console.error("Error parsing resume:", error);
    throw error;
  }
};
