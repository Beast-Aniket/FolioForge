'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function AestheticTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-250 selection:bg-stone-200 selection:text-stone-900 px-6 py-12 md:py-24 font-sans leading-relaxed">
      <div className="max-w-4xl mx-auto space-y-24">
        
        {/* Luxury Elegant Header */}
        <header className="border-b border-stone-850 pb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-4">
            {personal.avatar && (
              <div className="relative w-24 h-24 mb-4">
                {/* Elegant oval frame with thin gold border */}
                <div className="absolute -inset-1 rounded-full border border-stone-700" />
                <div className="absolute -inset-2.5 rounded-full border border-stone-800" />
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700 border border-stone-700 shadow-xl"
                />
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-serif font-light text-stone-100 tracking-wide">
              {personal.name}
            </h1>
            <p className="text-stone-400 font-serif italic text-lg">{personal.title}</p>
            <SocialIcons socials={personal.socials} variant="dark" className="mt-2" />
          </div>
          <div className="flex flex-col gap-2 font-mono text-[11px] text-stone-500 text-left md:text-right">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="text-stone-300 hover:text-stone-100 underline decoration-stone-700 underline-offset-4 transition-colors">
                {personal.email}
              </a>
            )}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="text-stone-300 hover:text-stone-100 underline decoration-stone-700 underline-offset-4 transition-colors">
                WhatsApp
              </a>
            )}
            {personal.location && <span>{personal.location.toUpperCase()}</span>}
          </div>
        </header>

        {/* Bio */}
        {personal.bio && (
          <section className="space-y-6">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-stone-500 font-bold block">// INTRO</span>
            <p className="text-xl md:text-2xl font-serif text-stone-300 leading-relaxed font-light italic">
              &ldquo;{personal.bio}&rdquo;
            </p>
          </section>
        )}

        {/* Competencies */}
        {skills && skills.length > 0 && (
          <section className="space-y-6 border-t border-stone-850 pt-12">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-stone-500 font-bold block">// COMPETENCIES</span>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-stone-400 font-serif text-lg">
              {skills.map((skill, index) => (
                <span key={index} className="hover:text-stone-100 cursor-default transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Timeline */}
        {experience && experience.length > 0 && (
          <section className="space-y-12 border-t border-stone-850 pt-12">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-stone-500 font-bold block">// CHRONOLOGY</span>
            <div className="space-y-12">
              {experience.map((exp, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 group">
                  <div className="md:col-span-1 font-mono text-stone-500 text-sm">
                    {exp.duration}
                  </div>
                  <div className="md:col-span-3 space-y-2">
                    <h3 className="text-xl font-serif text-stone-150 group-hover:text-stone-100 transition-colors font-medium">
                      {exp.role}
                    </h3>
                    <h4 className="text-stone-450 italic text-sm">{exp.company}</h4>
                    <p className="text-stone-400 text-sm font-light leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="space-y-12 border-t border-stone-850 pt-12">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-stone-500 font-bold block">// WORKS</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((proj, index) => (
                <div key={index} className="border border-stone-900 hover:border-stone-800 bg-stone-950 p-8 space-y-6 flex flex-col justify-between transition-all duration-350">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-serif font-light text-stone-100">{proj.title}</h3>
                    <p className="text-stone-400 text-sm leading-relaxed font-light">{proj.description}</p>
                    {proj.tech && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {proj.tech.map((t, idx) => (
                          <span key={idx} className="text-[10px] font-mono text-stone-500">#{t.toLowerCase()}</span>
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
                        className="font-mono text-xs text-stone-300 hover:text-stone-100 border-b border-stone-800 hover:border-stone-100 pb-1 transition-colors"
                      >
                        VIEW WORK
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Custom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-stone-850 pt-12">
          {/* Education */}
          {education && education.length > 0 && (
            <div className="space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-stone-500 font-bold block">// ACADEMIC</span>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif text-stone-100 text-lg font-medium">{edu.degree}</h3>
                      <span className="font-mono text-[10px] text-stone-500">{edu.year}</span>
                    </div>
                    <p className="text-stone-405 italic text-sm">{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Section */}
          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div className="space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-stone-500 font-bold block uppercase">// {customSections[0].title}</span>
              <div className="space-y-6">
                {customSections[0].items.map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif text-stone-100 text-lg font-medium">{item.name}</h3>
                      {item.date && <span className="font-mono text-[10px] text-stone-500">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-stone-455 text-sm italic">{item.issuer}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto border-t border-stone-900 mt-24 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-stone-600 font-mono gap-4">
        <div>
          &copy; {new Date().getFullYear()} {personal.name} // EST. FOLIOFORGE
        </div>
        <SocialIcons socials={personal.socials} variant="dark" />
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="dark" />
    </div>
  );
}
