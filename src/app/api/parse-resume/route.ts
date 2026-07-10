import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/parse-resume
 * Parses resume text using LLM (Claude/GPT) for intelligent extraction
 */

interface ParseRequest {
  resumeText: string;
}

interface ParsedData {
  personal: {
    name: string;
    title: string;
    email?: string;
    phone?: string;
    location?: string;
    bio?: string;
  };
  skills: string[];
  experience: Array<{
    role: string;
    company: string;
    duration: string;
    description: string;
  }>;
  projects: Array<{
    title: string;
    description: string;
    tech?: string[];
    link?: string;
  }>;
  education: Array<{
    degree: string;
    school: string;
    year: string;
  }>;
  certifications: Array<{
    title: string;
    items: Array<{
      name: string;
      issuer?: string;
      date?: string;
    }>;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resumeText, fileBase64, fileType } = body;

    if ((!resumeText || typeof resumeText !== 'string') && !fileBase64) {
      return NextResponse.json(
        { error: 'Invalid resume text or file provided' },
        { status: 400 }
      );
    }

    // Check which LLM API key is available (Prefer Gemini as the free tier option)
    const geminiKey = process.env.GEMINI_API_KEY;
    const openAiKey = process.env.OPENAI_API_KEY;
    const apiBase = process.env.OPENAI_API_BASE || 'https://api.openai.com/v1';

    if (!geminiKey && !openAiKey) {
      // If no API key, return error (frontend will fallback to client-side regex parser)
      return NextResponse.json(
        { error: 'LLM service not configured' },
        { status: 550 }
      );
    }

    if (!geminiKey && fileBase64) {
      return NextResponse.json(
        { error: 'Multimodal scanned PDF parsing is only supported using the Google Gemini API integration.' },
        { status: 400 }
      );
    }

    let parsed: ParsedData;

    if (geminiKey) {
      // 1. Google Gemini AI REST Integration (Free Tier)
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${geminiKey}`;
      
      let parts: any[] = [];
      if (fileBase64) {
        parts.push({
          inlineData: {
            mimeType: fileType || 'application/pdf',
            data: fileBase64
          }
        });
        parts.push({
          text: `You are an expert resume parser. Extract structured data from the provided resume document. 
Perform visual text extraction (OCR) if the PDF is scanned or image-only.
Do NOT summarize or shorten job descriptions or project text; extract all details, accomplishments, tasks, metrics, and bullet points comprehensively from the document to populate a highly detailed professional portfolio.`
        });
      } else {
        parts.push({
          text: `You are an expert resume parser. Extract structured data from the provided resume text. 
Do NOT summarize or shorten job descriptions or project text; extract all details, accomplishments, tasks, metrics, and bullet points comprehensively from the text to populate a highly detailed professional portfolio.

Resume Text to Parse:
${resumeText}`
        });
      }

      let response: Response | null = null;
      let retries = 3;
      let delay = 1500;

      for (let attempt = 1; attempt <= retries; attempt++) {
        try {
          response = await fetch(geminiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              contents: [{
                parts: parts
              }],
              generationConfig: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: "OBJECT",
                  properties: {
                    personal: {
                      type: "OBJECT",
                      properties: {
                        name: { type: "STRING" },
                        title: { type: "STRING" },
                        email: { type: "STRING" },
                        phone: { type: "STRING" },
                        location: { type: "STRING" },
                        bio: { type: "STRING" }
                      },
                      required: ["name", "title"]
                    },
                    skills: {
                      type: "ARRAY",
                      items: { type: "STRING" }
                    },
                    experience: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        properties: {
                          role: { type: "STRING" },
                          company: { type: "STRING" },
                          duration: { type: "STRING" },
                          description: { type: "STRING" }
                        },
                        required: ["role", "company", "duration", "description"]
                      }
                    },
                    projects: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        properties: {
                          title: { type: "STRING" },
                          description: { type: "STRING" },
                          tech: {
                            type: "ARRAY",
                            items: { type: "STRING" }
                          },
                          link: { type: "STRING" }
                        },
                        required: ["title", "description"]
                      }
                    },
                    education: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        properties: {
                          degree: { type: "STRING" },
                          school: { type: "STRING" },
                          year: { type: "STRING" }
                        },
                        required: ["degree", "school", "year"]
                      }
                    },
                    certifications: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        properties: {
                          title: { type: "STRING" },
                          items: {
                            type: "ARRAY",
                            items: {
                              type: "OBJECT",
                              properties: {
                                name: { type: "STRING" },
                                issuer: { type: "STRING" },
                                date: { type: "STRING" }
                              },
                              required: ["name"]
                            }
                          }
                        },
                        required: ["title", "items"]
                      }
                    }
                  },
                  required: ["personal", "skills", "experience", "projects", "education"]
                }
              }
            })
          });

          // Check if we hit an overload (503) or rate limit (429) that we should retry
          if (response.status === 429 || response.status === 503) {
            console.warn(`Gemini API returned status ${response.status} (attempt ${attempt}/${retries}). Retrying in ${delay}ms...`);
            if (attempt < retries) {
              await new Promise(resolve => setTimeout(resolve, delay));
              delay *= 2;
              continue;
            }
          }
          break;
        } catch (fetchErr) {
          console.error(`Fetch attempt ${attempt} failed:`, fetchErr);
          if (attempt === retries) throw fetchErr;
          await new Promise(resolve => setTimeout(resolve, delay));
          delay *= 2;
        }
      }

      if (!response || !response.ok) {
        const errorData = response ? await response.json().catch(() => ({})) : {};
        const detailedMsg = errorData.error?.message || 'Failed to parse resume with Gemini after retries';
        console.error('Gemini API error:', errorData);
        throw new Error(`Gemini API error: ${detailedMsg}`);
      }

      const resData = await response.json();
      const contentText = resData.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!contentText) {
        throw new Error('No content returned from Gemini');
      }

      parsed = JSON.parse(contentText);
    } else {
      // 2. OpenAI Integration (Fallback Option)
      const systemPrompt = `You are an expert resume parser. Extract structured data from the provided resume text. Do NOT summarize or shorten job descriptions or project text; extract all details, accomplishments, tasks, metrics, and bullet points comprehensively from the text.
Return a JSON object with the following structure:
{
  "personal": {
    "name": "Full Name",
    "title": "Job Title/Professional Title",
    "email": "email@example.com",
    "phone": "+1234567890",
    "location": "City, Country",
    "bio": "Brief professional summary (2-3 sentences)"
  },
  "skills": ["Skill1", "Skill2", ...],
  "experience": [
    {
      "role": "Job Title",
      "company": "Company Name",
      "duration": "2020 - 2023",
      "description": "Key responsibilities and achievements"
    }
  ],
  "projects": [
    {
      "title": "Project Name",
      "description": "What was built and impact",
      "tech": ["Tech1", "Tech2"],
      "link": "https://..."
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Science in Computer Science",
      "school": "University Name",
      "year": "2020"
    }
  ],
  "certifications": [
    {
      "title": "Certifications",
      "items": [
        {
          "name": "Certification Name",
          "issuer": "Issuing Organization",
          "date": "2023"
        }
      ]
    }
  ]
}`;

      const userPrompt = `Parse this resume:\n\n${resumeText}`;

      const response = await fetch(`${apiBase}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4-turbo-preview',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.3,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('LLM API error:', errorData);
        return NextResponse.json(
          { error: 'Failed to parse resume with LLM' },
          { status: 500 }
        );
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;

      if (!content) {
        return NextResponse.json(
          { error: 'No response from LLM' },
          { status: 500 }
        );
      }

      let jsonStr = content;
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/);
      if (jsonMatch) {
        jsonStr = jsonMatch[1];
      } else if (content.startsWith('{')) {
        jsonStr = content;
      }

      parsed = JSON.parse(jsonStr);
    }

    // Validate and clean parsed data
    const cleanedData = cleanParsedData(parsed);

    return NextResponse.json(cleanedData);
  } catch (error: any) {
    console.error('Resume parsing error:', error);
    return NextResponse.json(
      { error: `Failed to parse resume: ${error.message || error}` },
      { status: 500 }
    );
  }
}

/**
 * Clean and validate parsed data
 */
function cleanParsedData(data: any): ParsedData {
  return {
    personal: {
      name: data.personal?.name || 'Unknown',
      title: data.personal?.title || 'Professional',
      email: data.personal?.email || undefined,
      phone: data.personal?.phone || undefined,
      location: data.personal?.location || undefined,
      bio: data.personal?.bio || undefined,
    },
    skills: Array.isArray(data.skills) ? data.skills.filter((s: any) => typeof s === 'string') : [],
    experience: Array.isArray(data.experience)
      ? data.experience.map((exp: any) => ({
        role: exp.role || 'Position',
        company: exp.company || 'Company',
        duration: exp.duration || 'Dates',
        description: exp.description || '',
      }))
      : [],
    projects: Array.isArray(data.projects)
      ? data.projects.map((proj: any) => ({
        title: proj.title || 'Project',
        description: proj.description || '',
        tech: Array.isArray(proj.tech) ? proj.tech : [],
        link: proj.link || undefined,
      }))
      : [],
    education: Array.isArray(data.education)
      ? data.education.map((edu: any) => ({
        degree: edu.degree || 'Degree',
        school: edu.school || 'School',
        year: edu.year || 'Year',
      }))
      : [],
    certifications: Array.isArray(data.certifications)
      ? data.certifications.map((cert: any) => ({
        title: cert.title || 'Certifications',
        items: Array.isArray(cert.items)
          ? cert.items.map((item: any) => ({
            name: item.name || 'Certification',
            issuer: item.issuer || undefined,
            date: item.date || undefined,
          }))
          : [],
      }))
      : [],
  };
}
