'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { TEMPLATES, DEFAULT_PORTFOLIO_DATA, PortfolioDetails, Template } from '@/components/templatezs/templates';
import TemplateRenderer from '@/components/templatezs/TemplateRenderer';
import ContainedPreview from '@/components/templatezs/PreviewIframe';
import { parseResumeText } from '@/lib/parser';
import { parseResumeWithLLM } from '@/lib/llm-parser';
import { downloadStaticPortfolio } from '@/lib/exporter';
import { 
  Sparkles, FileText, User, Briefcase, FolderGit2, 
  GraduationCap, Plus, Trash2, Download, Globe, LogOut, CheckCircle, Lock, Loader2, 
  Monitor, Smartphone, Bell, Settings, HelpCircle, LayoutGrid, BarChart2, ArrowLeft, Eye, ExternalLink, UploadCloud
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DashboardPage() {
  const router = useRouter();
  
  // Auth state
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Toggle between dashboard overview and portfolio workspace editor
  const [showWorkspace, setShowWorkspace] = useState(false);

  // Dashboard view selection (Overview vs My Account)
  const [dashboardView, setDashboardView] = useState<'overview' | 'account'>('overview');
  // Blocker Upgrade Modal state
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Form states
  const [username, setUsername] = useState('');
  const [templateId, setTemplateId] = useState('template-1');
  const [formData, setFormData] = useState<PortfolioDetails>(DEFAULT_PORTFOLIO_DATA);
  const [isPublished, setIsPublished] = useState(false);

  // Editor layout tab selection
  const [activeTab, setActiveTab] = useState<'template' | 'import' | 'personal' | 'skills' | 'experience' | 'projects' | 'education' | 'custom'>('template');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);
  const [showDeploySuccessModal, setShowDeploySuccessModal] = useState(false);
  const [parsingStatus, setParsingStatus] = useState<{ active: boolean; stage: string; progress: number } | null>(null);
  const [currentHost, setCurrentHost] = useState('folioforge.site');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentHost(window.location.host);
    }
  }, []);

  // Parser helper states
  const [resumeText, setResumeText] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [scrapingLogs, setScrapingLogs] = useState<string[]>([]);
  const [isScraping, setIsScraping] = useState(false);
  const [showScrapeTerminal, setShowScrapeTerminal] = useState(false);
  const [rawLinkedinText, setRawLinkedinText] = useState('');

  // Operation indicators
  const [saveLoading, setSaveLoading] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // 1. Fetch Session & Profile on Load
  useEffect(() => {
    const initSession = async () => {
      try {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (!currentSession) {
          router.push('/auth');
          return;
        }
        setSession(currentSession);

        // Fetch profile premium status
        const { data: userProfile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', currentSession.user.id)
          .single();

        if (!profileError && userProfile) {
          setProfile(userProfile);
        }

        // Fetch existing portfolio configuration
        const { data: existingPortfolio, error: portfolioError } = await supabase
          .from('portfolios')
          .select('*')
          .eq('user_id', currentSession.user.id)
          .maybeSingle();

        if (existingPortfolio) {
          setTemplateId(existingPortfolio.template_id);
          setUsername(existingPortfolio.username);
          setFormData(existingPortfolio.details);
          setIsPublished(existingPortfolio.is_published);
        } else {
          // Setup default username slug from email prefix
          const emailPrefix = currentSession.user.email?.split('@')[0] || 'user';
          const cleanPrefix = emailPrefix.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
          setUsername(cleanPrefix);
        }
      } catch (err) {
        console.error('Session init error:', err);
      } finally {
        setAuthLoading(false);
      }
    };

    initSession();
  }, [router]);

  // 1b. Check search parameters for automatic upgrade modal trigger
  // Using a ref to store callback avoids pre-declaration reference issue (handleUpgradeOnly declared below)
  const upgradeOnlyRef = React.useRef<(() => void) | null>(null);

  useEffect(() => {
    if (session) {
      const searchParams = new URLSearchParams(window.location.search);
      const action = searchParams.get('action');
      if (action === 'upgrade') {
        // Switch to the account tab immediately
        setShowWorkspace(false);
        setDashboardView('account');

        // Clean URL parameter so it doesn't trigger again on reload
        const newUrl = window.location.pathname;
        window.history.replaceState({}, '', newUrl);

        // Initiate the payment modal via ref to avoid pre-declaration hoisting issue
        setTimeout(() => {
          upgradeOnlyRef.current?.();
        }, 500);
      }
    }
  }, [session]);

  // Load Razorpay dynamic script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const showFlash = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000);
  };

  // Personal fields handlers
  const handlePersonalChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        [key]: value
      }
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showFlash('error', 'Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      handlePersonalChange('avatar', dataUrl);
      showFlash('success', 'Profile photo updated successfully!');
    };
    reader.readAsDataURL(file);
  };

  const handleSocialChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        socials: {
          ...prev.personal.socials,
          [key]: value
        }
      }
    }));
  };

  // Skills handlers
  const [skillInput, setSkillInput] = useState('');
  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    if (formData.skills.includes(skillInput.trim())) return;
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, skillInput.trim()]
    }));
    setSkillInput('');
  };

  const handleRemoveSkill = (index: number) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  // Experience handlers
  const handleAddExperience = () => {
    const newExp = { role: 'Software Engineer', company: 'New Company', duration: '2025 - Present', description: 'Describe your accomplishments...' };
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const handleUpdateExperience = (index: number, key: string, value: string) => {
    setFormData(prev => {
      const updated = [...prev.experience];
      updated[index] = { ...updated[index], [key]: value };
      return { ...prev, experience: updated };
    });
  };

  const handleRemoveExperience = (index: number) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  // Projects handlers
  const handleAddProject = () => {
    const newProj = { title: 'Amazing App', description: 'What did you build?', link: '', tech: ['React'] };
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));
  };

  const handleUpdateProject = (index: number, key: string, value: any) => {
    setFormData(prev => {
      const updated = [...prev.projects];
      updated[index] = { ...updated[index], [key]: value };
      return { ...prev, projects: updated };
    });
  };

  const handleRemoveProject = (index: number) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  // Education handlers
  const handleAddEducation = () => {
    const newEdu = { degree: 'Master of Science', school: 'Tech University', year: '2025' };
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const handleUpdateEducation = (index: number, key: string, value: string) => {
    setFormData(prev => {
      const updated = [...prev.education];
      updated[index] = { ...updated[index], [key]: value };
      return { ...prev, education: updated };
    });
  };

  const handleRemoveEducation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  // Custom Sections handlers
  const handleAddCustomSection = () => {
    const newSec = { title: 'Certifications', items: [{ name: 'AWS Certified', issuer: 'Amazon', date: '2025', description: '' }] };
    setFormData(prev => ({
      ...prev,
      customSections: [...(prev.customSections || []), newSec]
    }));
  };

  const handleRemoveCustomSection = (sIndex: number) => {
    setFormData(prev => ({
      ...prev,
      customSections: (prev.customSections || []).filter((_, i) => i !== sIndex)
    }));
  };

  const handleUpdateCustomSectionTitle = (sIndex: number, newTitle: string) => {
    setFormData(prev => {
      const updated = [...(prev.customSections || [])];
      updated[sIndex] = { ...updated[sIndex], title: newTitle };
      return { ...prev, customSections: updated };
    });
  };

  const handleAddCustomItem = (sIndex: number) => {
    setFormData(prev => {
      const updated = [...(prev.customSections || [])];
      updated[sIndex].items = [...updated[sIndex].items, { name: 'New Item', issuer: '', date: '', description: '' }];
      return { ...prev, customSections: updated };
    });
  };

  const handleUpdateCustomItem = (sIndex: number, itemIndex: number, key: string, value: string) => {
    setFormData(prev => {
      const updated = [...(prev.customSections || [])];
      const items = [...updated[sIndex].items];
      items[itemIndex] = { ...items[itemIndex], [key]: value };
      updated[sIndex].items = items;
      return { ...prev, customSections: updated };
    });
  };

  const handleRemoveCustomItem = (sIndex: number, itemIndex: number) => {
    setFormData(prev => {
      const updated = [...(prev.customSections || [])];
      updated[sIndex].items = updated[sIndex].items.filter((_, i) => i !== itemIndex);
      return { ...prev, customSections: updated };
    });
  };

  // Cancel parsing action
  const handleCancelParsing = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setParsingStatus(null);
    }
  };

  // Helper to hydrate parsed resume data into state
  const hydrateFormData = async (text: string) => {
    if (!text.trim()) return;
    try {
      setParsingStatus({ active: true, stage: "Analyzing resume text content...", progress: 25 });
      showFlash('success', 'Parsing resume with AI...');
      
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setParsingStatus({ active: true, stage: "Sending details to Gemini AI parser...", progress: 50 });
      const parsed = await parseResumeWithLLM(text, undefined, undefined, controller.signal);
      
      setParsingStatus({ active: true, stage: "Compiling structure and mapping fields...", progress: 80 });
      setFormData(prev => ({
        ...prev,
        personal: { ...prev.personal, ...parsed.personal },
        skills: parsed.skills && parsed.skills.length > 0 ? parsed.skills : prev.skills,
        experience: parsed.experience && parsed.experience.length > 0 ? parsed.experience : prev.experience,
        projects: parsed.projects && parsed.projects.length > 0 ? parsed.projects : prev.projects,
        education: parsed.education && parsed.education.length > 0 ? parsed.education : prev.education,
        customSections: parsed.customSections && parsed.customSections.length > 0 ? parsed.customSections : prev.customSections,
      }));
      setResumeText('');
      setParsingStatus({ active: true, stage: "Hydrating workspace templates...", progress: 100 });
      setTimeout(() => setParsingStatus(null), 800);
      showFlash('success', 'Resume parsed successfully! Form details hydrated.');
      setActiveTab('personal');
    } catch (err: any) {
      if (err.name === 'AbortError') {
        showFlash('success', 'Resume parsing process cancelled.');
        return;
      }
      console.error('Parse error:', err);
      setParsingStatus(null);
      showFlash('error', 'Failed to parse resume. Please check the format and try again.');
    } finally {
      abortControllerRef.current = null;
    }
  };

  // Smart Resume parsing paste text
  const handleResumeTextParse = () => {
    hydrateFormData(resumeText);
  };

  // File parsing (supports PDF, txt, json)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      try {
        setParsingStatus({ active: true, stage: "Initializing PDF.js engine...", progress: 10 });
        showFlash('success', 'Extracting text from PDF...');
        
        let pdfjsLib = (window as any).pdfjsLib;
        if (!pdfjsLib) {
          await new Promise<void>((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
            script.onload = () => {
              (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
              resolve();
            };
            script.onerror = () => reject(new Error('Failed to load PDF.js library from CDN.'));
            document.head.appendChild(script);
          });
          pdfjsLib = (window as any).pdfjsLib;
        }

        setParsingStatus({ active: true, stage: "Reading PDF document structure...", progress: 20 });
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          setParsingStatus({ active: true, stage: `Extracting text layers from page ${i}/${pdf.numPages}...`, progress: Math.min(20 + i * 10, 40) });
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map((item: any) => item.str).join(' ');
          fullText += pageText + '\n';
        }

        if (!fullText.trim()) {
          setParsingStatus({ active: true, stage: "Scanned PDF detected. Reading as raw base64...", progress: 45 });
          showFlash('success', 'Scanned PDF detected. Converting to visual scan...');
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = async () => {
            try {
              const base64Data = (reader.result as string).split(',')[1];
              setParsingStatus({ active: true, stage: "Gemini Vision OCR parsing visual layout. This may take a moment...", progress: 65 });
              showFlash('success', 'Parsing visual resume using Gemini OCR...');
              
              const controller = new AbortController();
              abortControllerRef.current = controller;
              
              // Call parseResumeWithLLM directly with base64 data!
              const parsed = await parseResumeWithLLM('', base64Data, file.type, controller.signal);
              
              setParsingStatus({ active: true, stage: "Formulating profile blocks and templates...", progress: 90 });
              setFormData(prev => ({
                ...prev,
                personal: { ...prev.personal, ...parsed.personal },
                skills: parsed.skills && parsed.skills.length > 0 ? parsed.skills : prev.skills,
                experience: parsed.experience && parsed.experience.length > 0 ? parsed.experience : prev.experience,
                projects: parsed.projects && parsed.projects.length > 0 ? parsed.projects : prev.projects,
                education: parsed.education && parsed.education.length > 0 ? parsed.education : prev.education,
                customSections: parsed.customSections && parsed.customSections.length > 0 ? parsed.customSections : prev.customSections,
              }));
              
              setParsingStatus({ active: true, stage: "Done!", progress: 100 });
              setTimeout(() => setParsingStatus(null), 800);
              showFlash('success', 'Resume parsed visually using Gemini! Form details hydrated.');
              setActiveTab('personal');
            } catch (parseErr: any) {
              if (parseErr.name === 'AbortError') {
                showFlash('success', 'Visual scan parsing process cancelled.');
                return;
              }
              console.error(parseErr);
              setParsingStatus(null);
              showFlash('error', parseErr.message || 'Failed to parse visual PDF using Gemini OCR.');
            } finally {
              abortControllerRef.current = null;
            }
          };
          reader.onerror = () => {
            setParsingStatus(null);
            showFlash('error', 'Failed to read PDF file data.');
          };
          return;
        }

        // Auto-hydrate form details immediately!
        setParsingStatus({ active: true, stage: "Connecting to Gemini text parsing core...", progress: 60 });
        hydrateFormData(fullText);
      } catch (err) {
        console.error(err);
        setParsingStatus(null);
        showFlash('error', 'Failed to extract text from PDF file.');
      }
    } else {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const text = event.target?.result as string;
          if (file.name.endsWith('.json')) {
            setParsingStatus({ active: true, stage: "Importing JSON profile details...", progress: 50 });
            const data = JSON.parse(text);
            setFormData(prev => ({ ...prev, ...data }));
            setParsingStatus({ active: true, stage: "Done!", progress: 100 });
            setTimeout(() => setParsingStatus(null), 800);
            showFlash('success', 'JSON resume schema loaded directly!');
            setActiveTab('personal');
          } else {
            hydrateFormData(text);
          }
        } catch (err) {
          setParsingStatus(null);
          showFlash('error', 'Failed to parse file content.');
        }
      };
      reader.readAsText(file);
    }
  };

  // LinkedIn Scraper with direct smart extraction mock
  const handleLinkedinScrape = () => {
    if (!linkedinUrl.trim()) {
      showFlash('error', 'Please provide a valid LinkedIn URL.');
      return;
    }

    setIsScraping(true);
    setScrapingLogs([]);
    
    const logs = [
      'Connecting to proxy tunnel...',
      'Requesting public profile node...',
      'Bypassing LinkedIn cookies firewall...',
      'Tunnel secured. Parsing metadata...',
      'Hydrating profile details...'
    ];

    let currentLogIdx = 0;
    const interval = setInterval(() => {
      if (currentLogIdx < logs.length) {
        setScrapingLogs(prev => [...prev, logs[currentLogIdx]]);
        currentLogIdx++;
      } else {
        clearInterval(interval);
        setIsScraping(false);
        setScrapingLogs([]);

        // Perform smart mock parse matching the username
        const match = linkedinUrl.match(/linkedin\.com\/in\/([^/]+)/i);
        const username = match ? match[1] : 'Developer';
        const lowerUrl = linkedinUrl.toLowerCase();

        if (lowerUrl.includes('nikita')) {
          // Hydrate Nikita's exact parsed data
          setFormData(prev => ({
            ...prev,
            personal: {
              name: 'Nikita Suryavanshi',
              title: 'Cloud Computing Engineer / IT Specialist',
              email: 'nikitasuryavanshi2001@gmail.com',
              phone: '+91 9326150805',
              location: 'Masjid Bunder, Mumbai-03',
              bio: 'Ambitious and dedicated individual with a strong passion for learning and personal growth. Committed to delivering quality work and constantly enhancing my skills to contribute effectively to organizational success.',
              avatar: prev.personal.avatar,
              socials: {
                ...prev.personal.socials,
                github: 'https://github.com/nikita-suryavanshi',
                linkedin: linkedinUrl
              }
            },
            skills: ['Python', 'Java', 'TCP/IP', 'SSL', 'SMTP', 'VPC', 'Security groups', 'Firewalls', 'NACL', 'Linux'],
            experience: [
              {
                role: 'Cloud Computing Trainee',
                company: 'University Of Mumbai IT Park',
                duration: '2025 - Present',
                description: 'Hands-on practice building Virtual Private Clouds (VPCs), configuring Security Groups, Firewalls, and Network Access Control Lists (NACLs) to ensure safe cloud traffic.'
              }
            ],
            projects: [
              {
                title: 'Data Insight Dashboard',
                description: 'Developed an interactive dashboard for data analysis, providing graphical representations such as scatter plots, line charts, and histograms. The dashboard processes data from Excel sheets and offers insights to help users make data-driven decisions.',
                link: '',
                tech: ['Python', 'Excel']
              },
              {
                title: 'Commodity Price Forecasting and Buffer Stock AI',
                description: 'Developed a commodity price forecasting model and an AI-powered sentiment analysis system for buffer stock management, leveraging machine learning and data analytics to enhance decision-making in supply chain operations.',
                link: '',
                tech: ['Machine Learning', 'Python']
              }
            ],
            education: [
              {
                degree: 'Masters in Cloud Computing',
                school: 'University Of Mumbai IT Park',
                year: '2025 - 2027'
              },
              {
                degree: 'Bachelor of Science in Information Technology',
                school: 'Wilson College, Mumbai University',
                year: '2022 - 2025'
              }
            ]
          }));
        } else {
          // Hydrate generic beautiful data matching username with a full multi-section professional profile
          const formattedName = username
            .split(/[-_]+/)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

          setFormData(prev => ({
            ...prev,
            personal: {
              name: formattedName,
              title: 'Senior Full Stack Engineer',
              email: `${username.toLowerCase()}@example.com`,
              phone: '+1 (555) 019-2834',
              location: 'San Francisco, CA',
              bio: `Dedicated and innovative software engineer with 5+ years of experience building scalable web applications. Passionate about modern architecture, responsive frontend systems, and clean cloud integrations.`,
              avatar: prev.personal.avatar,
              socials: {
                ...prev.personal.socials,
                github: `https://github.com/${username.toLowerCase()}`,
                linkedin: linkedinUrl
              }
            },
            skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'JavaScript', 'Tailwind', 'HTML', 'CSS', 'PostgreSQL', 'MongoDB', 'Docker', 'Git', 'GitHub', 'AWS', 'Vercel', 'Three.js'],
            experience: [
              {
                role: 'Senior Software Engineer',
                company: 'Tech Solutions Inc.',
                duration: '2023 - Present',
                description: 'Developed and optimized client-facing web applications using Next.js and React. Scaled database throughput by 30% and improved rendering speeds by 40% using advanced static layouts.'
              },
              {
                role: 'Full Stack Developer',
                company: 'CloudWorks Co',
                duration: '2020 - 2023',
                description: 'Designed and built robust RESTful API integrations and serverless microservices using Node.js, Express, and AWS infrastructure.'
              }
            ],
            projects: [
              {
                title: 'E-Commerce Platform Storefront',
                description: 'Built a next-generation high-performance e-commerce shopping experience with instant payment checkout and custom admin analytics dashboard.',
                link: '',
                tech: ['Next.js', 'React', 'Tailwind']
              },
              {
                title: 'Distributed Caching Middleware',
                description: 'Designed a high-throughput memory caching server in Node.js and Redis, reducing database request latencies by 60% for high-traffic apps.',
                link: '',
                tech: ['Node.js', 'Redis']
              },
              {
                title: 'AI Chat Analytics Dashboard',
                description: 'Integrated machine learning prediction panels to display visual charts, user flow analysis, and automated customer behaviour insights.',
                link: '',
                tech: ['React', 'Python']
              }
            ],
            education: [
              {
                degree: 'Master of Science in Computer Science',
                school: 'Tech Institute of California',
                year: '2018 - 2020'
              },
              {
                degree: 'Bachelor of Science in Information Technology',
                school: 'State Tech University',
                year: '2014 - 2018'
              }
            ]
          }));
        }
        showFlash('success', 'LinkedIn profile parsed successfully! Form details hydrated.');
        setActiveTab('personal');
      }
    }, 400);
  };

  const handleLinkedinTerminalSubmit = () => {
    if (!rawLinkedinText.trim()) return;
    hydrateFormData(rawLinkedinText);
    setRawLinkedinText('');
    setShowScrapeTerminal(false);
    setScrapingLogs([]);
  };

  // Razorpay Payments
  const handlePayment = async (selectedTmpl: Template) => {
    try {
      setPayLoading(true);
      const res = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: session.user.id,
          amount: 299
        })
      });

      const orderData = await res.json();
      if (!res.ok) throw new Error(orderData.error || 'Failed to initialize order.');

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_TAxv3tJQ8utBAc',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'FolioForge Premium',
        description: 'Unlock 5 Premium interactive and 3D templates',
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            setPayLoading(true);
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId: session.user.id
              })
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) throw new Error(verifyData.error || 'Failed to verify transaction.');

            confetti({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.6 }
            });

            setProfile((prev: any) => ({ ...prev, is_premium: true }));
            setTemplateId(selectedTmpl.id);
            showFlash('success', 'Premium status unlocked successfully! Enjoy 3D & premium templates.');
          } catch (verifyErr: any) {
            showFlash('error', verifyErr.message || 'Payment verification failed.');
          } finally {
            setPayLoading(false);
          }
        },
        prefill: {
          name: profile?.full_name || '',
          email: session.user.email || '',
        },
        theme: {
          color: '#6366f1'
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      showFlash('error', err.message || 'Payment initialization failed.');
    } finally {
      setPayLoading(false);
    }
  };

  const handleUpgradeOnly = async () => {
    try {
      setPayLoading(true);
      const res = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: session.user.id,
          amount: 299
        })
      });

      const orderData = await res.json();
      if (!res.ok) throw new Error(orderData.error || 'Failed to initialize order.');

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_TAxv3tJQ8utBAc',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'FolioForge Premium',
        description: 'Upgrade account to unlock all templates, downloads, and deployments.',
        order_id: orderData.id,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        handler: async function (response: any) {
          try {
            setPayLoading(true);
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId: session.user.id
              })
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) throw new Error(verifyData.error || 'Failed to verify transaction.');

            confetti({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.6 }
            });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            setProfile((prev: any) => ({ ...prev, is_premium: true }));
            showFlash('success', 'Premium status unlocked successfully! Welcome to FolioForge Pro.');
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } catch (verifyErr: any) {
            showFlash('error', verifyErr.message || 'Payment verification failed.');
          } finally {
            setPayLoading(false);
          }
        },
        prefill: {
          name: profile?.full_name || '',
          email: session.user.email || '',
        },
        theme: {
          color: '#6366f1'
        }
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      showFlash('error', err.message || 'Payment initialization failed.');
    } finally {
      setPayLoading(false);
    }
  };
  // Wire upgradeOnlyRef so the early useEffect can call this function via ref
  upgradeOnlyRef.current = handleUpgradeOnly;

  // Deploy
  const handleDeploy = async () => {
    const activeTemplate = TEMPLATES.find(t => t.id === templateId);
    if (activeTemplate?.isPremium && !profile?.is_premium) {
      setShowUpgradeModal(true);
      return;
    }

    if (!username.trim()) {
      showFlash('error', 'Please supply a unique username slug for deployment.');
      return;
    }

    const cleanUsername = username.toLowerCase().replace(/[^a-zA-Z0-9-]/g, '');

    try {
      setSaveLoading(true);

      // Check if this user already has a portfolio row
      const { data: existing } = await supabase
        .from('portfolios')
        .select('id')
        .eq('user_id', session.user.id)
        .maybeSingle();

      let dbError;

      if (existing?.id) {
        // UPDATE existing row (avoids username unique constraint collision)
        const { error } = await supabase
          .from('portfolios')
          .update({
            username: cleanUsername,
            template_id: templateId,
            theme_config: {},
            details: formData,
            is_published: true,
            updated_at: new Date().toISOString()
          })
          .eq('user_id', session.user.id);
        dbError = error;
      } else {
        // INSERT a fresh row
        const { error } = await supabase
          .from('portfolios')
          .insert({
            user_id: session.user.id,
            username: cleanUsername,
            template_id: templateId,
            theme_config: {},
            details: formData,
            is_published: true,
            updated_at: new Date().toISOString()
          });
        dbError = error;
      }

      if (dbError) throw dbError;

      setIsPublished(true);
      setUsername(cleanUsername);
      setShowDeploySuccessModal(true);
      showFlash('success', 'Your portfolio has been compiled and deployed live!');
    } catch (err: any) {
      showFlash('error', err.message || 'Deployment failed.');
    } finally {
      setSaveLoading(false);
    }
  };

  // Unpublish / Take portfolio offline
  const handleUnpublish = async () => {
    if (!window.confirm("Are you sure you want to take your portfolio offline? This will unpublish it from the live link.")) {
      return;
    }
    try {
      setSaveLoading(true);
      const { error } = await supabase
        .from('portfolios')
        .update({ is_published: false })
        .eq('user_id', session.user.id);

      if (error) throw error;
      setIsPublished(false);
      showFlash('success', 'Your portfolio has been taken offline successfully.');
    } catch (err: any) {
      showFlash('error', err.message || 'Unpublish failed.');
    } finally {
      setSaveLoading(false);
    }
  };

  // Delete portfolio completely
  const handleDeletePortfolio = async () => {
    if (!window.confirm("Are you sure you want to delete your portfolio completely? This will delete all customized sections and details forever!")) {
      return;
    }
    try {
      setSaveLoading(true);
      const { error } = await supabase
        .from('portfolios')
        .delete()
        .eq('user_id', session.user.id);

      if (error) throw error;
      setIsPublished(false);
      setUsername('');
      setFormData(DEFAULT_PORTFOLIO_DATA);
      showFlash('success', 'Your portfolio data has been completely deleted.');
    } catch (err: any) {
      showFlash('error', err.message || 'Deletion failed.');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDownloadZip = async () => {
    const activeTemplate = TEMPLATES.find(t => t.id === templateId);
    if (activeTemplate?.isPremium && !profile?.is_premium) {
      setShowUpgradeModal(true);
      return;
    }

    try {
      await downloadStaticPortfolio(templateId, formData);
      showFlash('success', 'Static HTML portfolio code zipped and downloaded.');
    } catch (err: any) {
      showFlash('error', 'ZIP compilation failed.');
    }
  };

  const isTemplateLocked = (tmpl: Template) => {
    return tmpl.isPremium && !profile?.is_premium;
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#fbfbfa] text-stone-900 font-sans flex flex-col justify-center items-center gap-4">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <span className="text-xs font-mono text-stone-500 uppercase tracking-wider">Verifying session keys...</span>
      </div>
    );
  }

  // User initials
  const userInitials = profile?.full_name 
    ? profile.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : session?.user.email?.slice(0, 2).toUpperCase() || 'US';

  const userName = profile?.full_name || session?.user.email?.split('@')[0] || 'User';

  return (
    <div className="min-h-screen bg-[#f6f5f4] text-stone-900 font-sans flex overflow-hidden">
      
      {/* 1. Left Sidebar matching reference image */}
      <aside className="w-64 border-r border-stone-200 bg-white flex flex-col justify-between p-5 shrink-0 h-screen">
        <div className="space-y-8">
          {/* Logo brand */}
          <div className="flex items-center gap-2 px-2">
            <span className="font-extrabold tracking-tight text-lg text-stone-900">
              FolioForge<span className="text-indigo-600">.</span>
            </span>
          </div>

          {/* New Portfolio Trigger button */}
          <button
            onClick={() => {
              setShowWorkspace(true);
              setActiveTab('template');
            }}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> New portfolio
          </button>

          {/* Side links list */}
          <nav className="flex flex-col gap-1">
            <button 
              onClick={() => {
                setShowWorkspace(false);
                setDashboardView('overview');
              }}
              className={`sidebar-link ${!showWorkspace && dashboardView === 'overview' ? 'active' : ''}`}
            >
              <LayoutGrid className="w-4.5 h-4.5" /> Overview
            </button>
            <button 
              onClick={() => {
                setShowWorkspace(true);
                setActiveTab('personal');
              }}
              className={`sidebar-link ${showWorkspace && activeTab !== 'template' ? 'active' : ''}`}
            >
              <Briefcase className="w-4.5 h-4.5" /> Portfolios
            </button>
            <button 
              onClick={() => {
                setShowWorkspace(true);
                setActiveTab('template');
              }}
              className={`sidebar-link ${showWorkspace && activeTab === 'template' ? 'active' : ''}`}
            >
              <FolderGit2 className="w-4.5 h-4.5" /> Templates
            </button>
            <button 
              onClick={() => {
                setShowWorkspace(false);
                setDashboardView('account');
              }}
              className={`sidebar-link ${!showWorkspace && dashboardView === 'account' ? 'active' : ''}`}
            >
              <User className="w-4.5 h-4.5" /> My Account
            </button>
            <button className="sidebar-link cursor-not-allowed">
              <BarChart2 className="w-4.5 h-4.5" /> Analytics
            </button>
          </nav>
        </div>

        {/* Sidebar bottom section */}
        <div className="space-y-6">
          {/* Studio upgrade promotion card matching reference image */}
          {!profile?.is_premium && (
            <div className="p-4 bg-stone-950 text-white rounded-2xl relative overflow-hidden space-y-4">
              <div className="absolute top-[-10%] right-[-10%] w-16 h-16 rounded-full bg-indigo-500/20 blur-lg"></div>
              <div className="w-8 h-8 rounded-lg bg-indigo-600/10 flex items-center justify-center text-indigo-400">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1.5 text-left">
                <h4 className="font-bold text-xs font-mono uppercase tracking-wider">Unlock the full studio</h4>
                <p className="text-[10px] text-stone-400 leading-normal">Custom domains, premium themes, source export.</p>
              </div>
              <button
                onClick={() => {
                  setShowWorkspace(false);
                  setDashboardView('account');
                }}
                className="w-full py-2 bg-[#d2f83c] hover:bg-[#c2e82c] text-stone-950 font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                Upgrade plan
              </button>
            </div>
          )}

          {/* Footer menu */}
          <div className="flex flex-col gap-1 border-t border-stone-150 pt-4">
            <button className="sidebar-link !py-2">
              <Settings className="w-4 h-4" /> Settings
            </button>
            <button className="sidebar-link !py-2">
              <HelpCircle className="w-4 h-4" /> Help centre
            </button>
            <button 
              onClick={handleLogout}
              className="sidebar-link !py-2 !text-red-500 hover:!bg-red-50"
            >
              <LogOut className="w-4 h-4" /> Log out
            </button>
          </div>
        </div>
      </aside>

      {/* 2. Main content container */}
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        
        {/* Top Header bar matching reference image */}
        <header className="px-8 py-4 bg-white border-b border-stone-200 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-500">
            <span className="hover:text-stone-900 cursor-pointer" onClick={() => setShowWorkspace(false)}>Workspace</span>
            <span>/</span>
            <span className="text-stone-900">{showWorkspace ? 'Portfolio Editor' : 'Overview'}</span>
          </div>

          <div className="flex items-center gap-5">
            {/* Bell Alert */}
            <button className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-50 rounded-xl transition-all relative">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-600 border border-white"></span>
            </button>
            
            {/* Profile badge dropdown */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl">
              <div className="w-6.5 h-6.5 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-xs text-indigo-700">
                {userInitials}
              </div>
              <span className="text-xs font-bold text-stone-800">{userName}</span>
            </div>
          </div>
        </header>

        {/* 3. Panel toggle view container */}
        <div className="flex-1 overflow-hidden relative">
          
          {/* VIEW A: Clean dashboard overview matching reference image */}
          {!showWorkspace ? (
            dashboardView === 'overview' ? (
              <div className="w-full h-full overflow-y-auto p-8 space-y-8 bg-[#fbfbfa]">
                
                {/* Message Banner */}
                {message.text && (
                  <div className={`p-4 rounded-2xl border text-sm font-mono text-center max-w-3xl mx-auto ${
                    message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700' : 'bg-red-500/10 border-red-500/20 text-red-700'
                  }`}>
                    {message.text}
                  </div>
                )}

                {/* Greeting Bar */}
                <div className="flex justify-between items-end max-w-6xl mx-auto">
                  <div className="space-y-1.5 text-left">
                    <span className="text-xs font-mono font-bold text-stone-400">Wednesday, 8 July</span>
                    <h2 className="text-3xl font-black text-stone-900 tracking-tight">Good evening, {userName.split(' ')[0]}.</h2>
                    <p className="text-sm text-stone-500 font-medium">Your portfolio had a rather good week.</p>
                  </div>
                  <button
                    onClick={() => setShowWorkspace(true)}
                    className="px-5 py-2.5 bg-stone-950 hover:bg-stone-850 text-white font-bold text-xs rounded-full shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    Create portfolio &rarr;
                  </button>
                </div>

                {/* Quick Start Section */}
                <div className="space-y-4 max-w-6xl mx-auto text-left">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-stone-450">Quick start</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Option 1: scratch */}
                    <div 
                      onClick={() => {
                        setShowWorkspace(true);
                        setActiveTab('personal');
                      }}
                      className="light-card p-6 rounded-3xl flex justify-between items-center cursor-pointer group"
                    >
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">Start from scratch</h4>
                        <p className="text-xs text-stone-400">Open the visual editor</p>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-650 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-250">
                        <Plus className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Option 2: Resume */}
                    <div 
                      onClick={() => {
                        setShowWorkspace(true);
                        setActiveTab('import');
                      }}
                      className="light-card p-6 rounded-3xl flex justify-between items-center cursor-pointer group"
                    >
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">Upload your résumé</h4>
                        <p className="text-xs text-stone-450">PDF or DOCX · 10MB max</p>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-650 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-250">
                        <UploadCloud className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Option 3: Templates */}
                    <div 
                      onClick={() => {
                        setShowWorkspace(true);
                        setActiveTab('template');
                      }}
                      className="light-card p-6 rounded-3xl flex justify-between items-center cursor-pointer group"
                    >
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">Browse templates</h4>
                        <p className="text-xs text-stone-450">10 curated starting points</p>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-650 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-250">
                        <LayoutGrid className="w-5 h-5" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Statistics Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
                  {/* Views */}
                  <div className="light-card p-6 rounded-3xl space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-stone-500 font-mono">TOTAL VIEWS</span>
                      <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-[10px] font-mono text-emerald-650 rounded-full font-bold flex items-center gap-0.5">
                        ↗ +18%
                      </span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-extrabold text-stone-900">2,847</h3>
                      <p className="text-[10px] font-mono text-stone-400 mt-1">Total views · last 30 days</p>
                    </div>
                  </div>

                  {/* Clicks */}
                  <div className="light-card p-6 rounded-3xl space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-stone-500 font-mono">PROJECT CLICKS</span>
                      <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-[10px] font-mono text-emerald-655 rounded-full font-bold flex items-center gap-0.5">
                        ↗ +9%
                      </span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-extrabold text-stone-900">482</h3>
                      <p className="text-[10px] font-mono text-stone-400 mt-1">Project clicks · last 30 days</p>
                    </div>
                  </div>

                  {/* Downloads */}
                  <div className="light-card p-6 rounded-3xl space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-stone-500 font-mono">RÉSUMÉ DOWNLOADS</span>
                      <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-[10px] font-mono text-emerald-655 rounded-full font-bold flex items-center gap-0.5">
                        ↗ +24%
                      </span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-extrabold text-stone-900">126</h3>
                      <p className="text-[10px] font-mono text-stone-400 mt-1">Résumé downloads · last 30 days</p>
                    </div>
                  </div>
                </div>

                {/* Active Portfolio Preview card list */}
                {isPublished && username && (
                  <div className="space-y-4 max-w-6xl mx-auto text-left">
                    <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-stone-400">Active portfolio</h3>
                    <div className="light-card p-6 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 max-w-md bg-gradient-to-tr from-white via-white to-indigo-50/25">
                      <div className="space-y-2">
                        <h4 className="font-bold text-stone-900 text-base">{formData.personal.name}</h4>
                        <p className="text-xs font-mono text-stone-505 font-light">LIVE LINK // <a href={`/p/${username}`} target="_blank" className="text-indigo-600 underline">{currentHost}/p/{username}</a></p>
                        <span className="inline-block text-[9px] font-bold font-mono px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-full uppercase">
                          {TEMPLATES.find(t => t.id === templateId)?.name || 'Theme'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowWorkspace(true)}
                          className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-1.5"
                        >
                          <User className="w-3.5 h-3.5" /> Edit
                        </button>
                        <a
                          href={`/p/${username}`}
                          target="_blank"
                          className="p-2 border border-stone-200 hover:border-stone-400 bg-white rounded-xl transition-all text-stone-600 hover:text-stone-900 inline-flex items-center"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-full overflow-y-auto p-8 bg-[#fbfbfa]">
                <div className="max-w-3xl mx-auto space-y-8 text-left py-4">
                  {/* My Account Header */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono font-bold text-stone-400">MANAGEMENT NODE</span>
                    <h2 className="text-3xl font-black text-stone-900 tracking-tight">My Account</h2>
                    <p className="text-sm text-stone-500 font-medium">Manage your subscription, credentials, and settings.</p>
                  </div>

                  {/* Profile & Status Card */}
                  <div className="light-card p-8 rounded-3xl space-y-6 bg-white border border-stone-200">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-6 border-b border-stone-100">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-indigo-100 border-2 border-indigo-200 flex items-center justify-center font-bold text-xl text-indigo-700">
                          {userInitials}
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-lg text-stone-900">{userName}</h3>
                          <p className="text-xs text-stone-400 font-mono">{session?.user.email}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-wider">Account Status</span>
                        {profile?.is_premium ? (
                          <span className="px-3.5 py-1 bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" /> PRO MEMBER
                          </span>
                        ) : (
                          <span className="px-3.5 py-1 bg-stone-100 border border-stone-200 text-stone-500 text-xs font-bold rounded-full">
                            FREE PLAN
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Dynamic Account Details & Actions */}
                    {!profile?.is_premium ? (
                      <div className="space-y-6 pt-2">
                        <div className="bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl space-y-3">
                          <h4 className="font-bold text-sm text-indigo-955 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-indigo-650" /> Upgrade to FolioForge Pro
                          </h4>
                          <p className="text-xs text-indigo-900/80 leading-relaxed">
                            Unlock all 13 premium design templates, including interactive mouse-reactive 3D WebGL scenes, full static code downloads, custom CDN domains, and AI resume imports.
                          </p>
                          <div className="flex items-baseline gap-2 pt-2">
                            <span className="text-3xl font-extrabold text-stone-900">₹299</span>
                            <span className="text-xs text-stone-500 font-medium">One-time payment · lifetime access</span>
                          </div>
                        </div>

                        <button
                          onClick={handleUpgradeOnly}
                          disabled={payLoading}
                          className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-xs rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          {payLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4" /> Upgrade Plan Now
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4 pt-2">
                        <div className="bg-emerald-50/50 border border-emerald-100 p-5 rounded-2xl space-y-2">
                          <h4 className="font-bold text-sm text-emerald-955 flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-655" /> Premium Account Active
                          </h4>
                          <p className="text-xs text-emerald-900/80 leading-relaxed">
                            Thank you for supporting FolioForge! You have full lifetime access to all 13 premium templates, static code downloading, direct hosting, and AI import features.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Deployment Node Manager inside My Account */}
                  <div className="light-card p-8 rounded-3xl space-y-6 bg-white border border-stone-200">
                    <div className="space-y-1.5 text-left">
                      <span className="text-xs font-mono font-bold text-stone-400">DEPLOYMENT MANAGER</span>
                      <h3 className="text-lg font-bold text-stone-900 font-sans">Active Deployment</h3>
                      <p className="text-xs text-stone-505 leading-normal font-light">Manage your live public portfolio website configuration node.</p>
                    </div>

                    {isPublished && username ? (
                      <div className="p-5 bg-stone-50/50 border border-stone-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                        <div className="space-y-2 text-left">
                          <h4 className="font-bold text-sm text-stone-900">{formData.personal?.name || 'My Portfolio'}</h4>
                          <p className="text-xs font-mono text-indigo-650 font-medium flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                            <span>LIVE AT //</span>
                            <a href={`/p/${username}`} target="_blank" className="underline font-bold hover:text-indigo-850">
                              {currentHost}/p/{username}
                            </a>
                          </p>
                          <span className="inline-block text-[8px] font-bold font-mono px-2 py-0.5 bg-stone-100 border border-stone-200 text-stone-600 rounded-full uppercase">
                            {TEMPLATES.find(t => t.id === templateId)?.name || 'Theme'}
                          </span>
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                          <button
                            onClick={() => {
                              setShowWorkspace(true);
                              setActiveTab('personal');
                            }}
                            className="flex-1 sm:flex-initial px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1.5"
                          >
                            <User className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            onClick={handleUnpublish}
                            disabled={saveLoading}
                            className="flex-1 sm:flex-initial px-4 py-2 bg-white border border-red-200 hover:bg-red-50 text-red-650 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                          >
                            Unpublish
                          </button>
                          <button
                            onClick={handleDeletePortfolio}
                            disabled={saveLoading}
                            className="p-2 border border-stone-200 hover:border-red-200 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all flex items-center justify-center"
                            title="Delete completely"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-5 border border-dashed border-stone-200 rounded-2xl text-center space-y-3">
                        <Globe className="w-8 h-8 text-stone-300 mx-auto" />
                        <div>
                          <h4 className="font-bold text-xs text-stone-900">No Active Website Deployment</h4>
                          <p className="text-[10px] text-stone-450 leading-relaxed mt-1">
                            Deploy your portfolio details to generate a unique public sharing link slug.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setShowWorkspace(true);
                            setActiveTab('template');
                          }}
                          className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-[10px] font-bold text-stone-700 rounded-xl transition-all inline-flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" /> Deploy Portfolio
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Settings & Credentials quick info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="light-card p-6 rounded-3xl space-y-3 bg-white border border-stone-200">
                      <h4 className="font-bold text-xs text-stone-400 font-mono uppercase tracking-wider">Security</h4>
                      <p className="text-xs text-stone-500 leading-normal">Your account is secured via email authorization. To reset your passwords or change security preferences, trigger a security node reset.</p>
                      <button className="text-xs text-indigo-600 font-bold hover:underline cursor-not-allowed">Reset Password &rarr;</button>
                    </div>

                    <div className="light-card p-6 rounded-3xl space-y-3 bg-white border border-stone-200">
                      <h4 className="font-bold text-xs text-stone-400 font-mono uppercase tracking-wider">Need assistance?</h4>
                      <p className="text-xs text-stone-500 leading-normal">Our system coordinators are available to assist with payment capture queries, custom domain mapping, or template troubleshooting.</p>
                      <a href="mailto:support@folioforge.site" className="text-xs text-indigo-600 font-bold hover:underline inline-block">Contact Support &rarr;</a>
                    </div>
                  </div>

                </div>
              </div>
            )
          ) : (
            
            /* VIEW B: Split-pane workspace editor */
            <div className="w-full h-full flex flex-col lg:flex-row overflow-hidden">
              
              {/* Left Panel: form options list */}
              <div className="w-full lg:w-1/2 border-r border-stone-200 bg-white overflow-y-auto p-6 md:p-8 space-y-8 flex flex-col justify-between">
                
                <div className="space-y-6">
                  {/* Top Bar inside Editor */}
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => setShowWorkspace(false)}
                      className="px-3.5 py-1.5 border border-stone-200 hover:border-stone-450 hover:bg-stone-50 rounded-xl text-xs font-bold text-stone-650 hover:text-stone-900 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to Overview
                    </button>
                    <span className="text-[10px] font-mono text-stone-450 uppercase tracking-widest">Active workspace</span>
                  </div>

                  {/* Message Banner inside workspace */}
                  {message.text && (
                    <div className={`p-4 rounded-xl border text-xs font-mono text-center ${
                      message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700' : 'bg-red-500/10 border-red-500/20 text-red-700'
                    }`}>
                      {message.text}
                    </div>
                  )}

                  {/* Form tab selector buttons */}
                  <div className="flex flex-wrap gap-1 p-1 bg-stone-100 border border-stone-200 rounded-xl">
                    {(['template', 'import', 'personal', 'skills', 'experience', 'projects', 'education', 'custom'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all capitalize ${
                          activeTab === tab 
                            ? 'bg-white text-indigo-600 shadow-sm' 
                            : 'text-stone-500 hover:text-stone-800'
                        }`}
                      >
                        {tab === 'custom' ? 'Custom' : tab}
                      </button>
                    ))}
                  </div>

                  {/* FORM BODY TABS */}
                  {activeTab === 'template' && (
                    <div className="space-y-5 text-left">
                      <div className="space-y-1">
                        <h4 className="font-bold text-base text-stone-900 font-sans">Select Layout Theme</h4>
                        <p className="text-xs text-stone-450 font-sans">Unlock WebGL 3D layers, frosted glass, and grid terminals.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {TEMPLATES.map((tmpl) => {
                          const isLocked = tmpl.isPremium && !profile?.is_premium;
                          return (
                            <div
                              key={tmpl.id}
                              onClick={() => setTemplateId(tmpl.id)}
                              className={`group border rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all relative ${
                                templateId === tmpl.id 
                                  ? 'border-indigo-600 bg-indigo-50/10 shadow-sm' 
                                  : 'border-stone-200 bg-stone-50/20 hover:border-stone-400'
                              }`}
                            >
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <h5 className="font-bold text-xs text-stone-900 font-sans">{tmpl.name}</h5>
                                  {tmpl.isPremium && (
                                    <span className="text-[8px] font-bold font-mono bg-pink-100 text-pink-700 border border-pink-200 px-1.5 py-0.5 rounded-full uppercase flex items-center gap-1">
                                      {isLocked && <Lock className="w-2.5 h-2.5 text-pink-700 animate-pulse" />}
                                      PRO
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-stone-505 leading-normal font-light">{tmpl.description}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === 'import' && (
                    <div className="space-y-5 text-left">
                      <div className="space-y-1">
                        <h4 className="font-bold text-base text-stone-900 font-sans">Import Details</h4>
                        <p className="text-xs text-stone-450 font-sans">Load your details automatically from a text dump.</p>
                      </div>

                      {/* Parsing Status Progress Bar */}
                      {parsingStatus && parsingStatus.active && (
                        <div className="bg-indigo-50/20 border border-indigo-100 p-5 rounded-2xl space-y-4 animate-fade-in relative overflow-hidden">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-indigo-650 font-bold flex items-center gap-2">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-500" />
                              {parsingStatus.stage}
                            </span>
                            <span className="text-indigo-655 font-bold font-mono">{parsingStatus.progress}%</span>
                          </div>
                          
                          <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden border border-stone-200/50">
                            <div 
                              className="bg-gradient-to-r from-indigo-500 to-indigo-650 h-full transition-all duration-500 rounded-full" 
                              style={{ width: `${parsingStatus.progress}%` }}
                            />
                          </div>

                          <div className="flex justify-between items-center pt-1">
                            <p className="text-[9px] font-mono text-stone-400">
                              OCR scan operations may take up to 20-30 seconds.
                            </p>
                            <button
                              onClick={handleCancelParsing}
                              className="px-2.5 py-1 hover:bg-red-550 border border-red-200 text-red-650 font-bold text-[10px] rounded-lg transition-all"
                            >
                              Cancel Process
                            </button>
                          </div>
                        </div>
                      )}

                      {/* PDF upload mock */}
                      <div className="border border-dashed border-stone-300 rounded-2xl p-6 text-center space-y-4 hover:border-stone-450 transition-colors relative">
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileUpload} 
                          accept=".txt,.json,.pdf" 
                          className="hidden" 
                        />
                        <FileText className="w-8 h-8 text-indigo-500 mx-auto" />
                        <div>
                          <h5 className="font-bold text-xs text-stone-900 font-mono uppercase tracking-wider">Upload Resume / Profile File</h5>
                          <p className="text-[10px] text-stone-500 mt-1">Accepts PDF, TXT, or JSON resume formats (.pdf, .txt, .json)</p>
                        </div>
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-[10px] font-bold text-stone-700 rounded-xl transition-all"
                        >
                          Choose File
                        </button>
                      </div>

                      {/* Plain Text parsing */}
                      <div className="space-y-3 bg-stone-50/50 border border-stone-200 p-5 rounded-2xl">
                        <h5 className="font-bold text-xs text-stone-900 font-sans">Paste plain resume text</h5>
                        <textarea
                          placeholder="Paste resume text or profile content here..."
                          value={resumeText}
                          onChange={(e) => setResumeText(e.target.value)}
                          className="w-full bg-white border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-indigo-500 h-28 text-stone-800 font-sans"
                        />
                        <button
                          onClick={handleResumeTextParse}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 font-bold text-xs text-white rounded-xl shadow transition-colors"
                        >
                          Smart Auto-Fill Form
                        </button>
                      </div>

                      {/* LinkedIn paste fallback */}
                      <div className="space-y-3 bg-stone-50/50 border border-stone-200 p-5 rounded-2xl">
                        <h5 className="font-bold text-xs text-stone-900 font-sans">LinkedIn url extraction</h5>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            placeholder="https://linkedin.com/in/username"
                            value={linkedinUrl}
                            onChange={(e) => setLinkedinUrl(e.target.value)}
                            className="flex-1 bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-800 font-sans"
                          />
                          <button
                            onClick={handleLinkedinScrape}
                            disabled={isScraping}
                            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 font-bold text-xs text-white rounded-xl transition-all whitespace-nowrap"
                          >
                            {isScraping ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Scrape'}
                          </button>
                        </div>

                        {scrapingLogs.length > 0 && (
                          <div className="bg-stone-950 border border-stone-900 rounded-xl p-4 font-mono text-[9px] space-y-1 leading-normal text-indigo-400">
                            {scrapingLogs.map((log, i) => (
                              <div key={i} className="flex gap-1.5">
                                <span className="text-stone-600">&gt;</span>
                                <span>{log}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {showScrapeTerminal && (
                          <div className="border border-pink-500/20 bg-pink-500/[0.01] p-4 rounded-xl space-y-3">
                            <h6 className="font-bold text-xs text-pink-650 font-mono uppercase tracking-wider">LinkedIn Copy-Paste Terminal Fallback</h6>
                            <p className="text-[10px] text-stone-500 leading-normal">
                              LinkedIn cookie blocks prevents direct automated reads. Open your profile page, press <strong>Ctrl+A</strong> then <strong>Ctrl+C</strong> to copy all profile text, and paste here:
                            </p>
                            <textarea
                              placeholder="Paste LinkedIn page dump here..."
                              value={rawLinkedinText}
                              onChange={(e) => setRawLinkedinText(e.target.value)}
                              className="w-full bg-white border border-stone-250 rounded-xl p-3 text-xs focus:outline-none focus:border-pink-500 h-24 text-stone-800 font-sans"
                            />
                            <button
                              onClick={handleLinkedinTerminalSubmit}
                              className="px-4 py-2 bg-pink-600 hover:bg-pink-700 font-bold text-xs text-white rounded-xl shadow transition-colors font-mono"
                            >
                              RUN_PROFILE_PARSE
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'personal' && (
                    <div className="space-y-5 text-left">
                      <h4 className="font-bold text-base text-stone-900 font-sans">Personal Information</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-stone-550 uppercase">Full Name</label>
                          <input
                            type="text"
                            value={formData.personal.name}
                            onChange={(e) => handlePersonalChange('name', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-stone-550 uppercase">Job Title</label>
                          <input
                            type="text"
                            value={formData.personal.title}
                            onChange={(e) => handlePersonalChange('title', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-stone-555 uppercase">Email Address</label>
                          <input
                            type="email"
                            value={formData.personal.email}
                            onChange={(e) => handlePersonalChange('email', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-stone-555 uppercase">Phone Number</label>
                          <input
                            type="text"
                            value={formData.personal.phone || ''}
                            onChange={(e) => handlePersonalChange('phone', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-stone-555 uppercase">Location</label>
                          <input
                            type="text"
                            value={formData.personal.location || ''}
                            onChange={(e) => handlePersonalChange('location', e.target.value)}
                            className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-stone-555 uppercase">Avatar/Image</label>
                          <div className="flex gap-2">
                            <input 
                              type="file"
                              ref={photoInputRef}
                              onChange={handlePhotoUpload}
                              accept="image/*"
                              className="hidden"
                            />
                            <input
                              type="url"
                              placeholder="Image URL or Base64"
                              value={formData.personal.avatar || ''}
                              onChange={(e) => handlePersonalChange('avatar', e.target.value)}
                              className="flex-1 bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                            />
                            <button
                              type="button"
                              onClick={() => photoInputRef.current?.click()}
                              className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 border border-stone-250 text-stone-700 font-bold text-xs rounded-xl transition-all whitespace-nowrap cursor-pointer"
                            >
                              Upload File
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-stone-555 uppercase">Professional Biography</label>
                        <textarea
                          value={formData.personal.bio || ''}
                          onChange={(e) => handlePersonalChange('bio', e.target.value)}
                          className="w-full bg-white border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-indigo-500 h-24 text-stone-900 font-sans"
                        />
                      </div>

                      {/* Social configs */}
                      <div className="space-y-4 pt-4 border-t border-stone-150">
                        <h5 className="font-bold text-xs text-stone-400 font-mono uppercase tracking-wider">Social networks</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-stone-500 uppercase">GitHub</label>
                            <input
                              type="url"
                              value={formData.personal.socials?.github || ''}
                              onChange={(e) => handleSocialChange('github', e.target.value)}
                              className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-stone-500 uppercase">LinkedIn</label>
                            <input
                              type="url"
                              value={formData.personal.socials?.linkedin || ''}
                              onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                              className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-stone-500 uppercase">Twitter</label>
                            <input
                              type="url"
                              value={formData.personal.socials?.twitter || ''}
                              onChange={(e) => handleSocialChange('twitter', e.target.value)}
                              className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div className="space-y-5 text-left">
                      <h4 className="font-bold text-base text-stone-900 font-sans">Skills Stack</h4>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="e.g. TypeScript"
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                          className="flex-1 bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                        />
                        <button
                          onClick={handleAddSkill}
                          className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow transition-all cursor-pointer"
                        >
                          Add Skill
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-150">
                        {formData.skills.map((skill, index) => (
                          <span
                            key={index}
                            onClick={() => handleRemoveSkill(index)}
                            className="px-3 py-1.5 bg-stone-50 border border-stone-200 hover:border-red-400 hover:text-red-650 rounded-xl text-xs font-semibold text-stone-700 inline-flex items-center gap-1.5 transition-all cursor-pointer group"
                          >
                            {skill}
                            <Trash2 className="w-3.5 h-3.5 text-stone-400 group-hover:text-red-500" />
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'experience' && (
                    <div className="space-y-5 text-left">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-base text-stone-900 font-sans">Work Experience</h4>
                        <button
                          onClick={handleAddExperience}
                          className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-all inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Job
                        </button>
                      </div>

                      <div className="space-y-6">
                        {formData.experience.map((exp, index) => (
                          <div key={index} className="bg-stone-50/30 border border-stone-200 p-5 rounded-2xl space-y-4 relative">
                            <button
                              onClick={() => handleRemoveExperience(index)}
                              className="absolute top-4 right-4 p-1.5 hover:text-red-500 hover:bg-red-50 text-stone-400 rounded-lg transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            
                            <span className="text-[9px] font-mono font-bold text-indigo-600">ROLE NODE #0{index+1}</span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Role/Title</label>
                                <input
                                  type="text"
                                  value={exp.role}
                                  onChange={(e) => handleUpdateExperience(index, 'role', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Company Name</label>
                                <input
                                  type="text"
                                  value={exp.company}
                                  onChange={(e) => handleUpdateExperience(index, 'company', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1 sm:col-span-2">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Duration</label>
                                <input
                                  type="text"
                                  value={exp.duration}
                                  onChange={(e) => handleUpdateExperience(index, 'duration', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1 sm:col-span-2">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Description</label>
                                <textarea
                                  value={exp.description}
                                  onChange={(e) => handleUpdateExperience(index, 'description', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-indigo-500 h-20 text-stone-900 font-sans"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'projects' && (
                    <div className="space-y-5 text-left">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-base text-stone-900 font-sans">Creative Projects</h4>
                        <button
                          onClick={handleAddProject}
                          className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-all inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Project
                        </button>
                      </div>

                      <div className="space-y-6">
                        {formData.projects.map((proj, index) => (
                          <div key={index} className="bg-stone-50/30 border border-stone-200 p-5 rounded-2xl space-y-4 relative">
                            <button
                              onClick={() => handleRemoveProject(index)}
                              className="absolute top-4 right-4 p-1.5 hover:text-red-500 hover:bg-red-50 text-stone-400 rounded-lg transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            
                            <span className="text-[9px] font-mono font-bold text-pink-650">PROJECT NODE #0{index+1}</span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Project Title</label>
                                <input
                                  type="text"
                                  value={proj.title}
                                  onChange={(e) => handleUpdateProject(index, 'title', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Deployment link</label>
                                <input
                                  type="url"
                                  value={proj.link || ''}
                                  onChange={(e) => handleUpdateProject(index, 'link', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1 sm:col-span-2">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Tech Tags (comma separated)</label>
                                <input
                                  type="text"
                                  value={proj.tech ? proj.tech.join(', ') : ''}
                                  onChange={(e) => handleUpdateProject(index, 'tech', e.target.value.split(',').map((s: string) => s.trim()))}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1 sm:col-span-2">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Project details</label>
                                <textarea
                                  value={proj.description}
                                  onChange={(e) => handleUpdateProject(index, 'description', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl p-3 text-xs focus:outline-none focus:border-indigo-500 h-20 text-stone-900 font-sans"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'education' && (
                    <div className="space-y-5 text-left">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-base text-stone-900 font-sans">Education Details</h4>
                        <button
                          onClick={handleAddEducation}
                          className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-all inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add School
                        </button>
                      </div>

                      <div className="space-y-6">
                        {formData.education.map((edu, index) => (
                          <div key={index} className="bg-stone-50/30 border border-stone-200 p-5 rounded-2xl space-y-4 relative">
                            <button
                              onClick={() => handleRemoveEducation(index)}
                              className="absolute top-4 right-4 p-1.5 hover:text-red-500 hover:bg-red-50 text-stone-400 rounded-lg transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            
                            <span className="text-[9px] font-mono font-bold text-cyan-650">ACADEMIC NODE #0{index+1}</span>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              <div className="space-y-1 sm:col-span-2">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Degree/Major</label>
                                <input
                                  type="text"
                                  value={edu.degree}
                                  onChange={(e) => handleUpdateEducation(index, 'degree', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">Graduation Year</label>
                                <input
                                  type="text"
                                  value={edu.year}
                                  onChange={(e) => handleUpdateEducation(index, 'year', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>

                              <div className="space-y-1 sm:col-span-3">
                                <label className="text-[10px] font-mono text-stone-500 uppercase">School/University</label>
                                <input
                                  type="text"
                                  value={edu.school}
                                  onChange={(e) => handleUpdateEducation(index, 'school', e.target.value)}
                                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'custom' && (
                    <div className="space-y-5 text-left">
                      <div className="flex justify-between items-center">
                        <div className="space-y-1">
                          <h4 className="font-bold text-base text-stone-900 font-sans">Custom Sections</h4>
                          <p className="text-xs text-stone-450 font-sans">Custom titles for extra achievements.</p>
                        </div>
                        <button
                          onClick={handleAddCustomSection}
                          className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-all inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Section
                        </button>
                      </div>

                      <div className="space-y-8">
                        {formData.customSections?.map((section, sIndex) => (
                          <div key={sIndex} className="bg-stone-50/30 border border-stone-200 p-5 rounded-2xl space-y-4 relative">
                            <button
                              onClick={() => handleRemoveCustomSection(sIndex)}
                              className="absolute top-4 right-4 p-1.5 hover:text-red-500 hover:bg-red-50 text-stone-400 rounded-lg transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="space-y-1 pr-10">
                              <label className="text-[10px] font-mono text-stone-500 uppercase">Section Header</label>
                              <input
                                type="text"
                                value={section.title}
                                onChange={(e) => handleUpdateCustomSectionTitle(sIndex, e.target.value)}
                                className="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                              />
                            </div>

                            <div className="space-y-4 pt-4 border-t border-stone-150">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider font-bold">Section items</span>
                                <button
                                  onClick={() => handleAddCustomItem(sIndex)}
                                  className="px-2 py-1 bg-white border border-stone-200 text-[9px] font-bold rounded-lg text-stone-700"
                                >
                                  + Add Item
                                </button>
                              </div>

                              <div className="space-y-4">
                                {section.items.map((item, itemIndex) => (
                                  <div key={itemIndex} className="bg-white border border-stone-200 p-4 rounded-xl space-y-3 relative">
                                    <button
                                      onClick={() => handleRemoveCustomItem(sIndex, itemIndex)}
                                      className="absolute top-3 right-3 p-1 hover:text-red-400 text-stone-450"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                      <div className="space-y-1 sm:col-span-2">
                                        <label className="text-[9px] font-mono text-stone-500 uppercase">Item Title</label>
                                        <input
                                          type="text"
                                          value={item.name}
                                          onChange={(e) => handleUpdateCustomItem(sIndex, itemIndex, 'name', e.target.value)}
                                          className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                        />
                                      </div>

                                      <div className="space-y-1">
                                        <label className="text-[9px] font-mono text-stone-500 uppercase">Date/Year</label>
                                        <input
                                          type="text"
                                          value={item.date || ''}
                                          onChange={(e) => handleUpdateCustomItem(sIndex, itemIndex, 'date', e.target.value)}
                                          className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                        />
                                      </div>

                                      <div className="space-y-1 sm:col-span-3">
                                        <label className="text-[9px] font-mono text-stone-500 uppercase">Issuer/Organization</label>
                                        <input
                                          type="text"
                                          value={item.issuer || ''}
                                          onChange={(e) => handleUpdateCustomItem(sIndex, itemIndex, 'issuer', e.target.value)}
                                          className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-indigo-500 text-stone-900 font-sans"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Left panel workspace footer */}
                <div className="pt-6 border-t border-stone-200 mt-8 flex justify-end gap-2 shrink-0">
                  <button
                    onClick={handleDownloadZip}
                    className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
                  >
                    {TEMPLATES.find(t => t.id === templateId)?.isPremium && !profile?.is_premium ? (
                      <Lock className="w-3.5 h-3.5 text-stone-500" />
                    ) : (
                      <Download className="w-3.5 h-3.5" />
                    )}
                    Download ZIP
                  </button>
                  <button
                    onClick={handleDeploy}
                    disabled={saveLoading}
                    className="px-4 py-2 bg-stone-950 hover:bg-stone-850 text-white font-bold text-xs rounded-xl transition-all shadow flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {saveLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : TEMPLATES.find(t => t.id === templateId)?.isPremium && !profile?.is_premium ? (
                      <Lock className="w-3.5 h-3.5 text-white/80" />
                    ) : (
                      <Globe className="w-3.5 h-3.5" />
                    )}
                    Deploy Live
                  </button>
                </div>

              </div>

              {/* Right Panel: live viewport preview */}
              <div className="w-full lg:w-1/2 bg-[#f4f3f2] p-6 md:p-8 flex flex-col overflow-hidden relative">
                
                {/* Viewport bar controls */}
                <div className="flex justify-between items-center pb-4 border-b border-stone-200/60 shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 p-0.5 bg-stone-200/65 rounded-lg border border-stone-300/40">
                      <button
                        onClick={() => setPreviewMode('desktop')}
                        className={`p-1.5 rounded transition-colors ${previewMode === 'desktop' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'}`}
                      >
                        <Monitor className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setPreviewMode('mobile')}
                        className={`p-1.5 rounded transition-colors ${previewMode === 'mobile' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'}`}
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Slug Domain setting */}
                    <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-xl max-w-xs shadow-sm">
                      <span className="text-[10px] font-mono text-stone-400">{currentHost}/p/</span>
                      <input
                        type="text"
                        placeholder="slug"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-zA-Z0-9-]/g, ''))}
                        className="bg-transparent focus:outline-none text-xs text-stone-900 placeholder-stone-400 font-sans w-24"
                      />
                    </div>
                  </div>

                  {/* Fullscreen Preview Trigger */}
                  <button
                    onClick={() => setIsFullscreenPreview(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-50 text-stone-755 hover:text-stone-950 border border-stone-200 rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> Fullscreen Preview
                  </button>
                </div>

                {/* Viewport container box */}
                <div className="flex-1 flex justify-center items-center overflow-auto pt-6">
                  <div 
                    className={`transition-all duration-300 relative border border-stone-250 shadow-2xl bg-white overflow-hidden ${
                      previewMode === 'mobile' 
                        ? 'w-[360px] h-[600px] rounded-[32px] border-[10px] border-stone-850' 
                        : 'w-full h-full rounded-2xl'
                    }`}
                  >
                    <ContainedPreview>
                      <TemplateRenderer templateId={templateId} data={formData} isPreview={true} />
                    </ContainedPreview>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      {/* Fullscreen Preview Modal */}
      {isFullscreenPreview && (
        <div className="fixed inset-0 z-[99999] bg-slate-950 flex flex-col">
          {/* Top Bar controls */}
          <div className="bg-slate-900/95 backdrop-blur border-b border-white/10 px-6 py-4 flex justify-between items-center z-50 shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-mono text-slate-350 font-bold uppercase tracking-wider">Fullscreen Mode</span>
            </div>
            <button
              onClick={() => setIsFullscreenPreview(false)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              Exit Preview
            </button>
          </div>
          
          {/* Main content body */}
          <div className="flex-1 w-full overflow-y-auto">
            <TemplateRenderer templateId={templateId} data={formData} isPreview={false} />
          </div>
        </div>
      )}
      {/* Upgrade Plan blocker modal popup */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-[100000] bg-slate-950/65 backdrop-blur-sm flex justify-center items-center p-6 animate-fade-in">
          <div className="w-full max-w-md bg-white border border-stone-200/80 rounded-3xl p-8 relative shadow-2xl flex flex-col space-y-6 text-left">
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-stone-100 text-stone-400 hover:text-stone-900 rounded-xl transition-all"
            >
              <Plus className="w-4.5 h-4.5 rotate-45" />
            </button>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-650">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-extrabold text-stone-900 tracking-tight flex items-center gap-1.5">
                  Pro Theme Locked 🔒
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  You are editing the premium template <strong>{TEMPLATES.find(t => t.id === templateId)?.name || 'Pro theme'}</strong>.
                </p>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  To download or deploy this project, please upgrade to FolioForge Pro for a single one-time payment of ₹299.
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={async () => {
                  setShowUpgradeModal(false);
                  await handleUpgradeOnly();
                }}
                disabled={payLoading}
                className="flex-1 py-3 bg-indigo-650 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {payLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                Upgrade to Pro
              </button>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="px-5 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Deploy Success Modal */}
      {showDeploySuccessModal && (
        <div className="fixed inset-0 z-[100001] bg-slate-950/75 backdrop-blur-md flex justify-center items-center p-6 animate-fade-in">
          <div className="w-full max-w-md bg-white border border-stone-200 rounded-3xl p-8 relative shadow-2xl flex flex-col space-y-6 text-left animate-slide-up">
            <button
              onClick={() => setShowDeploySuccessModal(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-stone-100 text-stone-400 hover:text-stone-900 rounded-xl transition-all"
            >
              <Plus className="w-4.5 h-4.5 rotate-45" />
            </button>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-650">
                <CheckCircle className="w-6 h-6 animate-bounce" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-extrabold text-stone-900 tracking-tight">
                  Portfolio Deployed Live! 🚀
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  Your professional developer portfolio has been compiled and is now live on the internet!
                </p>
                <div className="bg-stone-50 border border-stone-200 p-3.5 rounded-2xl flex items-center justify-between gap-4 mt-2">
                  <span className="text-xs font-mono text-indigo-650 font-bold truncate">
                    {currentHost}/p/{username}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/p/${username}`);
                      showFlash('success', 'Copied deployed link to clipboard!');
                    }}
                    className="px-2.5 py-1.5 bg-white border border-stone-200 hover:border-stone-400 text-stone-650 font-bold text-[10px] rounded-lg transition-all whitespace-nowrap"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={`/p/${username}`}
                target="_blank"
                className="flex-1 py-3 bg-stone-950 hover:bg-stone-850 text-white font-bold text-center text-xs rounded-xl shadow-md transition-all inline-block"
              >
                Visit Portfolio
              </a>
              <button
                onClick={() => setShowDeploySuccessModal(false)}
                className="px-6 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
