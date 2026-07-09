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
      const spacing = 40;
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          const dist = Math.sqrt((x - canvas.width / 2) ** 2 + (y - canvas.height / 2) ** 2);
          const wave = Math.sin(dist / 80 - t) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(100,100,100,${wave * 0.12})`;
          ctx.fill();
        }
      }
      t += 0.01;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-900 selection:text-white relative overflow-hidden">
      {/* Animated dot grid canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Decorative gradient accent top-right */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-gray-100 to-transparent pointer-events-none opacity-50 rounded-full blur-3xl" />

      <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 py-8 md:py-12 lg:py-16">
        {/* Header */}
        <header className="max-w-5xl mx-auto border-b border-gray-200 pb-8 md:pb-12 mb-12 md:mb-16">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6 md:gap-8">
            <div className="flex items-end gap-4 md:gap-6">
              {personal.avatar && (
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 border border-gray-300 rounded-full hidden sm:block" />
                  <div className="absolute -inset-3 border border-gray-100 rounded-full hidden md:block" />
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 rounded-full object-cover border-2 border-gray-300 shadow-md relative z-10"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-white z-20 shadow" />
                </div>
              )}
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-1 md:mb-2">
                  {personal.name}
                </h1>
                <p className="text-base md:text-lg text-gray-600 font-medium">{personal.title}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-xs md:text-sm text-gray-600 font-mono">
              {personal.email && (
                <a href={`mailto:${personal.email}`} className="hover:text-gray-900 transition-colors truncate">
                  {personal.email}
                </a>
              )}
              {personal.phone && <span className="truncate">{personal.phone}</span>}
              {personal.location && <span className="truncate">{personal.location}</span>}
              <SocialIcons socials={personal.socials} variant="light" className="justify-start md:justify-end mt-1" />
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto space-y-12 md:space-y-16 lg:space-y-20">
          {/* About */}
          {personal.bio && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold font-mono">About</h2>
              <div className="md:col-span-2 text-base md:text-lg leading-relaxed text-gray-700">{personal.bio}</div>
            </section>
          )}

          {/* Skills */}
          {skills && skills.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-gray-200 pt-12 md:pt-16">
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold font-mono">Skills</h2>
              <div className="md:col-span-2 flex flex-wrap gap-2 md:gap-3">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-900 hover:text-white text-gray-800 text-xs md:text-sm font-medium transition-all duration-200 cursor-default rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-gray-200 pt-12 md:pt-16">
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold font-mono">Experience</h2>
              <div className="md:col-span-2 space-y-8 md:space-y-12">
                {experience.map((exp, i) => (
                  <div key={i} className="group relative pl-5 md:pl-6 border-l-2 border-gray-300 hover:border-gray-900 transition-colors">
                    <div className="absolute -left-2 md:-left-2.5 top-1.5 w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-gray-400 group-hover:bg-gray-900 transition-colors" />
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 md:gap-2 mb-2">
                      <h3 className="text-base md:text-lg font-bold text-gray-900">{exp.role}</h3>
                      <span className="text-xs md:text-sm font-mono text-gray-500">{exp.duration}</span>
                    </div>
                    <h4 className="text-gray-600 font-medium text-sm md:text-base mb-2">{exp.company}</h4>
                    <p className="text-gray-700 leading-relaxed text-xs md:text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-gray-200 pt-12 md:pt-16">
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold font-mono">Projects</h2>
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {projects.map((proj, i) => (
                  <div
                    key={i}
                    className="border border-gray-300 p-4 md:p-6 bg-white hover:border-gray-900 hover:shadow-lg transition-all duration-300 group flex flex-col justify-between transform hover:-translate-y-1"
                  >
                    <span className="text-[10px] font-mono text-gray-400 mb-3 block">0{i + 1}</span>
                    <div>
                      <h3 className="text-base md:text-lg font-bold mb-2 group-hover:text-gray-700 transition-colors">{proj.title}</h3>
                      <p className="text-gray-700 text-xs md:text-sm mb-4 line-clamp-3">{proj.description}</p>
                    </div>
                    <div>
                      {proj.tech && proj.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {proj.tech.map((t, idx) => (
                            <span key={idx} className="text-xs font-mono text-gray-500">
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs md:text-sm font-bold text-gray-900 hover:underline inline-flex items-center gap-1"
                        >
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
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-gray-200 pt-12 md:pt-16">
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold font-mono">Education</h2>
              <div className="md:col-span-2 space-y-6 md:space-y-8">
                {education.map((edu, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2">
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm md:text-base">{edu.degree}</h3>
                      <p className="text-gray-600 text-xs md:text-sm">{edu.school}</p>
                    </div>
                    <span className="text-xs md:text-sm font-mono text-gray-500">{edu.year}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Custom Sections */}
          {customSections &&
            customSections.map(
              (section, sIdx) =>
                section.items &&
                section.items.length > 0 && (
                  <section key={sIdx} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-gray-200 pt-12 md:pt-16">
                    <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold font-mono">{section.title}</h2>
                    <div className="md:col-span-2 space-y-6 md:space-y-8">
                      {section.items.map((item, i) => (
                        <div key={i}>
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                            <h3 className="font-bold text-gray-900 text-sm md:text-base">{item.name}</h3>
                            {item.date && <span className="text-xs md:text-sm font-mono text-gray-500">{item.date}</span>}
                          </div>
                          {item.issuer && <p className="text-gray-600 text-xs md:text-sm font-medium mb-2">{item.issuer}</p>}
                          {item.description && <p className="text-gray-700 text-xs md:text-sm leading-relaxed">{item.description}</p>}
                        </div>
                      ))}
                    </div>
                  </section>
                )
            )}
        </main>

        {/* Footer */}
        <footer className="max-w-5xl mx-auto border-t border-gray-200 mt-16 md:mt-24 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 font-mono gap-4">
          <div>© {new Date().getFullYear()} {personal.name}. All rights reserved.</div>
          <div className="flex gap-4">
            {personal.socials?.github && (
              <a href={personal.socials.github} target="_blank" rel="noreferrer" className="hover:text-gray-900 transition-colors">
                GitHub
              </a>
            )}
            {personal.socials?.linkedin && (
              <a href={personal.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-gray-900 transition-colors">
                LinkedIn
              </a>
            )}
            {personal.socials?.twitter && (
              <a href={personal.socials.twitter} target="_blank" rel="noreferrer" className="hover:text-gray-900 transition-colors">
                Twitter
              </a>
            )}
          </div>
        </footer>
      </div>

      <WhatsAppButton whatsapp={personal.whatsapp} variant="light" />
    </div>
  );
}
