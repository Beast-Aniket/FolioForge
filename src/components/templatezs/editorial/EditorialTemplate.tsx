'use client';
import React from 'react';
import { PortfolioDetails } from '../templates';
import { SocialIcons, WhatsAppButton } from '../shared/SocialBar';

interface TemplateProps {
  data: PortfolioDetails;
}

export default function EditorialTemplate({ data }: TemplateProps) {
  const { personal, skills, experience, projects, education, customSections } = data;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-12 md:py-24 font-sans selection:bg-amber-100 selection:text-neutral-950">
      <div className="max-w-5xl mx-auto space-y-20">
        
        {/* Editorial Frontpage Header */}
        <header className="border-b-4 border-neutral-100 pb-10 space-y-8">
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-400">
            <span>VOLUME XI // NO. 04</span>
            <span>PUBLISHED AT {personal.location ? personal.location.toUpperCase() : 'WORLDWIDE'}</span>
            <span>EST. {new Date().getFullYear()}</span>
          </div>

          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-8xl font-serif font-black tracking-tight leading-none text-white uppercase">
              {personal.name}
            </h1>
            <p className="text-xl md:text-3xl font-serif italic text-neutral-300 border-t border-b border-neutral-800 py-3">
              {personal.title}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-neutral-400">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="hover:text-white underline decoration-neutral-700 underline-offset-4">
                {personal.email}
              </a>
            )}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.whatsapp && (
              <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="hover:text-white underline decoration-neutral-700 underline-offset-4">
                WhatsApp
              </a>
            )}
            <SocialIcons socials={personal.socials} variant="dark" />
          </div>
        </header>

        {/* Lead Story: Bio */}
        {personal.bio && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1 border-r border-neutral-800 pr-8">
              <h2 className="text-xl font-serif font-bold text-neutral-400 italic">The Lead Story</h2>
              <p className="text-xs font-mono text-neutral-500 mt-1 uppercase tracking-widest">ABOUT THE DESIGNER</p>
              {personal.avatar && (
                <img 
                  src={personal.avatar} 
                  alt={personal.name} 
                  className="w-full h-48 object-cover mt-6 rounded grayscale hover:grayscale-0 transition-all duration-500 border border-neutral-800"
                />
              )}
            </div>
            <div className="md:col-span-2 text-2xl font-serif text-neutral-200 leading-relaxed font-light first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-white">
              {personal.bio}
            </div>
          </section>
        )}

        {/* Tech Stack Index */}
        {skills && skills.length > 0 && (
          <section className="border-t border-neutral-850 pt-12 space-y-6">
            <h2 className="text-xs font-mono tracking-widest text-neutral-500 uppercase">Index of Capabilities</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg font-serif italic text-neutral-350">
              {skills.map((skill, index) => (
                <span key={index} className="hover:text-white cursor-default transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Timeline Columns */}
        {experience && experience.length > 0 && (
          <section className="border-t border-neutral-850 pt-12 space-y-8">
            <h2 className="text-xs font-mono tracking-widest text-neutral-500 uppercase">Chronology of Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {experience.map((exp, index) => (
                <div key={index} className="space-y-3 group border-b border-neutral-900 pb-6 last:border-0">
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-neutral-300 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-[10px] font-mono text-neutral-500 whitespace-nowrap">{exp.duration}</span>
                  </div>
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest">{exp.company}</h4>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Selected Works Grid */}
        {projects && projects.length > 0 && (
          <section className="border-t border-neutral-850 pt-12 space-y-8">
            <h2 className="text-xs font-mono tracking-widest text-neutral-500 uppercase">Featured Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {projects.map((proj, index) => (
                <div key={index} className="border border-neutral-900 p-6 flex flex-col justify-between hover:border-neutral-700 bg-neutral-950 transition-colors">
                  <div className="space-y-4">
                    <h3 className="text-lg font-serif text-white font-bold">{proj.title}</h3>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed line-clamp-4">{proj.description}</p>
                  </div>
                  <div className="pt-6 border-t border-neutral-900 mt-6 flex justify-between items-center">
                    {proj.tech && (
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">#{proj.tech[0]}</span>
                    )}
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs font-mono text-neutral-300 hover:text-white underline">
                        View Project
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Custom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-neutral-850 pt-12">
          {education && education.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-xs font-mono tracking-widest text-neutral-500 uppercase">Academic Credentials</h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif text-white font-bold text-lg">{edu.degree}</h3>
                      <span className="font-mono text-[10px] text-neutral-500">{edu.year}</span>
                    </div>
                    <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {customSections && customSections.length > 0 && customSections[0]?.items && (
            <div className="space-y-6">
              <h2 className="text-xs font-mono tracking-widest text-neutral-500 uppercase">{customSections[0].title}</h2>
              <div className="space-y-6">
                {customSections[0].items.map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-serif text-white font-bold text-lg">{item.name}</h3>
                      {item.date && <span className="font-mono text-[10px] text-neutral-500">{item.date}</span>}
                    </div>
                    {item.issuer && <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">{item.issuer}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto border-t-4 border-neutral-100 mt-24 pt-8 flex justify-between items-center text-[10px] text-neutral-500 font-mono">
        <div>
          &copy; {new Date().getFullYear()} {personal.name.toUpperCase()} // BUILT VIA FOLIOFORGE
        </div>
        <SocialIcons socials={personal.socials} variant="dark" />
      </footer>
      <WhatsAppButton whatsapp={personal.whatsapp} variant="dark" />
    </div>
  );
}
