// src/components/sections/HowItWorks.jsx
import { useRef, useState, useEffect, cloneElement } from 'react';
import { Mic, Brain, Volume2, Navigation, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SK } from '../../styles/tokens';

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
    { step: '01', icon: <Mic size={22} />, title: 'User Speaks or Types', desc: 'Your visitors ask questions naturally via voice or text input.' },
    { step: '02', icon: <Brain size={22} />, title: 'AI Understands Context', desc: 'Whisper STT transcribes. Our RAG system searches your knowledge base.' },
    { step: '03', icon: <Volume2 size={22} />, title: 'Natural Voice Response', desc: 'VocalizeWeb responds in clear, natural speech AND text simultaneously.' },
    { step: '04', icon: <Navigation size={22} />, title: 'Smart Navigation', desc: 'Guides users directly to the relevant page and highlights the section.' },
];

export default function HowItWorks() {
    const [hovered, setHovered] = useState(null);

    return (
        <section style={{ background: SK.sky100, color: SK.sky500, padding: '60px 0' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 72 }}>
                    <Reveal>
                        <h2 className="section-title" style={{ fontFamily: 'Roboto, sans-serif', color: SK.sky500 }}>Simple for users. Powerful for you.</h2>
                    </Reveal>
                </div>

                {/* Steps grid */}
                <div style={{ position: 'relative' }}>
                    {/* Connector line */}
                    <div style={{
                        position: 'absolute', top: 52, left: '12.5%', right: '12.5%', height: 1,
                        background: SK.sky200,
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
                                    {(() => {
                                        const isHover = hovered === i;
                                        const circleBg = isHover ? SK.sky500 : SK.sky100;
                                        const fg = isHover ? SK.white : SK.sky500;
                                        return (
                                            <div style={{
                                                width: 104, height: 104, borderRadius: '50%',
                                                background: circleBg,
                                                border: `1px solid ${SK.sky500}`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: fg,
                                                marginBottom: 24,
                                                boxShadow: isHover ? '0 8px 28px rgba(14,165,233,0.25)' : '0 2px 8px rgba(0,0,0,0.05)',
                                                transition: 'all 0.25s ease',
                                            }}>
                                                {cloneElement(icon, { color: fg })}
                                            </div>
                                        );
                                    })()}
                                    <span style={{
                                        fontSize: 10.5, fontWeight: 800, color: SK.sky500,
                                        fontFamily: 'Roboto, sans-serif', textTransform: 'uppercase',
                                        letterSpacing: '0.12em', marginBottom: 10,
                                    }}>
                                        {step}
                                    </span>
                                    <h3 style={{
                                        fontFamily: 'Roboto, sans-serif', fontSize: 17, fontWeight: 700,
                                        color: SK.textDark, letterSpacing: '1px', margin: '0 0 10px', lineHeight: 1.3,
                                    }}>
                                        {title}
                                    </h3>
                                    <p style={{ fontSize: 13.5, color: SK.textDarkMut, lineHeight: 1.68, margin: 0, fontFamily: 'Roboto, sans-serif' }}>{desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                <Reveal delay={0.35}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 60 }}>
                        <Link to="/demo" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            padding: '13px 24px',
                            background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                            color: SK.white,
                            border: 'none', borderRadius: 12, fontSize: 14.5, fontWeight: 600,
                            cursor: 'pointer', textDecoration: 'none', fontFamily: 'Roboto, sans-serif',
                            boxShadow: '0 4px 16px rgba(14,165,233,0.3)',
                            transition: 'all 0.16s ease',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.3)'; }}
                        >
                            Try Interactive Demo <ArrowRight size={15} />
                        </Link>
                        <Link to="/features" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            padding: '13px 22px', color: SK.sky500,
                            border: `1px solid ${SK.sky500}`, borderRadius: 12,
                            fontSize: 14.5, fontWeight: 500, cursor: 'pointer',
                            textDecoration: 'none', fontFamily: 'Roboto, sans-serif',
                            transition: 'all 0.16s ease',
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = SK.sky500;
                                e.currentTarget.style.color = SK.white;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = SK.sky500;
                            }}
                        >
                            View All Features
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}


