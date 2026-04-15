// src/components/sections/Features.jsx
import { useRef, useState, useEffect, cloneElement } from 'react';
import { Mic, Brain, Volume2, Navigation, BarChart2, Zap, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SK } from '../../styles/tokens';

const Reveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        }}>
            {children}
        </div>
    );
};

const features = [
    { icon: <Mic size={20} />, title: 'Voice to Voice', desc: 'True conversational AI. Users speak, AI responds in voice. No reading required.' },
    { icon: <Brain size={20} />, title: 'RAG Accuracy', desc: 'Retrieval Augmented Generation ensures responses are grounded in your content.' },
    { icon: <Volume2 size={20} />, title: 'Natural TTS', desc: 'Powered by ElevenLabs or open-source TTS. Sounds human, not robotic.' },
    { icon: <Navigation size={20} />, title: 'Smart Navigation', desc: 'Automatically guides users to the exact page and section they are looking for.' },
    { icon: <BarChart2 size={20} />, title: 'Analytics Portal', desc: 'Track every interaction. Understand what users ask most. Optimise your content.' },
    { icon: <Zap size={20} />, title: 'Lightning Fast', desc: '5–10 second response time. No frustrating delays. Powered by Azure infrastructure.' },
];

// Icon colors — these are intentionally distinct per feature and should NOT be unified
const iconColors = [
    '#2563eb',
    '#7c3aed',
    '#0891b2',
    '#059669',
    '#d97706',
    '#db2777',
];

export default function Features() {
    const [hovered, setHovered] = useState(null);

    return (
        <section style={{
            background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 50%, ${SK.deepNavy} 100%)`,
            padding: '120px 0',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Subtle background glow accents */}
            <div style={{
                position: 'absolute', top: '-200px', left: '50%', transform: 'translateX(-50%)',
                width: '800px', height: '500px', borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', bottom: '-150px', right: '-100px',
                width: '500px', height: '500px', borderRadius: '50%',
                background: `radial-gradient(circle, ${SK.glowAccent} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 28px', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 64 }}>
                    <Reveal>
                        
                        <h2 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(28px, 4vw, 44px)',
                            fontWeight: 800,
                            color: SK.textWhite,
                            letterSpacing: '-0.04em',
                            margin: '0 0 14px',
                            lineHeight: 1.15,
                        }}>
                            Everything you need in one platform.
                        </h2>
                        <p style={{
                            fontSize: 16,
                            color: SK.textMuted,
                            margin: 0,
                            lineHeight: 1.6,
                            fontFamily: 'Roboto, sans-serif',
                        }}>
                            Six core capabilities, built for real-world deployments.
                        </p>
                    </Reveal>
                </div>

                {/* Feature grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 18,
                }}>
                    {features.map(({ icon, title, desc }, i) => {
                        const isHovered = hovered === i;
                        const iconColor = iconColors[i % iconColors.length];
                        return (
                            <Reveal key={title} delay={i * 0.07}>
                                <div
                                    style={{
                                        padding: '32px 28px',
                                        background: isHovered
                                            ? 'rgba(255,255,255,0.07)'
                                            : 'rgba(255,255,255,0.04)',
                                        border: isHovered
                                            ? `1px solid rgba(14,165,233,0.45)`
                                            : '1px solid rgba(255,255,255,0.08)',
                                        borderRadius: 20,
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 16,
                                        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                                        boxShadow: isHovered
                                            ? `0 20px 48px rgba(0,0,0,0.35), 0 0 0 1px rgba(14,165,233,0.15) inset`
                                            : '0 4px 16px rgba(0,0,0,0.15)',
                                        transition: 'all 0.24s ease',
                                        cursor: 'default',
                                        backdropFilter: 'blur(12px)',
                                        WebkitBackdropFilter: 'blur(12px)',
                                    }}
                                    onMouseEnter={() => setHovered(i)}
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    {/* Icon box */}
                                    <div style={{
                                        display: 'inline-flex',
                                        padding: 12,
                                        borderRadius: 14,
                                        background: isHovered
                                            ? `rgba(${iconColor === '#2563eb' ? '37,99,235' : iconColor === '#7c3aed' ? '124,58,237' : iconColor === '#0891b2' ? '8,145,178' : iconColor === '#059669' ? '5,150,105' : iconColor === '#d97706' ? '217,119,6' : '219,39,119'}, 0.18)`
                                            : 'rgba(255,255,255,0.06)',
                                        border: `1px solid ${isHovered ? `${iconColor}44` : 'rgba(255,255,255,0.1)'}`,
                                        width: 'fit-content',
                                        transition: 'all 0.24s ease',
                                    }}>
                                        {cloneElement(icon, { color: iconColor })}
                                    </div>

                                    {/* Title */}
                                    <h3 style={{
                                        fontFamily: 'Roboto, sans-serif',
                                        fontSize: 18,
                                        fontWeight: 700,
                                        color: SK.textWhite,
                                        letterSpacing: '-0.03em',
                                        margin: 0,
                                        lineHeight: 1.2,
                                    }}>
                                        {title}
                                    </h3>

                                    {/* Description */}
                                    <p style={{
                                        fontSize: 14,
                                        color: SK.textMuted,
                                        lineHeight: 1.75,
                                        margin: 0,
                                        flex: 1,
                                        fontFamily: 'Roboto, sans-serif',
                                    }}>
                                        {desc}
                                    </p>

                                    {/* Learn more link */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 4,
                                        transition: 'gap 0.18s ease',
                                    }}>
                                        <span style={{
                                            fontSize: 13,
                                            color: isHovered ? SK.sky400 : SK.textWhite,
                                            fontWeight: 600,
                                            transition: 'color 0.18s ease',
                                            fontFamily: 'Roboto, sans-serif',
                                        }}>
                                            Learn More
                                        </span>
                                        <ChevronRight
                                            size={13}
                                            color={isHovered ? SK.sky400 : SK.textWhite}
                                            style={{ transition: 'color 0.18s ease, transform 0.18s ease', transform: isHovered ? 'translateX(2px)' : 'translateX(0)' }}
                                        />
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* CTA */}
                <Reveal delay={0.2}>
                    <div style={{ textAlign: 'center', marginTop: 48 }}>
                        <Link
                            to="/features"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 8,
                                padding: '12px 26px',
                                background: 'rgba(255,255,255,0.07)',
                                color: SK.textWhite,
                                border: '1px solid rgba(255,255,255,0.14)',
                                borderRadius: 12,
                                fontSize: 14,
                                fontWeight: 600,
                                cursor: 'pointer',
                                textDecoration: 'none',
                                fontFamily: 'Roboto, sans-serif',
                                boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
                                transition: 'transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease, border-color 0.18s ease, color 0.18s ease',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.35)';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.25)';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
                            }}
                        >
                            View Complete Feature List <ArrowRight size={14} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}


