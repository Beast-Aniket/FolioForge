'use client';
import React, { useRef, useEffect } from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function MinimalistTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle animated dot-grid canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number;
    let t = 0;

    const draw = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const spacing = 32;
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          const dist = Math.sqrt((x - canvas.width / 2) ** 2 + (y - canvas.height / 2) ** 2);
          const wave = Math.sin(dist / 60 - t) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120,120,120,${wave * 0.15})`;
          ctx.fill();
        }
      }
      t += 0.015;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white relative overflow-hidden">
      {/* Animated dot grid canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Decorative 3D geometric SVG top-right */}
      <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none opacity-[0.04] overflow-hidden">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <polygon points="150,10 290,280 10,280" fill="none" stroke="#000" strokeWidth="1"/>
          <polygon points="150,50 260,265 40,265" fill="none" stroke="#000" strokeWidth="0.5"/>
          <polygon points="150,90 230,250 70,250" fill="none" stroke="#000" strokeWidth="0.5"/>
          <circle cx="150" cy="150" r="100" fill="none" stroke="#000" strokeWidth="0.5"/>
          <circle cx="150" cy="150" r="60" fill="none" stroke="#000" strokeWidth="0.5"/>
          <line x1="10" y1="150" x2="290" y2="150" stroke="#000" strokeWidth="0.5"/>
          <line x1="150" y1="10" x2="150" y2="290" stroke="#000" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="relative z-10 p-6 md:p-12 lg:p-24">
        {/* Header */}
        <header className="max-w-5xl mx-auto border-b border-neutral-200 pb-10 mb-16">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-8">
            <div className="flex items-end gap-6">
              {personal.avatar && (
                <div className="relative shrink-0">
                  {/* 3D layered avatar frame */}
                  <div className="absolute -inset-2 border border-neutral-200 rounded-full" />
                  <div className="absolute -inset-4 border border-neutral-100 rounded-full" />
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-24 h-24 rounded-full object-cover border-2 border-neutral-300 shadow-xl relative z-10"
                  />
                  {/* Status dot */}
                  <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white z-20 shadow" />
                </div>
              )}
              <div>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-1 relative">
                  {personal.name}
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-neutral-900 to-transparent" />
                </h1>
                <p className="text-lg text-neutral-500 font-medium mt-2">{personal.title}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm text-neutral-500 text-left md:text-right font-mono">
              {personal.email && <a href={`mailto:${personal.email}`} className="hover:text-neutral-900 transition-colors">{personal.email}</a>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
              <SocialIcons socials={personal.socials} variant="light" className="justify-end mt-1" />
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto space-y-20">
          {/* About */}
          {personal.bio && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <h2 className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono">About</h2>
              <div className="md:col-span-2 text-lg leading-relaxed text-neutral-700">{personal.bio}</div>
            </section>
          )}

          {/* Skills */}
          {skills && skills.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-12">
              <h2 className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono">Skills</h2>
              <div className="md:col-span-2 flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-neutral-100 hover:bg-neutral-900 hover:text-white text-neutral-800 text-sm font-medium transition-all duration-200 cursor-default rounded-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-12">
              <h2 className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono">Experience</h2>
              <div className="md:col-span-2 space-y-12">
                {experience.map((exp, i) => (
                  <div key={i} className="group relative pl-5 border-l-2 border-neutral-200 hover:border-neutral-900 transition-colors">
                    <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-neutral-300 group-hover:bg-neutral-900 transition-colors" />
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-lg font-bold text-neutral-900">{exp.role}</h3>
                      <span className="text-sm font-mono text-neutral-400">{exp.duration}</span>
                    </div>
                    <h4 className="text-neutral-500 font-medium mb-2">{exp.company}</h4>
                    <p className="text-neutral-600 leading-relaxed text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-12">
              <h2 className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono">Projects</h2>
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {projects.map((proj, i) => (
                  <div key={i} className="border border-neutral-200 p-6 bg-white hover:border-neutral-900 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between transform hover:-translate-y-1">
                    {/* Project number tag */}
                    <span className="text-[10px] font-mono text-neutral-300 mb-3 block">0{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-neutral-600 transition-colors">{proj.title}</h3>
                      <p className="text-neutral-600 text-sm mb-4 line-clamp-3">{proj.description}</p>
                    </div>
                    <div>
                      {proj.tech && proj.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {proj.tech.map((t, idx) => <span key={idx} className="text-xs font-mono text-neutral-400">#{t}</span>)}
                        </div>
                      )}
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="text-sm font-bold text-neutral-900 hover:underline inline-flex items-center gap-1">
                          View Project →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-12">
              <h2 className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono">Education</h2>
              <div className="md:col-span-2 space-y-6">
                {education.map((edu, i) => (
                  <div key={i} className="flex justify-between items-baseline">
                    <div>
                      <h3 className="font-bold text-neutral-900">{edu.degree}</h3>
                      <p className="text-neutral-500 text-sm">{edu.school}</p>
                    </div>
                    <span className="text-sm font-mono text-neutral-400">{edu.year}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Custom Sections */}
          {customSections && customSections.map((section, sIdx) => (
            section.items && section.items.length > 0 && (
              <section key={sIdx} className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-12">
                <h2 className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono">{section.title}</h2>
                <div className="md:col-span-2 space-y-8">
                  {section.items.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold text-neutral-900">{item.name}</h3>
                        {item.date && <span className="text-sm font-mono text-neutral-400">{item.date}</span>}
                      </div>
                      {item.issuer && <p className="text-neutral-500 text-sm font-medium mb-2">{item.issuer}</p>}
                      {item.description && <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )
          ))}
        </main>

        {/* Footer */}
        <footer className="max-w-5xl mx-auto border-t border-neutral-200 mt-24 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-400 font-mono gap-4">
          <div>© {new Date().getFullYear()} {personal.name}. All rights reserved.</div>
          <div className="flex gap-4">
            {personal.socials?.github && <a href={personal.socials.github} target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors">GitHub</a>}
            {personal.socials?.linkedin && <a href={personal.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors">LinkedIn</a>}
            {personal.socials?.twitter && <a href={personal.socials.twitter} target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors">Twitter</a>}
          </div>
        </footer>
      </div>

      <WhatsAppButton whatsapp={personal.whatsapp} variant="light" />
    </div>
  );
}
