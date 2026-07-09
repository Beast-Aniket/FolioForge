'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function NeonTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  const cyberCard = "bg-black border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)] p-6 relative before:absolute before:top-0 before:left-0 before:w-2 before:h-2 before:bg-cyan-500 after:absolute after:bottom-0 after:right-0 after:w-2 after:h-2 after:bg-fuchsia-500 hover:border-fuchsia-500 hover:shadow-[0_0_20px_rgba(217,70,239,0.3)] transition-all duration-300";
  const neonBtnCyan = "px-6 py-2 border border-cyan-500 text-cyan-400 font-mono text-xs uppercase tracking-widest hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all inline-block text-center";
  const neonBtnPink = "px-6 py-2 border border-fuchsia-500 text-fuchsia-400 font-mono text-xs uppercase tracking-widest hover:bg-fuchsia-500 hover:text-black hover:shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all inline-block text-center";

  return (
    <div className="min-h-screen bg-neutral-950 text-cyan-400 font-mono p-6 md:p-12 lg:p-20 relative selection:bg-fuchsia-500 selection:text-black overflow-hidden">
      {/* CRT Scanline overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-30 opacity-40" />
      {/* Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.04)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      {/* Neon glow orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-cyan-500/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-40 left-20 w-64 h-64 rounded-full bg-fuchsia-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">

        {/* Terminal Header */}
        <header className={`${cyberCard} flex flex-col md:flex-row justify-between items-start gap-8`}>
          <div className="space-y-4 flex-1">
            {/* Status bar */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="text-[10px] text-red-400 uppercase tracking-widest">SYSTEM_ONLINE //</span>
            </div>

            {/* Avatar with glitch border */}
            {personal.avatar && (
              <div className="relative w-24 h-24 shrink-0">
                <div className="absolute -inset-0.5 border-2 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.6)]" />
                <div className="absolute -inset-1 border border-fuchsia-500/50 shadow-[0_0_10px_rgba(217,70,239,0.3)]" style={{ animationName: 'ping', animationDuration: '2s', animationIterationCount: 'infinite' }} />
                <img src={personal.avatar} alt={personal.name} className="w-full h-full object-cover grayscale-[30%] contrast-110" />
                {/* Scanline on avatar */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:100%_3px]" />
              </div>
            )}

            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              {personal.name}
            </h1>
            <p className="text-lg text-fuchsia-400 uppercase tracking-wider">{personal.title}</p>

            {/* Social icons in neon style */}
            <SocialIcons socials={personal.socials} variant="neon" />
          </div>

          <div className="flex flex-col gap-3 w-full md:w-auto text-xs">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className={neonBtnCyan}>
                ▶ LINK_COMMS
              </a>
            )}
            {personal.phone && (
              <a href={`tel:${personal.phone}`} className="border border-neutral-700 bg-neutral-900 px-4 py-2 text-center text-slate-400 text-[10px] hover:border-cyan-500 transition-all">
                ☎ {personal.phone}
              </a>
            )}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer"
                className="border border-green-500/60 text-green-400 font-mono text-xs uppercase tracking-widest hover:bg-green-500 hover:text-black hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all inline-block text-center px-6 py-2">
                ▶ WA_CHAT
              </a>
            )}
            {personal.location && (
              <div className="border border-neutral-800 bg-neutral-900/60 px-4 py-2 text-center text-slate-400 text-[10px]">
                LOC // {personal.location.toUpperCase()}
              </div>
            )}
          </div>
        </header>

        {/* Bio Terminal */}
        {personal.bio && (
          <section className={cyberCard}>
            <div className="border-b border-cyan-500/20 pb-2 mb-4 flex justify-between items-center text-[10px] text-cyan-600">
              <span>ROOT_BIO.EXE</span>
              <span>REV // 10.2</span>
            </div>
            <p className="text-white leading-relaxed text-sm font-light">&gt; {personal.bio}</p>
          </section>
        )}

        {/* Tech Stack & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills && skills.length > 0 && (
            <div className={`${cyberCard} md:col-span-1`}>
              <div className="border-b border-cyan-500/20 pb-2 mb-4 text-[10px] text-cyan-600">SYSTEM_CAPABILITIES</div>
              <div className="flex flex-col gap-2">
                {skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs group">
                    <span className="text-fuchsia-400 group-hover:text-cyan-400 transition-colors">&gt;</span>
                    <span className="text-white hover:text-cyan-300 transition-colors">{skill.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {experience && experience.length > 0 && (
            <div className={`${cyberCard} md:col-span-2 space-y-6`}>
              <div className="border-b border-cyan-500/20 pb-2 mb-4 text-[10px] text-cyan-600">CHRONOLOGICAL_LOGS</div>
              <div className="space-y-6">
                {experience.map((exp, i) => (
                  <div key={i} className="border-l-2 border-fuchsia-500/40 pl-4 space-y-1 hover:border-cyan-500 transition-colors">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="text-white font-bold">{exp.role.toUpperCase()}</h3>
                      <span className="text-[10px] text-fuchsia-400 shrink-0">{exp.duration}</span>
                    </div>
                    <h4 className="text-cyan-300 text-xs">{exp.company.toUpperCase()}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Active Operations (Projects) */}
        {projects && projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xs uppercase tracking-widest text-fuchsia-400 pl-2">ACTIVE_OPERATIONS //</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {projects.map((proj, i) => (
                <div key={i} className={`${cyberCard} flex flex-col justify-between space-y-5`}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-white font-bold uppercase">{proj.title}</h3>
                      <span className="text-[10px] text-cyan-500">ID:0{i + 1}</span>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">{proj.description}</p>
                    {proj.tech && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.tech.map((t, idx) => (
                          <span key={idx} className="text-[9px] border border-cyan-500/30 px-1.5 py-0.5 text-cyan-300">{t.toUpperCase()}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className={neonBtnPink}>LINK_RESOURCES</a>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Custom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <div className={cyberCard}>
              <div className="border-b border-cyan-500/20 pb-2 mb-4 text-[10px] text-cyan-600">TRAINING_LOGS</div>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <div>
                      <h3 className="text-white font-bold">{edu.degree.toUpperCase()}</h3>
                      <p className="text-slate-500 text-[10px]">{edu.school.toUpperCase()}</p>
                    </div>
                    <span className="text-cyan-300">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div className={cyberCard}>
              <div className="border-b border-cyan-500/20 pb-2 mb-4 text-[10px] text-cyan-600">{customSections[0].title.toUpperCase()}</div>
              <div className="space-y-4">
                {customSections[0].items.map((item, i) => (
                  <div key={i} className="space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <h3 className="text-white font-bold">{item.name.toUpperCase()}</h3>
                      {item.date && <span className="text-fuchsia-400">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-slate-500 text-[10px]">{item.issuer.toUpperCase()}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-center space-y-4 relative z-10 border-t border-neutral-900 pt-8">
        <SocialIcons socials={personal.socials} variant="neon" className="justify-center" />
        <div className="text-[9px] text-neutral-600 uppercase">
          © {new Date().getFullYear()} {personal.name} // ENCRYPTED_SYS_FOLIOFORGE
        </div>
      </footer>

      <WhatsAppButton whatsapp={personal.whatsapp} variant="neon" />
    </div>
  );
}
