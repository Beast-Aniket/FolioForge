# Portfolio Builder - Quick Start Guide

## Getting Started

### 1. Installation & Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Add your OpenAI API key (optional, but recommended for better parsing)
echo "OPENAI_API_KEY=your_key_here" >> .env.local

# Run development server
npm run dev
```

### 2. Creating a Portfolio

#### **Option A: Upload Resume (Fastest)**

1. Navigate to Dashboard
2. Click "Upload Resume" button
3. Select your PDF/TXT resume
4. System automatically extracts and populates all fields
5. Choose a template
6. Publish!

#### **Option B: Paste Resume Text**

1. Go to Dashboard → Import tab
2. Paste your resume text
3. Click "Parse Resume"
4. Review extracted data
5. Make any manual adjustments
6. Choose template and publish

#### **Option C: Manual Entry**

1. Fill in each section manually:
   - Personal Info
   - Skills
   - Experience
   - Projects
   - Education
   - Custom Sections
2. Choose template
3. Publish

---

## Template Selection Guide

### **Minimalist** (Best For)
- Professional/Corporate roles
- Clean, distraction-free look
- Traditional industries
- Print-friendly design

**Responsive**: ✅ Excellent on all devices
**Best On**: Desktop & Print

---

### **Glassmorphic** (Best For)
- Tech/Creative roles
- Modern, vibrant aesthetic
- Startup/Agency vibes
- Visual impact

**Responsive**: ✅ Excellent on all devices
**Best On**: Desktop & Tablet

---

### **Bento** (Best For)
- Tech/Design roles
- Grid-based, modular layout
- Contemporary feel
- Information-dense

**Responsive**: ✅ Excellent on all devices
**Best On**: Desktop & Mobile

---

## Resume Parsing Tips

### For Best Results

1. **Clear Sections**: Use obvious section headers
   ```
   EXPERIENCE
   SKILLS
   EDUCATION
   PROJECTS
   ```

2. **Consistent Formatting**: Keep dates in similar format
   ```
   Good: 2020 - 2023, Jan 2020 - Present
   Avoid: 2020-23, 20-23, etc.
   ```

3. **Company Names**: Put on separate line from role
   ```
   Good:
   Senior Developer
   Tech Company
   
   Avoid: Senior Developer at Tech Company
   ```

4. **Skill Lists**: Group skills together
   ```
   SKILLS
   React, Next.js, TypeScript, Node.js, PostgreSQL
   ```

5. **Project Descriptions**: Be specific
   ```
   Good: Built real-time chat app with React and WebSockets
   Avoid: Worked on various projects
   ```

### Supported Formats

- ✅ PDF (text-based, not scanned)
- ✅ TXT (plain text)
- ✅ DOC/DOCX (converted to text)
- ✅ Pasted text
- ❌ Scanned PDFs (images)
- ❌ Binary formats

---

## Customization

### Changing Template Colors

Edit template files in `src/components/templatezs/[template-name]/`:

**Minimalist**: Change gray colors
```typescript
// Change from gray-900 to blue-900
className="text-gray-900" → className="text-blue-900"
```

**Glassmorphic**: Change accent colors
```typescript
// Change from cyan to purple
className="text-cyan-300" → className="text-purple-300"
```

**Bento**: Change card colors
```typescript
// Change from zinc to slate
className="bg-zinc-900" → className="bg-slate-900"
```

### Adding Custom Sections

1. Go to Dashboard
2. Click "Custom Sections" tab
3. Click "Add Section"
4. Add title and items
5. Save

Examples:
- Certifications
- Languages
- Publications
- Awards
- Volunteer Work

---

## Publishing Your Portfolio

### Share Your Portfolio

1. Click "Publish" button
2. Get unique URL: `folioforge.com/p/[username]`
3. Share on LinkedIn, Twitter, email
4. Portfolio is live immediately

### Export Options

- 📄 **PDF**: Download as PDF
- 🌐 **HTML**: Download as static HTML
- 📱 **Mobile**: Responsive on all devices

---

## Troubleshooting

### Resume Not Parsing Correctly?

1. **Check PDF**: Ensure it's text-based (not scanned)
2. **Clear Sections**: Use obvious section headers
3. **Consistent Format**: Keep formatting consistent
4. **Try Regex Parser**: If LLM fails, regex parser is used automatically

### Template Not Showing Correctly?

1. Clear browser cache: `Ctrl+Shift+Delete`
2. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
3. Check internet connection
4. Try different browser

### Data Not Saving?

1. Check internet connection
2. Ensure you're logged in
3. Try again after a few seconds
4. Check browser console for errors

---

## Best Practices

### Profile Photo

- ✅ Clear, professional headshot
- ✅ Good lighting
- ✅ Neutral background
- ✅ 500x500px or larger
- ❌ Blurry or low quality
- ❌ Casual/party photos

### Bio/Summary

- ✅ 2-3 sentences max
- ✅ Highlight key skills
- ✅ Show personality
- ✅ Include specialization
- ❌ Too long or generic
- ❌ Spelling mistakes

### Skills

- ✅ Ordered by proficiency
- ✅ Mix of technical and soft skills
- ✅ Relevant to your target role
- ✅ 10-20 skills optimal
- ❌ Too many skills (50+)
- ❌ Irrelevant skills

### Experience

- ✅ Quantify achievements (e.g., "Improved performance by 40%")
- ✅ Use action verbs (Built, Led, Designed)
- ✅ 2-3 bullet points per role
- ✅ Recent experience first
- ❌ Generic descriptions
- ❌ Too much detail

### Projects

- ✅ Show real work
- ✅ Include live links
- ✅ List technologies used
- ✅ 3-5 best projects
- ❌ Outdated projects
- ❌ Dead links

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` | Save portfolio |
| `Ctrl+P` | Publish portfolio |
| `Esc` | Close dialogs |
| `Tab` | Navigate fields |

---

## Support

### Getting Help

1. **Documentation**: Read ENHANCEMENTS.md
2. **FAQ**: Check common issues
3. **Contact**: Email support@folioforge.com
4. **GitHub**: Report issues on GitHub

### Feedback

We'd love to hear from you! Share feedback:
- Feature requests
- Bug reports
- Design suggestions
- Use case stories

---

## Next Steps

1. ✅ Upload your resume
2. ✅ Choose a template
3. ✅ Customize your portfolio
4. ✅ Publish and share
5. ✅ Track views and engagement

Happy building! 🚀
