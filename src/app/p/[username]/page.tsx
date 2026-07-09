import React from 'react';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import TemplateRenderer from '@/components/templatezs/TemplateRenderer';
import { Metadata } from 'next';

interface PortfolioPageProps {
  params: Promise<{ username: string }>;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: PortfolioPageProps): Promise<Metadata> {
  const { username } = await params;
  
  const { data: portfolio } = await supabase
    .from('portfolios')
    .select('details')
    .eq('username', username)
    .eq('is_published', true)
    .maybeSingle();

  if (!portfolio) {
    return {
      title: 'Portfolio Not Found | FolioForge',
      description: 'The requested portfolio could not be located.'
    };
  }

  const details = portfolio.details;
  return {
    title: `${details.personal?.name || 'User'} | ${details.personal?.title || 'Portfolio'}`,
    description: details.personal?.bio || `View the professional portfolio of ${details.personal?.name}.`,
    openGraph: {
      title: `${details.personal?.name || 'User'} | ${details.personal?.title || 'Portfolio'}`,
      description: details.personal?.bio || `View the professional portfolio of ${details.personal?.name}.`,
      images: details.personal?.avatar ? [{ url: details.personal.avatar }] : [],
    }
  };
}

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { username } = await params;

  // Fetch portfolio data from Supabase
  const { data: portfolio, error } = await supabase
    .from('portfolios')
    .select('*')
    .eq('username', username)
    .eq('is_published', true)
    .maybeSingle();

  if (error) {
    console.error('Error fetching public portfolio:', error);
    return notFound();
  }

  if (!portfolio) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <TemplateRenderer templateId={portfolio.template_id} data={portfolio.details} />
      
      {/* Small floating FolioForge badge */}
      <div className="fixed bottom-4 right-4 z-50">
        <a 
          href="/" 
          target="_blank" 
          rel="noreferrer" 
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/80 backdrop-blur-md border border-white/10 hover:border-indigo-500 rounded-full text-[10px] font-mono text-slate-300 hover:text-white transition-all shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500"></span>
          Built with FolioForge
        </a>
      </div>
    </main>
  );
}
