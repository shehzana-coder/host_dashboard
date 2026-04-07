import React, { useState } from 'react';
import { Mic, Eye, EyeOff, ArrowRight, Check, Mail, Lock, User, Building } from 'lucide-react';

/* ── Tokens — identical to dashboard ───────────────────────────────────── */
const t = {
    white: '#FFFFFF',
    surface: '#FAFAFA',
    border: '#E5E7EB',
    blue: '#2563EB',
    blueHover: '#1D4ED8',
    blue50: '#EFF6FF',
    blue100: '#DBEAFE',
    blue200: '#BFDBFE',
    blue300: '#93C5FD',
    textPrimary: '#111827',
    textSecond: '#6B7280',
    textMuted: '#9CA3AF',
    green: '#10B981',
    red: '#EF4444',
};

/* ── Shared field component ─────────────────────────────────────────────── */
const Field = ({ label, type = 'text', placeholder, icon: Icon, value, onChange, error, hint }) => {
    const [focused, setFocused] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const isPass = type === 'password';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: t.textSecond, letterSpacing: '0.01em' }}>
                {label}
            </label>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '0 13px',
                background: focused ? t.white : t.surface,
                border: `1px solid ${error ? t.red : focused ? t.blue300 : t.border}`,
                borderRadius: 9,
                boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(239,68,68,0.10)' : 'rgba(37,99,235,0.10)'}` : 'none',
                transition: 'all 0.15s',
                height: 42,
            }}>
                {Icon && <Icon size={14} color={focused ? t.blue : t.textMuted} style={{ flexShrink: 0, transition: 'color 0.15s' }} />}
                <input
                    type={isPass && showPass ? 'text' : type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={{
                        flex: 1, border: 'none', outline: 'none',
                        background: 'transparent',
                        fontSize: 13.5, color: t.textPrimary,
                        fontFamily: 'var(--font-body)',
                    }}
                />
                {isPass && (
                    <button
                        type="button"
                        onClick={() => setShowPass(v => !v)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, color: t.textMuted, display: 'flex' }}
                    >
                        {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                )}
            </div>
            {(error || hint) && (
                <p style={{ fontSize: 11.5, margin: 0, color: error ? t.red : t.textMuted }}>{error || hint}</p>
            )}
        </div>
    );
};

/* ── Left panel — same for both pages ──────────────────────────────────── */
const BrandPanel = () => (
    <div style={{
        width: 420, flexShrink: 0,
        background: t.blue,
        display: 'flex', flexDirection: 'column',
        padding: '48px 44px',
        position: 'relative', overflow: 'hidden',
    }}>
        {/* Subtle dot-grid overlay */}
        <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.10) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            pointerEvents: 'none',
        }} />

        {/* Top-right glow blob */}
        <div style={{
            position: 'absolute', top: -60, right: -60,
            width: 260, height: 260, borderRadius: '50%',
            background: 'rgba(255,255,255,0.07)',
            pointerEvents: 'none',
        }} />
        <div style={{
            position: 'absolute', bottom: -40, left: -40,
            width: 200, height: 200, borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
            pointerEvents: 'none',
        }} />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'auto', position: 'relative' }}>
            <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <Mic size={17} color="#fff" />
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                Vocalize
            </span>
        </div>

        {/* Hero text */}
        <div style={{ position: 'relative', marginBottom: 48 }}>
            <h2 style={{
                fontSize: 30, fontWeight: 700, color: '#fff',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em', lineHeight: 1.2,
                margin: '0 0 14px',
            }}>
                Your AI voice<br />assistant, ready<br />to deploy.
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, margin: 0 }}>
                Embed an intelligent voice interface on any website in minutes. No code required.
            </p>
        </div>

        {/* Feature bullets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            {[
                'Real-time voice & text interactions',
                'Custom knowledge base integration',
                'Live analytics & session logs',
                'One-line embed code',
            ].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: 'rgba(255,255,255,0.18)',
                        border: '1px solid rgba(255,255,255,0.28)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <Check size={10} color="#fff" strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.82)', fontWeight: 500 }}>{f}</span>
                </div>
            ))}
        </div>
    </div>
);

/* ══════════════════════════════════════════════════════════════════════════
   LOGIN PAGE
══════════════════════════════════════════════════════════════════════════ */
export const LoginPage = ({ onNavigateToSignup }) => {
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
            background: t.white,
        }}>
            {/* Left brand panel */}
            <BrandPanel />

            {/* Right form panel */}
            <div style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '40px 32px', overflowY: 'auto',
                position: 'relative',
            }}>
                {/* Faint dot grid on right side too */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, #E5E7EB 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                    opacity: 0.45, pointerEvents: 'none',
                }} />

                <div className="animate-in" style={{ width: '100%', maxWidth: 380, position: 'relative' }}>

                    {/* Heading */}
                    <div style={{ marginBottom: 32 }}>
                        <h1 style={{
                            fontSize: 24, fontWeight: 700, margin: '0 0 6px',
                            fontFamily: 'var(--font-display)',
                            color: t.textPrimary, letterSpacing: '-0.03em',
                        }}>
                            Welcome back
                        </h1>
                        <p style={{ fontSize: 14, color: t.textSecond, margin: 0 }}>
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
                                fontSize: 12.5, fontWeight: 600, color: t.blue,
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 0, fontFamily: 'var(--font-body)',
                                transition: 'color 0.13s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.color = t.blueHover}
                                onMouseLeave={e => e.currentTarget.style.color = t.blue}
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
                                background: success ? t.green : t.blue,
                                color: '#fff', border: 'none',
                                borderRadius: 9, fontSize: 14, fontWeight: 600,
                                cursor: loading || success ? 'default' : 'pointer',
                                fontFamily: 'var(--font-body)',
                                boxShadow: `0 1px 3px ${success ? 'rgba(16,185,129,0.28)' : 'rgba(37,99,235,0.25)'}`,
                                transition: 'background 0.2s, transform 0.13s',
                                marginTop: 4,
                            }}
                            onMouseEnter={e => { if (!loading && !success) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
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
                        <div style={{ flex: 1, height: 1, background: t.border }} />
                        <span style={{ fontSize: 11.5, color: t.textMuted, fontWeight: 500 }}>or</span>
                        <div style={{ flex: 1, height: 1, background: t.border }} />
                    </div>

                    {/* SSO button */}
                    <button type="button" style={{
                        width: '100%', height: 42,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                        background: t.white, border: `1px solid ${t.border}`,
                        borderRadius: 9, fontSize: 13.5, fontWeight: 500,
                        color: t.textPrimary, cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        transition: 'background 0.13s, border-color 0.13s',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = t.surface; e.currentTarget.style.borderColor = '#D1D5DB'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.borderColor = t.border; }}
                    >
                        {/* Google G */}
                        <svg width="16" height="16" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Sign up link */}
                    <p style={{ textAlign: 'center', fontSize: 13.5, color: t.textSecond, marginTop: 24 }}>
                        Don't have an account?{' '}
                        <button
                            type="button"
                            onClick={onNavigateToSignup}
                            style={{
                                fontSize: 13.5, fontWeight: 600, color: t.blue,
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 0, fontFamily: 'var(--font-body)',
                                transition: 'color 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = t.blueHover}
                            onMouseLeave={e => e.currentTarget.style.color = t.blue}
                        >
                            Create one free
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

/* ══════════════════════════════════════════════════════════════════════════
   SIGNUP PAGE
══════════════════════════════════════════════════════════════════════════ */
export const SignupPage = ({ onNavigateToLogin }) => {
    const [form, setForm] = useState({ name: '', org: '', email: '', password: '', confirm: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [step, setStep] = useState(1); // 1 = account info, 2 = org info

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const validateStep1 = () => {
        const errs = {};
        if (!form.email) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
        if (!form.password) errs.password = 'Password is required';
        else if (form.password.length < 8) errs.password = 'At least 8 characters';
        if (form.confirm !== form.password) errs.confirm = 'Passwords do not match';
        return errs;
    };

    const handleNext = (e) => {
        e.preventDefault();
        const errs = validateStep1();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setStep(2);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = {};
        if (!form.name) errs.name = 'Your name is required';
        if (!form.org) errs.org = 'Organisation name is required';
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        setTimeout(() => { setLoading(false); setSuccess(true); }, 1400);
    };

    /* Password strength */
    const strength = (() => {
        const p = form.password;
        if (!p) return 0;
        let s = 0;
        if (p.length >= 8) s++;
        if (/[A-Z]/.test(p)) s++;
        if (/[0-9]/.test(p)) s++;
        if (/[^A-Za-z0-9]/.test(p)) s++;
        return s;
    })();
    const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
    const strengthColor = ['', t.red, '#F59E0B', '#3B82F6', t.green][strength];

    return (
        <div style={{
            display: 'flex', height: '100vh', overflow: 'hidden',
            fontFamily: 'var(--font-body)',
            background: t.white,
        }}>
            {/* Left brand panel */}
            <BrandPanel />

            {/* Right form panel */}
            <div style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '40px 32px', overflowY: 'auto',
                position: 'relative',
            }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, #E5E7EB 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                    opacity: 0.45, pointerEvents: 'none',
                }} />

                <div className="animate-in" style={{ width: '100%', maxWidth: 400, position: 'relative' }}>

                    {/* Step indicator */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
                        {[1, 2].map(n => (
                            <React.Fragment key={n}>
                                <div style={{
                                    width: 26, height: 26, borderRadius: '50%',
                                    background: step >= n ? t.blue : t.surface,
                                    border: `1.5px solid ${step >= n ? t.blue : t.border}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s',
                                }}>
                                    {step > n
                                        ? <Check size={12} color="#fff" strokeWidth={2.5} />
                                        : <span style={{ fontSize: 11, fontWeight: 700, color: step === n ? '#fff' : t.textMuted, fontFamily: 'var(--font-mono)' }}>{n}</span>
                                    }
                                </div>
                                <span style={{ fontSize: 11.5, fontWeight: step === n ? 600 : 400, color: step === n ? t.textPrimary : t.textMuted }}>
                                    {n === 1 ? 'Account' : 'Organisation'}
                                </span>
                                {n < 2 && <div style={{ flex: 1, height: 1, background: step > 1 ? t.blue200 : t.border, transition: 'background 0.2s' }} />}
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Heading */}
                    <div style={{ marginBottom: 28 }}>
                        <h1 style={{
                            fontSize: 24, fontWeight: 700, margin: '0 0 6px',
                            fontFamily: 'var(--font-display)',
                            color: t.textPrimary, letterSpacing: '-0.03em',
                        }}>
                            {step === 1 ? 'Create your account' : 'About your organisation'}
                        </h1>
                        <p style={{ fontSize: 14, color: t.textSecond, margin: 0 }}>
                            {step === 1 ? 'Set up your Vocalize login credentials' : 'Help us personalise your experience'}
                        </p>
                    </div>

                    {/* Step 1: credentials */}
                    {step === 1 && (
                        <form onSubmit={handleNext} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <Field label="Email address" type="email" placeholder="you@university.edu"
                                icon={Mail} value={form.email} onChange={set('email')} error={errors.email} />

                            <div>
                                <Field label="Password" type="password" placeholder="Min. 8 characters"
                                    icon={Lock} value={form.password} onChange={set('password')} error={errors.password} />
                                {/* Strength bar */}
                                {form.password && (
                                    <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            {[1, 2, 3, 4].map(n => (
                                                <div key={n} style={{
                                                    flex: 1, height: 3, borderRadius: 999,
                                                    background: strength >= n ? strengthColor : t.border,
                                                    transition: 'background 0.2s',
                                                }} />
                                            ))}
                                        </div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: strengthColor }}>{strengthLabel}</span>
                                    </div>
                                )}
                            </div>

                            <Field label="Confirm password" type="password" placeholder="Repeat your password"
                                icon={Lock} value={form.confirm} onChange={set('confirm')} error={errors.confirm} />

                            <button type="submit" style={{
                                width: '100%', height: 44,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                background: t.blue, color: '#fff', border: 'none',
                                borderRadius: 9, fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                boxShadow: '0 1px 3px rgba(37,99,235,0.25)',
                                transition: 'background 0.13s, transform 0.13s',
                                marginTop: 4,
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = t.blueHover; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Continue <ArrowRight size={15} />
                            </button>
                        </form>
                    )}

                    {/* Step 2: org info */}
                    {step === 2 && (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <Field label="Your full name" type="text" placeholder="Dr. Jane Smith"
                                icon={User} value={form.name} onChange={set('name')} error={errors.name} />

                            <Field label="Organisation / University" type="text" placeholder="Namal University"
                                icon={Building} value={form.org} onChange={set('org')} error={errors.org}
                                hint="This will appear on your dashboard profile." />

                            {/* Plan selector */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                <label style={{ fontSize: 12, fontWeight: 600, color: t.textSecond }}>Plan</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                    {[
                                        { id: 'starter', label: 'Starter', sub: 'Up to 5k queries/mo', price: 'Free' },
                                        { id: 'scale', label: 'Scale', sub: 'Unlimited queries', price: '$49/mo' },
                                    ].map(plan => (
                                        <div key={plan.id} style={{
                                            padding: '12px 14px',
                                            border: `2px solid ${plan.id === 'starter' ? t.blue200 : t.border}`,
                                            background: plan.id === 'starter' ? t.blue50 : t.surface,
                                            borderRadius: 9, cursor: 'pointer',
                                            transition: 'all 0.14s',
                                        }}
                                            onMouseEnter={e => { e.currentTarget.style.borderColor = t.blue300; }}
                                            onMouseLeave={e => { e.currentTarget.style.borderColor = plan.id === 'starter' ? t.blue200 : t.border; }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 3 }}>
                                                <span style={{ fontSize: 13, fontWeight: 700, color: plan.id === 'starter' ? t.blue : t.textPrimary }}>
                                                    {plan.label}
                                                </span>
                                                <span style={{
                                                    fontSize: 11, fontWeight: 700,
                                                    color: plan.id === 'starter' ? t.blue : t.textSecond,
                                                    fontFamily: 'var(--font-mono)'
                                                }}>
                                                    {plan.price}
                                                </span>
                                            </div>
                                            <p style={{ fontSize: 11.5, color: t.textMuted, margin: 0 }}>{plan.sub}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                                {/* Back */}
                                <button type="button" onClick={() => setStep(1)} style={{
                                    flex: 1, height: 44,
                                    background: t.white, border: `1px solid ${t.border}`,
                                    borderRadius: 9, fontSize: 14, fontWeight: 500,
                                    color: t.textSecond, cursor: 'pointer',
                                    fontFamily: 'var(--font-body)',
                                    transition: 'background 0.13s, color 0.13s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = t.surface; e.currentTarget.style.color = t.textPrimary; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.color = t.textSecond; }}
                                >
                                    Back
                                </button>

                                {/* Submit */}
                                <button type="submit" disabled={loading || success} style={{
                                    flex: 2, height: 44,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                    background: success ? t.green : t.blue,
                                    color: '#fff', border: 'none',
                                    borderRadius: 9, fontSize: 14, fontWeight: 600,
                                    cursor: loading || success ? 'default' : 'pointer',
                                    fontFamily: 'var(--font-body)',
                                    boxShadow: `0 1px 3px ${success ? 'rgba(16,185,129,0.28)' : 'rgba(37,99,235,0.25)'}`,
                                    transition: 'background 0.2s, transform 0.13s',
                                }}
                                    onMouseEnter={e => { if (!loading && !success) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
                                >
                                    {success ? (
                                        <><Check size={16} /> Account created!</>
                                    ) : loading ? (
                                        <LoadingDots />
                                    ) : (
                                        <>Create account <ArrowRight size={15} /></>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Login link */}
                    <p style={{ textAlign: 'center', fontSize: 13.5, color: t.textSecond, marginTop: 24 }}>
                        Already have an account?{' '}
                        <button
                            type="button"
                            onClick={onNavigateToLogin}
                            style={{
                                fontSize: 13.5, fontWeight: 600, color: t.blue,
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 0, fontFamily: 'var(--font-body)',
                                transition: 'color 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = t.blueHover}
                            onMouseLeave={e => e.currentTarget.style.color = t.blue}
                        >
                            Sign in
                        </button>
                    </p>

                    {/* Terms */}
                    <p style={{ textAlign: 'center', fontSize: 11.5, color: t.textMuted, marginTop: 14, lineHeight: 1.6 }}>
                        By creating an account you agree to our{' '}
                        <span style={{ color: t.blue, cursor: 'pointer', fontWeight: 500 }}>Terms of Service</span>
                        {' '}and{' '}
                        <span style={{ color: t.blue, cursor: 'pointer', fontWeight: 500 }}>Privacy Policy</span>.
                    </p>
                </div>
            </div>
        </div>
    );
};

/* ── Animated loading dots ───────────────────────────────────────────────── */
const LoadingDots = () => (
    <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        {[0, 1, 2].map(i => (
            <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'rgba(255,255,255,0.8)',
                animation: 'pulse 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
            }} />
        ))}
        <style>{`@keyframes pulse { 0%,100%{opacity:0.35;transform:scale(0.8)} 50%{opacity:1;transform:scale(1)} }`}</style>
    </span>
);

/* ══════════════════════════════════════════════════════════════════════════
   ROOT — toggles between Login and Signup
══════════════════════════════════════════════════════════════════════════ */
const AuthPages = () => {
    const [page, setPage] = useState('login');
    return page === 'login'
        ? <LoginPage onNavigateToSignup={() => setPage('signup')} />
        : <SignupPage onNavigateToLogin={() => setPage('login')} />;
};

export default AuthPages;
