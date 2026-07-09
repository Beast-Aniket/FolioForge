'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function ClaymorphicTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  // Clay style constants
  const clayCardBlue = "bg-sky-100 border-4 border-slate-900 shadow-[10px_10px_0px_0px_rgba(15,23,42,1),inset_4px_4px_8px_rgba(255,255,255,0.6),inset_-4px_-4px_8px_rgba(0,0,0,0.06)] rounded-3xl";
  const clayCardYellow = "bg-amber-100 border-4 border-slate-900 shadow-[10px_10px_0px_0px_rgba(15,23,42,1),inset_4px_4px_8px_rgba(255,255,255,0.6),inset_-4px_-4px_8px_rgba(0,0,0,0.06)] rounded-3xl";
  const clayCardPink = "bg-rose-100 border-4 border-slate-900 shadow-[10px_10px_0px_0px_rgba(15,23,42,1),inset_4px_4px_8px_rgba(255,255,255,0.6),inset_-4px_-4px_8px_rgba(0,0,0,0.06)] rounded-3xl";
  const clayCardPurple = "bg-purple-100 border-4 border-slate-900 shadow-[10px_10px_0px_0px_rgba(15,23,42,1),inset_4px_4px_8px_rgba(255,255,255,0.6),inset_-4px_-4px_8px_rgba(0,0,0,0.06)] rounded-3xl";
  
  const clayBadge = "px-3 py-1.5 bg-white border-2 border-slate-900 rounded-full font-bold text-xs text-slate-800 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 transition-transform cursor-default";
  const clayButton = "px-6 py-3 bg-indigo-300 hover:bg-indigo-400 border-4 border-slate-900 text-slate-900 font-extrabold rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all inline-block text-center";

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 font-sans p-6 md:p-12 lg:p-20 selection:bg-rose-455 selection:text-white">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header Hero */}
        <header className={`${clayCardBlue} p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8`}>
          <div className="space-y-4 text-center md:text-left">
            {personal.avatar && (
              <div className="relative w-28 h-28 mx-auto md:mx-0">
                {/* Clay-style avatar frame */}
                <div className="absolute -inset-2 bg-rose-200 border-4 border-slate-900 rounded-full shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]" />
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="relative w-full h-full rounded-full object-cover border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
                />
                {/* Clay emoji sticker */}
                <div className="absolute -bottom-2 -right-2 text-lg">✨</div>
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900">{personal.name}</h1>
            <p className="text-lg md:text-xl font-extrabold text-indigo-650">{personal.title}</p>
            <SocialIcons socials={personal.socials} variant="clay" className="justify-center md:justify-start" />
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto font-bold">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className={clayButton}>
                {personal.email}
              </a>
            )}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer"
                className="px-6 py-3 bg-green-200 hover:bg-green-300 border-4 border-slate-900 text-slate-900 font-extrabold rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all text-center">
                💬 WhatsApp Chat
              </a>
            )}
            {personal.location && (
              <div className="px-4 py-2 border-2 border-slate-900 rounded-xl bg-white text-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-sm">
                📍 {personal.location}
              </div>
            )}
          </div>
        </header>

        {/* Bio Card */}
        {personal.bio && (
          <section className={`${clayCardYellow} p-8 md:p-10 space-y-4`}>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 font-mono">/ ABOUT ME /</h2>
            <p className="text-slate-805 leading-relaxed text-lg font-semibold">{personal.bio}</p>
          </section>
        )}

        {/* Skills & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div className={`${clayCardPink} p-6 space-y-6 md:col-span-1`}>
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 font-mono">/ SKILLS /</h2>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span key={index} className={clayBadge}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <div className={`${clayCardPurple} p-8 space-y-8 md:col-span-2`}>
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 font-mono">/ EXPERIENCE /</h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="bg-white border-2 border-slate-900 p-6 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-2">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <h3 className="font-extrabold text-slate-900 text-lg">{exp.role}</h3>
                      <span className="text-xs font-bold font-mono bg-slate-100 border border-slate-900 px-3 py-1 rounded-full">{exp.duration}</span>
                    </div>
                    <h4 className="text-indigo-600 font-bold text-sm">{exp.company}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 font-mono pl-2">/ SELECTED PROJECTS /</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {projects.map((proj, index) => (
                <div key={index} className={`${clayCardBlue} p-6 flex flex-col justify-between space-y-6`}>
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-slate-900">{proj.title}</h3>
                    <p className="text-slate-700 text-sm leading-relaxed">{proj.description}</p>
                    {proj.tech && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {proj.tech.map((t, idx) => (
                          <span key={idx} className="text-xs font-bold text-indigo-500 font-mono">#{t}</span>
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
                        className={clayButton}
                      >
                        Launch project
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Custom Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          {education && education.length > 0 && (
            <div className={`${clayCardYellow} p-8 space-y-6`}>
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 font-mono">/ EDUCATION /</h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="bg-white border-2 border-slate-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex justify-between items-center">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm">{edu.degree}</h3>
                      <p className="text-slate-500 text-xs">{edu.school}</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-indigo-500">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections */}
          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div className={`${clayCardPink} p-8 space-y-6`}>
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 font-mono">/ {customSections[0].title.toUpperCase()} /</h2>
              <div className="space-y-4">
                {customSections[0].items.map((item, index) => (
                  <div key={index} className="bg-white border-2 border-slate-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-1">
                    <div className="flex justify-between items-center">
                      <h3 className="font-extrabold text-slate-900 text-sm">{item.name}</h3>
                      {item.date && <span className="text-xs font-mono text-indigo-550 font-bold">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-slate-500 text-xs">{item.issuer}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-center space-y-4">
        <SocialIcons socials={personal.socials} variant="clay" className="justify-center" />
        <div className="text-xs font-bold text-slate-450">
          &copy; {new Date().getFullYear()} {personal.name} // BUILT ON FOLIOFORGE
        </div>
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="clay" />
    </div>
  );
}
