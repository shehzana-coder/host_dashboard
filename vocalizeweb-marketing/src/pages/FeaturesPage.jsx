// src/pages/FeaturesPage.jsx — Part 1
// Theme: Sky Blue (#0ea5e9 / #38bdf8) + White

import React, { useEffect, useRef, useState } from 'react';
import { SK } from '../styles/tokens';
import {
    Mic, Brain, Volume2, Navigation, BarChart2, Zap,
    FileText, Shield, Globe, Code2, CheckCircle, ArrowRight,
    Upload, Search, MessageSquare, Cpu, Server, Lock,
    RefreshCw, Layers, ChevronDown, ChevronRight, Play
} from 'lucide-react';
import IOImage from '../assets/images/I_Oimage.png';
import RagEngineImage from '../assets/images/ragengine.jpeg';
import FeaturePageImage from '../assets/images/featurepgaeimage.png';
import AIAnimatedImage from '../assets/images/aianimatedimage.png';
import VoiceAnalyticsImage from '../assets/images/voiceanalytics.png';
import IntegrationImage from '../assets/images/integrationimage.png';
import SecurityImage from '../assets/images/securityimage.png';


// ── EyeBrow ───────────────────────────────────────────────────────────────────
const EyeBrow = ({ children, dark = false, style = {} }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        fontSize: 11, fontWeight: 700,
        color: dark ? SK.sky300 : SK.sky500,
        background: dark ? 'rgba(56,189,248,0.10)' : SK.sky100,
        border: `1px solid ${dark ? 'rgba(125,211,252,0.22)' : SK.sky200}`,
        borderRadius: 999, padding: '4px 12px',
        textTransform: 'uppercase', letterSpacing: '0.1em',
        fontFamily: 'Roboto, sans-serif', marginBottom: 18,
        ...style,
    }}>
        {children}
    </span>
);

// ── Section ───────────────────────────────────────────────────────────────────
const Section = ({ children, bg = SK.white, style = {}, id }) => (
    <section id={id} style={{ background: bg, padding: '96px 0', ...style }}>
        <div style={{
            maxWidth: 1160, width: '100%',
            margin: '0 auto', padding: '0 24px',
            boxSizing: 'border-box', position: 'relative',
        }}>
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

// ── Sticky nav items ──────────────────────────────────────────────────────────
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
        { label: 'Listening', color: SK.sky500, icon: <Mic size={16} /> },
        { label: 'Processing', color: SK.sky400, icon: <Brain size={16} /> },
        { label: 'Generating', color: SK.sky400, icon: <Cpu size={16} /> },
        { label: 'Speaking', color: SK.green, icon: <Volume2 size={16} /> },
    ];

    return (
        <div style={{ background: SK.sky50, border: `1px solid ${SK.sky200}`, borderRadius: 18, overflow: 'hidden' }}>
            <div style={{
                padding: '16px 20px', borderBottom: `1px solid ${SK.sky200}`,
                background: SK.white, display: 'flex', alignItems: 'center', gap: 10,
            }}>
                <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 0 10px rgba(14,165,233,0.3)',
                }}>
                    <Mic size={14} color={SK.white} />
                </div>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: SK.textDark, margin: 0 }}>Voice Pipeline</p>
                    <p style={{ fontSize: 11, color: SK.textDarkMut, margin: 0 }}>Live simulation</p>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: SK.green, animation: 'vwBlink 1.2s ease-in-out infinite' }} />
                    <span style={{ fontSize: 11, color: SK.textDarkMut }}>Running</span>
                </div>
                <style>{`@keyframes vwBlink{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
            </div>

            <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {stages.map(({ label, color, icon }, i) => (
                    <div key={label} style={{
                        padding: '12px 16px',
                        background: active === i ? `rgba(14,165,233,0.08)` : SK.white,
                        border: `1px solid ${active === i ? SK.sky400 : SK.sky200}`,
                        borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12,
                        transition: 'all 0.3s',
                        boxShadow: active === i ? '0 0 0 3px rgba(14,165,233,0.08)' : 'none',
                    }}>
                        <div style={{
                            padding: 7, borderRadius: 8,
                            background: active === i ? `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)` : SK.sky50,
                            border: `1px solid ${active === i ? 'transparent' : SK.sky200}`,
                            color: active === i ? SK.white : SK.sky500, display: 'flex',
                            transition: 'all 0.3s',
                            boxShadow: active === i ? '0 0 12px rgba(14,165,233,0.4)' : 'none',
                        }}>
                            {icon}
                        </div>
                        <span style={{ fontSize: 13.5, fontWeight: active === i ? 700 : 500, color: active === i ? SK.sky500 : SK.textDarkMut, transition: 'all 0.3s' }}>
                            {label}
                        </span>
                        {active === i && (
                            <div style={{ marginLeft: 'auto', display: 'flex', gap: 4, alignItems: 'center' }}>
                                {[0, 1, 2, 3, 4].map(j => (
                                    <div key={j} style={{
                                        width: 3, borderRadius: 2, background: SK.sky400,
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
                padding: '14px 20px', borderTop: `1px solid ${SK.sky200}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
                <span style={{ fontSize: 12, color: SK.textDarkMut }}>End to end latency</span>
                <span style={{
                    fontSize: 13, fontWeight: 700, color: SK.sky500,
                    fontFamily: 'monospace', background: SK.sky100,
                    border: `1px solid ${SK.sky200}`, borderRadius: 999, padding: '3px 10px',
                }}>5 to 10 seconds</span>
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
        const t = setInterval(() => setHit(h => (h + 1) % docs.length), 2000);
        return () => clearInterval(t);
    }, [docs.length]);

    return (
        <div style={{ background: SK.white, border: `1px solid ${SK.sky200}`, borderRadius: 18, overflow: 'hidden' }}>
            <div style={{
                padding: '16px 20px', borderBottom: `1px solid ${SK.sky200}`, background: SK.sky50,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        padding: 8, borderRadius: 9,
                        background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                        color: SK.white, display: 'flex',
                        boxShadow: '0 0 10px rgba(14,165,233,0.3)',
                    }}>
                        <Brain size={16} />
                    </div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: SK.textDark, margin: 0 }}>Knowledge Base</p>
                        <p style={{ fontSize: 11, color: SK.textDarkMut, margin: 0 }}>4 documents indexed</p>
                    </div>
                </div>
                <span style={{
                    fontSize: 11, fontWeight: 700, color: SK.green,
                    background: 'rgba(14,165,233,0.08)', border: `1px solid ${SK.sky200}`,
                    borderRadius: 999, padding: '2px 8px', fontFamily: 'monospace',
                }}>94% accuracy</span>
            </div>

            <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {docs.map((doc, i) => (
                    <div key={doc} style={{
                        padding: '11px 14px',
                        background: hit === i ? SK.sky100 : SK.sky50,
                        border: `1px solid ${hit === i ? SK.sky400 : SK.sky200}`,
                        borderRadius: 9, display: 'flex', alignItems: 'center', gap: 10,
                        transition: 'all 0.35s',
                        boxShadow: hit === i ? '0 0 0 3px rgba(14,165,233,0.08)' : 'none',
                    }}>
                        <div style={{
                            padding: 6, borderRadius: 7,
                            background: hit === i ? `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)` : SK.sky200,
                            display: 'flex', flexShrink: 0,
                            transition: 'background 0.35s',
                            boxShadow: hit === i ? '0 0 8px rgba(14,165,233,0.4)' : 'none',
                        }}>
                            <FileText size={12} color={hit === i ? SK.white : SK.textDarkMut} />
                        </div>
                        <span style={{
                            fontSize: 12.5, fontWeight: hit === i ? 700 : 400,
                            color: hit === i ? SK.sky500 : SK.textDarkSub,
                            transition: 'all 0.35s', flex: 1,
                        }}>{doc}</span>
                        {hit === i && (
                            <span style={{
                                fontSize: 10, fontWeight: 700, color: SK.sky500,
                                background: SK.white, border: `1px solid ${SK.sky300}`,
                                borderRadius: 999, padding: '2px 7px', fontFamily: 'monospace',
                            }}>Retrieving…</span>
                        )}
                    </div>
                ))}
            </div>

            <div style={{ padding: '12px 20px 16px', borderTop: `1px solid ${SK.sky200}`, background: SK.sky50 }}>
                <p style={{ fontSize: 11, color: SK.textDarkMut, margin: '0 0 8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Vector store</p>
                <div style={{ display: 'flex', gap: 8 }}>
                    {['FAISS', 'Pinecone', 'Weaviate'].map(v => (
                        <span key={v} style={{
                            fontSize: 11, fontWeight: 700, color: SK.sky500,
                            background: SK.white, border: `1px solid ${SK.sky300}`,
                            borderRadius: 999, padding: '3px 9px', fontFamily: 'monospace',
                        }}>{v}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE MARQUEE
// ─────────────────────────────────────────────────────────────────────────────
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
                width: '100%', boxSizing: 'border-box', overflow: 'hidden',
                maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
            }}>
                <div className="feature-marquee" style={{
                    display: 'flex', gap: 16, width: 'max-content',
                    animation: 'featureMarquee 40s linear infinite',
                    animationPlayState: paused ? 'paused' : 'running',
                }}>
                    {[...cards, ...cards].map(({ icon, label, desc, navId }, i) => (
                        <div
                            key={`${label}-${i}`}
                            onClick={() => onSelect(navId)}
                            style={{
                                width: 300, padding: '22px 22px',
                                background: 'rgba(14,165,233,0.10)',
                                border: `1px solid ${SK.borderDark}`,
                                borderRadius: 14, cursor: 'pointer',
                                display: 'flex', flexDirection: 'column', gap: 10,
                                transition: 'background 0.2s, border-color 0.2s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.20)'; e.currentTarget.style.borderColor = SK.sky400; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.10)'; e.currentTarget.style.borderColor = SK.borderDark; }}
                        >
                            <div style={{
                                width: 50, height: 50, borderRadius: 12,
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: SK.white,
                                boxShadow: '0 0 16px rgba(14,165,233,0.4)',
                            }}>
                                {icon}
                            </div>
                            <div>
                                <p style={{ fontSize: 15, fontWeight: 800, color: SK.textWhite, margin: '0 0 6px' }}>{label}</p>
                                <p style={{ fontSize: 13.5, color: SK.textSky, lineHeight: 1.6, margin: 0 }}>{desc}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 'auto' }}>
                                <span style={{ fontSize: 12, color: SK.sky300, fontWeight: 600 }}>Learn more</span>
                                <ChevronRight size={12} color={SK.sky300} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                @keyframes featureMarquee {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                .feature-ticker:hover .feature-marquee { animation-play-state: paused; }
                @media (max-width: 980px) { .feature-overview { grid-template-columns: 1fr; } }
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
        <div style={{ background: SK.white, border: `1px solid ${SK.sky200}`, borderRadius: 18, overflow: 'hidden' }}>
            <div style={{
                padding: '16px 20px', borderBottom: `1px solid ${SK.sky200}`, background: SK.sky50,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: SK.textDark, margin: 0 }}>Interactions Overview</p>
                    <p style={{ fontSize: 11, color: SK.textDarkMut, margin: 0 }}>Jan – Dec 2026</p>
                </div>
                <span style={{
                    fontSize: 11, fontWeight: 700, color: SK.sky500,
                    background: SK.sky100, border: `1px solid ${SK.sky200}`,
                    borderRadius: 999, padding: '3px 9px', fontFamily: 'monospace',
                }}>+38% MoM</span>
            </div>

            <div style={{ padding: '24px 20px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
                    {bars.map((h, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{
                                width: '100%', borderRadius: '3px 3px 0 0',
                                background: i === bars.length - 1
                                    ? `linear-gradient(180deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`
                                    : SK.sky200,
                                height: `${h}%`, transition: 'height 0.3s',
                                boxShadow: i === bars.length - 1 ? '0 0 8px rgba(14,165,233,0.4)' : 'none',
                            }} />
                        </div>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    {labels.map(l => (
                        <div key={l} style={{ flex: 1, textAlign: 'center' }}>
                            <span style={{ fontSize: 9, color: SK.textDarkMut, fontFamily: 'monospace' }}>{l}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{
                padding: '14px 20px 18px',
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
                borderTop: `1px solid ${SK.sky200}`,
            }}>
                {[
                    { label: 'Total Queries', value: '10,432' },
                    { label: 'Avg Response', value: '7.2s' },
                    { label: 'Success Rate', value: '94.1%' },
                ].map(({ label, value }) => (
                    <div key={label} style={{ textAlign: 'center' }}>
                        <p style={{
                            fontSize: 18, fontWeight: 800, fontFamily: 'Roboto, sans-serif',
                            color: SK.sky500, letterSpacing: '0px', margin: '0 0 3px',
                        }}>{value}</p>
                        <p style={{ fontSize: 11, color: SK.textDarkMut, margin: 0 }}>{label}</p>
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

    const overviewCards = [
        { icon: <Mic size={18} />, label: 'Voice to Voice', desc: 'Complete STT → LLM → TTS pipeline. Users speak, the assistant speaks back.', navId: 'voice' },
        { icon: <Brain size={18} />, label: 'RAG Engine', desc: 'Answers grounded in your content via vector retrieval. 94%+ accuracy.', navId: 'rag' },
        { icon: <Volume2 size={18} />, label: 'Natural TTS', desc: 'Human sounding voice output via ElevenLabs or open source synthesis.', navId: 'voice' },
        { icon: <Navigation size={18} />, label: 'Smart Navigation', desc: 'Guides users to exact pages and highlights the relevant section automatically.', navId: 'navigation' },
        { icon: <BarChart2 size={18} />, label: 'Analytics Portal', desc: 'Session logs, interaction counts, knowledge base management in one dashboard.', navId: 'analytics' },
        { icon: <Zap size={18} />, label: '5 to 10s Response', desc: 'End to end latency under 10 seconds for 15 to 20 second audio queries on Azure.', navId: 'voice' },
        { icon: <Upload size={18} />, label: 'Knowledge Base', desc: 'Upload PDFs, DOCX, or permit website scraping. Private per client vector store.', navId: 'rag' },
        { icon: <Code2 size={18} />, label: 'One Tag Install', desc: 'Single script embed tag. No developer needed. Works on any platform.', navId: 'integration' },
        { icon: <Shield size={18} />, label: 'Enterprise Security', desc: 'SSL encrypted, GDPR-aware, Azure hosted with 99.9% uptime SLA.', navId: 'security' },
    ];

    const AccordionItem = ({ id, q, a }) => {
        const isOpen = openAccordion === id;
        return (
            <div style={{
                border: `1px solid ${SK.borderDark}`, borderRadius: 10,
                overflow: 'hidden', background: 'transparent',
            }}>
                <button
                    onClick={() => setOpenAccordion(isOpen ? null : id)}
                    style={{
                        width: '100%', padding: '13px 16px',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        background: isOpen ? 'rgba(14,165,233,0.12)' : 'rgba(255,255,255,0.04)',
                        border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s',
                    }}
                >
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: SK.textWhite, paddingRight: 12 }}>{q}</span>
                    <ChevronDown size={14} color={SK.sky300} style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.25s' }} />
                </button>
                <div style={{ maxHeight: isOpen ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.3s ease' }}>
                    <p style={{ fontSize: 13.5, color: SK.textSky, lineHeight: 1.7, margin: 0, padding: '0 16px 14px' }}>{a}</p>
                </div>
            </div>
        );
    };

    return (
        <div style={{ fontFamily: 'Roboto, sans-serif', background: SK.white, color: SK.textDark, overflowX: 'hidden' }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
            <section style={{
                background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 50%, ${SK.deepNavy} 100%)`,
                padding: '100px 0 150px',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* Dot grid */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `radial-gradient(circle, ${SK.borderDark} 1px, transparent 1px)`,
                    backgroundSize: '22px 22px', opacity: 0.35, pointerEvents: 'none',
                }} />
                {/* Glows */}
                <div style={{
                    position: 'absolute', top: -120, left: '50%', transform: 'translateX(-60%)',
                    width: 700, height: 500, borderRadius: '50%',
                    background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: -80, right: '10%',
                    width: 400, height: 400, borderRadius: '50%',
                    background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />

                {/* Feature page image — at section level for full-width right+center positioning */}
                <div style={{
                    position: 'absolute',
                    top: 0, bottom: 0, left: 0, right: 0,
                    backgroundImage: `url(${FeaturePageImage})`,
                    backgroundSize: "31%",
                    backgroundPosition: '78% calc(50% - 5px)',
                    backgroundRepeat: 'no-repeat',
                    zIndex: 0, pointerEvents: 'none', opacity: 0.75,
                }} />

                <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 56, alignItems: 'center', position: 'relative', zIndex: 1 }}>
                        <Reveal>

                            <h1 style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 'clamp(25px, 4.5vw, 41px)',
                                fontWeight: 700, color: SK.textWhite,
                                letterSpacing: '0.02em', lineHeight: 1.1,
                                maxWidth: 760, margin: '0 0 22px',
                            }}>
                                Everything your website needs<br />
                                <span style={{ color: SK.sky300 }}>to speak.</span>
                            </h1>
                            <p style={{ fontSize: 18, color: SK.textSky, lineHeight: 1.75, maxWidth: 560, margin: '0 0 36px' }}>
                                VocalizeWeb is a complete voice AI platform not just a widget. From speech
                                recognition to smart navigation, every feature is built for institutional grade reliability.
                            </p>
                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                <button
                                    onClick={() => scrollTo('voice')}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '13px 26px',
                                        background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                        color: SK.white, border: 'none',
                                        borderRadius: 10, fontSize: 14, fontWeight: 600,
                                        cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                        boxShadow: '0 4px 20px rgba(14,165,233,0.4)',
                                        transition: 'box-shadow 0.14s, transform 0.14s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 28px rgba(14,165,233,0.6)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.4)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                                >
                                    Explore Features <ChevronDown size={15} />
                                </button>
                                <button style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 8,
                                    padding: '13px 22px',
                                    background: 'rgba(255,255,255,0.07)', color: "white",
                                    border: `1px solid ${SK.borderDark}`, borderRadius: 10,
                                    fontSize: 14, fontWeight: 500,
                                    cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                    transition: 'background 0.14s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.13)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
                                >
                                    <Play size={14} /> Watch Demo
                                </button>
                            </div>
                            {/* Accent bar */}
                            <div style={{
                                width: 56, height: 3, borderRadius: 2,
                                background: `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`,
                                margin: '48px 0 0',
                                boxShadow: '0 0 10px rgba(14,165,233,0.5)',
                            }} />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── 2. OVERVIEW MARQUEE ───────────────────────────────────────────────── */}
            <section style={{
                background: `linear-gradient(160deg, ${SK.deepNavy} 0%, ${SK.navyMid} 100%)`,
                padding: '72px 0', position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 800, height: 300, borderRadius: '50%',
                    background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />
                <div style={{ maxWidth: 1160, width: '100%', margin: '0 auto', padding: '0 24px', boxSizing: 'border-box', position: 'relative' }}>
                    <div className="feature-overview" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 40 }}>
                        <Reveal>
                            <FeatureTicker cards={overviewCards} onSelect={scrollTo} />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── STICKY FEATURE NAV ───────────────────────────────────────────────── */}
            <div style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'rgba(12,26,46,0.97)',
                backdropFilter: 'blur(12px)',
                borderBottom: `1px solid ${SK.borderDark}`,
            }}>
                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ display: 'flex', gap: 0, overflowX: 'auto' }}>
                        {navItems.map(({ id, label }) => (
                            <button key={id} onClick={() => scrollTo(id)}
                                style={{
                                    padding: '14px 20px',
                                    background: activeNav === id ? 'rgba(14,165,233,0.12)' : 'transparent',
                                    border: 'none',
                                    borderBottom: `2px solid ${activeNav === id ? SK.sky400 : 'transparent'}`,
                                    fontSize: 13.5, fontWeight: activeNav === id ? 700 : 500,
                                    color: activeNav === id ? "white" : SK.textMuted,
                                    cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                    whiteSpace: 'nowrap', transition: 'color 0.15s, border-color 0.15s, background 0.15s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = SK.sky300; e.currentTarget.style.background = 'rgba(14,165,233,0.08)'; }}
                                onMouseLeave={e => { e.currentTarget.style.color = activeNav === id ? SK.sky300 : SK.textMuted; e.currentTarget.style.background = activeNav === id ? 'rgba(14,165,233,0.12)' : 'transparent'; }}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── 3. VOICE I/O ─────────────────────────────────────────────────────── */}
            <section id="voice" style={{
                background: SK.sky50,
                padding: '96px 0', position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', top: -80, right: '10%',
                    width: 500, height: 400, borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(14,165,233,0.07) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <div className="voice-io-grid" style={{
                        display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(240px, 700px)',
                        gap: 48, alignItems: 'center', position: 'relative', zIndex: 1,
                    }}>
                        <Reveal>
                            <div style={{ maxWidth: '460px', width: '100%' }}>
                                <h2 style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 'clamp(17px, 2.8vw, 27px)',
                                    fontWeight: 700, letterSpacing: '0px',
                                    color: SK.textDark, margin: '0 0 14px', lineHeight: 1.2,
                                }}>
                                    Voice conversation, end to end.
                                </h2>
                                <p style={{ fontSize: 15, color: SK.textDarkSub, lineHeight: 1.75, margin: 0, wordWrap: 'break-word', whiteSpace: 'normal' }}>
                                    Users speak naturally and the assistant speaks back with a clear, human voice. The system handles speech to text, understanding, and text to speech in one flow. Built to make websites feel alive and accessible.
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
                                width: 520, maxWidth: '100%', height: 'auto', display: 'block',
                                filter: 'drop-shadow(0 14px 30px rgba(14,165,233,0.18))',
                            }}
                        />
                    </div>
                </div>
                <style>{`
                    @media (max-width: 800px) { .voice-io-grid { grid-template-columns: 1fr; } }
                    .voice-io-image { right: 24px; top: 50%; transform: translateY(-50%); }
                    .voice-io-image img { width: 640px; }
                    @media (max-width: 1200px) { .voice-io-image { right: 24px; } .voice-io-image img { width: 560px; } }
                    @media (max-width: 900px)  { .voice-io-image { right: 24px; top: 50%; transform: translateY(-50%); } .voice-io-image img { width: 460px; } }
                    @media (max-width: 700px)  { .voice-io-image { position: static; transform: none; display: flex; justify-content: flex-end; margin-top: 16px; } .voice-io-image img { width: 360px; } }
                `}</style>
            </section>

            {/* ── 4. RAG ENGINE ────────────────────────────────────────────────────── */}
            <section id="rag" style={{ background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 50%, ${SK.deepNavy} 100%)`, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -100, right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(99,102,241,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: -80, left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(14,165,233,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                    <div className="rag-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                        <Reveal>
                            <div style={{ maxWidth: 480, width: '100%' }}>
                                <img
                                    src={RagEngineImage}
                                    alt="RAG Engine"
                                    style={{
                                        width: '100%',
                                        height: 'auto',
                                        display: 'block',
                                        borderRadius: 0,
                                        background: 'transparent',
                                    }}
                                />
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div style={{ maxWidth: 560 }}>
                                <h2 style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 'clamp(17px, 2.8vw, 27px)',
                                    fontWeight: 700, letterSpacing: '-0.02em',
                                    color: SK.white, margin: '0 0 14px', lineHeight: 1.2,
                                }}>
                                    Answers grounded in your content.
                                </h2>
                                <p style={{ fontSize: 15, color: SK.white, lineHeight: 1.75, margin: 0 }}>
                                    The system retrieves the most relevant passages from your documents or site,
                                    then builds responses strictly from those sources. This keeps answers accurate,
                                    consistent, and easy to trust.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
                <style>{`@media(max-width:900px){.rag-grid{grid-template-columns:1fr;}}`}</style>
            </section>

            {/* ── 5. SMART NAVIGATION ──────────────────────────────────────────────── */}
            <section id="navigation" style={{ background: `linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 100%)`, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -120, left: '50%', transform: 'translateX(-50%)', width: 700, height: 480, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(14,165,233,0.09) 0%, transparent 68%)', pointerEvents: 'none' }} />
                <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                    <div className="nav-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                        <Reveal>
                            <div style={{ maxWidth: 560 }}>

                                <h2 style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 'clamp(17px, 2.8vw, 27px)',
                                    fontWeight: 700, letterSpacing: '-0.02em',
                                    color: SK.deepNavy, margin: '0 0 14px',
                                }}>
                                    The assistant takes users to the answer.
                                </h2>
                                <p style={{ fontSize: 15, color: SK.textDarkMut, lineHeight: 1.7, margin: 0 }}>
                                    After replying, the widget opens the exact page and highlights the relevant
                                    section automatically. Users get the answer and the source in one step.
                                </p>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div style={{
                                maxWidth: 650, width: '100%',
                                overflow: 'hidden', position: 'relative',
                                borderRadius: 0,
                                boxShadow: 'none',
                                background: 'transparent',
                            }}>
                                <img
                                    src={AIAnimatedImage}
                                    alt="AI Smart Navigator"
                                    style={{ width: '100%', height: 'auto', display: 'block', transform: 'scale(1.06)', background: 'transparent' }}
                                />
                            </div>
                        </Reveal>
                    </div>
                </div>
                <style>{`@media(max-width:900px){.nav-grid{grid-template-columns:1fr;}}`}</style>
            </section>

            {/* ── 6. ANALYTICS ─────────────────────────────────────────────────────── */}
            <section id="analytics" style={{ background: SK.white, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', bottom: -100, right: -60, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(14,165,233,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                    <div className="analytics-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                        <Reveal>
                            <div style={{
                                maxWidth: 650, width: '100%',
                                overflow: 'hidden', position: 'relative',
                            }}>
                                <img
                                    src={VoiceAnalyticsImage}
                                    alt="Analytics Dashboard"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div style={{ maxWidth: 560 }}>
                                <h2 style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 'clamp(17px, 2.8vw, 27px)',
                                    fontWeight: 700, letterSpacing: '0px',
                                    color: SK.textDark, margin: '0 0 14px', lineHeight: 1.2,
                                }}>
                                    See what users ask, at a glance.
                                </h2>
                                <p style={{ fontSize: 15, color: SK.textDarkSub, lineHeight: 1.75, margin: 0 }}>
                                    Every interaction is logged in one dashboard so you can track usage,
                                    spot knowledge gaps, and improve your content over time.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
                <style>{`@media(max-width:900px){.analytics-grid{grid-template-columns:1fr;}}`}</style>
            </section>

            {/* ── 7. INTEGRATION ───────────────────────────────────────────────────── */}
            <Section id="integration" bg={SK.deepNavy}>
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

                            <h2 style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px',
                                color: SK.white, margin: '0 0 14px', lineHeight: 1.2,
                            }}>
                                One line of code. Any website.
                            </h2>
                            <p style={{ fontSize: 15, color: SK.white, lineHeight: 1.75, margin: 0 }}>
                                Add a single script tag and the voice assistant appears instantly.
                                No build steps, no frameworks, no developer overhead, it just works.
                            </p>
                        </div>
                    </Reveal>
                </div>
                <style>{`@media(max-width:900px){.integration-grid{grid-template-columns:1fr;}}`}</style>
            </Section>

            {/* ── 8. SECURITY ──────────────────────────────────────────────────────── */}
            <Section bg={SK.sky50} id="security" style={{ padding: '80px 0' }}>
                <div className="security-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)', gap: 56, alignItems: 'center' }}>
                    <Reveal>
                        <div style={{ maxWidth: 560 }}>
                            <h2 style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 'clamp(17px, 2.8vw, 27px)',
                                fontWeight: 700, letterSpacing: '0px', color: SK.textDark,
                                margin: '0 0 14px',
                            }}>
                                Enterprise grade protection, built in.
                            </h2>
                            <p style={{ fontSize: 15, color: SK.textDarkSub, lineHeight: 1.75, margin: 0 }}>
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
                <style>{`@media(max-width:900px){.security-grid{grid-template-columns:1fr;}}`}</style>
            </Section>

            {/* ── 9. BOTTOM CTA ────────────────────────────────────────────────────── */}
            <Section style={{ padding: '80px 0', position: 'relative', overflow: 'hidden', background: SK.deepNavy }}>
                <Reveal style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto' }}>
                        <h2 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: SK.white, margin: '0 0 14px',
                        }}>
                            Ready to make your website talk?
                        </h2>
                        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, margin: '0 0 36px' }}>
                            Start a 14 day free trial or book a personalised demo. Either way, you will have
                            a working voice assistant on your website in under 5 minutes.
                        </p>
                        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '13px 28px',
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                color: SK.white,
                                border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                boxShadow: '0 4px 20px rgba(14,165,233,0.4)',
                                transition: 'box-shadow 0.14s, transform 0.14s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 28px rgba(14,165,233,0.6)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.4)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Start Free Trial <ArrowRight size={15} />
                            </button>
                            <button style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '13px 22px', background: 'transparent', color: SK.white,
                                border: `1px solid rgba(255,255,255,0.3)`, borderRadius: 10,
                                fontSize: 14, fontWeight: 500,
                                cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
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
                                    <CheckCircle size={13} color={SK.green} /> {t}
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </Section>

        </div>
    );
}


