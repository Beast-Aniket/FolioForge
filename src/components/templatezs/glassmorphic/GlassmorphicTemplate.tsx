'use client';
import React, { useEffect, useRef } from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function GlassmorphicTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  const glassCard = "bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] rounded-2xl p-6 md:p-8 hover:border-white/40 transition-all duration-300";
  const glassBadge = "px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white/90 rounded-full hover:bg-white/25 hover:scale-105 transition-all cursor-default";

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-hidden selection:bg-purple-500 selection:text-white p-6 md:p-12 lg:p-20">
      {/* Rich multi-color glassmorphic blobs */}
      <div className="absolute top-0 right-[10%] w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 left-[-10%] w-[400px] h-[400px] rounded-full bg-purple-600/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-[20%] w-[550px] h-[550px] rounded-full bg-rose-500/20 blur-[160px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 left-[30%] w-[300px] h-[300px] rounded-full bg-indigo-500/15 blur-[100px] pointer-events-none" />

      {/* 3D floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-6 h-6 rounded-full bg-cyan-400/40 blur-sm animate-bounce" style={{ animationDuration: '3s' }} />
      <div className="absolute top-2/3 left-1/5 w-4 h-4 rounded-full bg-purple-400/50 blur-sm animate-bounce" style={{ animationDuration: '4s' }} />
      <div className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-rose-400/60 blur-sm animate-bounce" style={{ animationDuration: '2.5s' }} />

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        {/* Header */}
        <header className={`${glassCard} flex flex-col md:flex-row justify-between items-center gap-8`}>
          <div className="text-center md:text-left space-y-4">
            {personal.avatar && (
              <div className="relative mx-auto md:mx-0 w-28 h-28">
                {/* Animated ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-rose-500 animate-spin" style={{ animationDuration: '6s', padding: '2px' }}>
                  <div className="w-full h-full rounded-full bg-slate-950" />
                </div>
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="absolute inset-[3px] rounded-full object-cover border border-white/20 shadow-2xl"
                />
                <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950 shadow z-10" />
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
              {personal.name}
            </h1>
            <p className="text-lg font-light text-cyan-300 font-mono">{personal.title}</p>
            <SocialIcons socials={personal.socials} variant="glass" />
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto font-mono text-xs">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className={`${glassCard} !p-3 text-center hover:bg-white/20 transition-all`}>
                ✉ {personal.email}
              </a>
            )}
            {personal.phone && (
              <a href={`tel:${personal.phone}`} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-center text-slate-300 hover:bg-white/10 transition-all">
                📞 {personal.phone}
              </a>
            )}
            {personal.location && (
              <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-center text-slate-300">
                📍 {personal.location}
              </div>
            )}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="bg-green-500/20 border border-green-500/30 rounded-xl px-4 py-2.5 text-center text-green-300 hover:bg-green-500/30 transition-all">
                💬 WhatsApp Chat
              </a>
            )}
          </div>
        </header>

        {/* Bio */}
        {personal.bio && (
          <section className={`${glassCard} space-y-4`}>
            <h2 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">Biography</h2>
            <p className="text-slate-200 leading-relaxed md:text-lg font-light">{personal.bio}</p>
          </section>
        )}

        {/* Skills & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills && skills.length > 0 && (
            <div className={`${glassCard} space-y-6 md:col-span-1`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => <span key={i} className={glassBadge}>{skill}</span>)}
              </div>
            </div>
          )}
          {experience && experience.length > 0 && (
            <div className={`${glassCard} space-y-6 md:col-span-2`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">Experience Timeline</h2>
              <div className="space-y-5">
                {experience.map((exp, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all duration-300 space-y-2 group">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                      <h3 className="font-bold text-white text-base group-hover:text-cyan-200 transition-colors">{exp.role}</h3>
                      <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-full">{exp.duration}</span>
                    </div>
                    <h4 className="text-indigo-300 text-sm font-medium">{exp.company}</h4>
                    <p className="text-slate-300 text-xs leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold pl-2">Creative Portfolio</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.map((proj, i) => (
                <div key={i} className={`${glassCard} flex flex-col justify-between space-y-5 group hover:-translate-y-1`}>
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">{proj.title}</h3>
                      <span className="text-[9px] font-mono text-cyan-500 bg-cyan-500/10 px-1.5 py-0.5 rounded-full shrink-0 ml-2">#{String(i+1).padStart(2,'0')}</span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">{proj.description}</p>
                    {proj.tech && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {proj.tech.map((t, idx) => <span key={idx} className="text-[10px] bg-cyan-900/30 text-cyan-200 border border-cyan-800/40 px-2 py-0.5 rounded">#{t}</span>)}
                      </div>
                    )}
                  </div>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-300 hover:text-cyan-200 hover:underline">
                      LAUNCH DEPLOYMENT →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Custom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <div className={`${glassCard} space-y-6`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">Academic Path</h2>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-white text-sm">{edu.degree}</h3>
                      <p className="text-slate-350 text-xs">{edu.school}</p>
                    </div>
                    <span className="text-xs font-mono text-cyan-300">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div className={`${glassCard} space-y-6`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">{customSections[0].title}</h2>
              <div className="space-y-4">
                {customSections[0].items.map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-white text-sm">{item.name}</h3>
                      {item.date && <span className="text-xs font-mono text-cyan-300">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-slate-350 text-xs">{item.issuer}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-center space-y-4 relative z-10">
        <SocialIcons socials={personal.socials} variant="glass" className="justify-center" />
        <div className="text-[10px] font-mono text-slate-500">
          © {new Date().getFullYear()} {personal.name} // POWERED BY FOLIOFORGE
        </div>
      </footer>

      <WhatsAppButton whatsapp={personal.whatsapp} variant="glass" />
    </div>
  );
}
