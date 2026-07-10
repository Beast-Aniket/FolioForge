'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Mouse hover cursor coordinates for gradient pointing glow
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const [actionParam, setActionParam] = useState<string | null>(null);

  // Parse URL search parameters on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setActionParam(params.get('action'));
    }
  }, []);

  // Check if user is already logged in
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const nextParam = actionParam ? `?action=${actionParam}` : '';
        router.push(`/dashboard${nextParam}`);
      }
    };
    checkUser();
  }, [router, actionParam]);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      
      const nextParam = actionParam ? `?action=${actionParam}` : '';
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent('/dashboard' + nextParam)}`,
        },
      });

      if (authError) throw authError;
    } catch (err: any) {
      setError(err.message || 'Failed to initialize Google Login.');
      setLoading(false);
    }
  };

  const handleCredentialsAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all credentials fields.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      if (isLogin) {
        // Sign in
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;

        const nextParam = actionParam ? `?action=${actionParam}` : '';
        router.push(`/dashboard${nextParam}`);
      } else {
        // Sign up
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        });

        if (signUpError) throw signUpError;

        setSuccess('Account created successfully! You can now log in.');
        setIsLogin(true);
        setPassword('');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-center items-center p-6 relative overflow-hidden selection:bg-indigo-500 selection:text-white"
    >
      {/* Dynamic Cursor Gradient Pointer Glow */}
      <div 
        className="absolute pointer-events-none rounded-full w-[450px] h-[450px] bg-indigo-500/10 blur-[90px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 z-0"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`
        }}
      />

      {/* Backdrop glowing blurs */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-fuchsia-500/5 blur-[150px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900/55 backdrop-blur-xl border border-white/8 rounded-3xl p-8 relative z-10 flex flex-col space-y-8 shadow-2xl">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-white font-mono">
            FOLIOFORGE AUTH
          </h1>
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Connect system nodes</p>
        </div>

        {/* Errors / Success notifications */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-450 text-xs py-3.5 px-4 rounded-2xl text-center font-mono">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs py-3.5 px-4 rounded-2xl text-center font-mono">
            {success}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleCredentialsAuth} className="space-y-5">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 pl-1 tracking-wider uppercase">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-950/40 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition-colors"
                required={!isLogin}
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 pl-1 tracking-wider uppercase">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-600">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950/40 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 pl-1 tracking-wider uppercase">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-600">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950/40 border border-white/10 rounded-2xl pl-11 pr-12 py-3 text-sm focus:outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-650 hover:to-pink-650 text-white font-bold rounded-2xl py-3.5 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-lg shadow-indigo-500/10"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isLogin ? (
              'Sign In'
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        {/* OR Separator */}
        <div className="flex items-center gap-4 text-xs font-mono text-slate-600">
          <div className="h-px flex-1 bg-white/5"></div>
          <span>OR AUTHORIZE PROVIDER</span>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>

        {/* Google OAuth Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full py-3 bg-white hover:bg-slate-100 disabled:bg-slate-350 text-slate-950 font-bold rounded-2xl transition-colors flex items-center justify-center gap-2.5 shadow-lg shadow-white/5 cursor-pointer disabled:opacity-50"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.52 4.114-5.28 4.114-3.418 0-6.19-2.772-6.19-6.19 0-3.417 2.772-6.19 6.19-6.19 1.483 0 2.844.525 3.92 1.4L20.8 4.7C18.5 2.5 15.6 1.2 12.24 1.2 6.252 1.2 1.4 6.052 1.4 12.04c0 5.987 4.852 10.84 10.84 10.84 6.275 0 10.428-4.407 10.428-10.602 0-.712-.082-1.238-.225-1.993H12.24z"
            />
          </svg>
          Sign In with Google
        </button>

        {/* Toggle Login/Signup */}
        <div className="text-center font-mono">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setSuccess('');
            }}
            className="text-xs text-slate-500 hover:text-indigo-400 transition-colors uppercase tracking-wider"
          >
            {isLogin ? "Don't have an account? Register" : 'Already registered? Login'}
          </button>
        </div>
      </div>
    </div>
  );
}
