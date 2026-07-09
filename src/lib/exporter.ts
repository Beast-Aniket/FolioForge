import JSZip from 'jszip';
import { PortfolioDetails } from '@/components/templatezs/templates';

export async function downloadStaticPortfolio(templateId: string, data: PortfolioDetails) {
  const zip = new JSZip();
  const htmlContent = generateStaticHTML(templateId, data);
  
  zip.file('index.html', htmlContent);
  
  // Add a readme file to explain how to host it
  zip.file('README.md', `# Your FolioForge Portfolio

This package contains the pre-compiled, fully responsive source code for your portfolio site.

## How to use:
1. Double-click the \`index.html\` file to view it instantly in your web browser.
2. Upload this directory to any static hosting provider (e.g., GitHub Pages, Netlify, Vercel, or Surge) to publish your portfolio.

Generated via FolioForge.
`);

  const content = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.personal.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function generateStaticHTML(templateId: string, data: PortfolioDetails): string {
  const { personal, skills, experience, projects, education, customSections } = data;
  
  // Render subcomponents for HTML serialization
  const skillsHTML = skills.map(s => `
    <span class="skill-badge">${s}</span>
  `).join('');

  const experienceHTML = experience.map(exp => `
    <div class="exp-item">
      <div class="exp-header">
        <h3 class="exp-role">${exp.role}</h3>
        <span class="exp-duration">${exp.duration}</span>
      </div>
      <h4 class="exp-company">${exp.company}</h4>
      <p class="exp-desc">${exp.description}</p>
    </div>
  `).join('');

  const projectsHTML = projects.map(proj => `
    <div class="proj-card">
      <div class="proj-header">
        <h3 class="proj-title">${proj.title}</h3>
        ${proj.link ? `<a href="${proj.link}" target="_blank" class="proj-link"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>` : ''}
      </div>
      <p class="proj-desc">${proj.description}</p>
      ${proj.tech ? `<div class="proj-tech">${proj.tech.map(t => `<span class="proj-tech-tag">#${t}</span>`).join('')}</div>` : ''}
    </div>
  `).join('');

  const educationHTML = education.map(edu => `
    <div class="edu-item">
      <div>
        <h3 class="edu-degree">${edu.degree}</h3>
        <p class="edu-school">${edu.school}</p>
      </div>
      <span class="edu-year">${edu.year}</span>
    </div>
  `).join('');

  const customHTML = customSections ? customSections.map(sec => `
    <section class="section-container custom-section">
      <h2 class="section-heading">${sec.title}</h2>
      <div class="custom-items">
        ${sec.items.map(item => `
          <div class="custom-item">
            <div class="custom-item-header">
              <h3 class="custom-item-name">${item.name}</h3>
              ${item.date ? `<span class="custom-item-date">${item.date}</span>` : ''}
            </div>
            ${item.issuer ? `<p class="custom-item-issuer">${item.issuer}</p>` : ''}
            ${item.description ? `<p class="custom-item-desc">${item.description}</p>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `).join('') : '';

  // Template-specific style classes & scripts
  let bodyStyle = "";
  let stylesheet = "";
  let extraScripts = "";
  let customContainerHTML = "";

  if (templateId === 'template-1') {
    // Minimalist
    bodyStyle = "bg-neutral-50 text-neutral-900 font-sans p-6 md:p-12 lg:p-24";
    stylesheet = `
      header { max-width: 1024px; margin: 0 auto 64px auto; border-bottom: 1px solid #e5e5e5; padding-bottom: 32px; }
      main { max-width: 1024px; margin: 0 auto; display: flex; flex-direction: column; gap: 80px; }
      .section-container { display: grid; grid-template-cols: 1fr; gap: 32px; border-top: 1px solid #e5e5e5; padding-top: 48px; }
      @media (min-width: 768px) { .section-container { grid-template-columns: 1fr 2fr; } }
      .section-heading { font-size: 12px; text-transform: uppercase; letter-spacing: 0.15em; color: #a3a3a3; font-weight: 700; font-family: monospace; }
      .skill-badge { px-3 py-1.5 bg-[#f5f5f5] text-[#262626] font-medium text-sm inline-block mr-2 mb-2; }
      .exp-item { margin-bottom: 48px; }
      .exp-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
      .exp-role { font-size: 18px; font-weight: bold; color: #171717; }
      .exp-duration { font-family: monospace; font-size: 14px; color: #a3a3a3; }
      .exp-company { color: #737373; font-weight: 500; margin-bottom: 12px; }
      .exp-desc { color: #525252; font-size: 14px; line-height: 1.6; }
      .proj-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
      @media (min-width: 640px) { .proj-grid { grid-template-columns: 1fr 1fr; } }
      .proj-card { border: 1px solid #e5e5e5; padding: 24px; background: white; display: flex; flex-direction: column; justify-content: space-between; }
      .proj-title { font-size: 18px; font-weight: bold; margin-bottom: 8px; }
      .proj-desc { color: #525252; font-size: 14px; margin-bottom: 16px; }
      .proj-tech-tag { font-family: monospace; font-size: 12px; color: #a3a3a3; margin-right: 8px; }
      .edu-item { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 24px; }
      .edu-degree { font-weight: bold; color: #171717; }
      .edu-school { color: #737373; font-size: 14px; }
      .edu-year { font-family: monospace; font-size: 14px; color: #a3a3a3; }
      footer { max-width: 1024px; margin: 96px auto 0 auto; border-top: 1px solid #e5e5e5; padding-top: 32px; display: flex; justify-content: space-between; font-size: 12px; color: #a3a3a3; font-family: monospace; }
    `;
  } else if (templateId === 'template-6') {
    // 3D template: floating canvas backdrop using CDN ThreeJS
    bodyStyle = "bg-slate-950 text-white font-sans p-6 md:p-12 lg:p-20 relative overflow-x-hidden min-h-screen flex flex-col justify-between";
    stylesheet = `
      #three-canvas { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 0; }
      .content-wrapper { max-width: 1024px; margin: 0 auto; width: 100%; position: relative; z-index: 10; display: flex; flex-direction: column; gap: 80px; }
      .glass-card { background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(12px); border: 1px solid rgba(99, 102, 241, 0.2); box-shadow: 0 4px 30px rgba(99, 102, 241, 0.05); rounded-2xl: 16px; padding: 32px; transition: transform 0.2s ease-out; }
      .skill-badge { display: inline-block; padding: 6px 12px; background: rgba(15, 23, 42, 0.8); border: 1px solid #312e81; font-family: monospace; font-size: 12px; border-radius: 8px; margin: 4px; color: #d1d5db; }
      .section-heading { font-family: monospace; font-size: 12px; text-transform: uppercase; color: #ec4899; tracking-wider: 0.2em; font-weight: bold; margin-bottom: 24px; }
      .exp-item { border-left: 2px solid rgba(99,102,241,0.4); padding-left: 16px; margin-bottom: 24px; }
      .exp-header { display: flex; justify-content: space-between; align-items: center; }
      .exp-role { font-weight: bold; color: white; }
      .exp-duration { font-family: monospace; font-size: 10px; color: #ec4899; }
      .exp-company { color: #818cf8; font-size: 12px; margin-bottom: 8px; }
      .exp-desc { color: #9ca3af; font-size: 12px; line-height: 1.6; }
      .proj-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
      @media (min-width: 768px) { .proj-grid { grid-template-columns: 1fr 1fr; } }
      .proj-card { background: rgba(15,23,42,0.6); backdrop-filter: blur(12px); border: 1px solid rgba(99,102,241,0.2); padding: 32px; border-radius: 16px; display: flex; flex-direction: column; justify-content: space-between; }
      .proj-title { font-size: 18px; font-weight: bold; color: white; }
      .proj-desc { color: #9ca3af; font-size: 12px; margin-bottom: 16px; line-height: 1.5; }
      .proj-tech-tag { font-family: monospace; font-size: 10px; color: #6b7280; margin-right: 8px; }
      .edu-item { display: flex; justify-content: space-between; align-items: center; font-size: 12px; margin-bottom: 16px; }
      .edu-degree { font-weight: bold; color: white; }
      .edu-school { color: #9ca3af; }
      .edu-year { font-family: monospace; color: #ec4899; }
      footer { border-top: 1px solid #1e1b4b; padding-top: 32px; margin-top: 96px; display: flex; justify-content: space-between; font-size: 12px; color: #6b7280; font-family: monospace; }
    `;
    customContainerHTML = `<div id="three-canvas"></div>`;
    extraScripts = `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
      <script>
        // Init 3D canvas backdrop client side
        const container = document.getElementById('three-canvas');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Geometries
        const particlesGeom = new THREE.BufferGeometry();
        const count = 150;
        const posArray = new Float32Array(count * 3);
        for(let i=0; i<count*3; i++) {
          posArray[i] = (Math.random() - 0.5) * 10;
        }
        particlesGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const material = new THREE.PointsMaterial({ size: 0.05, color: 0x818cf8, transparent: true, opacity: 0.5 });
        const particleMesh = new THREE.Points(particlesGeom, material);
        scene.add(particleMesh);

        const torusGeom = new THREE.TorusKnotGeometry(1.2, 0.35, 120, 16);
        const torusMat = new THREE.MeshBasicMaterial({ color: 0xec4899, wireframe: true, transparent: true, opacity: 0.15 });
        const torus = new THREE.Mesh(torusGeom, torusMat);
        scene.add(torus);

        window.addEventListener('resize', () => {
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        document.addEventListener('mousemove', (e) => {
          mouseX = (e.clientX - window.innerWidth/2) / 100;
          mouseY = (e.clientY - window.innerHeight/2) / 100;
        });

        const tick = () => {
          const elapsedTime = Date.now() * 0.0005;
          torus.rotation.x = elapsedTime * 0.2;
          torus.rotation.y = elapsedTime * 0.2;
          particleMesh.rotation.y = elapsedTime * 0.05;

          camera.position.x += (mouseX*0.5 - camera.position.x) * 0.05;
          camera.position.y += (-mouseY*0.5 - camera.position.y) * 0.05;
          camera.lookAt(scene.position);

          renderer.render(scene, camera);
          window.requestAnimationFrame(tick);
        };
        tick();

        // 3D card tilt
        const cards = document.querySelectorAll('.glass-card, .proj-card');
        cards.forEach(card => {
          card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width/2;
            const y = e.clientY - rect.top - rect.height/2;
            card.style.transform = \`perspective(800px) rotateY(\${x * 0.04}deg) rotateX(\${-y * 0.04}deg) translateY(-4px)\`;
          });
          card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)';
          });
        });
      </script>
    `;
  } else if (templateId === 'template-11') {
    // Retro Terminal Green CRT
    bodyStyle = "bg-black text-green-500 font-mono p-6 md:p-12 lg:p-20 relative selection:bg-green-500 selection:text-black";
    stylesheet = `
      .content-wrapper { max-width: 896px; margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 64px; border: 1px solid #14532d; padding: 32px; background: rgba(0,0,0,0.85); box-shadow: 0 0 20px rgba(34,197,94,0.15); }
      .sec-heading { font-size: 11px; text-transform: uppercase; color: #166534; letter-spacing: 0.2em; font-weight: bold; margin-bottom: 24px; border-bottom: 1px solid #14532d; padding-bottom: 8px; }
      .badge-container { display: flex; flex-wrap: wrap; gap: 8px; }
      .skill-badge { font-size: 12px; padding: 6px 12px; border: 1px solid #14532d; font-family: monospace; color: #4ade80; }
      .exp-block { display: flex; flex-direction: column; gap: 24px; }
      .exp-item { border-left: 2px solid #14532d; padding-left: 16px; margin-bottom: 24px; }
      .exp-header { display: flex; justify-content: space-between; align-items: center; }
      .exp-role { font-weight: 700; color: white; font-size: 16px; }
      .exp-duration { font-size: 11px; color: #22c55e; }
      .exp-company { color: #4ade80; font-size: 13px; }
      .exp-desc { color: #86efac; font-size: 12px; line-height: 1.6; }
      .proj-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
      @media (min-width: 640px) { .proj-grid { grid-template-columns: 1fr 1fr; } }
      .proj-card { border: 1px solid #14532d; padding: 24px; background: black; display: flex; flex-direction: column; justify-content: space-between; min-height: 200px; }
      .proj-title { font-weight: 700; color: white; font-size: 16px; }
      .proj-desc { color: #86efac; font-size: 12px; line-height: 1.5; margin-top: 8px; }
      .proj-tech-tag { font-size: 10px; color: #22c55e; margin-right: 8px; }
      .edu-item { display: flex; justify-content: space-between; align-items: center; font-size: 13px; border-left: 2px solid #14532d; padding-left: 16px; }
      .edu-degree { font-weight: 700; color: white; }
      .edu-school { color: #86efac; }
      .edu-year { color: #22c55e; }
      footer { border-top: 1px solid #14532d; padding-top: 24px; margin-top: 80px; display: flex; justify-content: space-between; font-size: 11px; color: #166534; }
      footer a { color: #22c55e; text-decoration: none; margin-left: 16px; }
    `;
  } else if (templateId === 'template-12') {
    // Editorial Dark Serif
    bodyStyle = "bg-neutral-950 text-neutral-100 p-6 md:p-12 lg:p-24 font-sans selection:bg-amber-100 selection:text-neutral-950";
    stylesheet = `
      .content-wrapper { max-width: 1024px; margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 80px; }
      header { border-bottom: 4px solid #f5f5f5; padding-bottom: 32px; text-align: center; }
      h1 { font-family: 'Playfair Display', serif; font-size: 48px; font-weight: 900; text-transform: uppercase; color: white; }
      .sec-heading { font-family: monospace; font-size: 11px; text-transform: uppercase; color: #a3a3a3; letter-spacing: 0.3em; font-weight: bold; margin-bottom: 24px; border-bottom: 1px solid #262626; padding-bottom: 8px; }
      .skill-badge { font-family: 'Playfair Display', serif; font-style: italic; font-size: 18px; color: #d4d4d4; margin-right: 24px; display: inline-block; }
      .exp-block { display: grid; grid-template-columns: 1fr; gap: 48px; }
      @media (min-width: 768px) { .exp-block { grid-template-columns: 1fr 1fr; } }
      .exp-item { border-bottom: 1px solid #171717; padding-bottom: 24px; }
      .exp-header { display: flex; justify-content: space-between; align-items: baseline; }
      .exp-role { font-family: 'Playfair Display', serif; font-weight: bold; color: white; font-size: 20px; }
      .exp-duration { font-family: monospace; font-size: 11px; color: #737373; }
      .exp-company { font-family: monospace; text-transform: uppercase; color: #a3a3a3; font-size: 12px; margin-top: 4px; }
      .exp-desc { color: #a3a3a3; font-size: 13px; line-height: 1.6; margin-top: 12px; }
      .proj-grid { display: grid; grid-template-columns: 1fr; gap: 32px; }
      @media (min-width: 768px) { .proj-grid { grid-template-columns: 1fr 1fr 1fr; } }
      .proj-card { border: 1px solid #171717; padding: 24px; background: #0a0a0a; display: flex; flex-direction: column; justify-content: space-between; min-height: 220px; }
      .proj-title { font-family: 'Playfair Display', serif; font-weight: bold; color: white; font-size: 18px; }
      .proj-desc { color: #a3a3a3; font-size: 12px; line-height: 1.5; margin-top: 8px; }
      .proj-tech-tag { font-family: monospace; font-size: 10px; color: #737373; margin-right: 8px; }
      .edu-item { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #171717; padding-bottom: 16px; }
      .edu-degree { font-family: 'Playfair Display', serif; font-weight: bold; color: white; font-size: 18px; }
      .edu-school { color: #a3a3a3; font-size: 13px; }
      .edu-year { font-family: monospace; color: #737373; }
      footer { border-top: 4px solid #f5f5f5; padding-top: 24px; margin-top: 80px; display: flex; justify-content: space-between; font-size: 11px; color: #737373; font-family: monospace; }
    `;
  } else {
    // Default / Glassmorphic / Cyberpunk / Bento templates fallbacks.
    // We map them elegantly using full Tailwind classes directly compiled in HTML!
    // Since Tailwind script parses classes dynamically from the document on load,
    // we can output the standard layout structure with modern tailwind layout utility tags!
    bodyStyle = "bg-slate-950 text-white font-sans selection:bg-indigo-500 p-6 md:p-12 lg:p-20 relative overflow-x-hidden min-h-screen flex flex-col justify-between";
    stylesheet = `
      .content-wrapper { max-width: 896px; margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 64px; }
      .sec-heading { font-family: monospace; font-size: 11px; text-transform: uppercase; color: #818cf8; letter-spacing: 0.2em; font-weight: bold; margin-bottom: 24px; border-bottom: 1px solid #1e293b; padding-bottom: 8px; }
      .badge-container { display: flex; flex-wrap: wrap; gap: 8px; }
      .skill-badge { font-size: 12px; padding: 6px 12px; background: #0f172a; border: 1px solid #334155; border-radius: 8px; font-family: monospace; color: #cbd5e1; }
      .exp-block { display: flex; flex-direction: column; gap: 24px; }
      .exp-item { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 24px; display: flex; flex-direction: column; gap: 8px; }
      .exp-header { display: flex; justify-content: space-between; align-items: center; }
      .exp-role { font-weight: 700; color: white; font-size: 16px; }
      .exp-duration { font-family: monospace; font-size: 11px; color: #818cf8; }
      .exp-company { color: #94a3b8; font-size: 13px; font-weight: 500; }
      .exp-desc { color: #94a3b8; font-size: 13px; line-height: 1.6; }
      .proj-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
      @media (min-width: 640px) { .proj-grid { grid-template-columns: 1fr 1fr; } }
      .proj-card { background: #0f172a; border: 1px solid #1e293b; padding: 24px; border-radius: 12px; display: flex; flex-direction: column; justify-content: space-between; min-height: 200px; }
      .proj-header { display: flex; justify-content: space-between; align-items: flex-start; }
      .proj-title { font-weight: 700; color: white; font-size: 16px; }
      .proj-link { color: #64748b; transition: color 0.2s; }
      .proj-link:hover { color: white; }
      .proj-desc { color: #94a3b8; font-size: 12px; line-height: 1.5; margin-top: 8px; }
      .proj-tech { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 16px; }
      .proj-tech-tag { font-family: monospace; font-size: 10px; color: #818cf8; background: rgba(129, 140, 248, 0.1); padding: 2px 6px; border-radius: 4px; }
      .edu-item { display: flex; justify-content: space-between; align-items: center; font-size: 13px; background: #0f172a; border: 1px solid #1e293b; padding: 16px 24px; border-radius: 12px; }
      .edu-degree { font-weight: 700; color: white; }
      .edu-school { color: #94a3b8; font-size: 12px; margin-top: 2px; }
      .edu-year { font-family: monospace; color: #818cf8; }
      .custom-items { display: flex; flex-direction: column; gap: 16px; }
      .custom-item { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 24px; }
      .custom-item-header { display: flex; justify-content: space-between; align-items: center; }
      .custom-item-name { font-weight: 700; color: white; font-size: 15px; }
      .custom-item-date { font-family: monospace; font-size: 11px; color: #818cf8; }
      .custom-item-issuer { color: #94a3b8; font-size: 12px; margin-top: 2px; }
      .custom-item-desc { color: #94a3b8; font-size: 12px; line-height: 1.5; margin-top: 8px; }
      footer { border-top: 1px solid #1e293b; padding-top: 24px; margin-top: 80px; display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #64748b; font-family: monospace; }
      footer a { color: #94a3b8; transition: color 0.2s; text-decoration: none; margin-left: 16px; }
      footer a:hover { color: #818cf8; }
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${personal.name} | ${personal.title}</title>
  <meta name="description" content="${personal.bio || ''}">
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    ${stylesheet}
  </style>
</head>
<body class="${bodyStyle}">
  ${customContainerHTML}
  
  <div class="content-wrapper">
    <!-- Header -->
    <header class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6">
      <div>
        ${personal.avatar ? `<img src="${personal.avatar}" alt="${personal.name}" class="w-20 h-20 rounded-full object-cover mb-4 border border-white/10">` : ''}
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-white">${personal.name}</h1>
        <p class="text-lg text-slate-400 mt-1">${personal.title}</p>
      </div>
      <div class="flex flex-col gap-1 text-xs font-mono text-slate-500 text-left md:text-right">
        ${personal.email ? `<a href="mailto:${personal.email}" class="text-indigo-400 hover:underline">${personal.email}</a>` : ''}
        ${personal.phone ? `<span>${personal.phone}</span>` : ''}
        ${personal.location ? `<span>${personal.location.toUpperCase()}</span>` : ''}
      </div>
    </header>

    <!-- Biography -->
    ${personal.bio ? `
      <section class="section-container">
        <h2 class="sec-heading">About</h2>
        <p class="text-slate-300 leading-relaxed font-light text-md">${personal.bio}</p>
      </section>
    ` : ''}

    <!-- Skills -->
    ${skills && skills.length > 0 ? `
      <section class="section-container">
        <h2 class="sec-heading">Skills</h2>
        <div class="badge-container">${skillsHTML}</div>
      </section>
    ` : ''}

    <!-- Experience -->
    ${experience && experience.length > 0 ? `
      <section class="section-container">
        <h2 class="sec-heading">Experience</h2>
        <div class="exp-block">${experienceHTML}</div>
      </section>
    ` : ''}

    <!-- Projects -->
    ${projects && projects.length > 0 ? `
      <section class="section-container">
        <h2 class="sec-heading">Projects</h2>
        <div class="proj-grid">${projectsHTML}</div>
      </section>
    ` : ''}

    <!-- Education -->
    ${education && education.length > 0 ? `
      <section class="section-container">
        <h2 class="sec-heading">Education</h2>
        <div class="edu-block">${educationHTML}</div>
      </section>
    ` : ''}

    <!-- Custom Sections -->
    ${customHTML}

    <!-- Footer -->
    <footer>
      <div>&copy; ${new Date().getFullYear()} ${personal.name} • Generated by FolioForge</div>
      <div>
        ${personal.socials?.github ? `<a href="${personal.socials.github}" target="_blank">GitHub</a>` : ''}
        ${personal.socials?.linkedin ? `<a href="${personal.socials.linkedin}" target="_blank">LinkedIn</a>` : ''}
        ${personal.socials?.twitter ? `<a href="${personal.socials.twitter}" target="_blank">Twitter</a>` : ''}
      </div>
    </footer>
  </div>

  ${extraScripts}
</body>
</html>`;
}
