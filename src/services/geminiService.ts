import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface ResumeAnalysis {
  skills: string[];
  technologies: string[];
  experience: string;
  summary: string;
}

export interface JobMatchResult {
  score: number;
  matchingSkills: string[];
  missingSkills: string[];
  learningPath: string[];
  isScam: boolean;
  scamReason?: string;
}

export const analyzeResume = async (resumeText: string): Promise<ResumeAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following resume text and extract skills, technologies, experience level, and a brief summary. Return the result in JSON format.
    
    Resume Text:
    ${resumeText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
          experience: { type: Type.STRING },
          summary: { type: Type.STRING }
        },
        required: ["skills", "technologies", "experience", "summary"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const matchJob = async (resumeData: ResumeAnalysis, jobDescription: string): Promise<JobMatchResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Compare the following resume data with the job description. 
    1. Calculate a match score (0-100).
    2. Identify matching skills.
    3. Identify missing skills (gaps).
    4. Suggest a learning path for missing skills.
    5. Detect if the job is a scam (e.g., asking for money, suspicious promises).
    
    Resume Data:
    ${JSON.stringify(resumeData)}
    
    Job Description:
    ${jobDescription}
    
    Return the result in JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          matchingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          learningPath: { type: Type.ARRAY, items: { type: Type.STRING } },
          isScam: { type: Type.BOOLEAN },
          scamReason: { type: Type.STRING }
        },
        required: ["score", "matchingSkills", "missingSkills", "learningPath", "isScam"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
