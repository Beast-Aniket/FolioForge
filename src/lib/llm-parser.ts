import { PortfolioDetails, Experience, Project, Education, CustomSection } from '@/components/templatezs/templates';

/**
 * LLM-Powered Resume Parser
 * Uses Claude or GPT to intelligently extract structured data from resume text
 */

interface ParsedResume {
  personal: {
    name: string;
    title: string;
    email?: string;
    phone?: string;
    location?: string;
    bio?: string;
    socials?: {
      github?: string;
      linkedin?: string;
      twitter?: string;
      instagram?: string;
      website?: string;
    };
  };
  skills: string[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: CustomSection[];
}

/**
 * Call LLM API to parse resume text
 * Falls back to regex parser if LLM is unavailable
 */
export async function parseResumeWithLLM(
  resumeText: string,
  fileBase64?: string,
  fileType?: string,
  signal?: AbortSignal
): Promise<Partial<PortfolioDetails>> {
  try {
    // Try to use LLM for intelligent parsing
    const response = await fetch('/api/parse-resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ resumeText, fileBase64, fileType }),
      signal,
    });

    if (!response.ok) {
      console.warn('LLM parser failed, falling back to regex parser');
      if (resumeText) {
        return parseResumeWithRegex(resumeText);
      }
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'LLM parsing failed on the server.');
    }

    const parsed = await response.json();
    return transformParsedData(parsed);
  } catch (error) {
    console.error('Error calling LLM parser:', error);
    if (resumeText) {
      return parseResumeWithRegex(resumeText);
    }
    throw error;
  }
}

/**
 * Fallback regex-based parser for when LLM is unavailable
 */
function parseResumeWithRegex(text: string): Partial<PortfolioDetails> {
  const result: Partial<PortfolioDetails> = {
    skills: [],
    experience: [],
    projects: [],
    education: [],
    customSections: [],
  };

  const normalizedText = normalizeText(text);
  const lines = normalizedText.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);

  if (lines.length === 0) return result;

  // Parse personal info
  const personal: any = { socials: {} };
  personal.name = lines[0].slice(0, 50);

  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = normalizedText.match(emailRegex);
  if (emails && emails.length > 0) personal.email = emails[0];

  const phoneRegex = /(\+?\d{1,4}[-.\s]??)?(\(?\d{2,3}\)?[-.\s]??)?\d{3,4}[-.\s]??\d{4}/g;
  const phones = normalizedText.match(phoneRegex);
  if (phones && phones.length > 0) personal.phone = phones[0];

  const locationRegex = /[A-Za-z\s]+,\s*[A-Za-z\s]+(?:-\d+)?/g;
  const locations = normalizedText.match(locationRegex);
  if (locations && locations.length > 0) personal.location = locations[0].trim();

  result.personal = personal;

  // Parse skills
  result.skills = extractSkills(normalizedText);

  // Parse sections
  const sections = segmentBySections(lines);
  result.experience = parseExperience(sections.experience);
  result.projects = parseProjects(sections.projects);
  result.education = parseEducation(sections.education);
  result.customSections = parseCertifications(sections.certifications);

  // Clean up empty arrays
  if (!result.experience || result.experience.length === 0) delete result.experience;
  if (!result.projects || result.projects.length === 0) delete result.projects;
  if (!result.education || result.education.length === 0) delete result.education;
  if (!result.customSections || result.customSections.length === 0) delete result.customSections;

  return result;
}

/**
 * Transform LLM parsed data to PortfolioDetails format
 */
function transformParsedData(parsed: ParsedResume): Partial<PortfolioDetails> {
  return {
    personal: {
      name: parsed.personal.name || 'Anonymous',
      title: parsed.personal.title || 'Developer',
      email: parsed.personal.email || '',
      phone: parsed.personal.phone || '',
      location: parsed.personal.location || '',
      bio: parsed.personal.bio || '',
      socials: parsed.personal.socials || {}
    },
    skills: parsed.skills || [],
    experience: parsed.experience || [],
    projects: parsed.projects || [],
    education: parsed.education || [],
    customSections: parsed.certifications || [],
  };
}

/**
 * Normalize spaced-out text (common in PDF extraction)
 */
function normalizeText(text: string): string {
  const lines = text.split('\n');
  const normalizedLines = lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return '';

    const tokens = trimmed.split(/\s+/);
    if (tokens.length <= 1) return trimmed;

    const singleCharCount = tokens.filter((t) => t.length === 1).length;
    const ratio = singleCharCount / tokens.length;

    if (ratio > 0.6) {
      const parts = trimmed.split(/\s{2,}/);
      const cleanedParts = parts.map((part) => part.replace(/\s+/g, ''));
      return cleanedParts.join(' ');
    }
    return trimmed;
  });
  return normalizedLines.join('\n');
}

/**
 * Extract skills using dictionary matching
 */
function extractSkills(text: string): string[] {
  const skillsDictionary = [
    'React', 'Next.js', 'Vue', 'Angular', 'Svelte', 'Vite',
    'TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby',
    'Node.js', 'Express', 'NestJS', 'Django', 'Flask', 'FastAPI', 'Spring',
    'HTML', 'CSS', 'Tailwind', 'Bootstrap', 'SASS', 'LESS',
    'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase', 'DynamoDB',
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Vercel', 'Netlify',
    'GraphQL', 'REST API', 'WebSockets', 'WebGL', 'Three.js', 'Framer Motion',
    'Git', 'GitHub', 'GitLab', 'Bitbucket', 'CI/CD', 'Jenkins', 'GitHub Actions',
    'Figma', 'UI/UX', 'Design Systems', 'Wireframing',
    'Jest', 'Cypress', 'Vitest', 'Testing Library',
    'Linux', 'Windows', 'macOS', 'Unix',
    'Agile', 'Scrum', 'Kanban', 'DevOps',
    'Machine Learning', 'AI', 'Data Science', 'Analytics',
    'AWS', 'Azure', 'GCP', 'Cloud Computing',
    'SQL', 'NoSQL', 'Database Design',
    'API Design', 'Microservices', 'Serverless',
    'Security', 'Authentication', 'Authorization', 'OAuth',
  ];

  const skillsFound = new Set<string>();
  const lowerText = text.toLowerCase();

  skillsDictionary.forEach((skill) => {
    const skillRegex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (skillRegex.test(lowerText)) {
      skillsFound.add(skill);
    }
  });

  return Array.from(skillsFound);
}

/**
 * Segment resume into sections
 */
function segmentBySections(lines: string[]): {
  experience: string[];
  projects: string[];
  education: string[];
  certifications: string[];
} {
  const sections = {
    experience: [] as string[],
    projects: [] as string[],
    education: [] as string[],
    certifications: [] as string[],
  };

  const sectionKeywords: { [key: string]: string[] } = {
    experience: ['experience', 'work history', 'employment', 'professional history', 'professional background'],
    projects: ['projects', 'selected projects', 'key projects', 'personal projects', 'works', 'portfolio'],
    education: ['education', 'academic background', 'academic history', 'studies', 'qualifications'],
    certifications: ['certifications', 'certificates', 'awards', 'publications', 'languages', 'licenses'],
  };

  let currentSection: keyof typeof sections | null = null;

  lines.forEach((line) => {
    const lowerLine = line.toLowerCase().trim();

    // Check if this line starts a new section
    for (const [sectionName, keywords] of Object.entries(sectionKeywords)) {
      if (keywords.some((k) => lowerLine === k || lowerLine.startsWith(`${k} `) || lowerLine.endsWith(` ${k}`))) {
        currentSection = sectionName as keyof typeof sections;
        return;
      }
    }

    // Add line to current section
    if (currentSection && line.length > 0) {
      sections[currentSection].push(line);
    }
  });

  return sections;
}

/**
 * Parse experience section
 */
function parseExperience(lines: string[]): Experience[] {
  const experiences: Experience[] = [];
  let currentExp: Partial<Experience> | null = null;

  for (const line of lines) {
    const yearRegex = /\b(19|20)\d{2}\b/g;
    const years = line.match(yearRegex);

    if (years && years.length > 0) {
      if (currentExp && currentExp.role && currentExp.company) {
        experiences.push(currentExp as Experience);
      }

      currentExp = {
        role: line.split(/[-|–]/)[0]?.trim() || 'Software Engineer',
        company: 'Tech Company',
        duration: line.match(/\b\d{4}.*?(?:\b\d{4}\b|Present|present)/g)?.[0] || '2023 - Present',
        description: '',
      };
    } else if (currentExp) {
      if (!currentExp.company || currentExp.company === 'Tech Company') {
        currentExp.company = line;
      } else {
        currentExp.description += (currentExp.description ? ' ' : '') + line;
      }
    }
  }

  if (currentExp && currentExp.role && currentExp.company) {
    experiences.push(currentExp as Experience);
  }

  return experiences;
}

/**
 * Parse projects section
 */
function parseProjects(lines: string[]): Project[] {
  const projects: Project[] = [];
  let currentProj: Partial<Project> | null = null;

  for (const line of lines) {
    const wordCount = line.split(/\s+/).length;
    if (wordCount < 20 && line.match(/^[A-Z]/) && !line.endsWith('.')) {
      if (currentProj && currentProj.title) {
        projects.push(currentProj as Project);
      }
      currentProj = {
        title: line,
        description: '',
        tech: [],
      };
    } else if (currentProj) {
      currentProj.description += (currentProj.description ? ' ' : '') + line;
    }
  }

  if (currentProj && currentProj.title) {
    projects.push(currentProj as Project);
  }

  return projects;
}

/**
 * Parse education section
 */
function parseEducation(lines: string[]): Education[] {
  const educations: Education[] = [];
  const degrees: string[] = [];
  const schools: string[] = [];
  const years: string[] = [];

  lines.forEach((line) => {
    const lowerLine = line.toLowerCase();
    const yearMatch = line.match(/\b(19|20)\d{2}\b/g);

    if (yearMatch && yearMatch.length > 0) {
      years.push(line.match(/\b\d{4}.*?(?:\b\d{4}\b|Present|present)/g)?.[0] || yearMatch[0]);
    } else if (
      lowerLine.includes('bachelor') ||
      lowerLine.includes('master') ||
      lowerLine.includes('science') ||
      lowerLine.includes('degree') ||
      lowerLine.includes('b.sc') ||
      lowerLine.includes('m.sc') ||
      lowerLine.includes('b.tech') ||
      lowerLine.includes('engineering')
    ) {
      degrees.push(line);
    } else if (
      lowerLine.includes('college') ||
      lowerLine.includes('university') ||
      lowerLine.includes('institute') ||
      lowerLine.includes('school')
    ) {
      schools.push(line);
    }
  });

  const maxCount = Math.max(degrees.length, schools.length, years.length);
  for (let i = 0; i < maxCount; i++) {
    educations.push({
      degree: degrees[i] || 'Degree',
      school: schools[i] || 'University',
      year: years[i] || '2025',
    });
  }

  return educations;
}

/**
 * Parse certifications section
 */
function parseCertifications(lines: string[]): CustomSection[] {
  const items: any[] = [];

  lines.forEach((line) => {
    const yearMatch = line.match(/\b(19|20)\d{2}\b/g);
    if (line.split(/\s+/).length < 8) {
      items.push({
        name: line,
        issuer: 'Authority',
        date: yearMatch ? yearMatch[0] : '',
      });
    }
  });

  if (items.length > 0) {
    return [
      {
        title: 'Certifications & Credentials',
        items: items,
      },
    ];
  }

  return [];
}
