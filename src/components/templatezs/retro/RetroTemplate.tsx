'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function RetroTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono p-6 md:p-12 relative selection:bg-green-500 selection:text-black">
      {/* Scanline CRT overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] pointer-events-none z-30"></div>
      
      <div className="max-w-4xl mx-auto space-y-12 relative z-10 border border-green-900 bg-black/80 p-8 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.15)]">
        
        {/* Terminal Header */}
        <header className="border-b border-green-900 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            {/* Avatar with terminal border */}
            {personal.avatar && (
              <div className="relative w-20 h-20 mb-4 inline-block">
                <div className="absolute -inset-1 border-2 border-green-600 shadow-[0_0_15px_rgba(34,197,94,0.4)]" />
                <img src={personal.avatar} alt={personal.name} className="w-full h-full object-cover grayscale brightness-75 contrast-125" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.07)_1px,transparent_1px)] bg-[size:100%_3px]" />
              </div>
            )}
            <div className="text-[10px] text-green-800 uppercase tracking-widest mb-2">&gt;&gt; SYSTEM LOGGED IN AS {personal.name.toUpperCase().replace(/\s+/g, '_')}</div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">{personal.name}</h1>
            <p className="text-md text-green-400 mt-1">&gt; {personal.title}</p>
          </div>
          <div className="text-xs text-left md:text-right space-y-1 text-green-400">
            {personal.email && <div>COMMS // <a href={`mailto:${personal.email}`} className="hover:underline">{personal.email}</a></div>}
            {personal.phone && <div>TEL // {personal.phone}</div>}
            {personal.whatsapp && <div>WA // <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="hover:underline text-green-300">wa.me chat</a></div>}
            {personal.location && <div>LOC // {personal.location.toUpperCase()}</div>}
            <SocialIcons socials={personal.socials} variant="neon" className="mt-2 justify-end" />
          </div>
        </header>

        {/* Biography */}
        {personal.bio && (
          <section className="space-y-3">
            <span className="text-green-800 text-[10px]">&gt; cat bio.txt</span>
            <p className="leading-relaxed text-sm text-green-300 font-light pl-4 border-l border-green-900">
              {personal.bio}
            </p>
          </section>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <section className="space-y-3">
            <span className="text-green-800 text-[10px]">&gt; ls skills/</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pl-4">
              {skills.map((skill, index) => (
                <span key={index} className="text-sm">
                  [x] {skill.toUpperCase()}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <section className="space-y-6">
            <span className="text-green-800 text-[10px]">&gt; cat experience_log.db</span>
            <div className="space-y-8 pl-4 border-l border-green-900">
              {experience.map((exp, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <h3 className="font-bold text-white text-base">*{exp.role.toUpperCase()}</h3>
                    <span className="text-xs text-green-400">({exp.duration})</span>
                  </div>
                  <h4 className="text-green-450 text-xs">// {exp.company.toUpperCase()}</h4>
                  <p className="text-green-300 text-xs leading-relaxed max-w-2xl">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-6">
            <span className="text-green-800 text-[10px]">&gt; ./run_projects.sh</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pl-4">
              {projects.map((proj, index) => (
                <div key={index} className="border border-green-900 p-5 bg-black hover:border-green-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.1)] transition-all flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-white text-sm">PROJ::{proj.title.toUpperCase().replace(/\s+/g, '_')}</h3>
                    </div>
                    <p className="text-green-350 text-xs leading-relaxed">{proj.description}</p>
                  </div>
                  <div className="pt-4 space-y-2">
                    {proj.tech && (
                      <div className="text-[10px] text-green-500 font-mono">
                        TAGS: {proj.tech.map(t => `#${t.toUpperCase()}`).join(', ')}
                      </div>
                    )}
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-green-400 hover:text-white underline">
                        LAUNCH_DEPLOY &rarr;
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
          <section className="space-y-4">
            <span className="text-green-800 text-[10px]">&gt; cat education_path.json</span>
            <div className="space-y-4 pl-4 border-l border-green-900">
              {education.map((edu, index) => (
                <div key={index} className="flex justify-between items-center text-xs">
                  <div>
                    <h3 className="font-bold text-white">DEGREE: {edu.degree.toUpperCase()}</h3>
                    <p className="text-green-400">SCHOOL: {edu.school.toUpperCase()}</p>
                  </div>
                  <span className="text-green-400 font-bold">[{edu.year}]</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Sections */}
        {customSections && customSections.length > 0 && customSections.map((section, sIndex) => (
          section.items && section.items.length > 0 && (
            <section key={sIndex} className="space-y-4">
              <span className="text-green-800 text-[10px]">&gt; cat {section.title.toLowerCase().replace(/\s+/g, '_')}.log</span>
              <div className="space-y-4 pl-4 border-l border-green-900">
                {section.items.map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <h3 className="font-bold text-white">ITEM: {item.name.toUpperCase()}</h3>
                      {item.date && <span className="text-green-400">[{item.date}]</span>}
                    </div>
                    {item.issuer && <p className="text-green-400 text-xs">ISSUER: {item.issuer.toUpperCase()}</p>}
                    {item.description && <p className="text-green-300 text-xs leading-relaxed">{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-[10px] text-green-700 max-w-4xl mx-auto border-t border-green-900/40 pt-8 relative z-10">
        <div>&copy; {new Date().getFullYear()} {personal.name.toUpperCase().replace(/\s+/g, '_')} // SECURE LOG TERMINATED</div>
        <div className="flex justify-center gap-6 text-green-400 mt-4">
          {personal.socials?.github && <a href={personal.socials.github} className="hover:text-white">GITHUB_NODE</a>}
          {personal.socials?.linkedin && <a href={personal.socials.linkedin} className="hover:text-white">LINKEDIN_HUB</a>}
          {personal.socials?.twitter && <a href={personal.socials.twitter} className="hover:text-white">TWITTER_FEED</a>}
        </div>
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="neon" />
    </div>
  );
}
