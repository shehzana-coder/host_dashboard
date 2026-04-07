// src/pages/ContactPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// VocalizeWeb — Contact Page
// Tone: Apple-clean × Spotify-bold × Supima-storytelling
// Color rule: Strict monochrome palette (no blue).
// ─────────────────────────────────────────────────────────────────────────────

import React, { useEffect, useRef, useState } from 'react';
import {
    Mail, Phone, MapPin, Clock, Send, CheckCircle,
    MessageSquare, Building, User, ChevronDown,
    Github, Linkedin, Twitter, ArrowRight, Mic
} from 'lucide-react';
import { C } from '../styles/tokens';

// ── EyeBrow label ─────────────────────────────────────────────────────────────
const EyeBrow = ({ children }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        fontSize: 11, fontWeight: 700,
        color: C.black, background: C.surfaceAlt,
        border: `1px solid ${C.border}`,
        borderRadius: 999, padding: '4px 12px',
        textTransform: 'uppercase', letterSpacing: '0.1em',
        fontFamily: 'var(--font-body)', marginBottom: 18,
    }}>
        {children}
    </span>
);

// ── Section wrapper ───────────────────────────────────────────────────────────
const Section = ({ children, bg = C.white, style = {} }) => (
    <section style={{ background: bg, padding: '96px 0', ...style }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
            {children}
        </div>
    </section>
);

// ── Reveal on scroll ──────────────────────────────────────────────────────────
const Reveal = ({ children, delay = 0, style = {} }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
            { threshold: 0.1 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
            ...style,
        }}>
            {children}
        </div>
    );
};

// ── Controlled field with focus state ────────────────────────────────────────
const Field = ({ label, type = 'text', placeholder, icon: Icon, value, onChange, error, required, rows }) => {
    const [focused, setFocused] = useState(false);
    const isTextarea = !!rows;

    const baseStyle = {
        width: '100%', padding: '10px 13px',
        background: focused ? C.white : C.surface,
        border: `1px solid ${error ? C.red : focused ? C.borderDark : C.border}`,
        borderRadius: 9,
        fontSize: 13.5, color: C.textPrimary,
        fontFamily: 'var(--font-body)',
        outline: 'none', boxSizing: 'border-box',
        boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(239,68,68,0.10)' : 'rgba(206,206,206,0.10)'}` : 'none',
        transition: 'all 0.15s',
        resize: isTextarea ? 'none' : undefined,
        lineHeight: isTextarea ? 1.65 : undefined,
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{
                fontSize: 12, fontWeight: 600,
                color: C.textSecond, letterSpacing: '0px',
            }}>
                {label}{required && <span style={{ color: C.black, marginLeft: 3 }}>*</span>}
            </label>

            <div style={{ position: 'relative' }}>
                {Icon && !isTextarea && (
                    <Icon size={14}
                        color={focused ? C.black : C.textMuted}
                        style={{
                            position: 'absolute', left: 13, top: '50%',
                            transform: 'translateY(-50%)',
                            pointerEvents: 'none', flexShrink: 0,
                            transition: 'color 0.15s',
                        }}
                    />
                )}
                {isTextarea ? (
                    <textarea
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        rows={rows}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        style={baseStyle}
                    />
                ) : (
                    <input
                        type={type}
                        placeholder={placeholder}
                        value={value}
                        onChange={onChange}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        style={{ ...baseStyle, paddingLeft: Icon ? 38 : 13 }}
                    />
                )}
            </div>

            {error && (
                <p style={{ fontSize: 11.5, color: C.red, margin: 0 }}>{error}</p>
            )}
        </div>
    );
};

// ── Select field ──────────────────────────────────────────────────────────────
const SelectField = ({ label, value, onChange, options, required }) => {
    const [focused, setFocused] = useState(false);
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.textSecond, letterSpacing: '0px' }}>
                {label}{required && <span style={{ color: C.black, marginLeft: 3 }}>*</span>}
            </label>
            <div style={{ position: 'relative' }}>
                <select
                    value={value}
                    onChange={onChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={{
                        width: '100%', padding: '10px 36px 10px 13px',
                        background: focused ? C.white : C.surface,
                        border: `1px solid ${focused ? C.borderDark : C.border}`,
                        borderRadius: 9,
                        fontSize: 13.5, color: value ? C.textPrimary : C.textMuted,
                        fontFamily: 'var(--font-body)',
                        outline: 'none', cursor: 'pointer',
                        appearance: 'none',
                        boxShadow: focused ? '0 0 0 3px rgba(206,206,206,0.10)' : 'none',
                        transition: 'all 0.15s',
                    }}
                >
                    {options.map(o => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                </select>
                <ChevronDown size={14} color={C.textMuted} style={{
                    position: 'absolute', right: 12, top: '50%',
                    transform: 'translateY(-50%)', pointerEvents: 'none',
                }} />
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function ContactPage() {

    const [form, setForm] = useState({
        name: '', email: '', org: '', type: '', subject: '', message: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Your name is required';
        if (!form.email.trim()) e.email = 'Email address is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
        if (!form.type) e.type = 'Please select an enquiry type';
        if (!form.message.trim()) e.message = 'Please describe your question';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        setTimeout(() => { setLoading(false); setSuccess(true); }, 1500);
    };

    const enquiryTypes = [
        { value: '', label: 'Select enquiry type…' },
        { value: 'demo', label: 'Book a Demo' },
        { value: 'pricing', label: 'Pricing & Plans' },
        { value: 'integration', label: 'Integration Support' },
        { value: 'university', label: 'University Partnership' },
        { value: 'enterprise', label: 'Enterprise Sales' },
        { value: 'technical', label: 'Technical Question' },
        { value: 'other', label: 'Other' },
    ];

    const contactDetails = [
        {
            icon: <Mail size={18} />,
            label: 'Email Us',
            value: 'contact@vocalizeweb.com',
            sub: 'We reply within 2 hours on business days',
            href: 'mailto:contact@vocalizeweb.com',
        },
        {
            icon: <Phone size={18} />,
            label: 'Call Us',
            value: '+92 344 700 8785',
            sub: 'Mon – Fri, 9 am – 5 pm PKT',
            href: 'tel:+923447008785',
        },
        {
            icon: <MapPin size={18} />,
            label: 'Find Us',
            value: 'Namal University',
            sub: 'Mianwali, Punjab, Pakistan',
            href: 'https://maps.google.com',
        },
        {
            icon: <Clock size={18} />,
            label: 'Office Hours',
            value: 'Mon – Fri, 9 am – 6 pm',
            sub: 'Urgent support available 24 / 7 via email',
            href: null,
        },
    ];

    const quickFaqs = [
        {
            q: 'How long does setup take?',
            a: 'Most clients are live in under 5 minutes. Copy the embed tag, paste it before the closing </body> tag on your site — that\'s it. We also offer guided onboarding calls.',
        },
        {
            q: 'Do I need a developer to install VocalizeWeb?',
            a: 'Not at all. If you can edit your website\'s HTML or use a CMS like WordPress, you can install VocalizeWeb. No coding knowledge required.',
        },
        {
            q: 'How accurate are the responses?',
            a: 'Our RAG pipeline retrieves answers directly from your uploaded content, achieving 94 %+ accuracy in testing. Responses are grounded in your data — not generic AI training.',
        },
        {
            q: 'Is there a free trial?',
            a: '14 days, no credit card required. You get full access to all Starter features so you can validate it fits your use case before committing.',
        },
        {
            q: 'What languages are currently supported?',
            a: 'English is fully supported in the initial phase. Multilingual support — starting with Urdu and Arabic — is on our 2026 roadmap.',
        },
        {
            q: 'Can I upload my own documents to the knowledge base?',
            a: 'Yes. You can upload PDFs and Word documents, or permit VocalizeWeb to scrape your website. All content stays in a private vector database tied to your account.',
        },
    ];

    return (
        <div style={{ fontFamily: 'var(--font-body)', background: C.white, color: C.textPrimary }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
            <section style={{
                background: C.white, padding: '120px 0 80px',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* Dot-grid texture */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, rgba(206,206,206,0.18) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                    opacity: 0.22, pointerEvents: 'none',
                }} />
                {/* Blue glow */}
                <div style={{
                    position: 'absolute', top: -100, right: -100,
                    width: 480, height: 480, borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(206,206,206,0.07) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <Reveal>
                        <EyeBrow>Contact Us</EyeBrow>
                        <h1 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(25px, 4.5vw, 41px)',
                            fontWeight: 700,
                            color: C.textPrimary,
                            letterSpacing: '0px',
                            lineHeight: 1.15,
                            maxWidth: 700, margin: '0 0 24px',
                        }}>
                            Let's talk about what<br />
                            <span style={{ color: C.textPrimary }}>VocalizeWeb</span> can do for you.
                        </h1>
                        <p style={{
                            fontSize: 17, color: C.textSecond, lineHeight: 1.75,
                            maxWidth: 520, margin: 0,
                        }}>
                            Whether you're a university administrator, enterprise IT manager, or just
                            curious — we're happy to walk you through a live demo or answer any question.
                        </p>
                    </Reveal>

                    {/* Accent line */}
                    <div style={{
                        width: 56, height: 3, borderRadius: 2,
                        background: C.black, margin: '40px 0 0',
                    }} />
                </div>
            </section>

            {/* ── 2. CONTACT DETAILS ROW ───────────────────────────────────────────── */}
            <Section style={{ padding: '0 0 80px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                    {contactDetails.map(({ icon, label, value, sub, href }, i) => (
                        <Reveal key={label} delay={i * 0.08} style={{ height: '100%' }}>
                            <div
                                onClick={() => href && window.open(href)}
                                style={{
                                    height: '100%',
                                    padding: '24px 22px',
                                    background: C.surface,
                                    border: `1px solid ${C.border}`,
                                    borderRadius: 14,
                                    cursor: href ? 'pointer' : 'default',
                                    transition: 'border-color 0.15s, transform 0.2s, box-shadow 0.2s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                                onMouseEnter={e => {
                                    if (!href) return;
                                    e.currentTarget.style.borderColor = C.border;
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(206,206,206,0.09)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = C.border;
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {/* Blue icon chip */}
                                <div style={{
                                    display: 'inline-flex', padding: 10, borderRadius: 10,
                                    background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                    color: C.black, marginBottom: 16,
                                }}>
                                    {icon}
                                </div>
                                <p style={{
                                    fontSize: 10.5, fontWeight: 700, color: C.textMuted,
                                    textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px',
                                }}>
                                    {label}
                                </p>
                                <p style={{
                                    fontSize: 14.5, fontWeight: 600,
                                    color: href ? C.black : C.textPrimary,
                                    margin: '0 0 4px', lineHeight: 1.3,
                                }}>
                                    {value}
                                </p>
                                <p style={{ fontSize: 12.5, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>
                                    {sub}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ── 3. FORM + SIDE INFO ──────────────────────────────────────────────── */}
            <Section bg={C.surface}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 48, alignItems: 'start' }}>

                    {/* ── Contact Form ────────────────────────────────────────────────── */}
                    <Reveal>
                        <div style={{
                            background: C.white,
                            border: `1px solid ${C.border}`,
                            borderRadius: 18,
                            overflow: 'hidden',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                        }}>
                            {/* Form header */}
                            <div style={{
                                padding: '24px 32px',
                                borderBottom: `1px solid ${C.border}`,
                                background: C.surface,
                                display: 'flex', alignItems: 'center', gap: 14,
                            }}>
                                <div style={{
                                    padding: 9, borderRadius: 10,
                                    background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                    color: C.black, display: 'flex',
                                }}>
                                    <MessageSquare size={17} />
                                </div>
                                <div>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 16, fontWeight: 700,
                                        color: C.textPrimary, margin: '0 0 3px',
                                        letterSpacing: '1px',
                                    }}>
                                        Send us a message
                                    </h3>
                                    <p style={{ fontSize: 13, color: C.textSecond, margin: 0 }}>
                                        We'll get back to you within 2 business hours.
                                    </p>
                                </div>
                            </div>

                            {/* Success state */}
                            {success ? (
                                <div style={{
                                    padding: '72px 32px',
                                    display: 'flex', flexDirection: 'column',
                                    alignItems: 'center', textAlign: 'center', gap: 16,
                                }}>
                                    <div style={{
                                        width: 64, height: 64, borderRadius: '50%',
                                        background: 'rgba(0,0,0,0.10)',
                                        border: '1px solid rgba(0,0,0,0.25)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <CheckCircle size={28} color={C.green} />
                                    </div>
                                    <div>
                                        <h4 style={{ letterSpacing: '1px', 
                                            fontFamily: 'var(--font-display)',
                                            fontSize: 20, fontWeight: 700,
                                            color: C.textPrimary, margin: '0 0 8px',
                                        }}>
                                            Message sent!
                                        </h4>
                                        <p style={{ fontSize: 14, color: C.textSecond, margin: 0, lineHeight: 1.65 }}>
                                            Thanks for reaching out, <strong>{form.name.split(' ')[0]}</strong>.
                                            We'll reply to <strong>{form.email}</strong> within 2 hours.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => { setSuccess(false); setForm({ name: '', email: '', org: '', type: '', subject: '', message: '' }); }}
                                        style={{
                                            marginTop: 8,
                                            padding: '9px 20px',
                                            background: C.surfaceAlt, color: C.black,
                                            border: `1px solid ${C.border}`,
                                            borderRadius: 9, fontSize: 13, fontWeight: 600,
                                            cursor: 'pointer', fontFamily: 'var(--font-body)',
                                        }}
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{
                                    padding: '32px',
                                    display: 'flex', flexDirection: 'column', gap: 20,
                                }}>
                                    {/* Row 1: name + email */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <Field
                                            label="Your Name" required
                                            placeholder="Dr. Jane Smith"
                                            icon={User}
                                            value={form.name}
                                            onChange={set('name')}
                                            error={errors.name}
                                        />
                                        <Field
                                            label="Email Address" required type="email"
                                            placeholder="you@university.edu"
                                            icon={Mail}
                                            value={form.email}
                                            onChange={set('email')}
                                            error={errors.email}
                                        />
                                    </div>

                                    {/* Row 2: org + enquiry type */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <Field
                                            label="Organisation"
                                            placeholder="Namal University"
                                            icon={Building}
                                            value={form.org}
                                            onChange={set('org')}
                                        />
                                        <SelectField
                                            label="Enquiry Type" required
                                            value={form.type}
                                            onChange={set('type')}
                                            options={enquiryTypes}
                                        />
                                    </div>

                                    {/* Subject */}
                                    <Field
                                        label="Subject"
                                        placeholder="Brief summary of your question"
                                        value={form.subject}
                                        onChange={set('subject')}
                                    />

                                    {/* Message */}
                                    <Field
                                        label="Message" required
                                        placeholder="Tell us about your use case, questions about pricing, or anything else we can help with..."
                                        value={form.message}
                                        onChange={set('message')}
                                        error={errors.message}
                                        rows={5}
                                    />

                                    {/* Submit row */}
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
                                        <p style={{ fontSize: 12, color: C.textMuted, margin: 0 }}>
                                            Fields marked <span style={{ color: C.black }}>*</span> are required.
                                        </p>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 8,
                                                 padding: '11px 24px',
                                                 background: loading ? C.surfaceAlt : C.black,
                                                 color: loading ? C.textPrimary : C.white,
                                                 border: loading ? `1px solid ${C.border}` : 'none',
                                                 borderRadius: 9,
                                                fontSize: 13.5, fontWeight: 600,
                                                cursor: loading ? 'default' : 'pointer',
                                                fontFamily: 'var(--font-body)',
                                                boxShadow: loading ? 'none' : '0 1px 3px rgba(0,0,0,0.25)',
                                                transition: 'all 0.15s',
                                             }}
                                             onMouseEnter={e => { if (!loading) e.currentTarget.style.background = C.grey700; }}
                                             onMouseLeave={e => { if (!loading) e.currentTarget.style.background = C.black; }}
                                         >
                                            {loading ? (
                                                <LoadingDots />
                                            ) : (
                                                <><Send size={14} /> Send Message</>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </Reveal>

                    {/* ── Right sidebar ─────────────────────────────────────────────── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                        {/* Quick actions */}
                        <Reveal delay={0.1}>
                            <div style={{
                                background: C.white,
                                border: `1px solid ${C.border}`,
                                borderRadius: 16, overflow: 'hidden',
                            }}>
                                <div style={{
                                    padding: '18px 22px',
                                    borderBottom: `1px solid ${C.border}`,
                                    background: C.surface,
                                }}>
                                    <p style={{
                                        fontSize: 11, fontWeight: 700, color: C.textMuted,
                                        textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0,
                                    }}>
                                        Quick Actions
                                    </p>
                                </div>
                                <div style={{ padding: '12px' }}>
                                    {[
                                        { label: 'Book a Live Demo', sub: '30-min walkthrough call', icon: <Mic size={14} />, color: C.black },
                                        { label: 'View Pricing Plans', sub: 'Compare tiers & features', icon: <ArrowRight size={14} />, color: C.black },
                                        { label: 'Read Documentation', sub: 'Setup & API guides', icon: <ArrowRight size={14} />, color: C.black },
                                        { label: 'Email us directly', sub: 'contact@vocalizeweb.com', icon: <Mail size={14} />, color: C.black },
                                    ].map(({ label, sub, icon, color }, i) => (
                                        <button key={label} style={{
                                            width: '100%',
                                            display: 'flex', alignItems: 'center', gap: 12,
                                            padding: '12px 14px',
                                            background: 'none',
                                            border: '1px solid transparent',
                                            borderRadius: 9,
                                            cursor: 'pointer', textAlign: 'left',
                                            transition: 'background 0.13s, border-color 0.13s',
                                        }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.background = C.surfaceAlt;
                                                e.currentTarget.style.borderColor = C.border;
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.background = 'none';
                                                e.currentTarget.style.borderColor = 'transparent';
                                            }}
                                        >
                                            <div style={{
                                                width: 34, height: 34,
                                                borderRadius: 8,
                                                background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                                color: C.black,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                flexShrink: 0,
                                            }}>
                                                {icon}
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary, margin: '0 0 2px' }}>{label}</p>
                                                <p style={{ fontSize: 11.5, color: C.textMuted, margin: 0 }}>{sub}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </Reveal>

                        {/* Response time card */}
                        <Reveal delay={0.18}>
                            <div style={{
                                padding: '22px',
                                background: C.surfaceAlt,
                                border: `1px solid ${C.border}`,
                                borderRadius: 14,
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                    <div style={{
                                        padding: 8, borderRadius: 8,
                                        background: C.white, color: C.textPrimary, border: `1px solid ${C.black}`, display: 'flex',
                                    }}>
                                        <Clock size={14} />
                                    </div>
                                    <p style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, margin: 0 }}>
                                        Response Times
                                    </p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    {[
                                        { type: 'General Enquiries', time: '< 2 hours' },
                                        { type: 'Demo Requests', time: '< 1 hour' },
                                        { type: 'Technical Support', time: '< 4 hours' },
                                        { type: 'Enterprise Sales', time: 'Same day' },
                                    ].map(({ type, time }) => (
                                        <div key={type} style={{
                                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                        }}>
                                            <span style={{ fontSize: 12.5, color: C.textSecond }}>{type}</span>
                                            <span style={{
                                                fontSize: 11.5, fontWeight: 700,
                                                color: C.black, fontFamily: 'var(--font-mono)',
                                                background: C.white, border: `1px solid ${C.border}`,
                                                borderRadius: 999, padding: '2px 9px',
                                            }}>
                                                {time}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>

                        {/* Social links */}
                        <Reveal delay={0.24}>
                            <div style={{
                                padding: '20px 22px',
                                background: C.white,
                                border: `1px solid ${C.border}`,
                                borderRadius: 14,
                            }}>
                                <p style={{
                                    fontSize: 11, fontWeight: 700, color: C.textMuted,
                                    textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 14px',
                                }}>
                                    Follow Us
                                </p>
                                <div style={{ display: 'flex', gap: 10 }}>
                                    {[
                                        { icon: <Linkedin size={15} />, label: 'LinkedIn', href: 'https://linkedin.com' },
                                        { icon: <Twitter size={15} />, label: 'Twitter', href: 'https://twitter.com' },
                                        { icon: <Github size={15} />, label: 'GitHub', href: 'https://github.com' },
                                        { icon: <Mail size={15} />, label: 'Email', href: 'mailto:contact@vocalizeweb.com' },
                                    ].map(({ icon, label, href }) => (
                                        <a key={label} href={href} target="_blank" rel="noreferrer"
                                            title={label}
                                            style={{
                                                flex: 1,
                                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                                                padding: '10px 6px',
                                                background: C.surface, border: `1px solid ${C.border}`,
                                                borderRadius: 9, color: C.textSecond,
                                                textDecoration: 'none',
                                                fontSize: 10.5, fontWeight: 600,
                                                transition: 'background 0.13s, color 0.13s, border-color 0.13s',
                                            }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.background = C.surfaceAlt;
                                                e.currentTarget.style.color = C.black;
                                                e.currentTarget.style.borderColor = C.border;
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.background = C.surface;
                                                e.currentTarget.style.color = C.textSecond;
                                                e.currentTarget.style.borderColor = C.border;
                                            }}
                                        >
                                            {icon}
                                            {label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </Section>

            {/* ── 4. FAQ ───────────────────────────────────────────────────────────── */}
            <Section>
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <Reveal>
                        <EyeBrow>FAQs</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: C.textPrimary,
                        }}>
                            Frequently asked questions.
                        </h2>
                        <p style={{
                            fontSize: 15, color: C.textSecond, maxWidth: 460,
                            margin: '16px auto 0', lineHeight: 1.7,
                        }}>
                            Can't find what you're looking for? Send us a message above —
                            we'll get back to you within 2 hours.
                        </p>
                    </Reveal>
                </div>

                <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {quickFaqs.map(({ q, a }, i) => {
                        const isOpen = openFaq === i;
                        return (
                            <Reveal key={i} delay={i * 0.06}>
                                <div style={{
                                    background: C.white,
                                    border: `1px solid ${isOpen ? C.border : C.border}`,
                                    borderRadius: 12,
                                    overflow: 'hidden',
                                    transition: 'border-color 0.2s',
                                }}>
                                    {/* Question row */}
                                    <button
                                        onClick={() => setOpenFaq(isOpen ? null : i)}
                                        style={{
                                            width: '100%', padding: '18px 22px',
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            background: isOpen ? C.surfaceAlt : C.white,
                                            border: 'none', cursor: 'pointer',
                                            textAlign: 'left',
                                            transition: 'background 0.2s',
                                        }}
                                    >
                                        <span style={{
                                            fontSize: 14.5, fontWeight: 600,
                                            color: isOpen ? C.black : C.textPrimary,
                                            lineHeight: 1.4, paddingRight: 16,
                                            transition: 'color 0.2s',
                                        }}>
                                            {q}
                                        </span>
                                        <ChevronDown
                                            size={16}
                                            color={isOpen ? C.black : C.textMuted}
                                            style={{
                                                flexShrink: 0,
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.25s ease',
                                            }}
                                        />
                                    </button>

                                    {/* Answer */}
                                    <div style={{
                                        maxHeight: isOpen ? 200 : 0,
                                        overflow: 'hidden',
                                        transition: 'max-height 0.3s ease',
                                    }}>
                                        <p style={{
                                            fontSize: 14, color: C.textSecond, lineHeight: 1.75,
                                            margin: 0, padding: '0 22px 20px',
                                        }}>
                                            {a}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* CTA below FAQ */}
                <Reveal delay={0.2}>
                    <div style={{ textAlign: 'center', marginTop: 48 }}>
                        <p style={{ fontSize: 14, color: C.textSecond, margin: '0 0 16px' }}>
                            Still have questions?
                        </p>
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '11px 22px',
                                background: C.white, color: C.black,
                                border: `1px solid ${C.border}`,
                                borderRadius: 9,
                                fontSize: 13.5, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                transition: 'background 0.13s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = C.surfaceAlt}
                            onMouseLeave={e => e.currentTarget.style.background = C.white}
                        >
                            <Mail size={14} /> Send us a message <ArrowRight size={13} />
                        </button>
                    </div>
                </Reveal>
            </Section>

            {/* ── 5. MAP / LOCATION STRIP ──────────────────────────────────────────── */}
            <Section bg={C.surface} style={{ padding: '64px 0' }}>
                <Reveal>
                    <div style={{
                        background: C.white,
                        border: `1px solid ${C.border}`,
                        borderRadius: 18, overflow: 'hidden',
                        display: 'grid', gridTemplateColumns: '1fr 1fr',
                    }}>
                        {/* Left: address info */}
                        <div style={{ padding: '48px 44px' }}>
                            <EyeBrow>Our Location</EyeBrow>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 26, fontWeight: 700,
                                color: C.textPrimary, letterSpacing: '1px',
                                margin: '0 0 20px', lineHeight: 1.2,
                            }}>
                                Namal University,<br />Mianwali.
                            </h3>
                            <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.75, margin: '0 0 28px' }}>
                                VocalizeWeb was built in the Department of Computer Science at Namal
                                University — a research-focused institution committed to innovation
                                in AI and digital accessibility.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                {[
                                    { icon: <MapPin size={14} />, text: 'Namal University, Mianwali, Punjab, Pakistan' },
                                    { icon: <Mail size={14} />, text: 'contact@vocalizeweb.com' },
                                    { icon: <Phone size={14} />, text: '+92 344 700 8785' },
                                    { icon: <Clock size={14} />, text: 'Mon – Fri, 9 am – 6 pm PKT' },
                                ].map(({ icon, text }) => (
                                    <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{
                                            padding: 6, borderRadius: 7,
                                            background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                            color: C.black, display: 'flex', flexShrink: 0,
                                        }}>
                                            {icon}
                                        </div>
                                        <span style={{ fontSize: 13.5, color: C.textSecond }}>{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: stylised map placeholder */}
                        <div style={{
                            background: C.surface,
                            borderLeft: `1px solid ${C.border}`,
                            position: 'relative',
                            minHeight: 320,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexDirection: 'column', gap: 14,
                        }}>
                            {/* Grid pattern */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                backgroundImage: `
                  linear-gradient(${C.border} 1px, transparent 1px),
                  linear-gradient(90deg, ${C.border} 1px, transparent 1px)
                `,
                                backgroundSize: '32px 32px',
                                opacity: 0.5,
                            }} />

                            {/* Pin */}
                            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                                <div style={{
                                    width: 52, height: 52, borderRadius: '50%',
                                    background: C.surfaceAlt,
                                    border: `1px solid ${C.border}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 12px',
                                    boxShadow: '0 0 0 8px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.14)',
                                }}>
                                    <MapPin size={22} color={C.textPrimary} />
                                </div>
                                <p style={{
                                    fontSize: 13, fontWeight: 700, color: C.textPrimary, margin: '0 0 4px',
                                }}>
                                    Namal University
                                </p>
                                <p style={{ fontSize: 12, color: C.textMuted, margin: 0 }}>
                                    Mianwali, Punjab, Pakistan
                                </p>
                            </div>

                            <a
                                href="https://maps.google.com/?q=Namal+University+Mianwali"
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                    position: 'relative', zIndex: 1,
                                    display: 'inline-flex', alignItems: 'center', gap: 6,
                                    padding: '8px 16px',
                                    background: C.white, border: `1px solid ${C.border}`,
                                    borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                                    color: C.textPrimary, textDecoration: 'none',
                                    transition: 'border-color 0.13s, background 0.13s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.borderColor = C.border; }}
                                onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = C.border; }}
                            >
                                <MapPin size={12} color={C.black} /> View on Google Maps
                            </a>
                        </div>
                    </div>
                </Reveal>
            </Section>

        </div>
    );
}

// ── Loading dots animation ────────────────────────────────────────────────────
const LoadingDots = () => (
    <span style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '0 4px' }}>
        {[0, 1, 2].map(i => (
            <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'currentColor', opacity: 0.7,
                animation: 'vwPulse 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
            }} />
        ))}
        <style>{`
      @keyframes vwPulse {
        0%,100% { opacity:0.25; transform:scale(0.75); }
        50%      { opacity:1;    transform:scale(1);    }
      }
    `}</style>
    </span>
);




