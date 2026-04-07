// src/components/sections/HowItWorks.jsx
import { useRef, useState, useEffect } from 'react';
import { Mic, Brain, Volume2, Navigation, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LOCKED_LIGHT } from '../../styles/themes';

const LIGHT = LOCKED_LIGHT;

const Reveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
            {children}
        </div>
    );
};

const steps = [
    { step: '01', icon: <Mic size={22} />, title: 'User Speaks or Types', desc: 'Your visitors ask questions naturally â€” via voice or text input.' },
    { step: '02', icon: <Brain size={22} />, title: 'AI Understands Context', desc: 'Whisper STT transcribes. Our RAG system searches your knowledge base.' },
    { step: '03', icon: <Volume2 size={22} />, title: 'Natural Voice Response', desc: 'VocalizeWeb responds in clear, natural speech AND text simultaneously.' },
    { step: '04', icon: <Navigation size={22} />, title: 'Smart Navigation', desc: 'Guides users directly to the relevant page and highlights the section.' },
];

export default function HowItWorks() {
    const [hovered, setHovered] = useState(null);
    const hoverFg = 'rgb(206,206,206)';
    const shadeBg = 'rgb(206,206,206)';

    return (
        <section style={{ background: 'transparent', color: LIGHT.text, padding: '120px 0' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 72 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ background: 'rgb(206,206,206)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}>How It Works</span>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-display)', color: LIGHT.text }}>Simple for users. Powerful for you.</h2>
                    </Reveal>
                </div>

                {/* Steps grid */}
                <div style={{ position: 'relative' }}>
                    {/* Connector line */}
                    <div style={{
                        position: 'absolute', top: 52, left: '12.5%', right: '12.5%', height: 1,
                        background: LIGHT.border,
                        zIndex: 0,
                    }} />

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, position: 'relative', zIndex: 1 }}>
                        {steps.map(({ step, icon, title, desc }, i) => (
                            <Reveal key={step} delay={i * 0.1}>
                                <div
                                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 24px', cursor: 'default' }}
                                    onMouseEnter={() => setHovered(i)}
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    {/* Circle */}
                                    <div style={{
                                        width: 104, height: 104, borderRadius: '50%',
                                        background: hovered === i ? '#000000' : shadeBg,
                                        border: `2px solid ${hovered === i ? '#000000' : LIGHT.border}`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: hovered === i ? hoverFg : LIGHT.text,
                                        marginBottom: 24,
                                        boxShadow: hovered === i ? '0 8px 28px rgba(0,0,0,0.10)' : '0 2px 8px rgba(0,0,0,0.05)',
                                        transition: 'all 0.25s ease',
                                    }}>
                                        {icon}
                                    </div>
                                    <span style={{
                                        fontSize: 10.5, fontWeight: 800, color: LIGHT.subtle,
                                        fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
                                        letterSpacing: '0.12em', marginBottom: 10,
                                    }}>
                                        {step}
                                    </span>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
                                        color: LIGHT.text, letterSpacing: '1px', margin: '0 0 10px', lineHeight: 1.3,
                                    }}>
                                        {title}
                                    </h3>
                                    <p style={{ fontSize: 13.5, color: LIGHT.muted, lineHeight: 1.68, margin: 0 }}>{desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                <Reveal delay={0.35}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 60 }}>
                        <Link to="/demo" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            padding: '13px 24px', background: '#000000', color: hoverFg,
                            border: `1px solid ${LIGHT.text}`, borderRadius: 12, fontSize: 14.5, fontWeight: 600,
                            cursor: 'pointer', textDecoration: 'none', fontFamily: 'var(--font-body)',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                            transition: 'all 0.16s ease',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#000000'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = '#000000'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)'; }}
                        >
                            Try Interactive Demo <ArrowRight size={15} />
                        </Link>
                        <Link to="/features" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            padding: '13px 22px', background: shadeBg, color: LIGHT.text,
                            border: `1px solid ${LIGHT.border}`, borderRadius: 12,
                            fontSize: 14.5, fontWeight: 500, cursor: 'pointer',
                            textDecoration: 'none', fontFamily: 'var(--font-body)',
                            transition: 'all 0.16s ease',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.background = shadeBg; e.currentTarget.style.borderColor = LIGHT.borderStrong; }}
                            onMouseLeave={e => { e.currentTarget.style.background = shadeBg; e.currentTarget.style.borderColor = LIGHT.border; }}
                        >
                            View All Features
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
