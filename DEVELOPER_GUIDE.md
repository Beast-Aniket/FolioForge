# Portfolio Builder - Developer Guide

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                   Frontend (Next.js)                    │
├─────────────────────────────────────────────────────────┤
│  Dashboard (page.tsx)                                   │
│  ├─ File Upload Handler                                 │
│  ├─ Resume Text Parser                                  │
│  └─ Form State Management                               │
├─────────────────────────────────────────────────────────┤
│  Template Renderer                                      │
│  ├─ Minimalist Template                                 │
│  ├─ Glassmorphic Template                               │
│  ├─ Bento Template                                      │
│  └─ 10+ Other Templates                                 │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│                   Backend (Next.js API)                 │
├─────────────────────────────────────────────────────────┤
│  /api/parse-resume (NEW)                                │
│  ├─ LLM Integration (OpenAI/Claude)                     │
│  ├─ Data Validation                                     │
│  └─ Error Handling                                      │
├─────────────────────────────────────────────────────────┤
│  /api/razorpay/*                                        │
│  └─ Payment Processing                                  │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│                   External Services                     │
├─────────────────────────────────────────────────────────┤
│  OpenAI API (Resume Parsing)                            │
│  Supabase (Database & Auth)                             │
│  PDF.js (PDF Text Extraction)                           │
│  Razorpay (Payments)                                    │
└─────────────────────────────────────────────────────────┘
```

---

## File Structure

```
src/
├── app/
│   ├── api/
│   │   ├── parse-resume/
│   │   │   └── route.ts (NEW - LLM Parser API)
│   │   └── razorpay/
│   ├── dashboard/
│   │   └── page.tsx (UPDATED - Uses LLM parser)
│   └── auth/
├── components/
│   └── templatezs/
│       ├── templates.ts (Template definitions)
│       ├── TemplateRenderer.tsx
│       ├── minimalist/
│       │   └── MinimalistTemplate.tsx (ENHANCED)
│       ├── glassmorphic/
│       │   └── GlassmorphicTemplate.tsx (ENHANCED)
│       ├── bento/
│       │   └── BentoTemplate.tsx (ENHANCED)
│       ├── shared/
│       │   └── SocialBar.tsx
│       └── [other templates]/
└── lib/
    ├── parser.ts (Original regex parser)
    ├── llm-parser.ts (NEW - LLM-powered parser)
    ├── exporter.ts
    └── supabase.ts
```

---

## Key Components

### 1. LLM Parser API (`src/app/api/parse-resume/route.ts`)

**Purpose**: Intelligently parse resume text using LLM

**Request**:
```typescript
POST /api/parse-resume
Content-Type: application/json

{
  "resumeText": "Full resume content..."
}
```

**Response**:
```typescript
{
  "personal": {...},
  "skills": [...],
  "experience": [...],
  "projects": [...],
  "education": [...],
  "certifications": [...]
}
```

**Implementation Details**:
- Uses OpenAI Chat Completions API
- Temperature: 0.3 (consistent extraction)
- Max tokens: 2000
- Handles markdown code blocks
- Validates and cleans response

**Error Codes**:
- 400: Invalid input
- 503: LLM service not configured
- 500: API error

---

### 2. LLM Parser Utility (`src/lib/llm-parser.ts`)

**Main Export**: `parseResumeWithLLM(resumeText: string)`

**Flow**:
```
resumeText
    ↓
[Try LLM API]
    ↓
[Success] → Transform & Return
    ↓
[Fail] → [Fallback to Regex Parser]
    ↓
Return parsed data
```

**Key Functions**:

```typescript
// Main entry point
export async function parseResumeWithLLM(resumeText: string): Promise<Partial<PortfolioDetails>>

// Fallback parser
function parseResumeWithRegex(text: string): Partial<PortfolioDetails>

// Text normalization
function normalizeText(text: string): string

// Skill extraction
function extractSkills(text: string): string[]

// Section segmentation
function segmentBySections(lines: string[]): {
  experience: string[];
  projects: string[];
  education: string[];
  certifications: string[];
}

// Parsing functions
function parseExperience(lines: string[]): Experience[]
function parseProjects(lines: string[]): Project[]
function parseEducation(lines: string[]): Education[]
function parseCertifications(lines: string[]): CustomSection[]
```

---

### 3. Enhanced Templates

#### **Minimalist Template**

**Responsive Breakpoints**:
```typescript
// Mobile: < 640px
- Single column layout
- Compact spacing (px-4)
- Smaller fonts (text-3xl for h1)

// Tablet: 640px - 1024px
- Two-column layouts
- Medium spacing (md:px-8)
- Medium fonts (md:text-5xl for h1)

// Desktop: > 1024px
- Three-column layouts
- Generous spacing (lg:px-12)
- Large fonts (lg:text-6xl for h1)
```

**Key Classes**:
```typescript
// Responsive text
className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl"

// Responsive spacing
className="px-4 sm:px-6 md:px-8 lg:px-12"

// Responsive grid
className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"

// Responsive flex
className="flex flex-col sm:flex-row justify-between"
```

#### **Glassmorphic Template**

**Responsive Blobs**:
```typescript
// Mobile: smaller blobs
w-80 h-80 blur-[100px]

// Tablet: medium blobs
sm:w-96 sm:h-96 md:blur-[120px]

// Desktop: large blobs
md:w-[500px] md:h-[500px] md:blur-[140px]
```

**Glass Effect**:
```typescript
const glassCard = "bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] rounded-2xl p-4 md:p-6 lg:p-8"
```

#### **Bento Template**

**Grid Layout**:
```typescript
// Layer 1: Profile + Skills
grid-cols-1 md:grid-cols-3
- Profile card: md:col-span-2
- Skills card: md:col-span-1

// Layer 2: Experience + Connect
grid-cols-1 md:grid-cols-3
- Experience: md:col-span-2
- Connect: md:col-span-1

// Layer 3: Projects + Education
grid-cols-1 md:grid-cols-3
- Projects: md:col-span-2
- Education: md:col-span-1
```

---

## Integration Points

### 1. Dashboard Integration

**Before** (Regex Parser):
```typescript
const parsed = parseResumeText(text);
```

**After** (LLM Parser):
```typescript
const parsed = await parseResumeWithLLM(text);
```

**Location**: `src/app/dashboard/page.tsx` (line 313-335)

---

### 2. PDF Extraction

```typescript
// Extract text from PDF
const arrayBuffer = await file.arrayBuffer();
const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
let fullText = '';
for (let i = 1; i <= pdf.numPages; i++) {
  const page = await pdf.getPage(i);
  const textContent = await page.getTextContent();
  const pageText = textContent.items.map((item: any) => item.str).join(' ');
  fullText += pageText + '\n';
}

// Parse extracted text
await hydrateFormData(fullText);
```

---

## Configuration

### Environment Variables

```env
# Required for LLM parsing
OPENAI_API_KEY=sk-...

# Optional
OPENAI_API_BASE=https://api.openai.com/v1

# Database
SUPABASE_URL=https://...
SUPABASE_ANON_KEY=...

# Payments
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
```

### LLM Configuration

**File**: `src/app/api/parse-resume/route.ts` (lines 95-105)

```typescript
const response = await fetch(`${apiBase}/chat/completions`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: 'gpt-4-turbo-preview',  // Change model here
    messages: [...],
    temperature: 0.3,              // Adjust for consistency
    max_tokens: 2000,              // Adjust for longer resumes
  }),
});
```

---

## Skills Dictionary

**Location**: `src/lib/llm-parser.ts` (lines 160-186)

**Adding New Skills**:
```typescript
const skillsDictionary = [
  'React', 'Next.js', 'Vue', 'Angular', 'Svelte', 'Vite',
  // Add new skills here
  'Astro', 'Remix', 'Qwik',
];
```

**Note**: Skills are matched case-insensitively with word boundaries

---

## Testing

### Manual Testing

1. **Test Resume Parsing**:
   ```bash
   # Upload NIKITA RESUME.pdf
   # Verify all fields extracted correctly
   ```

2. **Test Template Responsiveness**:
   ```bash
   # Open each template
   # Resize browser to mobile/tablet/desktop
   # Verify layout adapts correctly
   ```

3. **Test Error Handling**:
   ```bash
   # Upload invalid PDF (scanned image)
   # Upload empty file
   # Verify error messages
   ```

### Unit Tests (To Add)

```typescript
// test/parser.test.ts
describe('LLM Parser', () => {
  test('parses simple resume', async () => {
    const result = await parseResumeWithLLM(simpleResume);
    expect(result.personal.name).toBeDefined();
    expect(result.skills.length).toBeGreaterThan(0);
  });

  test('falls back to regex parser', async () => {
    // Mock API failure
    const result = await parseResumeWithLLM(resume);
    expect(result).toBeDefined();
  });

  test('normalizes spaced text', () => {
    const spaced = 'P y t h o n   R e a c t';
    const normalized = normalizeText(spaced);
    expect(normalized).toBe('Python React');
  });
});
```

---

## Performance Optimization

### Template Performance

**Minimize Re-renders**:
```typescript
// Use React.memo for template components
export default React.memo(function MinimalistTemplate({ data }) {
  // Component code
});
```

**Optimize Animations**:
```typescript
// Use CSS animations instead of JS where possible
// Reduce animation complexity on mobile
if (window.innerWidth < 768) {
  // Disable heavy animations
}
```

### Parser Performance

**Caching**:
```typescript
// Cache parsed results
const cache = new Map<string, ParsedData>();

export async function parseResumeWithLLM(text: string) {
  const hash = hashText(text);
  if (cache.has(hash)) {
    return cache.get(hash);
  }
  const result = await parseWithLLM(text);
  cache.set(hash, result);
  return result;
}
```

---

## Debugging

### Enable Debug Logging

```typescript
// In llm-parser.ts
const DEBUG = true;

if (DEBUG) {
  console.log('Parsing resume...');
  console.log('Extracted skills:', skills);
  console.log('Parsed experience:', experience);
}
```

### Browser DevTools

1. **Network Tab**: Monitor API calls
2. **Console**: Check for errors
3. **Application**: Inspect localStorage/sessionStorage
4. **Performance**: Profile rendering

---

## Deployment

### Build

```bash
npm run build
```

### Environment Variables (Production)

```env
OPENAI_API_KEY=sk-...
SUPABASE_URL=https://...
SUPABASE_ANON_KEY=...
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
```

### Monitoring

- Monitor LLM API usage and costs
- Track parsing success/failure rates
- Monitor template rendering performance
- Track user engagement metrics

---

## Future Enhancements

1. **Batch Processing**: Parse multiple resumes
2. **Custom LLM Models**: Fine-tuned models for better extraction
3. **Multi-Language**: Support for multiple languages
4. **Template Builder**: User-defined templates
5. **Analytics**: Track portfolio views and engagement
6. **Collaboration**: Team portfolio management
7. **Version Control**: Track portfolio changes
8. **Export Formats**: PDF, HTML, JSON exports

---

## Troubleshooting

### Issue: LLM API Returns 401

**Solution**: Check `OPENAI_API_KEY` is valid and has quota

### Issue: Parser Returns Incomplete Data

**Solution**: Check resume formatting, try regex parser fallback

### Issue: Template Not Rendering

**Solution**: Check Tailwind CSS is properly configured, clear cache

### Issue: High LLM API Costs

**Solution**: Use cheaper model (`gpt-3.5-turbo`), implement caching

---

## Resources

- [OpenAI API Docs](https://platform.openai.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [PDF.js Documentation](https://mozilla.github.io/pdf.js/)

---

## Support

For questions or issues:
1. Check existing documentation
2. Review code comments
3. Check GitHub issues
4. Contact development team

Happy coding! 🚀
