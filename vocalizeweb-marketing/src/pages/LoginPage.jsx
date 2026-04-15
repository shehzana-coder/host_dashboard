import { SK } from '../styles/tokens';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Check, AlertCircle } from 'lucide-react';
import { BrandPanel, LoadingDots } from '../components/auth/AuthComponents';
import { loginUser } from '../services/api';

export default function LoginPage() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = {};
        if (!form.email) errs.email = 'Email is required';
        if (!form.password) errs.password = 'Password is required';
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setApiError('');
        setLoading(true);
        try {
            const data = await loginUser({ email: form.email, password: form.password });
            // Persist token for downstream dashboard use
            localStorage.setItem('vw_token', data.token);
            localStorage.setItem('vw_user', JSON.stringify(data.user));
            setSuccess(true);
        } catch (err) {
            setApiError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            display: 'flex', height: '100vh', overflow: 'hidden',
            fontFamily: 'Roboto, sans-serif',
            background: SK.white,
        }}>

            {/* ── Left brand panel (unchanged component, sky-themed wrapper) ── */}
            <div style={{ display: 'flex' }}>
                <BrandPanel />
            </div>

            {/* ── Right form panel ─────────────────────────────────────────── */}
            <div style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '40px 32px', overflowY: 'auto',
                position: 'relative',
                background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 55%, ${SK.deepNavy} 100%)`,
            }}>

                {/* Dot grid */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `radial-gradient(circle, ${SK.borderDark} 1px, transparent 1px)`,
                    backgroundSize: '22px 22px',
                    opacity: 0.4, pointerEvents: 'none',
                }} />

                {/* Top-center glow */}
                <div style={{
                    position: 'absolute', top: -120, left: '50%', transform: 'translateX(-50%)',
                    width: 600, height: 500, borderRadius: '50%',
                    background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />
                {/* Bottom-right accent glow */}
                <div style={{
                    position: 'absolute', bottom: -80, right: '10%',
                    width: 360, height: 360, borderRadius: '50%',
                    background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />

                {/* Form card */}
                <div className="animate-in" style={{
                    width: '100%', maxWidth: 400, position: 'relative',
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid ${SK.borderDark}`,
                    borderRadius: 20,
                    padding: '40px 36px 36px',
                    backdropFilter: 'blur(12px)',
                    boxShadow: `0 0 0 1px ${SK.borderLight}, 0 24px 64px rgba(0,0,0,0.35), 0 4px 16px rgba(14,165,233,0.07)`,
                }}>

                    {/* Sky accent bar at top of card */}
                    <div style={{
                        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                        width: 64, height: 3, borderRadius: '0 0 4px 4px',
                        background: `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`,
                        boxShadow: '0 0 12px rgba(14,165,233,0.5)',
                    }} />

                    {/* Heading */}
                    <div style={{ marginBottom: 32 }}>
                        <h1 style={{
                            fontSize: 24, fontWeight: 700, margin: '0 0 6px',
                            fontFamily: 'Roboto, sans-serif',
                            color: SK.textWhite, letterSpacing: '-0.04em',
                        }}>
                            Welcome back
                        </h1>
                        <p style={{ fontSize: 14, color: SK.textMuted, margin: 0 }}>
                            Sign in to your Vocalize dashboard
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                        {/* Email field */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: SK.sky300, letterSpacing: '0.02em' }}>
                                Email address
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={15} color={SK.sky400} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                <input
                                    type="email"
                                    placeholder="you@university.edu"
                                    value={form.email}
                                    onChange={set('email')}
                                    style={{
                                        width: '100%', boxSizing: 'border-box',
                                        height: 42, paddingLeft: 38, paddingRight: 14,
                                        background: 'rgba(255,255,255,0.06)',
                                        border: `1px solid ${errors.email ? 'rgba(239,68,68,0.6)' : SK.borderDark}`,
                                        borderRadius: 9,
                                        fontSize: 13.5, color: SK.textWhite,
                                        fontFamily: 'Roboto, sans-serif',
                                        outline: 'none',
                                        transition: 'border-color 0.15s, box-shadow 0.15s',
                                    }}
                                    onFocus={e => { e.target.style.borderColor = SK.sky400; e.target.style.boxShadow = '0 0 0 3px rgba(14,165,233,0.15)'; }}
                                    onBlur={e => { e.target.style.borderColor = errors.email ? 'rgba(239,68,68,0.6)' : SK.borderDark; e.target.style.boxShadow = 'none'; }}
                                />
                            </div>
                            {errors.email && <p style={{ fontSize: 11.5, color: 'rgba(239,68,68,0.9)', margin: 0 }}>{errors.email}</p>}
                        </div>

                        {/* Password field */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: SK.sky300, letterSpacing: '0.02em' }}>
                                Password
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={15} color={SK.sky400} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={set('password')}
                                    style={{
                                        width: '100%', boxSizing: 'border-box',
                                        height: 42, paddingLeft: 38, paddingRight: 14,
                                        background: 'rgba(255,255,255,0.06)',
                                        border: `1px solid ${errors.password ? 'rgba(239,68,68,0.6)' : SK.borderDark}`,
                                        borderRadius: 9,
                                        fontSize: 13.5, color: SK.textWhite,
                                        fontFamily: 'Roboto, sans-serif',
                                        outline: 'none',
                                        transition: 'border-color 0.15s, box-shadow 0.15s',
                                    }}
                                    onFocus={e => { e.target.style.borderColor = SK.sky400; e.target.style.boxShadow = '0 0 0 3px rgba(14,165,233,0.15)'; }}
                                    onBlur={e => { e.target.style.borderColor = errors.password ? 'rgba(239,68,68,0.6)' : SK.borderDark; e.target.style.boxShadow = 'none'; }}
                                />
                            </div>
                            {errors.password && <p style={{ fontSize: 11.5, color: 'rgba(239,68,68,0.9)', margin: 0 }}>{errors.password}</p>}
                        </div>

                        {/* Forgot password */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -6 }}>
                            <button type="button" style={{
                                fontSize: 12.5, fontWeight: 600, color: SK.sky300,
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 0, fontFamily: 'Roboto, sans-serif',
                                transition: 'color 0.13s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.color = SK.sky200}
                                onMouseLeave={e => e.currentTarget.style.color = SK.sky300}
                            >
                                Forgot password?
                            </button>
                        </div>

                        {/* API error */}
                        {apiError && (
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                padding: '10px 14px',
                                background: 'rgba(239,68,68,0.10)',
                                border: '1px solid rgba(239,68,68,0.30)',
                                borderRadius: 9, fontSize: 13,
                                color: '#fca5a5',
                            }}>
                                <AlertCircle size={14} style={{ flexShrink: 0 }} />
                                {apiError}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading || success}
                            style={{
                                width: '100%', height: 44,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                background: success
                                    ? 'rgba(34,197,94,0.15)'
                                    : `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                color: success ? SK.green : SK.white,
                                border: success ? '1px solid rgba(34,197,94,0.3)' : 'none',
                                borderRadius: 9, fontSize: 14, fontWeight: 600,
                                cursor: loading || success ? 'default' : 'pointer',
                                fontFamily: 'Roboto, sans-serif',
                                boxShadow: success ? 'none' : '0 4px 20px rgba(14,165,233,0.4)',
                                transition: 'box-shadow 0.2s, transform 0.13s',
                                marginTop: 4,
                            }}
                            onMouseEnter={e => { if (!loading && !success) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(14,165,233,0.6)'; } }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = success ? 'none' : '0 4px 20px rgba(14,165,233,0.4)'; }}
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
                        <div style={{ flex: 1, height: 1, background: SK.borderDark }} />
                        <span style={{ fontSize: 11.5, color: SK.textMuted, fontWeight: 500 }}>or</span>
                        <div style={{ flex: 1, height: 1, background: SK.borderDark }} />
                    </div>

                    {/* SSO / Google button */}
                    <button type="button" style={{
                        width: '100%', height: 42,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                        background: 'rgba(255,255,255,0.06)',
                        border: `1px solid ${SK.borderDark}`,
                        borderRadius: 9, fontSize: 13.5, fontWeight: 500,
                        color: SK.textSky, cursor: 'pointer',
                        fontFamily: 'Roboto, sans-serif',
                        transition: 'background 0.13s, border-color 0.13s',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.11)'; e.currentTarget.style.borderColor = SK.sky400; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = SK.borderDark; }}
                    >
                        {/* Google G — white-tinted paths on dark bg */}
                        <svg width="16" height="16" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill={SK.sky300} />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill={SK.sky200} />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill={SK.sky300} />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill={SK.sky400} />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Sign up link */}
                    <p style={{ textAlign: 'center', fontSize: 13.5, color: SK.textMuted, marginTop: 24 }}>
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            style={{
                                fontSize: 13.5, fontWeight: 600, color: SK.sky300,
                                textDecoration: 'none',
                                transition: 'color 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = SK.sky200}
                            onMouseLeave={e => e.currentTarget.style.color = SK.sky300}
                        >
                            Create one free
                        </Link>
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-in { animation: fadeInUp 0.6s ease both; }
                input::placeholder { color: rgba(186,230,253,0.35); }
                input:-webkit-autofill {
                    -webkit-box-shadow: 0 0 0px 1000px rgba(14,34,64,0.95) inset !important;
                    -webkit-text-fill-color: #e0f2fe !important;
                }
                @media (max-width: 850px) {
                    div:has(> .BrandPanel) { display: none !important; }
                }
            `}</style>
        </div>
    );
}


