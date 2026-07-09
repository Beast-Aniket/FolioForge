'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function BentoTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  const bentoCard = "bg-zinc-900 border border-zinc-800 hover:border-indigo-500/40 p-4 md:p-6 lg:p-8 rounded-2xl md:rounded-3xl transition-all duration-300 hover:shadow-[0_10px_30px_rgba(99,102,241,0.05)] hover:-translate-y-0.5 flex flex-col justify-between";

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans px-4 sm:px-6 md:px-8 lg:px-12 py-8 md:py-12 lg:py-20 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-6xl mx-auto space-y-4 md:space-y-6">
        {/* Bento Grid Layer 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Box 1: Main Profile Card (2 cols on large screen) */}
          <div className={`${bentoCard} md:col-span-2 bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950/20`}>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 md:gap-6">
              <div className="space-y-3 md:space-y-4 flex-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 inline-block">
                  Profile Node
                </span>
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">{personal.name}</h1>
                  <p className="text-base md:text-lg font-medium text-slate-400 mt-1">{personal.title}</p>
                </div>
                {personal.bio && <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light line-clamp-3">{personal.bio}</p>}
              </div>
              {personal.avatar && (
                <div className="relative shrink-0">
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-20 sm:w-24 md:w-28 lg:w-32 h-20 sm:h-24 md:h-28 lg:h-32 rounded-xl md:rounded-2xl object-cover border border-zinc-700 shadow-xl"
                  />
                  <div className="absolute -bottom-2 -right-2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-emerald-500 border-2 border-black shadow" />
                </div>
              )}
            </div>

            {/* Core Info */}
            <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-zinc-800 flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 text-xs font-mono text-zinc-550">
              {personal.email && (
                <a href={`mailto:${personal.email}`} className="hover:text-indigo-400 transition-colors truncate">
                  📧 {personal.email}
                </a>
              )}
              {personal.phone && (
                <span className="truncate">📞 {personal.phone}</span>
              )}
              {personal.location && (
                <span className="truncate">📍 {personal.location}</span>
              )}
              {personal.whatsapp && (
                <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="hover:text-green-400 transition-colors">
                  💬 WhatsApp
                </a>
              )}
            </div>
            <SocialIcons socials={personal.socials} variant="dark" className="mt-4" />
          </div>

          {/* Box 2: Skills Card (1 col) */}
          <div className={`${bentoCard}`}>
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 inline-block">
                Skills Stack
              </span>
              <div className="flex flex-wrap gap-2 pt-2">
                {skills.slice(0, 8).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2.5 py-1 bg-zinc-800 border border-zinc-700 hover:border-zinc-500 text-xs text-zinc-300 font-medium rounded-lg transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              {skills.length > 8 && (
                <div className="text-[10px] text-zinc-600 font-mono">+{skills.length - 8} more skills</div>
              )}
            </div>
            <div className="text-[10px] text-zinc-500 font-mono mt-4">
              CAPABILITIES: {skills.length} IDENTIFIED
            </div>
          </div>
        </div>

        {/* Bento Grid Layer 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Box 3: Experience (2 cols) */}
          {experience && experience.length > 0 && (
            <div className={`${bentoCard} md:col-span-2`}>
              <div className="space-y-4 md:space-y-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 inline-block">
                  Work Timeline
                </span>
                <div className="space-y-4 md:space-y-6 pt-2">
                  {experience.slice(0, 3).map((exp, index) => (
                    <div key={index} className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-zinc-850 pb-4 last:border-0 last:pb-0">
                      <div className="space-y-1 flex-1">
                        <h3 className="font-bold text-white text-sm md:text-base">{exp.role}</h3>
                        <h4 className="text-indigo-400 text-xs font-semibold">{exp.company}</h4>
                        <p className="text-zinc-400 text-xs font-light leading-relaxed line-clamp-2">{exp.description}</p>
                      </div>
                      <span className="text-[10px] font-mono bg-zinc-800 border border-zinc-700 px-2 py-0.5 rounded text-zinc-400 whitespace-nowrap">
                        {exp.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Box 4: Connect widget (1 col) */}
          <div className={`${bentoCard} bg-gradient-to-br from-indigo-950/20 to-black`}>
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20 inline-block">
                Connect Comms
              </span>
              <div className="space-y-2 md:space-y-3 pt-2">
                {personal.socials?.github && (
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 md:p-3 bg-zinc-800/40 border border-zinc-800 hover:border-zinc-700 rounded-lg md:rounded-xl text-xs font-mono text-zinc-300 hover:text-white transition-all"
                  >
                    <span className="truncate">GITHUB // NODE</span>
                    <span className="ml-2">→</span>
                  </a>
                )}
                {personal.socials?.linkedin && (
                  <a
                    href={personal.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 md:p-3 bg-zinc-800/40 border border-zinc-800 hover:border-zinc-700 rounded-lg md:rounded-xl text-xs font-mono text-zinc-300 hover:text-white transition-all"
                  >
                    <span className="truncate">LINKEDIN // HUB</span>
                    <span className="ml-2">→</span>
                  </a>
                )}
                {personal.socials?.twitter && (
                  <a
                    href={personal.socials.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 md:p-3 bg-zinc-800/40 border border-zinc-800 hover:border-zinc-700 rounded-lg md:rounded-xl text-xs font-mono text-zinc-300 hover:text-white transition-all"
                  >
                    <span className="truncate">TWITTER // feed</span>
                    <span className="ml-2">→</span>
                  </a>
                )}
              </div>
            </div>
            {personal.email && (
              <a
                href={`mailto:${personal.email}`}
                className="mt-4 md:mt-6 w-full py-2 md:py-3 bg-indigo-500 hover:bg-indigo-600 font-bold text-xs md:text-sm text-center text-white rounded-lg md:rounded-xl shadow-[0_4px_12px_rgba(99,102,241,0.2)] transition-all block"
              >
                Inquire Project
              </a>
            )}
          </div>
        </div>

        {/* Bento Grid Layer 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Projects Card (2 cols) */}
          {projects && projects.length > 0 && (
            <div className={`${bentoCard} md:col-span-2`}>
              <div className="space-y-4 md:space-y-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 inline-block">
                  Featured Works
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 pt-2">
                  {projects.slice(0, 4).map((proj, index) => (
                    <div key={index} className="bg-zinc-950 border border-zinc-850 p-3 md:p-4 lg:p-5 rounded-lg md:rounded-2xl flex flex-col justify-between hover:border-zinc-700 transition-colors">
                      <div className="space-y-2">
                        <h3 className="font-bold text-white text-sm md:text-base">{proj.title}</h3>
                        <p className="text-zinc-450 text-xs leading-relaxed line-clamp-2">{proj.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-3">
                        {proj.tech && (
                          <div className="flex gap-1">
                            {proj.tech.slice(0, 2).map((t, idx) => (
                              <span key={idx} className="text-[9px] font-mono text-zinc-550">
                                #{t.toLowerCase()}
                              </span>
                            ))}
                          </div>
                        )}
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 hover:text-indigo-300 font-bold font-mono">
                            VIEW
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Education & Custom Section (1 col) */}
          <div className={`${bentoCard}`}>
            <div className="space-y-4 md:space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-widest text-fuchsia-400 bg-fuchsia-500/10 px-3 py-1 rounded-full border border-fuchsia-500/20 inline-block">
                Education & Extra
              </span>
              <div className="space-y-3 md:space-y-4 pt-2">
                {education.slice(0, 2).map((edu, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h4 className="font-bold text-white text-xs md:text-sm">{edu.degree}</h4>
                      <span className="text-[10px] font-mono text-zinc-500 whitespace-nowrap">{edu.year}</span>
                    </div>
                    <p className="text-zinc-450 text-[10px]">{edu.school}</p>
                  </div>
                ))}
                {customSections && customSections.length > 0 && customSections[0]?.items.slice(0, 1).map((item, index) => (
                  <div key={index} className="border-t border-zinc-850 pt-3 space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h4 className="font-bold text-indigo-400 text-xs md:text-sm">{item.name}</h4>
                      {item.date && <span className="text-[10px] font-mono text-zinc-500 whitespace-nowrap">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-zinc-450 text-[10px]">{item.issuer}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 md:mt-16 text-center text-[10px] text-zinc-650 font-mono py-6 md:py-8 border-t border-zinc-900">
        &copy; {new Date().getFullYear()} {personal.name} // DESIGNED IN BENTO STRUCTURE // FOLIOFORGE
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="dark" />
    </div>
  );
}
