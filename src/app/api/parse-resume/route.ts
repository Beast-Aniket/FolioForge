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
    const body: ParseRequest = await request.json();
    const { resumeText } = body;

    if (!resumeText || typeof resumeText !== 'string') {
      return NextResponse.json(
        { error: 'Invalid resume text provided' },
        { status: 400 }
      );
    }

    // Check if LLM API key is available
    const apiKey = process.env.OPENAI_API_KEY;
    const apiBase = process.env.OPENAI_API_BASE || 'https://api.openai.com/v1';

    if (!apiKey) {
      // If no API key, return error (frontend will fallback to regex parser)
      return NextResponse.json(
        { error: 'LLM service not configured' },
        { status: 503 }
      );
    }

    // Create prompt for LLM to parse resume
    const systemPrompt = `You are an expert resume parser. Extract structured data from the provided resume text.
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
}

Extract all relevant information. Be thorough but accurate. If information is not present, use null or empty arrays.`;

    const userPrompt = `Parse this resume:\n\n${resumeText}`;

    // Call LLM API
    const response = await fetch(`${apiBase}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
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

    // Extract JSON from response (LLM might wrap it in markdown code blocks)
    let jsonStr = content;
    const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    } else if (content.startsWith('{')) {
      jsonStr = content;
    }

    const parsed: ParsedData = JSON.parse(jsonStr);

    // Validate and clean parsed data
    const cleanedData = cleanParsedData(parsed);

    return NextResponse.json(cleanedData);
  } catch (error) {
    console.error('Resume parsing error:', error);
    return NextResponse.json(
      { error: 'Failed to parse resume' },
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
