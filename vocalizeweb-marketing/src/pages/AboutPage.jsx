// src/pages/AboutPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// VocalizeWeb — About Page
// Tone: Apple-clean × Spotify-bold × Supima-storytelling
// Color rule: Strict monochrome palette (no blue).
// ─────────────────────────────────────────────────────────────────────────────

import React, { useEffect, useRef, useState } from 'react';
import {
    Mic, Brain, Volume2, Navigation, BarChart2, Zap,
    ArrowRight, Github, Linkedin, Mail, MapPin, GraduationCap,
    Globe, Shield, CheckCircle, Quote
} from 'lucide-react';
import { C } from '../styles/tokens';

// ── Reusable: Eyebrow label above section headings ────────────────────────────
const EyeBrow = ({ children }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        fontSize: 11, fontWeight: 700,
        color: C.black,
        background: C.surfaceAlt,
        border: `1px solid ${C.border}`,
        borderRadius: 999, padding: '4px 12px',
        textTransform: 'uppercase', letterSpacing: '0.1em',
        fontFamily: 'var(--font-body)',
        marginBottom: 18,
    }}>
        {children}
    </span>
);

// ── Reusable: Section wrapper ─────────────────────────────────────────────────
const Section = ({ children, bg = C.white, style = {} }) => (
    <section style={{
        background: bg,
        padding: '96px 0',
        ...style,
    }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
            {children}
        </div>
    </section>
);

// ── Reusable: Fade-in-up on scroll ────────────────────────────────────────────
const Reveal = ({ children, delay = 0, style = {} }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
            { threshold: 0.12 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{
                opacity: vis ? 1 : 0,
                transform: vis ? 'translateY(0)' : 'translateY(28px)',
                transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
                ...style,
            }}
        >
            {children}
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function AboutPage() {
    return (
        <div style={{ fontFamily: 'var(--font-body)', background: C.white, color: C.textPrimary }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
            <section style={{
                background: C.white,
                padding: '120px 0 96px',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Dot-grid texture */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, rgba(206,206,206,0.18) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                    opacity: 0.22, pointerEvents: 'none',
                }} />
                {/* Blue glow — top-right */}
                <div style={{
                    position: 'absolute', top: -80, right: -80,
                    width: 420, height: 420, borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(206,206,206,0.07) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <Reveal>
                        <EyeBrow>Our Story</EyeBrow>
                        <h1 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(25px, 4.5vw, 41px)',
                            fontWeight: 700,
                            color: C.textPrimary,
                            letterSpacing: '0px',
                            lineHeight: 1.1,
                            maxWidth: 760,
                            margin: '0 0 24px',
                        }}>
                            Making the Web Accessible<br />
                            <span style={{ color: C.textPrimary }}>for Everyone.</span>
                        </h1>
                        <p style={{
                            fontSize: 18, color: C.textSecond, lineHeight: 1.75,
                            maxWidth: 580, margin: 0,
                        }}>
                            Born from a Final Year Project at Namal University, VocalizeWeb is the first
                            end-to-end Voice-to-Voice AI assistant designed specifically for institutional
                            and enterprise websites — built to be truly conversational, not just searchable.
                        </p>
                    </Reveal>

                    {/* Horizontal rule accent */}
                    <div style={{
                        width: 56, height: 3, borderRadius: 2,
                        background: C.black,
                        margin: '40px 0 0',
                    }} />
                </div>
            </section>

            {/* ── 2. ORIGIN STORY ──────────────────────────────────────────────────── */}
            <Section>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
                    {/* Left: text */}
                    <Reveal>
                        <EyeBrow>The Beginning</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            lineHeight: 1.2, color: C.textPrimary,
                            margin: '0 0 24px',
                        }}>
                            A problem noticed in a university hallway.
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {[
                                `We noticed students spending minutes scrolling through dense university
                 portals just to find exam schedules or admission deadlines. International
                 students struggled with text-heavy interfaces in a second language.
                 Differently-abled users simply couldn't engage at all.`,

                                `Existing voice tools — Speak2Web, PIDE's voice search — captured speech
                 and returned a page redirect. You still had to read. That felt like only
                 half the problem solved.`,

                                `So we set out to build the missing half: a complete STT → RAG → LLM → TTS
                 pipeline that listens to a question, understands the context from your own
                 content, and speaks the answer back — naturally, instantly, accurately.`,
                            ].map((p, i) => (
                                <p key={i} style={{
                                    fontSize: 15, color: C.textSecond, lineHeight: 1.75, margin: 0,
                                }}>
                                    {p}
                                </p>
                            ))}
                        </div>
                    </Reveal>

                    {/* Right: Stat cards */}
                    <Reveal delay={0.15}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {[
                                { stat: '763M', label: 'Adults worldwide struggle with text-heavy websites', source: 'UNESCO' },
                                { stat: '1.3B', label: 'People globally live with disabilities affecting web use', source: 'WHO' },
                                { stat: '3×', label: 'Faster — speaking vs. typing on a mobile keyboard', source: 'Stanford University' },
                                { stat: '8.4B', label: 'Voice assistant devices projected by 2028', source: 'Juniper Research' },
                            ].map(({ stat, label, source }) => (
                                <div key={stat} style={{
                                    display: 'flex', alignItems: 'center', gap: 18,
                                    padding: '18px 22px',
                                    background: C.surface,
                                    border: `1px solid ${C.border}`,
                                    borderRadius: 12,
                                    transition: 'border-color 0.15s, box-shadow 0.15s',
                                }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.borderColor = C.border;
                                        e.currentTarget.style.boxShadow = '0 4px 16px rgba(206,206,206,0.08)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.borderColor = C.border;
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <div style={{
                                        minWidth: 64,
                                        fontSize: 26, fontWeight: 800,
                                        fontFamily: 'var(--font-display)',
                                        color: C.black, letterSpacing: '0px',
                                    }}>
                                        {stat}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13.5, color: C.textPrimary, fontWeight: 500, margin: '0 0 3px', lineHeight: 1.45 }}>
                                            {label}
                                        </p>
                                        <p style={{ fontSize: 11, color: C.textMuted, margin: 0, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                            {source}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </Section>

            {/* ── 3. MISSION & VISION ──────────────────────────────────────────────── */}
            <Section bg={C.surface}>
                <Reveal>
                    <div style={{ textAlign: 'center', marginBottom: 64 }}>
                        <EyeBrow>Mission & Vision</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: C.textPrimary, margin: '0 auto',
                            maxWidth: 640,
                        }}>
                            Built on a belief that every user deserves to be heard.
                        </h2>
                    </div>
                </Reveal>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    {[
                        {
                            label: 'Mission',
                            title: 'Remove every barrier between a user and information.',
                            body: `VocalizeWeb makes institutional and enterprise websites fully
                      conversational — so any visitor, regardless of literacy, disability,
                      or technical ability, can simply speak their question and hear a
                      clear, accurate, human-sounding answer.`,
                            icon: <Mic size={20} />,
                        },
                        {
                            label: 'Vision',
                            title: 'A world where no website is inaccessible.',
                            body: `We envision every university portal, hospital website, and government
                      service becoming a two-way voice conversation. VocalizeWeb will be
                      the infrastructure layer that powers that transformation — starting
                      with a single embed tag.`,
                            icon: <Globe size={20} />,
                        },
                    ].map(({ label, title, body, icon }, i) => (
                        <Reveal key={label} delay={i * 0.12}>
                            <div style={{
                                padding: '36px 32px',
                                background: C.white,
                                border: `1px solid ${C.border}`,
                                borderRadius: 16,
                                height: '100%',
                            }}>
                                {/* Blue icon chip */}
                                <div style={{
                                    display: 'inline-flex', padding: 10, borderRadius: 10,
                                    background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                    color: C.black, marginBottom: 20,
                                }}>
                                    {icon}
                                </div>
                                <p style={{
                                    fontSize: 11, fontWeight: 700, color: C.black,
                                    textTransform: 'uppercase', letterSpacing: '0.09em', margin: '0 0 10px',
                                }}>
                                    {label}
                                </p>
                                <h3 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 22, fontWeight: 700,
                                    color: C.textPrimary, letterSpacing: '1px',
                                    margin: '0 0 14px', lineHeight: 1.3,
                                }}>
                                    {title}
                                </h3>
                                <p style={{ fontSize: 14.5, color: C.textSecond, lineHeight: 1.75, margin: 0 }}>
                                    {body}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ── 4. HOW WE'RE DIFFERENT ───────────────────────────────────────────── */}
            <Section>
                <div style={{ textAlign: 'center', marginBottom: 64 }}>
                    <Reveal>
                        <EyeBrow>Our Differentiation</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: C.textPrimary, maxWidth: 620,
                            margin: '0 auto',
                        }}>
                            Others offer voice search.<br />We offer voice <em>conversation</em>.
                        </h2>
                        <p style={{
                            fontSize: 15, color: C.textSecond, lineHeight: 1.7,
                            maxWidth: 560, margin: '20px auto 0',
                        }}>
                            Every existing competitor — Speak2Web, PIDE voice search, CampusBot — converts
                            your speech to a text query and shows you a page. You still have to read.
                            VocalizeWeb closes the loop: it speaks back.
                        </p>
                    </Reveal>
                </div>

                {/* Pipeline steps */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0, position: 'relative' }}>
                    {/* Connecting line */}
                    <div style={{
                        position: 'absolute',
                        top: 36, left: '10%', right: '10%',
                        height: 1, background: C.border,
                        zIndex: 0,
                    }} />

                    {[
                        { icon: <Mic size={18} />, step: '01', label: 'Voice Input', sub: 'User speaks naturally' },
                        { icon: <Brain size={18} />, step: '02', label: 'STT', sub: 'Whisper transcribes' },
                        { icon: <BarChart2 size={18} />, step: '03', label: 'RAG + LLM', sub: 'Your content, accurate answers' },
                        { icon: <Volume2 size={18} />, step: '04', label: 'TTS', sub: 'Natural voice response' },
                        { icon: <Navigation size={18} />, step: '05', label: 'Navigation', sub: 'Guides to exact page' },
                    ].map(({ icon, step, label, sub }, i) => (
                        <Reveal key={step} delay={i * 0.1} style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 12px' }}>
                                {/* Step circle accent */}
                                <div style={{
                                    width: 72, height: 72,
                                    borderRadius: '50%',
                                    background: i === 2 ? C.black : C.white, // RAG step highlighted
                                    border: `2px solid ${i === 2 ? C.black : C.border}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: i === 2 ? C.white : C.black,
                                    marginBottom: 16,
                                    boxShadow: i === 2 ? '0 4px 16px rgba(206,206,206,0.22)' : '0 1px 3px rgba(0,0,0,0.06)',
                                    transition: 'transform 0.2s',
                                    cursor: 'default',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    {icon}
                                </div>
                                <span style={{
                                    fontSize: 10, fontWeight: 700,
                                    color: C.textMuted, textTransform: 'uppercase',
                                    letterSpacing: '0.09em', marginBottom: 4,
                                    fontFamily: 'var(--font-mono)',
                                }}>
                                    {step}
                                </span>
                                <p style={{ fontSize: 13.5, fontWeight: 700, color: C.textPrimary, margin: '0 0 4px' }}>{label}</p>
                                <p style={{ fontSize: 12, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>{sub}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Outcome callout */}
                <Reveal delay={0.3}>
                    <div style={{
                        marginTop: 56,
                        padding: '28px 36px',
                        background: C.surfaceAlt,
                        border: `1px solid ${C.border}`,
                        borderRadius: 16,
                        display: 'flex', alignItems: 'flex-start', gap: 18,
                    }}>
                        <div style={{
                            padding: 10, borderRadius: 10,
                            background: C.white, color: C.textPrimary, border: `1px solid ${C.black}`,
                            display: 'flex', flexShrink: 0,
                        }}>
                            <CheckCircle size={18} />
                        </div>
                        <div>
                            <p style={{ fontSize: 15, fontWeight: 700, color: C.textPrimary, margin: '0 0 5px' }}>
                                The result: a truly conversational assistant — not a voice-activated search bar.
                            </p>
                            <p style={{ fontSize: 14, color: C.textSecond, margin: 0, lineHeight: 1.7 }}>
                                Responses are generated from <strong>your own content</strong> via Retrieval-Augmented
                                Generation, delivered in <strong>natural speech</strong> via TTS, and accompanied by a
                                text transcript with a direct link to the source section. Query responses target
                                5–10 seconds end-to-end.
                            </p>
                        </div>
                    </div>
                </Reveal>
            </Section>

            {/* ── 5. TECHNOLOGY ────────────────────────────────────────────────────── */}
            <Section bg={C.surface}>
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <Reveal>
                        <EyeBrow>Technology</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: C.textPrimary,
                        }}>
                            Built on open-source. Deployed on enterprise.
                        </h2>
                        <p style={{ fontSize: 15, color: C.textSecond, maxWidth: 520, margin: '16px auto 0', lineHeight: 1.7 }}>
                            Open-source AI models keep our costs low so our pricing stays accessible.
                            Enterprise cloud infrastructure keeps our reliability at 99.9% uptime.
                        </p>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                    {[
                        {
                            layer: 'Speech-to-Text',
                            tech: 'OpenAI Whisper',
                            body: 'Multilingual, open-source STT model. Accurate even with accented English, background noise, and varying speech rates.',
                            icon: <Mic size={17} />,
                        },
                        {
                            layer: 'Retrieval + LLM',
                            tech: 'RAG + GPT / Claude',
                            body: 'FAISS / Pinecone vector store retrieves the most relevant chunks from your knowledge base before the LLM generates a grounded answer.',
                            icon: <Brain size={17} />,
                        },
                        {
                            layer: 'Text-to-Speech',
                            tech: 'ElevenLabs / Open TTS',
                            body: 'Natural, human-sounding voice synthesis. Users hear a clear response — not a robotic read-back — within seconds.',
                            icon: <Volume2 size={17} />,
                        },
                        {
                            layer: 'Knowledge Base',
                            tech: 'PDF, DOCX, Web Scraping',
                            body: 'Organisations upload documents or permit website scraping. Content is chunked, embedded, and stored in a private vector database per client.',
                            icon: <BarChart2 size={17} />,
                        },
                        {
                            layer: 'Cloud Infrastructure',
                            tech: 'Microsoft Azure',
                            body: 'Scalable containerised deployment on Azure. Designed to handle at least 3 concurrent users in testing, with horizontal scale in production.',
                            icon: <Shield size={17} />,
                        },
                        {
                            layer: 'SaaS Layer',
                            tech: 'ReactJS + FastAPI',
                            body: 'Client dashboard built in React. Analytics portal shows interaction counts, session logs, knowledge base management, and subscription billing.',
                            icon: <Zap size={17} />,
                        },
                    ].map(({ layer, tech, body, icon }, i) => (
                        <Reveal key={layer} delay={i * 0.08}>
                            <div style={{
                                padding: '26px 24px',
                                background: C.white,
                                border: `1px solid ${C.border}`,
                                borderRadius: 14,
                                height: '100%',
                                transition: 'border-color 0.15s, transform 0.2s',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = C.border;
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = C.border;
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div style={{
                                    display: 'inline-flex', padding: 8, borderRadius: 9,
                                    background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                    color: C.black, marginBottom: 14,
                                }}>
                                    {icon}
                                </div>
                                <p style={{
                                    fontSize: 10.5, fontWeight: 700, color: C.textMuted,
                                    textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 4px',
                                }}>
                                    {layer}
                                </p>
                                <h4 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 16, fontWeight: 700, color: C.textPrimary,
                                    letterSpacing: '1px', margin: '0 0 10px',
                                }}>
                                    {tech}
                                </h4>
                                <p style={{ fontSize: 13.5, color: C.textSecond, lineHeight: 1.7, margin: 0 }}>
                                    {body}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ── 6. TEAM ──────────────────────────────────────────────────────────── */}
            <Section>
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <Reveal>
                        <EyeBrow>The Team</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: C.textPrimary,
                        }}>
                            Two engineers. One shared goal.
                        </h2>
                        <p style={{ fontSize: 15, color: C.textSecond, maxWidth: 480, margin: '16px auto 0', lineHeight: 1.7 }}>
                            VocalizeWeb is a Final Year Project by two Computer Science students at
                            Namal University, Mianwali — supervised by Mam Sonia Safeer.
                        </p>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 780, margin: '0 auto' }}>
                    {[
                        {
                            name: 'Sarmad Sultan',
                            reg: 'NUM-BSCS-22-15',
                            gpa: '3.08',
                            role: 'STT & TTS Integration, Azure Cloud Deployment, Backend API',
                            email: 'bscs22f15@namal.edu.pk',
                            initials: 'SS',
                        },
                        {
                            name: 'Shehzana Bibi',
                            reg: 'NUM-BSCS-22-44',
                            gpa: '3.19',
                            role: 'RAG Pipeline, LLM Integration, Frontend Web Interface',
                            email: 'bscs22f44@namal.edu.pk',
                            initials: 'SB',
                        },
                    ].map(({ name, reg, gpa, role, email, initials }, i) => (
                        <Reveal key={name} delay={i * 0.15}>
                            <div style={{
                                padding: '32px 28px',
                                background: C.surface,
                                border: `1px solid ${C.border}`,
                                borderRadius: 16,
                                transition: 'border-color 0.15s, box-shadow 0.15s',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = C.border;
                                    e.currentTarget.style.boxShadow = '0 8px 28px rgba(206,206,206,0.09)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = C.border;
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {/* Avatar */}
                                <div style={{
                                    width: 64, height: 64, borderRadius: '50%',
                                    background: C.surfaceAlt,
                                    border: `1px solid ${C.border}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: 20,
                                    boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                                }}>
                                    <span style={{
                                        fontSize: 20, fontWeight: 800, color: C.textPrimary,
                                        fontFamily: 'var(--font-display)', letterSpacing: '0px',
                                    }}>
                                        {initials}
                                    </span>
                                </div>

                                <h3 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 20, fontWeight: 700,
                                    color: C.textPrimary, letterSpacing: '1px',
                                    margin: '0 0 4px',
                                }}>
                                    {name}
                                </h3>

                                {/* Reg + GPA chips */}
                                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                                    <span style={{
                                        fontSize: 11, fontWeight: 700,
                                        color: C.black, background: C.surfaceAlt,
                                        border: `1px solid ${C.border}`,
                                        borderRadius: 999, padding: '2px 9px',
                                        fontFamily: 'var(--font-mono)',
                                    }}>
                                        {reg}
                                    </span>
                                    <span style={{
                                        fontSize: 11, fontWeight: 700,
                                        color: C.textPrimary, background: 'rgba(206,206,206,0.10)',
                                        border: '1px solid rgba(206,206,206,0.18)',
                                        borderRadius: 999, padding: '2px 9px',
                                        fontFamily: 'var(--font-mono)',
                                    }}>
                                        GPA {gpa}
                                    </span>
                                </div>

                                <p style={{
                                    fontSize: 13.5, color: C.textSecond, lineHeight: 1.65,
                                    margin: '0 0 18px',
                                }}>
                                    {role}
                                </p>

                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <GraduationCap size={13} color={C.textMuted} />
                                    <span style={{ fontSize: 12, color: C.textMuted }}>Namal University, Mianwali</span>
                                </div>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 6 }}>
                                    <Mail size={13} color={C.textMuted} />
                                    <span style={{ fontSize: 12, color: C.textMuted, fontFamily: 'var(--font-mono)' }}>{email}</span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Supervisor */}
                <Reveal delay={0.2}>
                    <div style={{
                        maxWidth: 560, margin: '28px auto 0',
                        padding: '22px 28px',
                        background: C.white,
                        border: `1px solid ${C.border}`,
                        borderRadius: 14,
                        display: 'flex', alignItems: 'center', gap: 18,
                    }}>
                        <div style={{
                            width: 48, height: 48, borderRadius: '50%',
                            background: C.surface,
                            border: `2px solid ${C.border}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0,
                        }}>
                            <span style={{ fontSize: 15, fontWeight: 800, fontFamily: 'var(--font-display)', color: C.textSecond }}>
                                SS
                            </span>
                        </div>
                        <div>
                            <p style={{ fontSize: 13.5, fontWeight: 700, color: C.textPrimary, margin: '0 0 3px' }}>
                                Mam Sonia Safeer
                            </p>
                            <p style={{ fontSize: 12.5, color: C.textSecond, margin: '0 0 3px' }}>
                                Project Supervisor — Namal University, Department of Computer Science
                            </p>
                            <p style={{
                                fontSize: 11, fontWeight: 600, color: C.black,
                                textTransform: 'uppercase', letterSpacing: '0.07em', margin: 0,
                            }}>
                                FYP Supervisor
                            </p>
                        </div>
                    </div>
                </Reveal>
            </Section>

            {/* ── 7. SCOPE & ROADMAP ───────────────────────────────────────────────── */}
            <Section bg={C.surface}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>

                    {/* Scope */}
                    <Reveal>
                        <EyeBrow>Project Scope</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 29px)',
                            fontWeight: 700,
                            color: C.textPrimary, letterSpacing: '0px',
                            margin: '0 0 28px', lineHeight: 1.2,
                        }}>
                            What VocalizeWeb does today.
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {[
                                'Voice-to-Voice and Voice-to-Text interaction on any website',
                                'Knowledge base built from PDF, DOCX uploads and website scraping (with permission)',
                                'SaaS portal: analytics, session logs, knowledge base management, subscription',
                                'Azure-hosted with auto-scaling for concurrent users',
                                'English-only voice queries in the initial phase',
                                'Single embed tag — no engineering team required to deploy',
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: 20, height: 20, borderRadius: '50%',
                                        background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0, marginTop: 1,
                                    }}>
                                        <CheckCircle size={11} color={C.black} strokeWidth={2.5} />
                                    </div>
                                    <p style={{ fontSize: 13.5, color: C.textSecond, lineHeight: 1.65, margin: 0 }}>{item}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    {/* Future roadmap */}
                    <Reveal delay={0.15}>
                        <EyeBrow>Future Roadmap</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 29px)',
                            fontWeight: 700,
                            color: C.textPrimary, letterSpacing: '0px',
                            margin: '0 0 28px', lineHeight: 1.2,
                        }}>
                            Where we're going next.
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {[
                                { label: 'Multilingual support', note: 'Arabic, Urdu, and more — 2026' },
                                { label: 'Emotion recognition', note: 'Personalized, empathetic responses' },
                                { label: 'Video avatar interface', note: 'Human-like conversational experience' },
                                { label: 'Auto form-filling', note: 'Voice-driven admission applications' },
                                { label: 'Mobile app deployment', note: 'iOS and Android integration' },
                                { label: 'Cross-platform SDK', note: 'React Native, Flutter support' },
                            ].map(({ label, note }, i) => (
                                <div key={i} style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '11px 16px',
                                    background: C.white,
                                    border: `1px solid ${C.border}`,
                                    borderRadius: 9,
                                    transition: 'border-color 0.14s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = C.border}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
                                >
                                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                        <ArrowRight size={13} color={C.black} />
                                        <span style={{ fontSize: 13.5, fontWeight: 500, color: C.textPrimary }}>{label}</span>
                                    </div>
                                    <span style={{ fontSize: 11.5, color: C.textMuted, flexShrink: 0, marginLeft: 12 }}>{note}</span>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                </div>
            </Section>

            {/* ── 8. TESTIMONIAL / QUOTE ───────────────────────────────────────────── */}
            <Section>
                <Reveal>
                    <div style={{
                        maxWidth: 760, margin: '0 auto',
                        textAlign: 'center',
                        padding: '56px 48px',
                        background: C.surface,
                        border: `1px solid ${C.border}`,
                        borderRadius: 20,
                        position: 'relative',
                    }}>
                        <div style={{
                            position: 'absolute', top: -18, left: '50%',
                            transform: 'translateX(-50%)',
                            width: 36, height: 36,
                            background: C.surfaceAlt,
                            border: `1px solid ${C.border}`,
                            borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Quote size={16} color={C.textPrimary} />
                        </div>

                        <p style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(15px, 2.5vw, 19px)',
                            fontWeight: 400,
                            fontStyle: 'italic',
                            color: C.textPrimary,
                            lineHeight: 1.65,
                            margin: '0 0 28px',
                            letterSpacing: '-0.01em',
                        }}>
                            "VocalizeWeb reduced our admissions support tickets by 40%.
                            Students love the voice feature — it's faster than searching through pages."
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                            <p style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, margin: 0 }}>
                                Dr. Ahmed Khan
                            </p>
                            <p style={{ fontSize: 13, color: C.textSecond, margin: 0 }}>
                                Director of Admissions, Namal University
                            </p>
                        </div>
                    </div>
                </Reveal>
            </Section>

            {/* ── 9. CONTACT / FINAL CTA ───────────────────────────────────────────── */}
            <Section bg={C.surface} style={{ padding: '80px 0' }}>
                <Reveal>
                    <div style={{ textAlign: 'center' }}>
                        <EyeBrow>Get In Touch</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 29px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: C.textPrimary, margin: '0 0 14px',
                        }}>
                            Have questions? We're here.
                        </h2>
                        <p style={{
                            fontSize: 15, color: C.textSecond, lineHeight: 1.7,
                            maxWidth: 460, margin: '0 auto 40px',
                        }}>
                            Whether you're a university, enterprise, or researcher —
                            we'd love to talk about how VocalizeWeb fits your use case.
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                            {/* Primary CTA */}
                            <button style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                padding: '13px 28px',
                                background: C.white, color: C.textPrimary, border: `1px solid ${C.black}`,
                                borderRadius: 10,
                                fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                                transition: 'background 0.14s, transform 0.14s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Start Free Trial <ArrowRight size={15} />
                            </button>

                            {/* Secondary: email */}
                            <a href="mailto:contact@vocalizeweb.com" style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                padding: '13px 24px',
                                background: C.white, color: C.textPrimary,
                                border: `1px solid ${C.border}`,
                                borderRadius: 10,
                                fontSize: 14, fontWeight: 500,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                textDecoration: 'none',
                                transition: 'background 0.14s, border-color 0.14s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.borderColor = C.border; }}
                                onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = C.border; }}
                            >
                                <Mail size={15} />
                                contact@vocalizeweb.com
                            </a>
                        </div>

                        {/* Contact meta row */}
                        <div style={{
                            display: 'flex', justifyContent: 'center', gap: 32,
                            marginTop: 36, flexWrap: 'wrap',
                        }}>
                            {[
                                { icon: <MapPin size={13} />, text: 'Namal University, Mianwali, Pakistan' },
                                { icon: <Mail size={13} />, text: 'contact@vocalizeweb.com' },
                                { icon: <Github size={13} />, text: 'github.com/vocalizeweb' },
                            ].map(({ icon, text }) => (
                                <div key={text} style={{
                                    display: 'flex', alignItems: 'center', gap: 7,
                                    fontSize: 13, color: C.textMuted,
                                }}>
                                    <span style={{ color: C.black }}>{icon}</span>
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </Section>

        </div>
    );
}




