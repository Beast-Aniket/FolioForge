# FolioForge Walkthrough

We have successfully implemented FolioForge, an interactive portfolio website builder that supports Google OAuth, Razorpay payments, resume and LinkedIn profile text parsers, static zip exports, and dynamic hosting.

---

## What was Accomplished

### 1. Database & Security Setup
- **[schema.sql](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/schema.sql)**: Created schema script setting up `profiles`, `portfolios`, and `payments` tables with foreign keys and Row Level Security (RLS) policies. Includes a PostgreSQL trigger to generate user profiles automatically upon Google OAuth registration.
- **[supabase.ts](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/lib/supabase.ts)**: Configured client-side instance and server-side admin client to securely update payment and profile tables bypassing RLS during captures.

### 2. Immersive Visual Themes (10 Templates)
- **[templates.ts](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/templates.ts)**: Configured template registry detailing metadata and default portfolio data structures.
- **5 Free Templates**:
  - **[Minimalist](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/MinimalistTemplate.tsx)**: Modern monochrome layout with elegant proportions.
  - **[GSAP Scroll](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/GSAPTemplate.tsx)**: Timelined slide indicators and overlays.
  - **[Parallax Space](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/ParallaxTemplate.tsx)**: Background layers moving with scrolling speed shifts.
  - **[Neumorphism](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/NeumorphicTemplate.tsx)**: Extruded card layers and soft shadows.
  - **[Claymorphism](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/ClaymorphicTemplate.tsx)**: Playful clay borders with inner inset highlights.
- **5 Paid Premium Templates**:
  - **[3D Perspective Cards](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/ThreeDTemplate.tsx)**: Card tilts tracking the mouse pointer, floating over a **[WebGL ThreeCanvas](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/ThreeCanvas.tsx)** background.
  - **[Glassmorphism](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/GlassmorphicTemplate.tsx)**: Frosted backdrop-blur sections and colorful glowing blurred blobs.
  - **[Cyberpunk Neon Grid](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/NeonTemplate.tsx)**: Monospace font layout with scanlines and glow highlights.
  - **[Aesthetic Dark Serif](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/AestheticTemplate.tsx)**: Elegant serif headlines and dark backgrounds.
  - **[Bento Grid](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/BentoTemplate.tsx)**: Adaptive bento widget modules.
- **[TemplateRenderer.tsx](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/components/templates/TemplateRenderer.tsx)**: Router component mapping template choices dynamically.

### 3. Parsing & Code Export Helpers
- **[parser.ts](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/lib/parser.ts)**: Implements regex checks and dictionary scans to parse names, contact data, experience details, and certifications.
- **[exporter.ts](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/lib/exporter.ts)**: Pre-compiles the dynamic configuration, packages responsive structural styling, and exports a standalone offline ZIP.

### 4. Interactive Frontend Pages
- **[Landing Page (src/app/page.tsx)](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/app/page.tsx)**: Premium dark layout detailing features, layouts, and pricing packages.
- **[Auth Portal (src/app/auth/page.tsx)](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/app/auth/page.tsx)**: Google OAuth and credentials portal.
- **[Dashboard Editor (src/app/dashboard/page.tsx)](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/src/app/dashboard/page.tsx)**: Two-column live preview workspace:
  - Form editor tabs with add/remove handles.
  - Inline drop files and copy-paste resume loaders.
  - Fail-safe LinkedIn paste terminal gateway.
  - Razorpay checkout script loaders.
  - Viewport switcher (Desktop/Mobile preview toggles).
- **[Public Hosting Router (src/app/p/[username]/page.tsx)](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%2520builder/src/app/p/%5Busername%5D/page.tsx)**: Connects database details to the selected layout, generating full SEO tagging dynamically.

---

## Manual Verification Guidelines

### 1. Database Setup
Paste and execute the queries in **[schema.sql](file:///c:/Users/dnyan/OneDrive/Desktop/portfolio%20builder/schema.sql)** inside your Supabase project's SQL Editor to set up table indexes and signup hooks.

### 2. Test Flow
1. Run `npm run dev` to start the local development server.
2. Visit `http://localhost:3000` to preview the Landing Page.
3. Click **Start Build** to register an account on `/auth`.
4. Inside `/dashboard`, select a free template to check real-time styling updates in the viewport.
5. Paste a plain-text resume into the parsing tab and click **Smart Auto-Fill** to verify form hydration.
6. Try out a premium layout (e.g. 3D card layout); open the sandboxed billing modal using Razorpay's test credentials.
7. Click **Deploy Live** and access the generated portfolio under `/p/[username]` in an incognito window.
8. Click **Download ZIP** and inspect the offline-ready HTML package.

---

## Recent Bugfixes and Enhancements (Isolated Preview & Fullscreen Mode)

We have addressed the layout leakage and responsiveness issues within the Dashboard Workspace preview:

### 1. Isolated Preview using React Portals & Iframe
- **[PreviewIframe.tsx](file:///h:/portfolio%20builder/src/components/templatezs/PreviewIframe.tsx)**: Created an isolated rendering container using standard `<iframe>` and `react-dom` portal. It copies CSS style sheets and link assets from the main browser scope into the iframe's isolated document object model.
- **Benefits**:
  - Prevents the 3D Interactive Character's CSS rules (`body { overflow: hidden; }` and `.character-model::before { width: 100vw; }`) from bleeding out and covering or corrupting the main editor dashboard controls/sidebars.
  - Ensures media queries (like Tailwind's `md:`, `lg:`) are evaluated against the **preview container panel's width** rather than the browser window's width. This displays the clean, professional mobile/tablet layout inside the workspace instead of squishing and overlapping elements in desktop view.

### 2. Template Scoping & Height Adjustments
- **[index.css](file:///h:/portfolio%20builder/src/components/templatezs/threedportfolio/index.css)**: Updated styles to scope the body margins and background colors inside `.threed-portfolio-wrapper`. Constrained preview heights and widths (`width: 100% !important`, `height: 400px !important`) to fit gracefully inside the preview frame.
- **[App.tsx](file:///h:/portfolio%20builder/src/components/templatezs/threedportfolio/App.tsx)**: Passes an `isPreview` state hook to conditionalize body settings and layout elements.
- **[Navbar.tsx](file:///h:/portfolio%20builder/src/components/templatezs/threedportfolio/components/Navbar.tsx)** & **[GsapScroll.ts](file:///h:/portfolio%20builder/src/components/templatezs/threedportfolio/components/utils/GsapScroll.ts)**: Bypass ScrollSmoother and GSAP timelines in preview mode to prevent centering issues.

### 3. Fullscreen Live Preview Modal
- **[page.tsx (src/app/dashboard/page.tsx)](file:///h:/portfolio%20builder/src/app/dashboard/page.tsx)**: Added a **Fullscreen Preview** button in the viewport controls bar that launches a modal overlay. This modal renders the portfolio in full screen with all smooth animations and 3D scrolling timelines active, matching the exact experience of the live published pages.

### 4. PDF Resume Text Extraction & Instant Auto-Fill
- **[page.tsx (src/app/dashboard/page.tsx)](file:///h:/portfolio%20builder/src/app/dashboard/page.tsx)**: 
  - Integrated dynamic client-side text extraction for PDF resume uploads. It dynamically downloads standard PDF.js libraries from a CDN directly inside the browser when a PDF file is uploaded.
  - **Instant Hydration:** Modified the file uploader to automatically trigger parsing and fill the form details immediately after PDF/text extraction completes, without requiring the user to click any manual buttons.
- **Benefits**:
  - Zero-touch experience: upload any `.pdf`, `.txt`, or `.json` file and watch the forms populate immediately.
  - Eliminates server-side rendering build errors.

### 5. Local Photo Upload & Base64 Converter
- **[page.tsx (src/app/dashboard/page.tsx)](file:///h:/portfolio%20builder/src/app/dashboard/page.tsx)**: Added a dedicated file uploader next to the **Avatar/Image** URL field. Users can now choose any image file from their device. The system instantly converts the file to a Base64 Data URL and saves it to the workspace state and database.
- **Benefits**:
  - Allows direct local photo replacement without requiring an external image hosting service.
  - Extracted Base64 images are supported dynamically across all 13 layout templates.

### 6. Full Dynamic Data Check
- Verified that all key components (`Landing.tsx`, `About.tsx`, `WhatIDo.tsx`, `Career.tsx`, `Work.tsx`, and `Contact.tsx`) in the 3D Interactive Character template read dynamic data properties correctly via `ThreeDTemplateContext`, ensuring real-time editor updating and live CDN rendering compatibility.

