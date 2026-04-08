// src/pages/FeaturesPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// VocalizeWeb — Features Page
// Tone: Apple-clean × Spotify-bold × Supima-storytelling
// Color rule: Strict monochrome palette (no blue).
// ─────────────────────────────────────────────────────────────────────────────

import React, { useEffect, useRef, useState } from 'react';
import {
    Mic, Brain, Volume2, Navigation, BarChart2, Zap,
    FileText, Shield, Globe, Code2, CheckCircle, ArrowRight,
    Upload, Search, MessageSquare, Cpu, Server, Lock,
    RefreshCw, Layers, ChevronDown, ChevronRight, Play
} from 'lucide-react';
import { C } from '../styles/tokens';
import IOImage from '../assets/images/I_Oimage.png';
import RagEngineImage from '../assets/images/ragengine.jpeg';
import FeaturePageImage from '../assets/images/featurepgaeimage.png';
import AIAnimatedImage from '../assets/images/aianimatedimage.png';
import VoiceAnalyticsImage from '../assets/images/voiceanalytics.png';
import IntegrationImage from '../assets/images/integrationimage.png';
import SecurityImage from '../assets/images/securityimage.png';
import GradientVideo from '../assets/images/gradientvideo.mp4';

// ── EyeBrow ───────────────────────────────────────────────────────────────────
const EyeBrow = ({ children, style = {} }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        fontSize: 11, fontWeight: 700,
        color: C.black, background: C.surfaceAlt,
        border: `1px solid ${C.border}`,
        borderRadius: 999, padding: '4px 12px',
        textTransform: 'uppercase', letterSpacing: '0.1em',
        fontFamily: 'var(--font-body)', marginBottom: 18,
        ...style,
    }}>
        {children}
    </span>
);

// ── Section ───────────────────────────────────────────────────────────────────
const Section = ({ children, bg = C.white, style = {}, id }) => (
    <section id={id} style={{ background: bg, padding: '96px 0', ...style }}>
        <div
            style={{
                maxWidth: 1160,
                width: '100%',
                margin: '0 auto',
                padding: '0 24px',
                boxSizing: 'border-box',
                position: 'relative',
            }}
        >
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
            { threshold: 0.08 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0,

            transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
            ...style,
        }}>
            {children}
        </div>
    );
};

// ── Sticky feature nav items ──────────────────────────────────────────────────
const navItems = [
    { id: 'voice', label: 'Voice I/O' },
    { id: 'rag', label: 'RAG Engine' },
    { id: 'navigation', label: 'Navigation' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'integration', label: 'Integration' },
    { id: 'security', label: 'Security' },
];

// ─────────────────────────────────────────────────────────────────────────────
// VOICE PIPELINE VISUAL
// ─────────────────────────────────────────────────────────────────────────────
const VoiceVisual = () => {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setActive(a => (a + 1) % 4), 1600);
        return () => clearInterval(t);
    }, []);

    const stages = [
        { label: 'Listening', color: C.black, icon: <Mic size={16} /> },
        { label: 'Processing', color: C.textPrimary, icon: <Brain size={16} /> },
        { label: 'Generating', color: C.textPrimary, icon: <Cpu size={16} /> },
        { label: 'Speaking', color: C.green, icon: <Volume2 size={16} /> },
    ];

    return (
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 18, overflow: 'hidden' }}>
            <div style={{
                padding: '16px 20px', borderBottom: `1px solid ${C.border}`,
                background: C.white, display: 'flex', alignItems: 'center', gap: 10,
            }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: C.surfaceAlt, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mic size={14} color={C.textPrimary} />
                </div>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, margin: 0 }}>Voice Pipeline</p>
                    <p style={{ fontSize: 11, color: C.textMuted, margin: 0 }}>Live simulation</p>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.green, animation: 'vwBlink 1.2s ease-in-out infinite' }} />
                    <span style={{ fontSize: 11, color: C.textMuted }}>Running</span>
                </div>
                <style>{`@keyframes vwBlink{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
            </div>

            <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {stages.map(({ label, color, icon }, i) => (
                    <div key={label} style={{
                        padding: '12px 16px',
                        background: active === i ? `${color}12` : C.white,
                        border: `1px solid ${active === i ? color + '40' : C.border}`,
                        borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12,
                        transition: 'all 0.3s',
                    }}>
                        <div style={{
                            padding: 7, borderRadius: 8,
                            background: active === i ? color : C.surface,
                            border: `1px solid ${active === i ? color : C.border}`,
                            color: active === i ? C.white : C.textPrimary, display: 'flex',
                            transition: 'all 0.3s',
                        }}>
                            {icon}
                        </div>
                        <span style={{ fontSize: 13.5, fontWeight: active === i ? 700 : 500, color: active === i ? color : C.textMuted, transition: 'all 0.3s' }}>
                            {label}
                        </span>
                        {active === i && (
                            <div style={{ marginLeft: 'auto', display: 'flex', gap: 4, alignItems: 'center' }}>
                                {[0, 1, 2, 3, 4].map(j => (
                                    <div key={j} style={{
                                        width: 3, borderRadius: 2, background: color,
                                        animation: 'vwBar 0.7s ease-in-out infinite',
                                        animationDelay: `${j * 0.1}s`,
                                        height: 4 + (j % 3) * 6,
                                    }} />
                                ))}
                                <style>{`@keyframes vwBar{0%,100%{transform:scaleY(0.5)}50%{transform:scaleY(1.5)}}`}</style>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div style={{
                padding: '14px 20px', borderTop: `1px solid ${C.border}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
                <span style={{ fontSize: 12, color: C.textMuted }}>End-to-end latency</span>
                <span style={{
                    fontSize: 13, fontWeight: 700, color: C.black,
                    fontFamily: 'var(--font-mono)', background: C.surfaceAlt,
                    border: `1px solid ${C.border}`, borderRadius: 999, padding: '3px 10px',
                }}>5–10 seconds</span>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// RAG VISUAL
// ─────────────────────────────────────────────────────────────────────────────
const RagVisual = () => {
    const docs = ['Admissions Handbook.pdf', 'Course Catalogue 2026.docx', 'Campus Map.pdf', 'Fee Structure.pdf'];
    const [hit, setHit] = useState(1);
    useEffect(() => {
        const t = setInterval(() => setHit(h => (h + 1) % drocs.length), 2000);
        return () => clearInterval(t);
    }, []);

    return (
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 18, overflow: 'hidden' }}>
            <div style={{
                padding: '16px 20px', borderBottom: `1px solid ${C.border}`, background: C.surface,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ padding: 8, borderRadius: 9, background: C.surfaceAlt, border: `1px solid ${C.border}`, color: C.black, display: 'flex' }}>
                        <Brain size={16} />
                    </div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, margin: 0 }}>Knowledge Base</p>
                        <p style={{ fontSize: 11, color: C.textMuted, margin: 0 }}>4 documents indexed</p>
                    </div>
                </div>
                <span style={{
                    fontSize: 11, fontWeight: 700, color: C.green,
                    background: 'rgba(206,206,206,0.10)', border: '1px solid rgba(206,206,206,0.18)',
                    borderRadius: 999, padding: '2px 8px', fontFamily: 'var(--font-mono)',
                }}>94% accuracy</span>
            </div>

            <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {docs.map((doc, i) => (
                    <div key={doc} style={{
                        padding: '11px 14px', background: hit === i ? C.surfaceAlt : C.surface,
                        border: `1px solid ${hit === i ? C.border : C.border}`,
                        borderRadius: 9, display: 'flex', alignItems: 'center', gap: 10,
                        transition: 'all 0.35s',
                    }}>
                        <div style={{
                            padding: 6, borderRadius: 7,
                            background: hit === i ? C.black : C.border, display: 'flex', flexShrink: 0,
                            transition: 'background 0.35s',
                        }}>
                            <FileText size={12} color={hit === i ? C.white : C.textMuted} />
                        </div>
                        <span style={{
                            fontSize: 12.5, fontWeight: hit === i ? 700 : 400,
                            color: hit === i ? C.black : C.textSecond, transition: 'all 0.35s', flex: 1,
                        }}>{doc}</span>
                        {hit === i && (
                            <span style={{
                                fontSize: 10, fontWeight: 700, color: C.black,
                                background: C.white, border: `1px solid ${C.border}`,
                                borderRadius: 999, padding: '2px 7px', fontFamily: 'var(--font-mono)',
                            }}>Retrieving…</span>
                        )}
                    </div>
                ))}
            </div>

            <div style={{ padding: '12px 20px 16px', borderTop: `1px solid ${C.border}`, background: C.surface }}>
                <p style={{ fontSize: 11, color: C.textMuted, margin: '0 0 8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Vector store</p>
                <div style={{ display: 'flex', gap: 8 }}>
                    {['FAISS', 'Pinecone', 'Weaviate'].map(v => (
                        <span key={v} style={{
                            fontSize: 11, fontWeight: 700, color: C.textSecond,
                            background: C.white, border: `1px solid ${C.border}`,
                            borderRadius: 999, padding: '3px 9px', fontFamily: 'var(--font-mono)',
                        }}>{v}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

// FEATURE MARQUEE (right-to-left infinite loop)
const FeatureTicker = ({ cards, onSelect }) => {
    const [paused, setPaused] = useState(false);
    return (
        <div
            className="feature-ticker"
            style={{ position: 'relative', boxSizing: 'border-box', width: '100%' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div style={{
                width: '100%',
                boxSizing: 'border-box',
                overflow: 'hidden',
                maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, black 10px, black calc(100% - 10px), rgba(0,0,0,0.85) 100%)',
                WebkitMaskImage: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, black 10px, black calc(100% - 10px), rgba(0,0,0,0.85) 100%)'
            }}>
                <div className="feature-marquee" style={{
                    display: 'flex',
                    gap: 16,
                    width: 'max-content',
                    boxSizing: 'border-box',
                    animation: 'featureMarquee 40s linear infinite',
                    animationPlayState: paused ? 'paused' : 'running',
                }}>
                    {[...cards, ...cards].map(({ icon, label, desc, navId }, i) => (
                        <div
                            key={`${label}-${i}`}
                            onClick={() => onSelect(navId)}
                            className="feature-marquee-card"
                            style={{
                                width: 300,
                                padding: '22px 22px',
                                background: 'rgba(0,0,0,0.35)',
                                border: '1px solid rgba(255,255,255,0.35)',
                                borderRadius: 14,
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 10,
                            }}
                        >
                            <div style={{
                                width: 50, height: 50, borderRadius: 12,
                                background: 'rgba(255,255,255,0.06)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff',
                            }}>
                                {icon}
                            </div>
                            <div>
                                <p style={{ fontSize: 15, fontWeight: 800, color: 'rgb(206,206,206)', margin: '0 0 6px' }}>{label}</p>
                                <p style={{ fontSize: 13.5, color: 'rgb(206,206,206)', lineHeight: 1.6, margin: 0 }}>{desc}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 'auto' }}>
                                <span style={{ fontSize: 12, color: 'rgb(206,206,206)', fontWeight: 600 }}>Learn more</span>
                                <ChevronRight size={12} color={'rgb(206,206,206)'} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
            @keyframes featureMarquee {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
            }
            .feature-ticker:hover .feature-marquee {
                animation-play-state: paused;
            }
            @media (max-width: 980px) {
                .feature-overview { grid-template-columns: 1fr; }
            }
        `}</style>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// ANALYTICS VISUAL
// ─────────────────────────────────────────────────────────────────────────────
const AnalyticsVisual = () => {
    const bars = [42, 68, 55, 80, 72, 91, 63, 88, 74, 95, 82, 100];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return (
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 18, overflow: 'hidden' }}>
            <div style={{
                padding: '16px 20px', borderBottom: `1px solid ${C.border}`, background: C.surface,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, margin: 0 }}>Interactions Overview</p>
                    <p style={{ fontSize: 11, color: C.textMuted, margin: 0 }}>Jan – Dec 2026</p>
                </div>
                <span style={{
                    fontSize: 11, fontWeight: 700, color: C.black,
                    background: C.surfaceAlt, border: `1px solid ${C.border}`,
                    borderRadius: 999, padding: '3px 9px', fontFamily: 'var(--font-mono)',
                }}>+38% MoM</span>
            </div>

            <div style={{ padding: '24px 20px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
                    {bars.map((h, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{
                                width: '100%', borderRadius: '3px 3px 0 0',
                                background: i === bars.length - 1 ? C.black : C.border,
                                height: `${h}%`, transition: 'height 0.3s',
                            }} />
                        </div>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    {labels.map(l => (
                        <div key={l} style={{ flex: 1, textAlign: 'center' }}>
                            <span style={{ fontSize: 9, color: C.textMuted, fontFamily: 'var(--font-mono)' }}>{l}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{
                padding: '14px 20px 18px',
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
                borderTop: `1px solid ${C.border}`,
            }}>
                {[
                    { label: 'Total Queries', value: '10,432' },
                    { label: 'Avg Response', value: '7.2s' },
                    { label: 'Success Rate', value: '94.1%' },
                ].map(({ label, value }) => (
                    <div key={label} style={{ textAlign: 'center' }}>
                        <p style={{
                            fontSize: 18, fontWeight: 800, fontFamily: 'var(--font-display)',
                            color: C.textPrimary, letterSpacing: '0px', margin: '0 0 3px',
                        }}>{value}</p>
                        <p style={{ fontSize: 11, color: C.textMuted, margin: 0 }}>{label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURES PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function FeaturesPage() {
    const [activeNav, setActiveNav] = useState('voice');
    const [openAccordion, setOpenAccordion] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            for (const item of [...navItems].reverse()) {
                const el = document.getElementById(item.id);
                if (el && el.getBoundingClientRect().top <= 140) {
                    setActiveNav(item.id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const voiceDetails = [
        {
            q: 'How does Speech-to-Text work?',
            a: 'VocalizeWeb uses OpenAI Whisper — an open-source, multilingual STT model trained on 680,000 hours of audio. It accurately transcribes spoken English even with accents, background noise, and varying speaking rates. The audio is captured directly through the browser microphone API.',
        },
        {
            q: 'What TTS engine powers the voice output?',
            a: 'Responses are synthesised using ElevenLabs or an open-source TTS alternative, producing natural, human-sounding speech rather than a robotic read-back. The voice output is delivered alongside a text transcript so users can read or listen.',
        },
        {
            q: 'How fast is the end-to-end response?',
            a: 'Response time targets 5–10 seconds for 15–20 second voice queries. This covers STT transcription, vector retrieval, LLM generation, and TTS synthesis — all running on Azure infrastructure.',
        },
    ];

    const ragDetails = [
        {
            q: 'What is RAG and why does it matter?',
            a: 'Retrieval-Augmented Generation (RAG) means the LLM answers are grounded in YOUR content — not generic training data. Before generating a response, the system retrieves the most relevant chunks from your knowledge base using vector similarity search (FAISS or Pinecone), then passes them as context to GPT/Claude.',
        },
        {
            q: 'What content types can I upload?',
            a: 'You can upload PDFs, Word documents, and plain text files. You can also permit VocalizeWeb to scrape your website automatically. All content is chunked, embedded, and stored in a private vector database tied exclusively to your account.',
        },
        {
            q: 'How accurate are the answers?',
            a: 'Internal testing achieves 94%+ accuracy because answers are pulled directly from your uploaded content. The assistant clearly indicates when it cannot find an answer rather than hallucinating, and logs the unanswered query for your review.',
        },
    ];

    const overviewCards = [
        { icon: <Mic size={18} />, label: 'Voice-to-Voice', desc: 'Complete STT → LLM → TTS pipeline. Users speak, the assistant speaks back.', navId: 'voice' },
        { icon: <Brain size={18} />, label: 'RAG Engine', desc: 'Answers grounded in your content via vector retrieval. 94%+ accuracy.', navId: 'rag' },
        { icon: <Volume2 size={18} />, label: 'Natural TTS', desc: 'Human-sounding voice output via ElevenLabs or open-source synthesis.', navId: 'voice' },
        { icon: <Navigation size={18} />, label: 'Smart Navigation', desc: 'Guides users to exact pages and highlights the relevant section automatically.', navId: 'navigation' },
        { icon: <BarChart2 size={18} />, label: 'Analytics Portal', desc: 'Session logs, interaction counts, knowledge base management in one dashboard.', navId: 'analytics' },
        { icon: <Zap size={18} />, label: '5–10s Response', desc: 'End-to-end latency under 10 seconds for 15–20 second audio queries on Azure.', navId: 'voice' },
        { icon: <Upload size={18} />, label: 'Knowledge Base', desc: 'Upload PDFs, DOCX, or permit website scraping. Private per-client vector store.', navId: 'rag' },
        { icon: <Code2 size={18} />, label: 'One-Tag Install', desc: 'Single script embed tag. No developer needed. Works on any platform.', navId: 'integration' },
        { icon: <Shield size={18} />, label: 'Enterprise Security', desc: 'SSL encrypted, GDPR-aware, Azure-hosted with 99.9% uptime SLA.', navId: 'security' },
    ];

    const AccordionItem = ({
        id,
        q,
        a,
        textColor = C.textPrimary,
        bodyColor = C.textSecond,
        chevronColor = C.textMuted,
        headerBg = C.white,
        headerBgOpen = C.surfaceAlt,
        borderColor = C.border,
        bodyBg = 'transparent',
        containerBg = 'transparent',
    }) => {
        const isOpen = openAccordion === id;
        return (
            <div style={{ border: `1px solid ${borderColor}`, borderRadius: 10, overflow: 'hidden', transition: 'border-color 0.2s', background: containerBg }}>
                <button
                    onClick={() => setOpenAccordion(isOpen ? null : id)}
                    style={{
                        width: '100%', padding: '13px 16px',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        background: isOpen ? headerBgOpen : headerBg, border: 'none',
                        cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s',
                    }}
                >
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: textColor, transition: 'color 0.2s', paddingRight: 12 }}>{q}</span>
                    <ChevronDown size={14} color={chevronColor} style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.25s' }} />
                </button>
                <div style={{ maxHeight: isOpen ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.3s ease', background: bodyBg }}>
                    <p style={{ fontSize: 13.5, color: bodyColor, lineHeight: 1.7, margin: 0, padding: '0 16px 14px' }}>{a}</p>
                </div>
            </div>
        );
    };

    return (
        <div style={{ fontFamily: 'var(--font-body)', background: C.white, color: C.textPrimary, overflowX: 'hidden' }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
            <section style={{
                background: C.white,
                padding: '100px 0 150px',
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{ maxWidth: 1190, margin: '0 auto', padding: '0 24px', position: 'relative' }}>

                    {/* Dedicated image layer scoped horizontally to the container */}
                    <div style={{
                        position: 'absolute',
                        top: 0, bottom: -180, right: 24,
                        width: '100%',
                        backgroundImage: `url(${FeaturePageImage})`,
                        backgroundSize: 'contain',
                        backgroundPosition: 'right center',
                        backgroundRepeat: 'no-repeat',
                        zIndex: 0,
                        pointerEvents: 'none',
                    }} />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 56, alignItems: 'center', position: 'relative', zIndex: 1 }}>
                        <Reveal>
                            <EyeBrow>Features</EyeBrow>
                            <h1 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(25px, 4.5vw, 41px)',
                                fontWeight: 700, color: C.textPrimary,
                                letterSpacing: '0.02em', lineHeight: 1.1,
                                maxWidth: 760, margin: '0 0 22px',
                            }}>
                                Everything your website needs<br />to speak.
                            </h1>
                            <p style={{ fontSize: 18, color: C.textSecond, lineHeight: 1.75, maxWidth: 560, margin: '0 0 36px' }}>
                                VocalizeWeb is a complete voice AI platform — not just a widget. From speech
                                recognition to smart navigation, every feature is built for institutional-grade reliability.
                            </p>
                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                <button
                                    onClick={() => scrollTo('voice')}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '13px 26px', background: C.white, color: C.textPrimary,
                                        border: `1px solid ${C.black}`, borderRadius: 10, fontSize: 14, fontWeight: 600,
                                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                                        boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                                        transition: 'background 0.14s, transform 0.14s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.transform = 'translateY(0)'; }}
                                >
                                    Explore Features <ChevronDown size={15} />
                                </button>
                                <button style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 8,
                                    padding: '13px 22px', background: C.white, color: C.textPrimary,
                                    border: `1px solid ${C.border}`, borderRadius: 10,
                                    fontSize: 14, fontWeight: 500,
                                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                                    transition: 'background 0.14s, border-color 0.14s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.borderColor = C.border; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = C.border; }}
                                >
                                    <Play size={14} /> Watch Demo
                                </button>
                            </div>
                            <div style={{ width: 56, height: 3, borderRadius: 2, background: C.black, margin: '48px 0 0' }} />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── 2. OVERVIEW GRID ─────────────────────────────────────────────────── */}
            <Section
                bg="#000000"
                style={{
                    padding: '72px 0',
                    background: '#000000',
                }}
            >
                <div className="feature-overview" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 40, alignItems: 'center' }}>
                    <Reveal>
                        <FeatureTicker cards={overviewCards} onSelect={scrollTo} />
                    </Reveal>
                </div>
            </Section>

            {/* ── STICKY FEATURE NAV ───────────────────────────────────────────────── */}
            <div style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'rgba(206,206,206,0.95)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgb(206,206,206)',
            }}>
                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ display: 'flex', gap: 0, overflowX: 'auto' }}>
                        {navItems.map(({ id, label }) => (
                            <button key={id} onClick={() => scrollTo(id)}
                                style={{
                                    padding: '14px 20px',
                                    background: activeNav === id ? 'rgb(206,206,206)' : 'transparent',
                                    border: 'none',
                                    borderBottom: '2px solid transparent',
                                    fontSize: 13.5, fontWeight: activeNav === id ? 700 : 500,
                                    color: '#000000',
                                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                                    whiteSpace: 'nowrap', transition: 'color 0.15s, border-color 0.15s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgb(206,206,206)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = activeNav === id ? 'rgb(206,206,206)' : 'transparent'; }}
                                onMouseEnterCapture={e => { e.currentTarget.style.borderRadius = '10px'; }}
                                onMouseLeaveCapture={e => { e.currentTarget.style.borderRadius = activeNav === id ? '10px' : '0px'; }}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── 3. VOICE I/O ─────────────────────────────────────────────────────── */}
            <section id="voice" style={{ background: 'rgb(206,206,206)', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <div className="voice-io-grid" style={{
                        display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(240px, 700px)',
                        gap: 48, alignItems: 'center', position: 'relative', zIndex: 1,
                    }}>
                        <Reveal>
                            <div style={{ color: '#000000', maxWidth: '460px', width: '100%' }}>
                                <EyeBrow>Voice I/O</EyeBrow>
                                <h2 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(17px, 2.8vw, 27px)',
                                    fontWeight: 700, letterSpacing: '0px',
                                    color: '#000000', margin: '0 0 14px', lineHeight: 1.2,
                                }}>
                                    Voice conversation, end to end.
                                </h2>
                                <p style={{ fontSize: 15, color: '#000000', lineHeight: 1.75, margin: 0, wordWrap: 'break-word', whiteSpace: 'normal' }}>
                                    Users speak naturally and the assistant speaks back with a clear, human voice. The system handles speech‑to‑text, understanding, and text‑to‑speech in one flow. Built to make websites feel alive and accessible.
                                </p>
                            </div>
                        </Reveal>
                        <div />
                    </div>
                    <div className="voice-io-image" style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', zIndex: 1 }}>
                        <img
                            src={IOImage}
                            alt="Voice I/O"
                            style={{
                                width: 700,
                                maxWidth: '100%',
                                height: 'auto',
                                display: 'block',
                                filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.28))',
                            }}
                        />
                    </div>
                </div>
                <style>{`
                    @media (max-width: 800px) {
                        .voice-io-grid { grid-template-columns: 1fr; }
                    }
                    @media (max-width: 700px) {
                        .voice-io-grid { padding-right: 0; }
                    }
                    .voice-io-image { right: 24px; top: 50%; transform: translateY(-50%); }
                    .voice-io-image img { width: 840px; }
                    @media (max-width: 1200px) {
                        .voice-io-image { right: 24px; }
                        .voice-io-image img { width: 680px; }
                    }
                    @media (max-width: 900px) {
                        .voice-io-image { right: 24px; top: 50%; transform: translateY(-50%); }
                        .voice-io-image img { width: 500px; }
                    }
                    @media (max-width: 700px) {
                        .voice-io-image { position: static; transform: none; display: flex; justify-content: flex-end; margin-top: 16px; }
                        .voice-io-image img { width: 420px; }
                    }
                `}</style>
            </section>

            {/* ── 4. RAG ENGINE ────────────────────────────────────────────────────── */}
            <Section bg="#14213d" id="rag">
                <div className="rag-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center', color: 'rgb(206,206,206)' }}>
                    <Reveal>
                        <div style={{ maxWidth: 480, width: '100%' }}>
                            <img
                                src={RagEngineImage}
                                alt="RAG Engine"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block',
                                    borderRadius: 18,
                                    boxShadow: '0 14px 30px rgba(0,0,0,0.18)',
                                }}
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div style={{ maxWidth: 560 }}>
                            <EyeBrow>RAG Engine</EyeBrow>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px',
                                color: 'rgb(206,206,206)', margin: '0 0 14px', lineHeight: 1.2,
                            }}>
                                Answers grounded in your content.
                            </h2>
                            <p style={{ fontSize: 15, color: 'rgb(206,206,206)', lineHeight: 1.75, margin: 0 }}>
                                The system retrieves the most relevant passages from your documents or site,
                                then builds responses strictly from those sources. This keeps answers accurate,
                                consistent, and easy to trust.
                            </p>
                        </div>
                    </Reveal>
                </div>
                <style>{`
                    @media (max-width: 900px) {
                        .rag-grid { grid-template-columns: 1fr; }
                    }
                `}</style>
            </Section>

            {/* ── 5. SMART NAVIGATION ──────────────────────────────────────────────── */}
            <Section id="navigation">
                <div className="nav-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                    <Reveal>
                        <div style={{ maxWidth: 560 }}>
                            <EyeBrow>Smart Navigation</EyeBrow>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px', color: C.textPrimary,
                                margin: '0 0 14px',
                            }}>
                                The assistant takes users to the answer.
                            </h2>
                            <p style={{ fontSize: 15, color: C.textSecond, lineHeight: 1.7, margin: 0 }}>
                                After replying, the widget opens the exact page and highlights the relevant
                                section automatically. Users get the answer and the source in one step.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div style={{
                            maxWidth: 650,
                            width: '100%',
                            overflow: 'hidden',
                            position: 'relative'
                            /* Removed border radius and box shadow so it sits directly on the background */
                        }}>
                            <img
                                src={AIAnimatedImage}
                                alt="AI Smart Navigator"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block',
                                    transform: 'scale(1.06)'
                                }}
                            />
                        </div>
                    </Reveal>
                </div>
                <style>{`
                    @media (max-width: 900px) {
                        .nav-grid { grid-template-columns: 1fr; }
                    }
                `}</style>
            </Section>

            {/* ── 6. ANALYTICS ─────────────────────────────────────────────────────── */}
            <Section bg={C.surface} id="analytics">
                <div className="analytics-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                    <Reveal>
                        <div style={{
                            maxWidth: 650,
                            width: '100%',
                            overflow: 'hidden',
                            position: 'relative'
                        }}>
                            <img
                                src={VoiceAnalyticsImage}
                                alt="Analytics Dashboard"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div style={{ maxWidth: 560 }}>
                            <EyeBrow>Analytics Dashboard</EyeBrow>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px',
                                color: C.textPrimary, margin: '0 0 14px', lineHeight: 1.2,
                            }}>
                                See what users ask, at a glance.
                            </h2>
                            <p style={{ fontSize: 15, color: C.textSecond, lineHeight: 1.75, margin: 0 }}>
                                Every interaction is logged in one dashboard so you can track usage,
                                spot knowledge gaps, and improve your content over time.
                            </p>
                        </div>
                    </Reveal>
                </div>
                <style>{`
                    @media (max-width: 900px) {
                        .analytics-grid { grid-template-columns: 1fr; }
                    }
                `}</style>
            </Section>

            {/* ── 7. INTEGRATION ───────────────────────────────────────────────────── */}
            <Section id="integration" bg="rgb(206,206,206)">
                <div className="integration-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                    <Reveal>
                        <div style={{
                            maxWidth: 480,
                            width: '100%',
                            overflow: 'hidden',
                            position: 'relative',
                            margin: '0 auto'
                        }}>
                            <img
                                src={IntegrationImage}
                                alt="Integration"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block',
                                    transform: 'scale(0.85)',
                                    transformOrigin: 'center'
                                }}
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div style={{ maxWidth: 560 }}>
                            <EyeBrow style={{ background: 'rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.16)', color: '#000000' }}>
                                Integration
                            </EyeBrow>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px',
                                color: '#000000', margin: '0 0 14px', lineHeight: 1.2,
                            }}>
                                One line of code. Any website.
                            </h2>
                            <p style={{ fontSize: 15, color: '#000000', lineHeight: 1.75, margin: 0 }}>
                                Add a single script tag and the voice assistant appears instantly.
                                No build steps, no frameworks, no developer overhead - it just works.
                            </p>
                        </div>
                    </Reveal>
                </div>
                <style>{`
                    @media (max-width: 900px) {
                        .integration-grid { grid-template-columns: 1fr; }
                    }
                `}</style>
            </Section>

            {/* ── 8. SECURITY ──────────────────────────────────────────────────────── */}
            <Section bg={C.surface} id="security" style={{ padding: '80px 0' }}>
                <div className="security-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                    <Reveal>
                        <div style={{ maxWidth: 560 }}>
                            <EyeBrow>Security</EyeBrow>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px', color: C.textPrimary,
                                margin: '0 0 14px',
                            }}>
                                Enterprise-grade protection, built in.
                            </h2>
                            <p style={{ fontSize: 15, color: C.textSecond, lineHeight: 1.75, margin: 0 }}>
                                Data stays encrypted in transit, hosted on Azure with high availability,
                                and isolated per client for strict privacy boundaries.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div style={{
                            maxWidth: 480,
                            width: '100%',
                            overflow: 'hidden',
                            position: 'relative',
                            margin: '0 auto'
                        }}>
                            <img
                                src={SecurityImage}
                                alt="Security"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                            />
                        </div>
                    </Reveal>
                </div>
                <style>{`
                    @media (max-width: 900px) {
                        .security-grid { grid-template-columns: 1fr; }
                    }
                `}</style>
            </Section>

            {/* ── 9. BOTTOM CTA ────────────────────────────────────────────────────── */}
            <Section style={{ padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0,
                    overflow: 'hidden', pointerEvents: 'none'
                }}>
                    <video
                        src={GradientVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: 'absolute',
                            /* Shift up and right to push the top-right watermark permanently out of bounds naturally */
                            top: '-15%',
                            right: '-15%',
                            width: '115%',
                            height: '115%',
                            objectFit: 'cover'
                        }}
                    />
                    {/* Subtle dark overlay for text readability guarantee */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)' }} />
                </div>
                <Reveal style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto' }}>
                        <EyeBrow style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.2)' }}>Get Started</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: '#ffffff', margin: '0 0 14px',
                        }}>
                            Ready to make your website talk?
                        </h2>
                        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, margin: '0 0 36px' }}>
                            Start a 14-day free trial or book a personalised demo. Either way, you will have
                            a working voice assistant on your website in under 5 minutes.
                        </p>
                        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '13px 28px', background: '#14213d', color: 'rgb(206,206,206)',
                                border: '1px solid #14213d', borderRadius: 10, fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                                transition: 'background 0.14s, transform 0.14s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#1f2c55'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = '#14213d'; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Start Free Trial <ArrowRight size={15} />
                            </button>
                            <button style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '13px 22px', background: 'transparent', color: '#ffffff',
                                border: `1px solid rgba(255,255,255,0.3)`, borderRadius: 10,
                                fontSize: 14, fontWeight: 500,
                                cursor: 'pointer', fontFamily: 'var(--font-body)',
                                transition: 'background 0.14s, border-color 0.14s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                            >
                                View Pricing
                            </button>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 22, flexWrap: 'wrap' }}>
                            {['14-day free trial', 'No credit card', 'Cancel anytime'].map(t => (
                                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'rgba(255,255,255,0.7)' }}>
                                    <CheckCircle size={13} color={C.green} /> {t}
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </Section>

        </div>
    );
}






