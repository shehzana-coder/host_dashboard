
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Check } from 'lucide-react';
import { C } from '../styles/tokens';
import { BrandPanel, Field, LoadingDots } from '../components/auth/AuthComponents';

export default function LoginPage() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = {};
        if (!form.email) errs.email = 'Email is required';
        if (!form.password) errs.password = 'Password is required';
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        setTimeout(() => { setLoading(false); setSuccess(true); }, 1400);
    };

    return (
        <div style={{
            display: 'flex', height: '100vh', overflow: 'hidden',
            fontFamily: 'var(--font-body)',
            background: C.white,
        }}>
            {/* Left brand panel */}
            <div style={{ display: 'flex' }}>
                <BrandPanel />
            </div>

            {/* Right form panel */}
            <div style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '40px 32px', overflowY: 'auto',
                position: 'relative',
            }}>
                {/* Faint dot grid on right side too */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, rgba(206,206,206,0.18) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                    opacity: 0.22, pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: "url('/textures/noise.svg')",
                    backgroundRepeat: 'repeat',
                    backgroundSize: '240px 240px',
                    opacity: 0.08,
                    pointerEvents: 'none',
                    filter: 'invert(1)',
                }} />

                <div className="animate-in" style={{ width: '100%', maxWidth: 380, position: 'relative' }}>

                    {/* Heading */}
                    <div style={{ marginBottom: 32 }}>
                        <h1 style={{
                            fontSize: 24, fontWeight: 700, margin: '0 0 6px',
                            fontFamily: 'var(--font-display)',
                            color: C.textPrimary, letterSpacing: '-0.04em',
                        }}>
                            Welcome back
                        </h1>
                        <p style={{ fontSize: 14, color: C.textSecond, margin: 0 }}>
                            Sign in to your Vocalize dashboard
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <Field
                            label="Email address"
                            type="email"
                            placeholder="you@university.edu"
                            icon={Mail}
                            value={form.email}
                            onChange={set('email')}
                            error={errors.email}
                        />
                        <Field
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            icon={Lock}
                            value={form.password}
                            onChange={set('password')}
                            error={errors.password}
                        />

                        {/* Forgot password */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -6 }}>
                            <button type="button" style={{
                                fontSize: 12.5, fontWeight: 600, color: C.grey700,
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 0, fontFamily: 'var(--font-body)',
                                transition: 'color 0.13s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.color = C.blackDeep}
                                onMouseLeave={e => e.currentTarget.style.color = C.grey700}
                            >
                                Forgot password?
                            </button>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading || success}
                            style={{
                                width: '100%', height: 44,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                background: success ? C.green : C.black,
                                color: success ? C.black : C.white,
                                border: 'none',
                                borderRadius: 9, fontSize: 14, fontWeight: 600,
                                cursor: loading || success ? 'default' : 'pointer',
                                fontFamily: 'var(--font-body)',
                                boxShadow: `0 1px 3px ${success ? 'rgba(0,0,0,0.24)' : 'rgba(0,0,0,0.18)'}`,
                                transition: 'background 0.2s, transform 0.13s',
                                marginTop: 4,
                            }}
                            onMouseEnter={e => { if (!loading && !success) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)'; } }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 1px 3px ${success ? 'rgba(0,0,0,0.24)' : 'rgba(0,0,0,0.18)'}`; }}
                        >
                            {success ? (
                                <><Check size={16} /> Signed in!</>
                            ) : loading ? (
                                <LoadingDots />
                            ) : (
                                <>Sign in <ArrowRight size={15} /></>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
                        <div style={{ flex: 1, height: 1, background: C.border }} />
                        <span style={{ fontSize: 11.5, color: C.textMuted, fontWeight: 500 }}>or</span>
                        <div style={{ flex: 1, height: 1, background: C.border }} />
                    </div>

                    {/* SSO button */}
                    <button type="button" style={{
                        width: '100%', height: 42,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                        background: C.white, border: `1px solid ${C.border}`,
                        borderRadius: 9, fontSize: 13.5, fontWeight: 500,
                        color: C.textPrimary, cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        transition: 'background 0.13s, border-color 0.13s',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.borderDark; }}
                        onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = C.border; }}
                    >
                        {/* Google G */}
                        <svg width="16" height="16" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill={C.black} />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill={C.black} />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill={C.black} />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill={C.black} />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Sign up link */}
                    <p style={{ textAlign: 'center', fontSize: 13.5, color: C.textSecond, marginTop: 24 }}>
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            style={{
                                fontSize: 13.5, fontWeight: 600, color: C.black,
                                textDecoration: 'none',
                                transition: 'color 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = C.blackDeep}
                            onMouseLeave={e => e.currentTarget.style.color = C.black}
                        >
                            Create one free
                        </Link>
                    </p>
                </div>
            </div>
            <style>{`
                @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-in { animation: fadeInUp 0.6s ease both; }
                @media (max-width: 850px) {
                    div:has(> .BrandPanel) { display: none !important; }
                }
            `}</style>
        </div>
    );
}

