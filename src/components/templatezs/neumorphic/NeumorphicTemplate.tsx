'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function NeumorphicTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  // Custom neumorphic classes (flat soft gray palette)
  const neuFlat = "bg-[#e0e0e0] shadow-[8px_8px_16px_#c8c8c8,-8px_-8px_16px_#f8f8f8] rounded-2xl";
  const neuInset = "bg-[#e0e0e0] shadow-[inset_4px_4px_8px_#c8c8c8,inset_-4px_-4px_8px_#f8f8f8] rounded-xl";
  const neuButton = "bg-[#e0e0e0] shadow-[4px_4px_8px_#c8c8c8,-4px_-4px_8px_#f8f8f8] hover:shadow-[inset_2px_2px_4px_#c8c8c8,inset_-2px_-2px_4px_#f8f8f8] transition-all duration-200 rounded-xl";

  return (
    <div className="min-h-screen bg-[#e0e0e0] text-slate-800 font-sans p-6 md:p-12 lg:p-20 selection:bg-slate-700 selection:text-white">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header Hero */}
        <header className={`${neuFlat} p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8`}>
          <div className="space-y-4 text-center md:text-left">
            {personal.avatar && (
              <div className="relative w-28 h-28 mx-auto md:mx-0">
                {/* Layered neumorphic avatar rings */}
                <div className="absolute -inset-3 rounded-full shadow-[8px_8px_16px_#c8c8c8,-8px_-8px_16px_#f8f8f8] bg-[#e0e0e0]" />
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="relative w-full h-full rounded-full object-cover border-4 border-[#e0e0e0] shadow-[6px_6px_12px_#c8c8c8,-6px_-6px_12px_#f8f8f8]"
                />
                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 shadow-[2px_2px_4px_#c8c8c8,-2px_-2px_4px_#f8f8f8] border-2 border-[#e0e0e0]" />
              </div>
            )}
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-850">{personal.name}</h1>
            <p className="text-lg font-medium text-slate-500 font-mono">{personal.title}</p>
            <SocialIcons socials={personal.socials} variant="neuro" className="justify-center md:justify-start" />
          </div>
          <div className="flex flex-col gap-3 font-mono text-xs w-full md:w-auto">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className={`${neuButton} px-4 py-2 text-center text-slate-600 hover:text-slate-900`}>
                {personal.email}
              </a>
            )}
            {personal.location && (
              <div className={`${neuInset} px-4 py-2 text-center text-slate-500`}>
                📍 {personal.location}
              </div>
            )}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer"
                className={`${neuButton} px-4 py-2 text-center text-green-700 font-bold text-xs`}>
                💬 WhatsApp Chat
              </a>
            )}
          </div>
        </header>

        {/* Bio Grid */}
        {personal.bio && (
          <section className={`${neuFlat} p-8 md:p-10 space-y-4`}>
            <h2 className="text-xs uppercase font-mono tracking-widest text-slate-450 font-bold">About Me</h2>
            <p className="text-slate-700 leading-relaxed md:text-lg font-light">{personal.bio}</p>
          </section>
        )}

        {/* Skills & History */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div className={`${neuFlat} p-6 space-y-6 md:col-span-1`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-slate-450 font-bold">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className={`${neuInset} px-3 py-1.5 text-xs font-semibold text-slate-600`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <div className={`${neuFlat} p-8 space-y-8 md:col-span-2`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-slate-450 font-bold">Experience</h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className={`${neuInset} p-6 space-y-2`}>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <h3 className="font-bold text-slate-800 text-lg">{exp.role}</h3>
                      <span className="text-xs font-mono text-slate-450">{exp.duration}</span>
                    </div>
                    <h4 className="text-slate-500 text-sm font-semibold">{exp.company}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xs uppercase font-mono tracking-widest text-slate-450 font-bold pl-2">Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {projects.map((proj, index) => (
                <div key={index} className={`${neuFlat} p-6 flex flex-col justify-between space-y-4`}>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-800">{proj.title}</h3>
                    <p className="text-slate-650 text-xs leading-relaxed">{proj.description}</p>
                    {proj.tech && (
                      <div className="flex flex-wrap gap-1 pt-2">
                        {proj.tech.map((t, idx) => (
                          <span key={idx} className={`${neuInset} px-2 py-0.5 text-[10px] text-slate-500`}>#{t}</span>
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
                        className={`${neuButton} px-4 py-2 inline-block text-xs font-bold text-slate-650 hover:text-slate-900`}
                      >
                        Explore Project &rarr;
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
            <div className={`${neuFlat} p-8 space-y-6`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-slate-450 font-bold">Education</h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className={`${neuInset} p-4 flex justify-between items-center`}>
                    <div>
                      <h3 className="font-bold text-slate-805 text-sm">{edu.degree}</h3>
                      <p className="text-slate-500 text-xs">{edu.school}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-450">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections */}
          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div className={`${neuFlat} p-8 space-y-6`}>
              <h2 className="text-xs uppercase font-mono tracking-widest text-slate-450 font-bold">{customSections[0].title}</h2>
              <div className="space-y-4">
                {customSections[0].items.map((item, index) => (
                  <div key={index} className={`${neuInset} p-4 space-y-1`}>
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-slate-800 text-sm">{item.name}</h3>
                      {item.date && <span className="text-xs font-mono text-slate-450">{item.date}</span>}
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
        <SocialIcons socials={personal.socials} variant="neuro" className="justify-center" />
        <div className="text-[10px] font-mono text-slate-450">
          &copy; {new Date().getFullYear()} {personal.name} // DESIGNED WITH FOLIOFORGE
        </div>
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="neuro" />
    </div>
  );
}
