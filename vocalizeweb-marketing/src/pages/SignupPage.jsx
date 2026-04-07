
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Building, ArrowRight, Check } from 'lucide-react';
import { C } from '../styles/tokens';
import { BrandPanel, Field, LoadingDots } from '../components/auth/AuthComponents';

export default function SignupPage() {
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
    const strengthColor = ['', C.red, C.amber, C.grey700, C.green][strength];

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

                <div className="animate-in" style={{ width: '100%', maxWidth: 400, position: 'relative' }}>

                    {/* Step indicator */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
                        {[1, 2].map(n => (
                            <React.Fragment key={n}>
                                <div style={{
                                    width: 26, height: 26, borderRadius: '50%',
                                    background: step >= n ? C.surfaceAlt : C.surface,
                                    border: `1.5px solid ${step >= n ? C.black : C.border}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s',
                                }}>
                                    {step > n
                                        ? <Check size={12} color={C.black} strokeWidth={2.5} />
                                        : <span style={{ fontSize: 11, fontWeight: 700, color: step === n ? C.black : C.textMuted, fontFamily: 'var(--font-mono)' }}>{n}</span>
                                    }
                                </div>
                                <span style={{ fontSize: 11.5, fontWeight: step === n ? 600 : 400, color: step === n ? C.textPrimary : C.textMuted }}>
                                    {n === 1 ? 'Account' : 'Organisation'}
                                </span>
                                {n < 2 && <div style={{ flex: 1, height: 1, background: step > 1 ? C.black : C.border, transition: 'background 0.2s' }} />}
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Heading */}
                    <div style={{ marginBottom: 28 }}>
                        <h1 style={{
                            fontSize: 24, fontWeight: 700, margin: '0 0 6px',
                            fontFamily: 'var(--font-display)',
                            color: C.textPrimary, letterSpacing: '-0.04em',
                        }}>
                            {step === 1 ? 'Create your account' : 'About your organisation'}
                        </h1>
                        <p style={{ fontSize: 14, color: C.textSecond, margin: 0 }}>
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
                                                    background: strength >= n ? strengthColor : C.border,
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
                                background: C.black, color: C.white, border: `1px solid ${C.black}`,
                                borderRadius: 9, fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.18)',
                                transition: 'background 0.13s, transform 0.13s',
                                marginTop: 4,
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = C.grey700; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = C.black; e.currentTarget.style.transform = 'translateY(0)'; }}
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
                                <label style={{ fontSize: 12, fontWeight: 600, color: C.textSecond }}>Plan</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                    {[
                                        { id: 'starter', label: 'Starter', sub: 'Up to 5k queries/mo', price: 'Free' },
                                        { id: 'scale', label: 'Scale', sub: 'Unlimited queries', price: '$49/mo' },
                                    ].map(plan => (
                                        <div key={plan.id} style={{
                                            padding: '12px 14px',
                                            border: `2px solid ${plan.id === 'starter' ? C.black : C.border}`,
                                            background: plan.id === 'starter' ? C.surfaceAlt : C.surface,
                                            borderRadius: 9, cursor: 'pointer',
                                            transition: 'all 0.14s',
                                        }}
                                            onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderDark; }}
                                            onMouseLeave={e => { e.currentTarget.style.borderColor = plan.id === 'starter' ? C.black : C.border; }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 3 }}>
                                                <span style={{ fontSize: 13, fontWeight: 700, color: plan.id === 'starter' ? C.black : C.textPrimary }}>
                                                    {plan.label}
                                                </span>
                                                <span style={{
                                                    fontSize: 11, fontWeight: 700,
                                                    color: plan.id === 'starter' ? C.black : C.textSecond,
                                                    fontFamily: 'var(--font-mono)'
                                                }}>
                                                    {plan.price}
                                                </span>
                                            </div>
                                            <p style={{ fontSize: 11.5, color: C.textMuted, margin: 0 }}>{plan.sub}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                                {/* Back */}
                                <button type="button" onClick={() => setStep(1)} style={{
                                    flex: 1, height: 44,
                                    background: C.white, border: `1px solid ${C.border}`,
                                    borderRadius: 9, fontSize: 14, fontWeight: 500,
                                    color: C.textSecond, cursor: 'pointer',
                                    fontFamily: 'var(--font-body)',
                                    transition: 'background 0.13s, color 0.13s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.textPrimary; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.color = C.textSecond; }}
                                >
                                    Back
                                </button>

                                {/* Submit */}
                                <button type="submit" disabled={loading || success} style={{
                                    flex: 2, height: 44,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                    background: success ? C.green : C.black,
                                    color: success ? C.black : C.white,
                                    border: 'none',
                                    borderRadius: 9, fontSize: 14, fontWeight: 600,
                                    cursor: loading || success ? 'default' : 'pointer',
                                    fontFamily: 'var(--font-body)',
                                    boxShadow: `0 1px 3px ${success ? 'rgba(0,0,0,0.24)' : 'rgba(0,0,0,0.18)'}`,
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
                    <p style={{ textAlign: 'center', fontSize: 13.5, color: C.textSecond, marginTop: 24 }}>
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            style={{
                                fontSize: 13.5, fontWeight: 600, color: C.black,
                                textDecoration: 'none',
                                transition: 'color 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = C.blackDeep}
                            onMouseLeave={e => e.currentTarget.style.color = C.black}
                        >
                            Sign in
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

