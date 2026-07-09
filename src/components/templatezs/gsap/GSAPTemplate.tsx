'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function GSAPTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-900 scroll-smooth">
      {/* Scroll indicator bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-slate-900 z-50">
        <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 animate-pulse" style={{ width: '60%' }}></div>
      </div>

      {/* Floating Side Nav */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-40">
        {['home', 'about', 'skills', 'experience', 'projects', 'education'].map((sec) => (
          <a
            key={sec}
            href={`#${sec}`}
            className="group flex items-center justify-end gap-2 text-xs font-mono tracking-widest text-slate-500 hover:text-amber-400 transition-colors"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity uppercase">{sec}</span>
            <div className="w-2.5 h-2.5 rounded-full border border-slate-600 group-hover:border-amber-400 group-hover:bg-amber-400 transition-all"></div>
          </a>
        ))}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08),transparent_50%)]"></div>
        <div className="max-w-4xl text-center space-y-6 z-10">
          {personal.avatar && (
            <div className="relative mx-auto w-36 h-36 mb-4">
              {/* Pulsing amber ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 opacity-30 animate-ping" style={{ animationDuration: '2.5s' }} />
              <div className="absolute -inset-1 rounded-full border-2 border-amber-400/40" />
              <img
                src={personal.avatar}
                alt={personal.name}
                className="relative w-full h-full rounded-full object-cover border-4 border-slate-950 shadow-2xl"
              />
            </div>
          )}
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-amber-400 px-3 py-1 bg-amber-400/10 rounded-full border border-amber-400/20">Available for Freelance</span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
            {personal.name}
          </h1>
          <p className="text-xl md:text-3xl font-light text-slate-400">{personal.title}</p>
          <SocialIcons socials={personal.socials} variant="dark" className="justify-center" />
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <a href="#about" className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold transition-all transform hover:-translate-y-1">
              Explore Portfolio
            </a>
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="px-6 py-3 border border-slate-700 hover:border-white transition-all transform hover:-translate-y-1">
                Get in Touch
              </a>
            )}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="px-6 py-3 border border-green-700 text-green-400 hover:bg-green-500 hover:text-black transition-all transform hover:-translate-y-1">
                WhatsApp
              </a>
            )}
          </div>
        </div>
        <div className="absolute bottom-10 animate-bounce text-slate-500 flex flex-col items-center gap-2">
          <span className="text-xs uppercase font-mono tracking-widest">Scroll</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight mb-2">ABOUT</h2>
            <div className="h-1 w-20 bg-amber-400"></div>
          </div>
          <div className="lg:col-span-2 space-y-6 text-lg md:text-xl text-slate-300 font-light leading-relaxed">
            {personal.bio}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight mb-2">SKILLS</h2>
            <div className="h-1 w-20 bg-amber-400"></div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="p-4 bg-slate-900 border border-slate-800 hover:border-amber-400/50 hover:bg-slate-900/80 transition-all flex flex-col justify-between h-28 group"
              >
                <span className="text-xs font-mono text-slate-500">SKILL // 0{index + 1}</span>
                <span className="text-lg font-bold group-hover:text-amber-400 transition-colors">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight mb-2">EXPERIENCE</h2>
            <div className="h-1 w-20 bg-amber-400"></div>
          </div>
          <div className="lg:col-span-2 space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="p-8 bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all rounded-lg space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-amber-400 font-medium text-sm">{exp.company}</p>
                  </div>
                  <span className="text-xs font-mono bg-slate-800 px-3 py-1 text-slate-400 rounded-full">{exp.duration}</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight mb-2">PROJECTS</h2>
            <div className="h-1 w-20 bg-amber-400"></div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, index) => (
              <div key={index} className="bg-slate-900 border border-slate-850 p-6 rounded-lg flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
                <div className="space-y-4">
                  <h3 className="text-xl font-black text-white">{proj.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{proj.description}</p>
                  {proj.tech && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.tech.map((t, idx) => (
                        <span key={idx} className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="pt-6">
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-sm font-mono text-amber-400 hover:text-amber-300 underline"
                    >
                      EXPLORE_CODE &rarr;
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight mb-2">EDUCATION</h2>
            <div className="h-1 w-20 bg-amber-400"></div>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="flex justify-between items-center border-b border-slate-900 pb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <p className="text-slate-400 text-sm">{edu.school}</p>
                </div>
                <span className="text-sm font-mono text-amber-400">{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Sections */}
      {customSections && customSections.length > 0 && customSections.map((section, sIndex) => (
        section.items && section.items.length > 0 && (
          <section key={sIndex} className="min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center border-t border-slate-900">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight mb-2 uppercase">{section.title}</h2>
                <div className="h-1 w-20 bg-amber-400"></div>
              </div>
              <div className="lg:col-span-2 space-y-8">
                {section.items.map((item, index) => (
                  <div key={index} className="border-l-2 border-amber-400 pl-6 space-y-2">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-lg font-bold text-white">{item.name}</h3>
                      {item.date && <span className="text-sm font-mono text-amber-400">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-slate-400 text-sm">{item.issuer}</p>}
                    {item.description && <p className="text-slate-500 text-sm">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      ))}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-slate-500 font-mono">
            &copy; {new Date().getFullYear()} {personal.name} // BUILT ON FOLIOFORGE
          </div>
          <SocialIcons socials={personal.socials} variant="dark" />
        </div>
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="dark" />
    </div>
  );
}
