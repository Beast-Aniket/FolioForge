'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

// Dynamically import the ThreeCanvas without SSR to prevent server execution issues
const ThreeCanvas = dynamic(() => import('../../ThreeCanvas'), { ssr: false });

interface TemplateProps {
  data: PortfolioDetails;
}

export default function ThreeDTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  // Custom mouse move tilt effect inside cards
  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(800px) rotateY(${x * 0.05}deg) rotateX(${-y * 0.05}deg) translateY(-5px)`;
  };

  const handleReset = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)`;
  };

  const threeCard = "bg-slate-900/60 backdrop-blur-md border border-indigo-500/20 shadow-[0_4px_30px_rgba(99,102,241,0.05)] rounded-2xl p-6 md:p-8 transition-all duration-300 ease-out transform";

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-x-hidden selection:bg-pink-500 selection:text-white p-6 md:p-12 lg:p-20 flex flex-col justify-between">
      {/* Dynamic 3D WebGL Canvas Backdrop */}
      <ThreeCanvas />

      <div className="max-w-4xl mx-auto space-y-16 relative z-10 w-full">
        {/* Hero Section */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-8 min-h-[60vh] justify-center">
          <div className="text-center md:text-left space-y-6">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-pink-500 border border-pink-500/30 px-3 py-1 rounded-full bg-pink-500/5">
              3D Interactive Viewport
            </span>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tighter bg-gradient-to-r from-white via-indigo-100 to-pink-200 bg-clip-text text-transparent">
              {personal.name}
            </h1>
            <p className="text-xl md:text-2xl font-light text-slate-350">{personal.title}</p>
            {personal.bio && <p className="text-slate-400 text-sm max-w-xl leading-relaxed">{personal.bio}</p>}
            <SocialIcons socials={personal.socials} variant="glass" className="justify-center md:justify-start" />
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {personal.email && (
                <a href={`mailto:${personal.email}`} className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all shadow-[0_4px_20px_rgba(236,72,153,0.3)] hover:-translate-y-0.5">
                  Connect Node
                </a>
              )}
              {personal.whatsapp && (
                <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="px-6 py-3 bg-green-500/20 border border-green-500/50 text-green-300 font-bold rounded-xl hover:bg-green-500/30 transition-all hover:-translate-y-0.5">
                  WhatsApp
                </a>
              )}
            </div>
          </div>
          {personal.avatar && (
            <div className="relative group shrink-0 shadow-2xl">
              {/* 3D perspective ring layers */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-pink-500/10 to-transparent blur-xl group-hover:opacity-70 transition-opacity duration-500" />
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
              <img
                src={personal.avatar}
                alt={personal.name}
                className="relative w-48 h-48 md:w-60 md:h-60 rounded-2xl object-cover border border-white/10 shadow-2xl"
              />
              {/* Floating 3D badge */}
              <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-xl px-3 py-1 text-[10px] font-mono font-bold text-white shadow-lg border border-white/10">
                3D // INTERACTIVE
              </div>
            </div>
          )}
        </header>

        {/* Skills & Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div 
              className={`${threeCard} md:col-span-1 cursor-default`}
              onMouseMove={handleTilt}
              onMouseLeave={handleReset}
            >
              <h2 className="text-xs uppercase font-mono tracking-widest text-pink-500 font-bold mb-6">Skills Stack</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-pink-500/40 text-slate-300 text-xs font-mono transition-colors rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <div 
              className={`${threeCard} md:col-span-2`}
              onMouseMove={handleTilt}
              onMouseLeave={handleReset}
            >
              <h2 className="text-xs uppercase font-mono tracking-widest text-pink-500 font-bold mb-6">Log Timeline</h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-indigo-500/40 pl-4 space-y-1 py-1 hover:border-pink-500 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                      <h3 className="font-bold text-slate-100">{exp.role}</h3>
                      <span className="text-[10px] font-mono text-pink-400">{exp.duration}</span>
                    </div>
                    <h4 className="text-indigo-350 text-xs font-semibold">{exp.company}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xs uppercase font-mono tracking-widest text-indigo-400 font-bold pl-2">Creative Projections</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.map((proj, index) => (
                <div 
                  key={index} 
                  className={`${threeCard} flex flex-col justify-between space-y-6`}
                  onMouseMove={handleTilt}
                  onMouseLeave={handleReset}
                >
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white tracking-tight">{proj.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{proj.description}</p>
                    {proj.tech && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {proj.tech.map((t, idx) => (
                          <span key={idx} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-450 px-2 py-0.5 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    {proj.link && (
                      <a 
                        href={proj.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="inline-block text-xs font-mono font-bold text-pink-400 hover:text-pink-300"
                      >
                        RUN_INITIALIZE &rarr;
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Custom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <div 
              className={threeCard}
              onMouseMove={handleTilt}
              onMouseLeave={handleReset}
            >
              <h2 className="text-xs uppercase font-mono tracking-widest text-pink-500 font-bold mb-6">Education Nodes</h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="flex justify-between items-center text-xs">
                    <div>
                      <h3 className="font-bold text-white">{edu.degree}</h3>
                      <p className="text-slate-400 text-[10px]">{edu.school}</p>
                    </div>
                    <span className="text-pink-400 font-mono">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div 
              className={threeCard}
              onMouseMove={handleTilt}
              onMouseLeave={handleReset}
            >
              <h2 className="text-xs uppercase font-mono tracking-widest text-pink-500 font-bold mb-6">{customSections[0].title}</h2>
              <div className="space-y-4">
                {customSections[0].items.map((item, index) => (
                  <div key={index} className="space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-white">{item.name}</h3>
                      {item.date && <span className="text-pink-400 font-mono">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-slate-400 text-[10px]">{item.issuer}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 font-mono gap-4 relative z-10 w-full">
        <div>
          &copy; {new Date().getFullYear()} {personal.name} // POWERED BY THREE.JS
        </div>
        <SocialIcons socials={personal.socials} variant="glass" />
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="glass" />
    </div>
  );
}
