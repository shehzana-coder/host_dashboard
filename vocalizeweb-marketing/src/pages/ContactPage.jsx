import { SK } from '../styles/tokens';
// src/pages/ContactPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import {
    Mail, Phone, MapPin, Clock, Send, CheckCircle,
    MessageSquare, Building, User, ChevronDown,
    Github, Linkedin, Twitter, ArrowRight, Mic, AlertCircle
} from 'lucide-react';
import { submitContact } from '../services/api';

// ── EyeBrow ────────────────────────────────────────────────────────────────
const EyeBrow = ({ children, onBlue = false }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center',
        fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
        textTransform: 'uppercase', borderRadius: 100,
        padding: '5px 14px', marginBottom: 18, fontFamily: 'Roboto, sans-serif',
        ...(onBlue
            ? { color: SK.sky500, background: SK.white, border: `1.5px solid ${SK.white}` }
            : { color: SK.white, background: SK.sky500, border: `1.5px solid ${SK.sky500}` }),
    }}>{children}</span>
);

// ── Section ────────────────────────────────────────────────────────────────
const Section = ({ children, bg = SK.white, style = {} }) => (
    <section style={{ background: bg, padding: '80px 0', ...style }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px' }}>{children}</div>
    </section>
);

// ── Reveal ─────────────────────────────────────────────────────────────────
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
        }}>{children}</div>
    );
};

// ── Field ──────────────────────────────────────────────────────────────────
const Field = ({ label, type = 'text', placeholder, icon: Icon, value, onChange, error, required, rows }) => {
    const [focused, setFocused] = useState(false);
    const isTextarea = !!rows;

    const baseStyle = {
        width: '100%', padding: '10px 13px',
        background: focused ? SK.white : SK.sky100,
        border: `1.5px solid ${error ? '#ef4444' : focused ? SK.sky500 : SK.borderDark}`,
        borderRadius: 9, fontSize: 13.5, color: SK.textDark,
        fontFamily: 'Roboto, sans-serif', outline: 'none',
        boxSizing: 'border-box',
        boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(239,68,68,0.1)' : 'rgba(14,165,233,0.1)'}` : 'none',
        transition: 'all 0.15s',
        resize: isTextarea ? 'none' : undefined,
        lineHeight: isTextarea ? 1.65 : undefined,
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: SK.textDarkMut }}>
                {label}{required && <span style={{ color: SK.sky500, marginLeft: 3 }}>*</span>}
            </label>
            <div style={{ position: 'relative' }}>
                {Icon && !isTextarea && (
                    <Icon size={14}
                        color={focused ? SK.sky500 : '#999'}
                        style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', transition: 'color 0.15s' }}
                    />
                )}
                {isTextarea ? (
                    <textarea placeholder={placeholder} value={value} onChange={onChange} rows={rows}
                        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={baseStyle} />
                ) : (
                    <input type={type} placeholder={placeholder} value={value} onChange={onChange}
                        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                        style={{ ...baseStyle, paddingLeft: Icon ? 38 : 13 }} />
                )}
            </div>
            {error && <p style={{ fontSize: 11.5, color: '#ef4444', margin: 0 }}>{error}</p>}
        </div>
    );
};

// ── SelectField ────────────────────────────────────────────────────────────
const SelectField = ({ label, value, onChange, options, required }) => {
    const [focused, setFocused] = useState(false);
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: SK.textDarkMut }}>
                {label}{required && <span style={{ color: SK.sky500, marginLeft: 3 }}>*</span>}
            </label>
            <div style={{ position: 'relative' }}>
                <select value={value} onChange={onChange}
                    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                    style={{
                        width: '100%', padding: '10px 36px 10px 13px',
                        background: focused ? SK.white : SK.sky100,
                        border: `1.5px solid ${focused ? SK.sky500 : SK.borderDark}`,
                        borderRadius: 9, fontSize: 13.5,
                        color: value ? SK.textDark : '#999',
                        fontFamily: 'Roboto, sans-serif', outline: 'none', cursor: 'pointer',
                        appearance: 'none',
                        boxShadow: focused ? '0 0 0 3px rgba(14,165,233,0.1)' : 'none',
                        transition: 'all 0.15s',
                    }}
                >
                    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown size={14} color="#999" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            </div>
        </div>
    );
};

// ── LoadingDots ────────────────────────────────────────────────────────────
const LoadingDots = () => (
    <span style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '0 4px' }}>
        {[0,1,2].map(i => (
            <span key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', opacity: 0.7, animation: 'vwPulse 1.2s ease-in-out infinite', animationDelay: `${i * 0.2}s` }} />
        ))}
        <style>{`@keyframes vwPulse{0%,100%{opacity:.25;transform:scale(.75)}50%{opacity:1;transform:scale(1)}}`}</style>
    </span>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', org: '', type: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Your name is required';
        if (!form.email.trim()) e.email = 'Email address is required';
        else if (!/[^@]+@[^@]+\.[^@]+/.test(form.email)) e.email = 'Enter a valid email';
        if (!form.type) e.type = 'Please select an enquiry type';
        if (!form.message.trim()) e.message = 'Please describe your question';
        return e;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setApiError('');
        setLoading(true);
        try {
            await submitContact({
                name: form.name,
                email: form.email,
                org: form.org,
                type: form.type,
                subject: form.subject,
                message: form.message,
            });
            setSuccess(true);
        } catch (err) {
            setApiError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const enquiryTypes = [
        { value: '', label: 'Select enquiry type…' },
        { value: 'demo',        label: 'Book a Demo'           },
        { value: 'pricing',     label: 'Pricing & Plans'       },
        { value: 'integration', label: 'Integration Support'   },
        { value: 'university',  label: 'University Partnership' },
        { value: 'enterprise',  label: 'Enterprise Sales'      },
        { value: 'technical',   label: 'Technical Question'    },
        { value: 'other',       label: 'Other'                 },
    ];

    const contactDetails = [
        { icon: <Mail size={18} />,  label: 'Email Us',     value: 'contact@vocalizeweb.com', sub: 'We reply within 2 hours on business days', href: 'mailto:contact@vocalizeweb.com' },
        { icon: <Phone size={18} />, label: 'Call Us',      value: '+92 344 700 8785',         sub: 'Mon – Fri, 9 am – 5 pm PKT',               href: 'tel:+923447008785'             },
        { icon: <MapPin size={18} />,label: 'Find Us',      value: 'Namal University',         sub: 'Mianwali, Punjab, Pakistan',                href: 'https://maps.google.com'       },
        { icon: <Clock size={18} />, label: 'Office Hours', value: 'Mon – Fri, 9 am – 6 pm',   sub: 'Urgent support available 24/7 via email',   href: null                            },
    ];

    const quickFaqs = [
        { q: 'How long does setup take?',                    a: 'Most clients are live in under 5 minutes. Copy the embed tag, paste it before the closing </body> tag on your site that\'s it. We also offer guided onboarding calls.' },
        { q: 'Do I need a developer to install VocalizeWeb?', a: 'Not at all. If you can edit your website\'s HTML or use a CMS like WordPress, you can install VocalizeWeb. No coding knowledge required.' },
        { q: 'How accurate are the responses?',              a: 'Our RAG pipeline retrieves answers directly from your uploaded content, achieving 94%+ accuracy in testing. Responses are grounded in your data not generic AI training.' },
        { q: 'Is there a free trial?',                       a: '14 days, no credit card required. You get full access to all Starter features so you can validate it fits your use case before committing.' },
        { q: 'What languages are currently supported?',      a: 'English is fully supported in the initial phase. Multilingual support starting with Urdu and Arabic is on our 2026 roadmap.' },
        { q: 'Can I upload my own documents to the knowledge base?', a: 'Yes. You can upload PDFs and Word documents, or permit VocalizeWeb to scrape your website. All content stays in a private vector database tied to your account.' },
    ];

    return (
        <div style={{ fontFamily: 'Roboto, sans-serif', background: SK.white, color: SK.textDark }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
            <section style={{ background: SK.white, padding: '100px 0 72px', position: 'relative', overflow: 'hidden', borderBottom: `1.5px solid ${SK.borderDark}` }}>
                {/* Top-right blue glow */}
                <div style={{ position: 'absolute', top: -100, right: -100, width: 480, height: 480, borderRadius: '50%', background: `radial-gradient(ellipse, rgba(14,165,233,0.08) 0%, transparent 70%)`, pointerEvents: 'none' }} />
                <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <Reveal>
                       
                        <h1 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(26px,4.5vw,44px)', fontWeight: 800,
                            color: SK.textDark, letterSpacing: '-0.04em', lineHeight: 1.1,
                            maxWidth: 700, margin: '0 0 20px',
                        }}>
                            Let's talk about what<br />
                            <span style={{ color: SK.sky500 }}>VocalizeWeb</span> can do for you.
                        </h1>
                        <p style={{ fontSize: 17, color: SK.textDarkMut, lineHeight: 1.75, maxWidth: 520, margin: 0 }}>
                            Whether you're a university administrator, enterprise IT manager, or just
                            curious we're happy to walk you through a live demo or answer any question.
                        </p>
                    </Reveal>
                    <div style={{ width: 48, height: 3, borderRadius: 2, background: SK.sky500, marginTop: 40 }} />
                </div>
            </section>

            {/* ── 2. CONTACT DETAIL CARDS ──────────────────────────────────────────── */}
            <Section style={{ padding: '0 0 72px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, paddingTop: 48 }} className="cp-4col">
                    {contactDetails.map(({ icon, label, value, sub, href }, i) => (
                        <Reveal key={label} delay={i * 0.08} style={{ height: '100%' }}>
                            <div
                                onClick={() => href && window.open(href)}
                                style={{
                                    height: '100%', padding: '24px 22px',
                                    background: SK.white, border: `1.5px solid ${SK.borderDark}`,
                                    borderRadius: 14,
                                    cursor: href ? 'pointer' : 'default',
                                    display: 'flex', flexDirection: 'column',
                                    transition: 'border-color 0.16s, transform 0.2s, box-shadow 0.2s',
                                }}
                                onMouseEnter={e => { if (!href) return; e.currentTarget.style.borderColor = SK.sky500; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 24px rgba(14,165,233,0.1)`; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = SK.borderDark; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <div style={{ display: 'inline-flex', padding: 10, borderRadius: 10, background: SK.sky50, border: `1.5px solid ${SK.sky200}`, color: SK.sky500, marginBottom: 16 }}>
                                    {icon}
                                </div>
                                <p style={{ fontSize: 10.5, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px' }}>{label}</p>
                                <p style={{ fontSize: 14.5, fontWeight: 600, color: href ? SK.sky500 : SK.textDark, margin: '0 0 4px', lineHeight: 1.3 }}>{value}</p>
                                <p style={{ fontSize: 12.5, color: SK.textDarkMut, margin: 0, lineHeight: 1.5 }}>{sub}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ── 3. FORM + SIDEBAR ────────────────────────────────────────────────── */}
            <Section bg={SK.sky100} style={{ borderTop: `1.5px solid ${SK.borderDark}`, borderBottom: `1.5px solid ${SK.borderDark}` }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }} className="cp-form-grid">

                    {/* Form card */}
                    <Reveal>
                        <div style={{ background: SK.white, border: `1.5px solid ${SK.borderDark}`, borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 10px rgba(8,21,38,0.05)' }}>
                            {/* Form header */}
                            <div style={{ padding: '22px 28px', borderBottom: `1.5px solid ${SK.borderDark}`, background: SK.sky50, display: 'flex', alignItems: 'center', gap: 14 }}>
                                <div style={{ padding: 9, borderRadius: 10, background: SK.sky500, color: SK.white, display: 'flex' }}>
                                    <MessageSquare size={17} />
                                </div>
                                <div>
                                    <h3 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 16, fontWeight: 700, color: SK.textDark, margin: '0 0 3px', letterSpacing: '-0.01em' }}>
                                        Send us a message
                                    </h3>
                                    <p style={{ fontSize: 13, color: SK.textDarkMut, margin: 0 }}>We'll get back to you within 2 business hours.</p>
                                </div>
                            </div>

                            {/* Success state */}
                            {success ? (
                                <div style={{ padding: '64px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
                                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: SK.sky50, border: `1.5px solid ${SK.sky200}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <CheckCircle size={28} color={SK.sky500} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 20, fontWeight: 700, color: SK.textDark, margin: '0 0 8px' }}>Message sent!</h4>
                                        <p style={{ fontSize: 14, color: SK.textDarkMut, margin: 0, lineHeight: 1.65 }}>
                                            Thanks for reaching out, <strong style={{ color: SK.textDark }}>{form.name.split(' ')[0]}</strong>.{' '}
                                            We'll reply to <strong style={{ color: SK.textDark }}>{form.email}</strong> within 2 hours.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => { setSuccess(false); setForm({ name: '', email: '', org: '', type: '', subject: '', message: '' }); }}
                                        style={{ marginTop: 8, padding: '9px 20px', background: SK.sky50, color: SK.sky500, border: `1.5px solid ${SK.sky200}`, borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'Roboto, sans-serif' }}
                                    >Send another message</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <Field label="Your Name" required placeholder="Dr. Jane Smith" icon={User} value={form.name} onChange={set('name')} error={errors.name} />
                                        <Field label="Email Address" required type="email" placeholder="you@university.edu" icon={Mail} value={form.email} onChange={set('email')} error={errors.email} />
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <Field label="Organisation" placeholder="Namal University" icon={Building} value={form.org} onChange={set('org')} />
                                        <SelectField label="Enquiry Type" required value={form.type} onChange={set('type')} options={enquiryTypes} />
                                    </div>
                                    <Field label="Subject" placeholder="Brief summary of your question" value={form.subject} onChange={set('subject')} />
                                    <Field label="Message" required placeholder="Tell us about your use case, questions about pricing, or anything else…" value={form.message} onChange={set('message')} error={errors.message} rows={5} />
                                    {/* API error */}
                                    {apiError && (
                                        <div style={{
                                            display: 'flex', alignItems: 'center', gap: 8,
                                            padding: '10px 14px',
                                            background: 'rgba(239,68,68,0.07)',
                                            border: '1px solid rgba(239,68,68,0.25)',
                                            borderRadius: 9, fontSize: 13,
                                            color: '#ef4444',
                                        }}>
                                            <AlertCircle size={14} style={{ flexShrink: 0 }} />
                                            {apiError}
                                        </div>
                                    )}
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
                                        <p style={{ fontSize: 12, color: SK.textDarkMut, margin: 0 }}>
                                            Fields marked <span style={{ color: SK.sky500 }}>*</span> are required.
                                        </p>
                                        <button type="submit" disabled={loading} style={{
                                            display: 'flex', alignItems: 'center', gap: 8,
                                            padding: '11px 24px',
                                            background: loading ? SK.sky100 : SK.sky500,
                                            color: loading ? SK.textDarkMut : SK.white,
                                            border: loading ? `1.5px solid ${SK.borderDark}` : 'none',
                                            borderRadius: 10, fontSize: 13.5, fontWeight: 600,
                                            cursor: loading ? 'default' : 'pointer',
                                            fontFamily: 'Roboto, sans-serif',
                                            transition: 'all 0.15s',
                                        }}
                                            onMouseEnter={e => { if (!loading) e.currentTarget.style.background = SK.sky400; }}
                                            onMouseLeave={e => { if (!loading) e.currentTarget.style.background = SK.sky500; }}
                                        >
                                            {loading ? <LoadingDots /> : <><Send size={14} />Send Message</>}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </Reveal>

                    {/* Sidebar */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                        {/* Quick actions */}
                        <Reveal delay={0.1}>
                            <div style={{ background: SK.white, border: `1.5px solid ${SK.borderDark}`, borderRadius: 16, overflow: 'hidden' }}>
                                <div style={{ padding: '16px 20px', borderBottom: `1.5px solid ${SK.borderDark}`, background: SK.sky50 }}>
                                    <p style={{ fontSize: 11, fontWeight: 700, color: SK.sky500, textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>Quick Actions</p>
                                </div>
                                <div style={{ padding: '10px' }}>
                                    {[
                                        { label: 'Book a Live Demo',  sub: '30-min walkthrough call',   icon: <Mic size={14} />       },
                                        { label: 'View Pricing Plans', sub: 'Compare tiers & features', icon: <ArrowRight size={14} /> },
                                        { label: 'Read Documentation', sub: 'Setup & API guides',       icon: <ArrowRight size={14} /> },
                                        { label: 'Email us directly',  sub: 'contact@vocalizeweb.com', icon: <Mail size={14} />       },
                                    ].map(({ label, sub, icon }) => (
                                        <button key={label} style={{
                                            width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                                            padding: '11px 12px', background: 'none',
                                            border: '1.5px solid transparent', borderRadius: 9,
                                            cursor: 'pointer', textAlign: 'left',
                                            transition: 'background 0.13s, border-color 0.13s',
                                        }}
                                            onMouseEnter={e => { e.currentTarget.style.background = SK.sky50; e.currentTarget.style.borderColor = SK.sky200; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'transparent'; }}
                                        >
                                            <div style={{ width: 34, height: 34, borderRadius: 8, background: SK.sky50, border: `1.5px solid ${SK.sky200}`, color: SK.sky500, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
                                            <div>
                                                <p style={{ fontSize: 13, fontWeight: 600, color: SK.textDark, margin: '0 0 2px' }}>{label}</p>
                                                <p style={{ fontSize: 11.5, color: SK.textDarkMut, margin: 0 }}>{sub}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </Reveal>

                        {/* Response times */}
                        <Reveal delay={0.16}>
                            <div style={{ padding: '20px', background: SK.sky50, border: `1.5px solid ${SK.sky200}`, borderRadius: 14 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                                    <div style={{ padding: 8, borderRadius: 8, background: SK.sky500, color: SK.white, display: 'flex' }}><Clock size={14} /></div>
                                    <p style={{ fontSize: 13, fontWeight: 700, color: SK.textDark, margin: 0 }}>Response Times</p>
                                </div>
                                {[
                                    { type: 'General Enquiries',  time: '< 2 hours' },
                                    { type: 'Demo Requests',      time: '< 1 hour'  },
                                    { type: 'Technical Support',  time: '< 4 hours' },
                                    { type: 'Enterprise Sales',   time: 'Same day'  },
                                ].map(({ type, time }) => (
                                    <div key={type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                        <span style={{ fontSize: 12.5, color: SK.textDarkMut }}>{type}</span>
                                        <span style={{ fontSize: 11.5, fontWeight: 700, color: SK.sky500, fontFamily: 'monospace', background: SK.white, border: `1.5px solid ${SK.sky200}`, borderRadius: 100, padding: '2px 9px' }}>{time}</span>
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        {/* Social links */}
                        <Reveal delay={0.22}>
                            <div style={{ padding: '18px 20px', background: SK.white, border: `1.5px solid ${SK.borderDark}`, borderRadius: 14 }}>
                                <p style={{ fontSize: 11, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px' }}>Follow Us</p>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    {[
                                        { icon: <Linkedin size={15} />, label: 'LinkedIn', href: '#' },
                                        { icon: <Twitter size={15} />,  label: 'Twitter',  href: '#' },
                                        { icon: <Github size={15} />,   label: 'GitHub',   href: '#' },
                                        { icon: <Mail size={15} />,     label: 'Email',    href: 'mailto:contact@vocalizeweb.com' },
                                    ].map(({ icon, label, href }) => (
                                        <a key={label} href={href} target="_blank" rel="noreferrer" title={label} style={{
                                            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                                            padding: '10px 6px',
                                            background: SK.sky50, border: `1.5px solid ${SK.sky200}`,
                                            borderRadius: 9, color: SK.sky500,
                                            textDecoration: 'none', fontSize: 10.5, fontWeight: 600,
                                            transition: 'background 0.13s, border-color 0.13s',
                                        }}
                                            onMouseEnter={e => { e.currentTarget.style.background = SK.sky200; e.currentTarget.style.borderColor = SK.sky500; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = SK.sky50; e.currentTarget.style.borderColor = SK.sky200; }}
                                        >
                                            {icon}{label}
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
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <Reveal>
                  
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, letterSpacing: '-0.025em', color: SK.textDark }}>
                            Frequently asked questions.
                        </h2>
                        <p style={{ fontSize: 15, color: SK.textDarkMut, maxWidth: 460, margin: '14px auto 0', lineHeight: 1.7 }}>
                            Can't find what you're looking for? Send us a message above we'll get back to you within 2 hours.
                        </p>
                    </Reveal>
                </div>

                <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {quickFaqs.map(({ q, a }, i) => {
                        const isOpen = openFaq === i;
                        return (
                            <Reveal key={i} delay={i * 0.06}>
                                <div style={{
                                    background: SK.white,
                                    border: `1.5px solid ${isOpen ? SK.sky500 : SK.borderDark}`,
                                    borderRadius: 12, overflow: 'hidden',
                                    boxShadow: isOpen ? `0 4px 16px rgba(14,165,233,0.1)` : 'none',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                }}>
                                    <button onClick={() => setOpenFaq(isOpen ? null : i)} style={{
                                        width: '100%', padding: '18px 22px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        background: isOpen ? SK.sky50 : SK.white,
                                        border: 'none', cursor: 'pointer', textAlign: 'left',
                                        transition: 'background 0.2s',
                                    }}>
                                        <span style={{ fontSize: 14.5, fontWeight: 600, color: isOpen ? SK.sky500 : SK.textDark, lineHeight: 1.4, paddingRight: 16, transition: 'color 0.2s' }}>{q}</span>
                                        <ChevronDown size={16} color={isOpen ? SK.sky500 : '#999'} style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }} />
                                    </button>
                                    <div style={{ maxHeight: isOpen ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.3s ease' }}>
                                        <p style={{ fontSize: 14, color: SK.textDarkMut, lineHeight: 1.75, margin: 0, padding: '0 22px 20px', borderTop: `1.5px solid ${SK.sky200}` }}>{a}</p>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* CTA below FAQ */}
                <Reveal delay={0.2}>
                    <div style={{ textAlign: 'center', marginTop: 48 }}>
                        <p style={{ fontSize: 14, color: SK.textDarkMut, margin: '0 0 16px' }}>Still have questions?</p>
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '11px 22px', background: SK.sky500, color: SK.white, border: 'none',
                                borderRadius: 10, fontSize: 13.5, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                transition: 'background 0.14s, transform 0.14s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = SK.sky400; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = SK.sky500; e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                            <Mail size={14} /> Send us a message <ArrowRight size={13} />
                        </button>
                    </div>
                </Reveal>
            </Section>

            {/* ── 5. LOCATION STRIP ────────────────────────────────────────────────── */}
            <Section bg={SK.sky100} style={{ padding: '56px 0', borderTop: `1.5px solid ${SK.borderDark}` }}>
                <Reveal>
                    <div style={{ background: SK.white, border: `1.5px solid ${SK.borderDark}`, borderRadius: 18, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr' }} className="cp-loc-grid">

                        {/* Address info */}
                        <div style={{ padding: '44px 40px' }}>
                            <EyeBrow>Our Location</EyeBrow>
                            <h3 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 26, fontWeight: 700, color: SK.textDark, letterSpacing: '-0.025em', margin: '0 0 18px', lineHeight: 1.2 }}>
                                Namal University,<br />Mianwali.
                            </h3>
                            <p style={{ fontSize: 14, color: SK.textDarkMut, lineHeight: 1.75, margin: '0 0 24px' }}>
                                VocalizeWeb was built in the Department of Computer Science at Namal University — a research-focused institution committed to innovation in AI and digital accessibility.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {[
                                    { icon: <MapPin size={14} />, text: 'Namal University, Mianwali, Punjab, Pakistan' },
                                    { icon: <Mail size={14} />,   text: 'contact@vocalizeweb.com'                       },
                                    { icon: <Phone size={14} />,  text: '+92 344 700 8785'                              },
                                    { icon: <Clock size={14} />,  text: 'Mon – Fri, 9 am – 6 pm PKT'                   },
                                ].map(({ icon, text }) => (
                                    <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ padding: 6, borderRadius: 7, background: SK.sky50, border: `1.5px solid ${SK.sky200}`, color: SK.sky500, display: 'flex', flexShrink: 0 }}>{icon}</div>
                                        <span style={{ fontSize: 13.5, color: SK.textDarkMut }}>{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Map placeholder */}
                        <div style={{
                            background: SK.sky50, borderLeft: `1.5px solid ${SK.sky200}`,
                            position: 'relative', minHeight: 320,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexDirection: 'column', gap: 14,
                        }}>
                            {/* Grid pattern */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                backgroundImage: `linear-gradient(${SK.sky200} 1px, transparent 1px), linear-gradient(90deg, ${SK.sky200} 1px, transparent 1px)`,
                                backgroundSize: '32px 32px', opacity: 0.6,
                            }} />
                            {/* Pin */}
                            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                                <div style={{
                                    width: 52, height: 52, borderRadius: '50%',
                                    background: SK.sky500, border: `3px solid ${SK.white}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 12px',
                                    boxShadow: `0 0 0 8px ${SK.sky200}, 0 4px 20px rgba(14,165,233,0.3)`,
                                }}>
                                    <MapPin size={22} color={SK.white} />
                                </div>
                                <p style={{ fontSize: 13, fontWeight: 700, color: SK.textDark, margin: '0 0 4px' }}>Namal University</p>
                                <p style={{ fontSize: 12, color: SK.textDarkMut, margin: 0 }}>Mianwali, Punjab, Pakistan</p>
                            </div>
                            <a
                                href="https://maps.google.com/?q=Namal+University+Mianwali"
                                target="_blank" rel="noreferrer"
                                style={{
                                    position: 'relative', zIndex: 1,
                                    display: 'inline-flex', alignItems: 'center', gap: 6,
                                    padding: '8px 16px', background: SK.white, border: `1.5px solid ${SK.sky200}`,
                                    borderRadius: 8, fontSize: 12.5, fontWeight: 600,
                                    color: SK.sky500, textDecoration: 'none',
                                    transition: 'background 0.13s, border-color 0.13s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = SK.sky50; e.currentTarget.style.borderColor = SK.sky500; }}
                                onMouseLeave={e => { e.currentTarget.style.background = SK.white; e.currentTarget.style.borderColor = SK.sky200; }}
                            >
                                <MapPin size={12} color={SK.sky500} /> View on Google Maps
                            </a>
                        </div>
                    </div>
                </Reveal>
            </Section>

            <style>{`
                @media (max-width: 860px) {
                    .cp-4col      { grid-template-columns: 1fr 1fr !important; }
                    .cp-form-grid { grid-template-columns: 1fr !important; }
                    .cp-loc-grid  { grid-template-columns: 1fr !important; }
                }
                @media (max-width: 560px) {
                    .cp-4col { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
}


