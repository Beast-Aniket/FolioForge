import { PortfolioDetails, Experience, Project, Education, CustomSection } from '@/components/templatezs/templates';

// Common skills dictionary for parsing matches
const SKILLS_DICTIONARY = [
  'React', 'Next.js', 'Vite', 'Vue', 'Angular', 'Svelte',
  'TypeScript', 'JavaScript', 'ES6', 'HTML', 'CSS', 'Tailwind',
  'Node.js', 'Express', 'NestJS', 'Python', 'Django', 'Flask', 'FastAPI',
  'Java', 'Spring', 'Kotlin', 'Go', 'Golang', 'Rust', 'C++', 'C#',
  'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Cassandra', 'Supabase', 'Firebase',
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Vercel', 'Netlify', 'Git', 'GitHub',
  'GraphQL', 'REST API', 'WebSockets', 'WebGL', 'Three.js', 'Framer Motion',
  'Figma', 'UI/UX', 'Jest', 'Cypress', 'CI/CD', 'Docker', 'Linux',
  'Cloud Computing', 'VPC', 'Security groups', 'Firewalls', 'NACL', 'TCP/IP', 'SSL', 'SMTP', 'Cloud'
];

export function normalizeSpacedText(text: string): string {
  const lines = text.split('\n');
  const normalizedLines = lines.map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';

    // Count single-character tokens to detect spaced-out text
    const tokens = trimmed.split(/\s+/);
    if (tokens.length <= 1) return trimmed;

    const singleCharCount = tokens.filter(t => t.length === 1).length;
    const ratio = singleCharCount / tokens.length;

    // If more than 60% of tokens are single characters, we normalize it
    if (ratio > 0.6) {
      // Split by double spaces (or 2+ spaces)
      const parts = trimmed.split(/\s{2,}/);
      const cleanedParts = parts.map(part => part.replace(/\s+/g, ''));
      return cleanedParts.join(' ');
    }
    return trimmed;
  });
  return normalizedLines.join('\n');
}

export function parseResumeText(text: string): Partial<PortfolioDetails> {
  const result: Partial<PortfolioDetails> = {
    skills: [],
    experience: [],
    projects: [],
    education: [],
    customSections: []
  };

  const normalizedText = normalizeSpacedText(text);
  const lines = normalizedText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length === 0) return result;

  // 1. Parse Personal Details
  const personal: any = { socials: {} };
  
  // Name is typically the first line
  personal.name = lines[0].slice(0, 50);

  // Email regex from normalized text (space resolved)
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = normalizedText.match(emailRegex);
  if (emails && emails.length > 0) {
    personal.email = emails[0];
  }

  // Phone regex from normalized text (space resolved)
  const phoneRegex = /(\+?\d{1,4}[-.\s]??)?(\(?\d{2,3}\)?[-.\s]??)?\d{3,4}[-.\s]??\d{4}/g;
  const phones = normalizedText.match(phoneRegex);
  if (phones && phones.length > 0) {
    personal.phone = phones[0];
  }

  // Location search (e.g. City, State or City, Country or Comma separated location)
  const locationRegex = /[A-Za-z\s]+,\s*[A-Za-z\s]+(?:-\d+)?/g;
  const locations = normalizedText.match(locationRegex);
  if (locations && locations.length > 0) {
    personal.location = locations[0].trim();
  }

  result.personal = personal;

  // 2. Parse Skills (Dictionary Match)
  const skillsFound = new Set<string>();
  const lowerText = normalizedText.toLowerCase();
  
  SKILLS_DICTIONARY.forEach(skill => {
    // Word boundary check to avoid partial matches
    const skillRegex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (skillRegex.test(lowerText)) {
      skillsFound.add(skill);
    }
  });
  result.skills = Array.from(skillsFound);

  // 3. Section Segmentation (Experience, Projects, Education, Custom Sections)
  const sections: { title: string; startIndex: number; content: string[] }[] = [];
  const sectionKeywords = [
    { type: 'experience', keywords: ['experience', 'work history', 'employment', 'professional history', 'professional background'] },
    { type: 'projects', keywords: ['projects', 'selected projects', 'key projects', 'personal projects', 'works'] },
    { type: 'education', keywords: ['education', 'academic background', 'academic history', 'studies', 'qualifications'] },
    { type: 'certifications', keywords: ['certifications', 'certificates', 'awards', 'publications', 'languages', 'licenses'] }
  ];

  lines.forEach((line, index) => {
    const lowerLine = line.toLowerCase();
    
    // Check if line matches a major section title
    for (const sec of sectionKeywords) {
      if (sec.keywords.some(k => lowerLine === k || lowerLine === `key ${k}` || lowerLine.startsWith(`${k} `) || lowerLine.endsWith(` ${k}`))) {
        sections.push({ title: sec.type, startIndex: index, content: [] });
        break;
      }
    }
  });

  // Sort sections by index
  sections.sort((a, b) => a.startIndex - b.startIndex);

  // Distribute lines to corresponding sections
  sections.forEach((sec, idx) => {
    const endIndex = idx < sections.length - 1 ? sections[idx + 1].startIndex : lines.length;
    sec.content = lines.slice(sec.startIndex + 1, endIndex);
  });

  // Parse segmented sections
  sections.forEach(sec => {
    if (sec.title === 'experience') {
      const expList: Experience[] = [];
      let currentExp: Partial<Experience> | null = null;

      for (const line of sec.content) {
        // Look for duration pattern e.g., "2021 - 2023" or "Present"
        const yearRegex = /\b(19|20)\d{2}\b/g;
        const years = line.match(yearRegex);
        
        if (years && years.length > 0) {
          if (currentExp && currentExp.role && currentExp.company) {
            expList.push(currentExp as Experience);
          }
          
          // New experience block detected
          currentExp = {
            role: line.split(/[-|–]/)[0]?.trim() || 'Software Engineer',
            company: 'Tech Company',
            duration: line.match(/\b\d{4}.*?(?:\b\d{4}\b|Present|present)/g)?.[0] || '2023 - Present',
            description: ''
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
        expList.push(currentExp as Experience);
      }
      result.experience = expList;

    } else if (sec.title === 'projects') {
      const projList: Project[] = [];
      let currentProj: Partial<Project> | null = null;

      for (const line of sec.content) {
        // Project title is usually capitalized short lines (under 20 words, no period at end)
        const wordCount = line.split(/\s+/).length;
        if (wordCount < 20 && line.match(/^[A-Z]/) && !line.endsWith('.')) {
          if (currentProj && currentProj.title) {
            projList.push(currentProj as Project);
          }
          currentProj = {
            title: line,
            description: '',
            tech: []
          };
        } else if (currentProj) {
          currentProj.description += (currentProj.description ? ' ' : '') + line;
          
          // Look for tech stack in description
          SKILLS_DICTIONARY.forEach(skill => {
            const skillRegex = new RegExp(`\\b${skill}\\b`, 'i');
            if (skillRegex.test(line) && !currentProj?.tech?.includes(skill)) {
              currentProj?.tech?.push(skill);
            }
          });
        }
      }

      if (currentProj && currentProj.title) {
        projList.push(currentProj as Project);
      }
      result.projects = projList;

    } else if (sec.title === 'education') {
      const eduList: Education[] = [];
      const degrees: string[] = [];
      const schools: string[] = [];
      const years: string[] = [];

      sec.content.forEach(line => {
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
          lowerLine.includes('engineering') ||
          lowerLine.includes('technology') ||
          lowerLine.includes('diploma') ||
          lowerLine.includes('school')
        ) {
          degrees.push(line);
        } else if (
          lowerLine.includes('college') ||
          lowerLine.includes('university') ||
          lowerLine.includes('institute') ||
          lowerLine.includes('park') ||
          lowerLine.includes('campus')
        ) {
          schools.push(line);
        }
      });

      const maxCount = Math.max(degrees.length, schools.length, years.length);
      for (let i = 0; i < maxCount; i++) {
        eduList.push({
          degree: degrees[i] || 'Degree',
          school: schools[i] || 'University',
          year: years[i] || '2025'
        });
      }
      result.education = eduList;

    } else if (sec.title === 'certifications') {
      const customList: CustomSection[] = [];
      const items: any[] = [];
      
      sec.content.forEach(line => {
        const yearMatch = line.match(/\b(19|20)\d{2}\b/g);
        if (line.split(/\s+/).length < 8) {
          items.push({
            name: line,
            issuer: 'Authority',
            date: yearMatch ? yearMatch[0] : ''
          });
        }
      });

      if (items.length > 0) {
        customList.push({
          title: 'Certifications & Credentials',
          items: items
        });
      }
      result.customSections = customList;
    }
  });

  if (!result.experience || result.experience.length === 0) delete result.experience;
  if (!result.projects || result.projects.length === 0) delete result.projects;
  if (!result.education || result.education.length === 0) delete result.education;
  if (!result.customSections || result.customSections.length === 0) delete result.customSections;

  return result;
}
