'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function ParallaxTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  return (
    <div className="bg-slate-900 text-slate-100 font-sans selection:bg-rose-500 selection:text-white overflow-x-hidden">
      {/* Background Parallax Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 rounded-full bg-rose-600/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-600/10 blur-3xl pointer-events-none animate-pulse"></div>

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-32 relative z-10 space-y-32">
        {/* Intro */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-12 min-h-[60vh] justify-center">
          <div className="space-y-6 max-w-xl">
            <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase font-mono">&lt;hello world /&gt;</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-rose-300 bg-clip-text text-transparent">{personal.name}</h1>
            <p className="text-xl md:text-2xl text-slate-350 font-light">{personal.title}</p>
            {personal.bio && <p className="text-slate-400 leading-relaxed text-sm md:text-base">{personal.bio}</p>}
            <div className="flex flex-wrap gap-4 pt-4 text-xs font-mono">
              {personal.email && (
                <a href={`mailto:${personal.email}`} className="px-4 py-2 border border-slate-700 hover:border-indigo-400 hover:text-indigo-400 transition-colors rounded">
                  {personal.email}
                </a>
              )}
              {personal.location && (
                <span className="px-4 py-2 bg-slate-800 border border-slate-800 rounded text-slate-400">
                  📍 {personal.location}
                </span>
              )}
              {personal.whatsapp && (
                <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="px-4 py-2 border border-green-700 text-green-400 hover:border-green-400 hover:bg-green-500/10 transition-colors rounded">
                  💬 WhatsApp
                </a>
              )}
            </div>
            <SocialIcons socials={personal.socials} variant="dark" className="pt-2" />
          </div>
          {personal.avatar && (
            <div className="relative group shrink-0">
              {/* Multi-layer glow */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-500 animate-spin" style={{ animationDuration: '8s' }} />
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-full blur opacity-40 group-hover:opacity-75 transition-opacity duration-300" />
              <img
                src={personal.avatar}
                alt={personal.name}
                className="relative w-48 h-48 md:w-60 md:h-60 rounded-full object-cover border-4 border-slate-900 shadow-2xl"
              />
              {/* Status badge */}
              <div className="absolute bottom-3 right-3 bg-emerald-500 border-2 border-slate-900 rounded-full px-2 py-0.5 text-[9px] font-bold text-white shadow">OPEN TO WORK</div>
            </div>
          )}
        </section>

        {/* Skills */}
        {skills && skills.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-white tracking-tight">Core Competencies</h2>
              <div className="h-px flex-1 bg-slate-800"></div>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="px-4 py-2 bg-slate-800/50 border border-slate-850 hover:bg-indigo-650 hover:border-indigo-500 hover:-translate-y-1 transition-all rounded text-sm text-slate-300 font-medium"
                >
                  {skill}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-white tracking-tight">Professional History</h2>
              <div className="h-px flex-1 bg-slate-800"></div>
            </div>
            <div className="space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-10 group">
                  <div className="absolute left-1.5 top-2.5 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-indigo-400 group-hover:bg-indigo-400 transition-colors"></div>
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-indigo-400">{exp.duration}</span>
                    <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                    <h4 className="text-slate-400 text-sm font-medium">{exp.company}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-white tracking-tight">Selected Projects</h2>
              <div className="h-px flex-1 bg-slate-800"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj, index) => (
                <div 
                  key={index} 
                  className="bg-slate-805 border border-slate-850 p-6 rounded-lg hover:border-slate-700 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition-colors">{proj.title}</h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      )}
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{proj.description}</p>
                  </div>
                  {proj.tech && proj.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-6">
                      {proj.tech.map((t, idx) => (
                        <span key={idx} className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-white tracking-tight">Academic Foundations</h2>
              <div className="h-px flex-1 bg-slate-800"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {education.map((edu, index) => (
                <div key={index} className="p-6 bg-slate-800/30 border border-slate-850/60 rounded">
                  <span className="text-xs font-mono text-indigo-400">{edu.year}</span>
                  <h3 className="font-bold text-white mt-1">{edu.degree}</h3>
                  <p className="text-slate-400 text-sm">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Sections */}
        {customSections && customSections.length > 0 && customSections.map((section, sIndex) => (
          section.items && section.items.length > 0 && (
            <section key={sIndex} className="space-y-8">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-white tracking-tight uppercase">{section.title}</h2>
                <div className="h-px flex-1 bg-slate-800"></div>
              </div>
              <div className="space-y-6">
                {section.items.map((item, index) => (
                  <div key={index} className="p-6 bg-slate-800/20 border border-slate-850 rounded-lg">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-bold text-white text-lg">{item.name}</h3>
                      {item.date && <span className="text-sm font-mono text-indigo-400">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-slate-400 text-sm font-medium mb-2">{item.issuer}</p>}
                    {item.description && <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )
        ))}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-850/60 bg-slate-905 py-12 text-center text-xs text-slate-500 font-mono space-y-4">
        <div>&copy; {new Date().getFullYear()} {personal.name} • DEPLOYED FROM FOLIOFORGE</div>
        <SocialIcons socials={personal.socials} variant="dark" className="justify-center" />
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="dark" />
    </div>
  );
}
