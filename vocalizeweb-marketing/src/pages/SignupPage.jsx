import { SK } from '../styles/tokens';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Building, ArrowRight, Check, AlertCircle } from 'lucide-react';
import { BrandPanel, LoadingDots } from '../components/auth/AuthComponents';
import { registerUser } from '../services/api';

// ── Sky Blue Palette ──────────────────────────────────────────────────────────

// ── Reusable styled input ─────────────────────────────────────────────────────
const DarkField = ({ label, type = 'text', placeholder, icon: Icon, value, onChange, error, hint }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: SK.sky300, letterSpacing: '0.02em' }}>
            {label}
        </label>
        <div style={{ position: 'relative' }}>
            {Icon && (
                <Icon size={15} color={SK.sky400} style={{
                    position: 'absolute', left: 13, top: '50%',
                    transform: 'translateY(-50%)', pointerEvents: 'none',
                }} />
            )}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                style={{
                    width: '100%', boxSizing: 'border-box',
                    height: 42,
                    paddingLeft: Icon ? 38 : 14, paddingRight: 14,
                    background: 'rgba(255,255,255,0.06)',
                    border: `1px solid ${error ? 'rgba(239,68,68,0.6)' : SK.borderDark}`,
                    borderRadius: 9,
                    fontSize: 13.5, color: SK.textWhite,
                    fontFamily: 'Roboto, sans-serif',
                    outline: 'none',
                    transition: 'border-color 0.15s, box-shadow 0.15s',
                }}
                onFocus={e => { e.target.style.borderColor = SK.sky400; e.target.style.boxShadow = '0 0 0 3px rgba(14,165,233,0.15)'; }}
                onBlur={e => { e.target.style.borderColor = error ? 'rgba(239,68,68,0.6)' : SK.borderDark; e.target.style.boxShadow = 'none'; }}
            />
        </div>
        {error && <p style={{ fontSize: 11.5, color: 'rgba(239,68,68,0.9)', margin: 0 }}>{error}</p>}
        {hint && !error && <p style={{ fontSize: 11.5, color: SK.textMuted, margin: 0 }}>{hint}</p>}
    </div>
);

export default function SignupPage() {
    const [form, setForm] = useState({ name: '', org: '', email: '', password: '', confirm: '' });
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [step, setStep] = useState(1);
    const [selectedPlan, setSelectedPlan] = useState('starter');

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const validateStep1 = () => {
        const errs = {};
        if (!form.email) errs.email = 'Email is required';
        else if (!/[^@]+@[^@]+\.[^@]+/.test(form.email)) errs.email = 'Enter a valid email';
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = {};
        if (!form.name) errs.name = 'Your name is required';
        if (!form.org) errs.org = 'Organisation name is required';
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setApiError('');
        setLoading(true);
        try {
            const data = await registerUser({
                name: form.name,
                email: form.email,
                password: form.password,
                org: form.org,
                plan: selectedPlan,
            });
            localStorage.setItem('vw_token', data.token);
            localStorage.setItem('vw_user', JSON.stringify(data.user));
            setSuccess(true);
        } catch (err) {
            setApiError(err.message);
        } finally {
            setLoading(false);
        }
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
    const strengthColor = ['', SK.red, SK.amber, SK.sky400, SK.green][strength];

    return (
        <div style={{
            display: 'flex', height: '100vh', overflow: 'hidden',
            fontFamily: 'Roboto, sans-serif',
            background: SK.white,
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
                background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 55%, ${SK.deepNavy} 100%)`,
            }}>
                {/* Dot grid */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `radial-gradient(circle, ${SK.borderDark} 1px, transparent 1px)`,
                    backgroundSize: '22px 22px',
                    opacity: 0.4, pointerEvents: 'none',
                }} />
                {/* Top glow */}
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

                {/* Glass card */}
                <div className="animate-in" style={{
                    width: '100%', maxWidth: 420, position: 'relative',
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid ${SK.borderDark}`,
                    borderRadius: 20,
                    padding: '40px 36px 36px',
                    backdropFilter: 'blur(12px)',
                    boxShadow: `0 0 0 1px ${SK.borderLight}, 0 24px 64px rgba(0,0,0,0.35), 0 4px 16px rgba(14,165,233,0.07)`,
                }}>
                    {/* Sky accent bar */}
                    <div style={{
                        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                        width: 64, height: 3, borderRadius: '0 0 4px 4px',
                        background: `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`,
                        boxShadow: '0 0 12px rgba(14,165,233,0.5)',
                    }} />

                    {/* Step indicator */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
                        {[1, 2].map(n => (
                            <React.Fragment key={n}>
                                <div style={{
                                    width: 26, height: 26, borderRadius: '50%',
                                    background: step >= n
                                        ? `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`
                                        : 'rgba(255,255,255,0.06)',
                                    border: `1.5px solid ${step >= n ? 'transparent' : SK.borderDark}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s',
                                    boxShadow: step >= n ? '0 0 10px rgba(14,165,233,0.4)' : 'none',
                                }}>
                                    {step > n
                                        ? <Check size={12} color={SK.white} strokeWidth={2.5} />
                                        : <span style={{ fontSize: 11, fontWeight: 700, color: step === n ? SK.white : SK.textMuted, fontFamily: 'monospace' }}>{n}</span>
                                    }
                                </div>
                                <span style={{ fontSize: 11.5, fontWeight: step === n ? 600 : 400, color: step === n ? SK.sky300 : SK.textMuted }}>
                                    {n === 1 ? 'Account' : 'Organisation'}
                                </span>
                                {n < 2 && (
                                    <div style={{
                                        flex: 1, height: 1,
                                        background: step > 1
                                            ? `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`
                                            : SK.borderDark,
                                        transition: 'background 0.3s',
                                    }} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Heading */}
                    <div style={{ marginBottom: 28 }}>
                        <h1 style={{
                            fontSize: 24, fontWeight: 700, margin: '0 0 6px',
                            fontFamily: 'Roboto, sans-serif',
                            color: SK.textWhite, letterSpacing: '-0.04em',
                        }}>
                            {step === 1 ? 'Create your account' : 'About your organisation'}
                        </h1>
                        <p style={{ fontSize: 14, color: SK.textMuted, margin: 0 }}>
                            {step === 1 ? 'Set up your Vocalize login credentials' : 'Help us personalise your experience'}
                        </p>
                    </div>

                    {/* ── Step 1: credentials ── */}
                    {step === 1 && (
                        <form onSubmit={handleNext} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <DarkField
                                label="Email address" type="email"
                                placeholder="you@university.edu"
                                icon={Mail} value={form.email}
                                onChange={set('email')} error={errors.email}
                            />

                            <div>
                                <DarkField
                                    label="Password" type="password"
                                    placeholder="Min. 8 characters"
                                    icon={Lock} value={form.password}
                                    onChange={set('password')} error={errors.password}
                                />
                                {/* Strength bar */}
                                {form.password && (
                                    <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            {[1, 2, 3, 4].map(n => (
                                                <div key={n} style={{
                                                    flex: 1, height: 3, borderRadius: 999,
                                                    background: strength >= n ? strengthColor : SK.borderDark,
                                                    transition: 'background 0.2s',
                                                    boxShadow: strength >= n && strength === 4 ? '0 0 6px rgba(14,165,233,0.4)' : 'none',
                                                }} />
                                            ))}
                                        </div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: strengthColor }}>{strengthLabel}</span>
                                    </div>
                                )}
                            </div>

                            <DarkField
                                label="Confirm password" type="password"
                                placeholder="Repeat your password"
                                icon={Lock} value={form.confirm}
                                onChange={set('confirm')} error={errors.confirm}
                            />

                            <button type="submit" style={{
                                width: '100%', height: 44,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                color: SK.white, border: 'none',
                                borderRadius: 9, fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                boxShadow: '0 4px 20px rgba(14,165,233,0.4)',
                                transition: 'box-shadow 0.14s, transform 0.13s',
                                marginTop: 4,
                            }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 28px rgba(14,165,233,0.6)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.4)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Continue <ArrowRight size={15} />
                            </button>
                        </form>
                    )}

                    {/* ── Step 2: org info ── */}
                    {step === 2 && (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <DarkField
                                label="Your full name" type="text"
                                placeholder="Dr. Jane Smith"
                                icon={User} value={form.name}
                                onChange={set('name')} error={errors.name}
                            />
                            <DarkField
                                label="Organisation / University" type="text"
                                placeholder="Namal University"
                                icon={Building} value={form.org}
                                onChange={set('org')} error={errors.org}
                                hint="This will appear on your dashboard profile."
                            />

                            {/* Plan selector */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                <label style={{ fontSize: 12, fontWeight: 600, color: SK.sky300 }}>Plan</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                    {[
                                        { id: 'starter', label: 'Starter', sub: 'Up to 5k queries/mo', price: 'Free' },
                                        { id: 'scale',   label: 'Scale',   sub: 'Unlimited queries',   price: '$49/mo' },
                                    ].map(plan => {
                                        const isActive = selectedPlan === plan.id;
                                        return (
                                            <div
                                                key={plan.id}
                                                onClick={() => setSelectedPlan(plan.id)}
                                                style={{
                                                    padding: '12px 14px',
                                                    border: `2px solid ${isActive ? SK.sky400 : SK.borderDark}`,
                                                    background: isActive ? 'rgba(14,165,233,0.12)' : 'rgba(255,255,255,0.04)',
                                                    borderRadius: 9, cursor: 'pointer',
                                                    transition: 'all 0.15s',
                                                    boxShadow: isActive ? '0 0 0 3px rgba(14,165,233,0.10)' : 'none',
                                                }}
                                                onMouseEnter={e => { if (!isActive) e.currentTarget.style.borderColor = SK.sky300; }}
                                                onMouseLeave={e => { if (!isActive) e.currentTarget.style.borderColor = SK.borderDark; }}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 3 }}>
                                                    <span style={{ fontSize: 13, fontWeight: 700, color: isActive ? SK.sky300 : SK.textSky }}>
                                                        {plan.label}
                                                    </span>
                                                    <span style={{ fontSize: 11, fontWeight: 700, color: isActive ? SK.sky400 : SK.textMuted, fontFamily: 'monospace' }}>
                                                        {plan.price}
                                                    </span>
                                                </div>
                                                <p style={{ fontSize: 11.5, color: SK.textMuted, margin: 0 }}>{plan.sub}</p>
                                            </div>
                                        );
                                    })}
                                </div>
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

                            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                                {/* Back */}                                <button type="button" onClick={() => setStep(1)} style={{
                                    flex: 1, height: 44,
                                    background: 'rgba(255,255,255,0.06)',
                                    border: `1px solid ${SK.borderDark}`,
                                    borderRadius: 9, fontSize: 14, fontWeight: 500,
                                    color: SK.textSky, cursor: 'pointer',
                                    fontFamily: 'Roboto, sans-serif',
                                    transition: 'background 0.13s, border-color 0.13s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.11)'; e.currentTarget.style.borderColor = SK.sky400; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = SK.borderDark; }}
                                >
                                    Back
                                </button>

                                {/* Submit */}
                                <button type="submit" disabled={loading || success} style={{
                                    flex: 2, height: 44,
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
                                }}
                                    onMouseEnter={e => { if (!loading && !success) { e.currentTarget.style.boxShadow = '0 6px 28px rgba(14,165,233,0.6)'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                                    onMouseLeave={e => { e.currentTarget.style.boxShadow = success ? 'none' : '0 4px 20px rgba(14,165,233,0.4)'; e.currentTarget.style.transform = 'translateY(0)'; }}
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
                    <p style={{ textAlign: 'center', fontSize: 13.5, color: SK.textMuted, marginTop: 24 }}>
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            style={{
                                fontSize: 13.5, fontWeight: 600, color: SK.sky300,
                                textDecoration: 'none',
                                transition: 'color 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = SK.sky200}
                            onMouseLeave={e => e.currentTarget.style.color = SK.sky300}
                        >
                            Sign in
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


