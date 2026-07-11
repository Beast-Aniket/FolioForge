'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TEMPLATES } from '@/components/templatezs/templates';
import { Zap, Sparkles, Download, Globe, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage() {
  const router = useRouter();
  const [showAllTemplates, setShowAllTemplates] = useState(false);

  const handleStart = (action?: string | React.MouseEvent) => {
    if (action && typeof action === 'string') {
      router.push(`/auth?action=${action}`);
    } else {
      router.push('/auth');
    }
  };

  const visibleTemplates = showAllTemplates ? TEMPLATES : TEMPLATES.slice(0, 3);

  const renderTemplatePreview = (id: string) => {
    switch (id) {
      case 'template-1': // Minimalist
        return (
          <div className="w-full h-44 bg-white border border-stone-200 rounded-2xl flex flex-col justify-between p-4 text-stone-900 shadow-sm relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-stone-900 flex items-center justify-center text-[10px] font-bold text-white font-serif italic">M</div>
              <span className="text-[10px] font-bold tracking-tight">ALEX MERCER</span>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-stone-900 leading-tight">Senior Product Developer</h4>
              <p className="text-[9px] text-stone-500 leading-snug">Building clean, monochromatic digital systems and layout guides.</p>
            </div>
            <div className="flex gap-1.5">
              <span className="text-[8px] font-mono border border-stone-200 px-1.5 py-0.5 rounded-sm bg-stone-50">REACT</span>
              <span className="text-[8px] font-mono border border-stone-200 px-1.5 py-0.5 rounded-sm bg-stone-50">NODE</span>
            </div>
          </div>
        );
      case 'template-2': // GSAP Scroll
        return (
          <div className="w-full h-44 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between p-4 text-white relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-indigo-500/10 to-transparent"></div>
            <div className="flex justify-between items-center z-10 font-mono text-[9px] text-indigo-400">
              <span>NODE_01</span>
              <span>SCROLL INDEX</span>
            </div>
            <div className="space-y-1 z-10">
              <h4 className="text-sm font-bold text-white tracking-tight">Alex Mercer</h4>
              <p className="text-[9px] text-slate-400 leading-normal">GSAP flow animations & interactive timeline scroll effects.</p>
            </div>
            <div className="flex justify-between items-center z-10 text-[9px]">
              <span className="text-slate-500 font-mono">01 / 05</span>
              <span className="text-indigo-400 font-mono font-bold">NEXT_SEC &rarr;</span>
            </div>
          </div>
        );
      case 'template-3': // Parallax
        return (
          <div className="w-full h-44 bg-slate-900 border border-slate-850 rounded-2xl p-4 flex justify-between items-center relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-indigo-550/10 blur-xl"></div>
            <div className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full bg-pink-500/10 blur-lg translate-y-[-50%]"></div>
            
            <div className="space-y-2.5 z-10">
              <span className="text-[8px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">PARALLAX SPACE</span>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">Alex Mercer</h4>
                <p className="text-[9px] text-slate-400">Deep spatial backdrop movements</p>
              </div>
            </div>
            <div className="w-14 h-14 rounded-full border border-indigo-500/30 flex items-center justify-center p-1 z-10 shrink-0 shadow-lg">
              <div className="w-full h-full rounded-full bg-indigo-500/20 flex items-center justify-center text-[9px] font-bold text-indigo-300 font-mono">3D</div>
            </div>
          </div>
        );
      case 'template-4': // Neumorphic
        return (
          <div className="w-full h-44 bg-[#e0e0e0] border border-[#d0d0d0] rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="flex justify-between items-center">
              <div className="w-6 h-6 bg-[#e0e0e0] shadow-[2px_2px_4px_#bebebe,-2px_-2px_4px_#ffffff] rounded-full flex items-center justify-center text-[9px] font-bold text-stone-750 font-mono">AM</div>
              <span className="text-[9px] font-bold text-stone-600 font-mono bg-[#e0e0e0] shadow-[inset_1.5px_1.5px_3px_#bebebe,inset_-1.5px_-1.5px_3px_#ffffff] px-2 py-0.5 rounded-full">ACTIVE</span>
            </div>
            <div className="bg-[#e0e0e0] shadow-[3px_3px_6px_#bebebe,-3px_-3px_6px_#ffffff] rounded-xl p-2.5 space-y-1">
              <h4 className="text-[11px] font-bold text-stone-850">Neumorphic Soft UI</h4>
              <p className="text-[8px] text-stone-600">Tactile buttons, extruded card shapes, and soft highlights.</p>
            </div>
          </div>
        );
      case 'template-5': // Claymorphism
        return (
          <div className="w-full h-44 bg-amber-50/75 border-2 border-slate-900 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="flex justify-between items-center">
              <div className="w-7 h-7 rounded-full bg-rose-200 border-2 border-slate-900 shadow-[1.5px_1.5px_0_0_#000] flex items-center justify-center text-[10px] font-black text-slate-900">AM</div>
              <div className="px-2 py-0.5 bg-indigo-200 border-2 border-slate-900 rounded-full text-[8px] font-black shadow-[1.5px_1.5px_0_0_#000] text-slate-900 uppercase">POP</div>
            </div>
            <div className="bg-purple-200 border-2 border-slate-900 rounded-xl shadow-[3px_3px_0_0_#000] p-2 space-y-1">
              <h4 className="text-[10px] font-black text-slate-900">Claymorphic Fun</h4>
              <p className="text-[8px] font-bold text-slate-700">Puffy elements, thick borders, and heavy drop shadows.</p>
            </div>
          </div>
        );
      case 'template-11': // Retro Terminal
        return (
          <div className="w-full h-44 bg-black border border-green-900/60 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.02)_1px,transparent_1px)] bg-[size:100%_6px] pointer-events-none"></div>
            <div className="text-[8px] font-mono text-green-700">&gt;&gt; STACK_READY (ALEX_MERCER)</div>
            <div className="font-mono space-y-1 pl-2 border-l border-green-900">
              <div className="text-[10px] text-green-400 font-bold">&gt; cat skills.txt</div>
              <div className="text-[8px] text-green-500">TYPESCRIPT, NEXTJS, POSTGRESQL</div>
            </div>
            <div className="text-[8px] font-mono text-green-400 animate-pulse">&gt; _</div>
          </div>
        );
      case 'template-6': // 3D Perspective
        return (
          <div className="w-full h-44 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%)]"></div>
            <div className="w-2/3 h-20 bg-indigo-900/10 border-2 border-indigo-500/40 rounded-xl rotate-x-[35deg] rotate-y-[-25deg] shadow-[0_10px_20px_rgba(99,102,241,0.2)] flex flex-col justify-center items-center gap-1 p-2 transform duration-305">
              <span className="text-[7px] font-mono text-pink-500 tracking-wider">3D INTERACTIVE</span>
              <h4 className="text-[10px] font-bold text-white leading-none">Alex Mercer</h4>
              <p className="text-[7px] text-slate-400 text-center scale-90">Hover to rotate viewport</p>
            </div>
          </div>
        );
      case 'template-7': // Glassmorphic
        return (
          <div className="w-full h-44 bg-slate-950 border border-slate-850 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="absolute top-4 left-6 w-16 h-16 rounded-full bg-pink-550/20 blur-md"></div>
            <div className="absolute bottom-4 right-6 w-16 h-16 rounded-full bg-cyan-400/20 blur-md"></div>
            
            <div className="w-full h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3 flex flex-col justify-between z-10 relative shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-mono text-pink-400">GLASSMORPHISM</span>
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
              </div>
              <div className="space-y-1">
                <h4 className="text-[11px] font-bold text-white">Alex Mercer</h4>
                <p className="text-[8px] text-slate-350">Frosted overlays, blurry backdrops, floating gradients.</p>
              </div>
            </div>
          </div>
        );
      case 'template-8': // Cyberpunk Neon
        return (
          <div className="w-full h-44 bg-neutral-950 border border-cyan-500/30 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.04)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
            <div className="flex justify-between items-center z-10 font-mono text-[8px]">
              <span className="text-cyan-400 border border-cyan-500/40 px-1.5 rounded">SYS_ONLINE</span>
              <span className="text-fuchsia-400">CYBER_STACK</span>
            </div>
            <div className="border border-fuchsia-500/40 bg-black/80 p-2 rounded-none z-10 relative space-y-1 shadow-[0_0_10px_rgba(217,70,239,0.15)] font-mono">
              <h4 className="text-[10px] font-black text-white uppercase tracking-tighter">NODE::ALEX_MERCER</h4>
              <p className="text-[7.5px] text-cyan-400 font-light uppercase">Glitch scroll lines, scans, neon glow lights.</p>
            </div>
          </div>
        );
      case 'template-9': // Aesthetic Dark Serif
        return (
          <div className="w-full h-44 bg-stone-950 border border-stone-850 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="border-b border-stone-900 pb-2 flex justify-between items-end">
              <span className="text-xs font-serif text-stone-100 font-bold italic">Mercer.</span>
              <span className="text-[7px] font-mono text-stone-500 uppercase tracking-widest">Aesthetic Dark</span>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-xs font-serif italic text-stone-300 font-light leading-snug">"Design is the silent ambassador of your capabilities."</h4>
              <p className="text-[7px] font-mono text-stone-500">EST. 2025 // SAN FRANCISCO</p>
            </div>
          </div>
        );
      case 'template-10': // Bento Grid
        return (
          <div className="w-full h-44 bg-black border border-zinc-850 rounded-2xl p-2.5 grid grid-cols-3 grid-rows-2 gap-2 relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="col-span-2 row-span-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 flex flex-col justify-between">
              <span className="text-[8px] font-bold text-white font-mono">Alex Mercer</span>
              <span className="text-[7px] text-indigo-400 font-mono">WEB DEVELOPER</span>
            </div>
            <div className="col-span-1 row-span-1 bg-indigo-950/20 border border-indigo-900/30 rounded-lg flex flex-col justify-center items-center font-mono">
              <span className="text-[7px] text-indigo-350">VIEWS</span>
              <span className="text-[10px] font-black text-white">2.8K</span>
            </div>
            <div className="col-span-1 row-span-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1 flex items-center justify-center font-mono">
              <span className="text-[8px] text-indigo-400 font-bold">#REACT</span>
            </div>
            <div className="col-span-2 row-span-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 flex flex-col justify-between">
              <span className="text-[7px] text-zinc-400 leading-tight">Building adaptive bento boxes</span>
            </div>
          </div>
        );
      case 'template-12': // Editorial Dark Serif
        return (
          <div className="w-full h-44 bg-neutral-950 border border-neutral-850 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-[1.01] transition-transform duration-305 text-left">
            <div className="text-center font-serif text-[18px] font-black italic text-neutral-100 uppercase tracking-tighter border-b border-neutral-900 pb-1.5">
              The Chronicle
            </div>
            <div className="grid grid-cols-2 gap-2 text-left pt-1.5">
              <div className="space-y-1">
                <span className="text-[8px] font-serif font-bold text-white block">Alex Mercer</span>
                <p className="text-[6.5px] text-neutral-450 leading-tight">Editorial dark serif layout templates, oversized titles, fine lines.</p>
              </div>
              <div className="border-l border-neutral-900 pl-2 space-y-1 font-mono text-[6px] text-neutral-500 uppercase leading-normal">
                <div>VOL. XI // NO. 4</div>
                <div>EST. 2026</div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="w-full h-44 bg-slate-900 rounded-2xl"></div>;
    }
  };

  return (
    <div className="min-h-screen grid-bg text-stone-900 font-sans relative scroll-smooth selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-stone-200/60 relative z-10 bg-white/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="font-extrabold tracking-tight text-xl font-sans text-stone-900">
            FolioForge<span className="text-indigo-600">.</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          <a href="#features" className="hover:text-stone-900 transition-colors">Features</a>
          <a href="#templates" className="hover:text-stone-900 transition-colors">Templates</a>
          <a href="#pricing" className="hover:text-stone-900 transition-colors">Pricing</a>
          <a href="#" className="hover:text-stone-900 transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={handleStart}
            className="text-sm font-bold text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
          >
            Log in
          </button>
          <button
            onClick={handleStart}
            className="px-5 py-2.5 bg-stone-950 hover:bg-stone-850 text-white text-sm font-bold rounded-full transition-all shadow-md cursor-pointer"
          >
            Start building
          </button>
        </div>
      </nav>

      {/* Asymmetric Hero section with Framer Motion scroll and entrance animations */}
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh]">
        {/* Left column */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-8 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-105 border border-stone-250/70 rounded-full text-[10px] font-bold font-mono text-stone-500 uppercase tracking-wider">
            ⚡ PORTFOLIO BUILDING, BEAUTIFULLY UNBLOCKED
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-stone-900 font-sans">
            Your work <br />
            deserves <br />
            a <span className="text-indigo-600 font-serif-italic font-normal lowercase">proper stage.</span>
          </h1>
          
          <p className="max-w-xl text-lg md:text-xl font-normal text-stone-550 leading-relaxed font-sans">
            Turn a resume into a distinctive portfolio, refine every detail, publish it, and take the source code with you.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={handleStart}
              className="px-6 py-3.5 bg-stone-950 hover:bg-stone-850 text-white font-bold text-sm rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-2 group"
            >
              Build my portfolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#templates"
              className="px-6 py-3.5 bg-white border border-stone-200 hover:border-stone-400 text-stone-800 font-bold text-sm rounded-full transition-all text-center"
            >
              Explore templates
            </a>
          </div>
        </motion.div>

        {/* Right column (Lime green device) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="w-[340px] sm:w-[380px] h-[480px] bg-[#d2f83c] border-8 border-stone-900 rounded-[32px] shadow-2xl flex flex-col justify-between p-6 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-350">
            <div className="absolute right-[-10%] top-[40%] w-48 h-48 rounded-full border-[18px] border-indigo-650/80 pointer-events-none"></div>

            <div className="flex justify-between items-center border-b border-stone-900/10 pb-4 font-mono text-[9px] text-stone-700/80 font-bold">
              <span>AT / 24</span>
              <span>WORK · ABOUT · CONTACT</span>
            </div>

            <div className="space-y-4 my-auto relative z-10 text-left">
              <span className="text-[10px] font-bold text-stone-800 uppercase tracking-widest block font-mono">
                DIGITAL PRODUCT DESIGNER
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 leading-tight">
                I make useful things feel inevitable.
              </h2>
            </div>

            <div className="flex justify-between items-end border-t border-stone-900/10 pt-4 font-mono text-[9px] text-stone-700/80 font-bold">
              <div>
                <p>Based in Bengaluru</p>
                <p>Available worldwide</p>
              </div>
              <button className="px-3 py-1.5 bg-stone-900 text-white rounded-full text-[8px] uppercase tracking-wider">
                See selected work ↗
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-stone-200/60 grid grid-cols-1 md:grid-cols-3 gap-8 bg-white/40">
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-stone-200/80 p-8 rounded-3xl space-y-4 shadow-sm hover:border-indigo-500/30 transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-550/5 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 font-sans">AI-Powered Imports</h3>
          <p className="text-stone-500 text-sm leading-relaxed font-light">
            Drag and drop your resume or input your LinkedIn URL. Our smart layout engine maps your experience, custom sections, and education automatically.
          </p>
        </motion.div>

        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white border border-stone-200/80 p-8 rounded-3xl space-y-4 shadow-sm hover:border-indigo-500/30 transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-550/5 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Download className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 font-sans">Download Clean Code</h3>
          <p className="text-stone-500 text-sm leading-relaxed font-light">
            Export a neat, optimized, responsive static web page bundle containing HTML, styles, and details. Zero dependencies, host it anywhere.
          </p>
        </motion.div>

        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white border border-stone-200/80 p-8 rounded-3xl space-y-4 shadow-sm hover:border-indigo-500/30 transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-550/5 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 font-sans">Instant Cloud Hosting</h3>
          <p className="text-stone-500 text-sm leading-relaxed font-light">
            Secure a personalized URL (e.g. `/p/johndoe`) instantly on our high-speed global CDN network. Fully configured with SEO best practices.
          </p>
        </motion.div>
      </section>

      {/* Templates Section (Initially showing 3, expanding to all 13 with AnimatePresence) */}
      <section id="templates" className="py-24 border-t border-stone-200/60 bg-stone-50/45">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-stone-900">
              13 Premium Themes & Layouts
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto text-sm md:text-base">
              Vibrant light & dark themes, neumorphism, glassmorphism, claymorphism, and interactive 3D WebGL meshes.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {visibleTemplates.map((tmpl, idx) => (
                <motion.div
                  key={tmpl.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-white border border-stone-200/85 p-5 rounded-3xl flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md hover:border-stone-300 transition-all duration-300"
                >
                  <div className="w-full mb-5">
                    {renderTemplatePreview(tmpl.id)}
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-stone-900 text-md font-sans">{tmpl.name}</h3>
                      <span className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full ${
                        tmpl.isPremium 
                          ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' 
                          : 'bg-stone-100 text-stone-500 border border-stone-200'
                      }`}>
                        {tmpl.isPremium ? 'PRO' : 'FREE'}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 leading-relaxed font-light">{tmpl.description}</p>
                    
                    <button
                      onClick={() => handleStart(tmpl.isPremium ? 'upgrade' : '')}
                      className="w-full py-3 bg-stone-100 hover:bg-stone-900 hover:text-white border border-stone-200 hover:border-stone-900 text-stone-700 font-bold text-xs rounded-xl transition-all mt-4 cursor-pointer"
                    >
                      Select Theme
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Show All Templates Button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => setShowAllTemplates(!showAllTemplates)}
              className="px-8 py-3.5 bg-stone-950 hover:bg-stone-850 text-white font-bold text-xs rounded-full shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
            >
              {showAllTemplates ? 'Show Less Themes' : 'Show All 13 Themes'}
              <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${showAllTemplates ? 'rotate-90' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 border-t border-stone-200/60 max-w-5xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-stone-900">Simple, Transparent Pricing</h2>
          <p className="text-stone-505 font-sans">Unlock your true potential today. Start building for free.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free Card */}
          <div className="bg-white border border-stone-200 p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <span className="text-xs font-bold font-mono text-stone-400">STARTER</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-stone-900">₹0</span>
                <span className="text-xs text-stone-500">Free forever</span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed">
                Unlock 6 standard themes (Minimalist, Neumorphism, Claymorphism, Parallax, GSAP, and Retro CRT Terminal) with manual editor control and code exports.
              </p>
              <ul className="text-xs space-y-3 text-stone-600 pt-4 border-t border-stone-100">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-650" /> 6 Free themes</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-650" /> Unlimited code downloads</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-650" /> Manual details editor</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-650" /> Custom portfolios hosting</li>
              </ul>
            </div>
            <button
              onClick={handleStart}
              className="w-full py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-sm rounded-xl transition-all"
            >
              Start Free Build
            </button>
          </div>

          {/* Premium Card */}
          <div className="bg-white border-2 border-indigo-600 p-8 rounded-3xl space-y-6 flex flex-col justify-between relative shadow-lg shadow-indigo-600/5">
            <div className="absolute -top-3.5 left-6 bg-indigo-600 text-white font-bold text-[9px] px-3.5 py-1 rounded-full uppercase tracking-wider font-mono shadow-md">
              PRO SELECTION
            </div>
            <div className="space-y-4">
              <span className="text-xs font-bold font-mono text-indigo-600">UNLIMITED PRO ACCESS</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-stone-900">₹299</span>
                <span className="text-xs text-stone-550">One-time payment</span>
              </div>
              <p className="text-xs text-stone-550 leading-relaxed">
                Unlock all 13 templates (adding Glassmorphism, Neon grid, Bento grid, Aesthetic dark, and mouse-reactive 3D templates) plus full AI resume and LinkedIn url fetching.
              </p>
              <ul className="text-xs space-y-3 text-stone-655 pt-4 border-t border-stone-100">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-600" /> All 13 themes (with 3D)</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-600" /> Direct PDF resume text parser</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-600" /> LinkedIn copy-paste dumps</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-600" /> Premium global CDN domains</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-600" /> Unlimited static code exports</li>
              </ul>
            </div>
            
            <button
              onClick={() => handleStart('upgrade')}
              className="w-full py-3 bg-stone-950 hover:bg-stone-850 text-white font-bold text-sm rounded-xl shadow-lg transition-all"
            >
              Unlock Premium Access
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-50 py-12 text-xs text-stone-500 font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">&copy; {new Date().getFullYear()} FolioForge. All rights reserved. · Made in India 🇮🇳</div>
          <div className="flex gap-6 text-stone-400">
            <a href="#" className="hover:text-stone-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
