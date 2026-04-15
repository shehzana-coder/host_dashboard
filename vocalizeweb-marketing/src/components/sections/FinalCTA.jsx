// src/components/sections/FinalCTA.jsx
import { useRef, useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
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

const CheckMini = () => (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
        <path d="M2 6l3 3 5-5" stroke={SK.sky300} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const trustPoints = ['Setup in 5 minutes', 'No technical knowledge needed', '14-day free trial', 'Cancel anytime'];

export default function FinalCTA() {
    return (
        <section style={{
            background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 45%, ${SK.deepNavy} 100%)`,
            padding: '120px 24px',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
        }}>
            {/* Background glows */}
            <div style={{
                position: 'absolute', top: -140, left: '50%', transform: 'translateX(-50%)',
                width: 800, height: 600, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 65%)`,
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', bottom: -100, right: '5%',
                width: 420, height: 420, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <Reveal>
                    {/* Heading */}
                    <h2 style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: 'clamp(28px, 4.5vw, 46px)', fontWeight: 800,
                        color: SK.textWhite, lineHeight: 1.1, letterSpacing: '-0.01em',
                        margin: '0 0 20px',
                    }}>
                        Ready to transform<br />your website?
                    </h2>

                    {/* Subtext */}
                    <p style={{ fontSize: 17, color: SK.textMuted, lineHeight: 1.78, margin: '0 0 44px', fontFamily: 'Roboto, sans-serif' }}>
                        Join universities and enterprises making their websites accessible to everyone. Setup takes 5 minutes. No credit card required.
                    </p>

                    {/* CTA buttons */}
                    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 36 }}>
                        <Link
                            to="/signup"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '15px 28px', borderRadius: 13,
                                fontSize: 15.5, fontWeight: 600, letterSpacing: '-0.01em',
                                textDecoration: 'none', cursor: 'pointer', border: 'none',
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                color: SK.textWhite,
                                fontFamily: 'Roboto, sans-serif',
                                boxShadow: `0 4px 24px rgba(14,165,233,0.35), 0 0 0 1px rgba(125,211,252,0.1)`,
                                transition: 'transform 0.16s ease, box-shadow 0.16s ease',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(14,165,233,0.45), 0 0 0 1px rgba(125,211,252,0.15)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(14,165,233,0.35), 0 0 0 1px rgba(125,211,252,0.1)'; }}
                        >
                            Start Free Trial No Credit Card <ArrowRight size={16} />
                        </Link>

                        <Link
                            to="/demo"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '14px 24px', borderRadius: 13,
                                fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em',
                                textDecoration: 'none', cursor: 'pointer',
                                background: 'rgba(255,255,255,0.07)',
                                border: `1px solid ${SK.borderDark}`,
                                color: SK.textSky,
                                fontFamily: 'Roboto, sans-serif',
                                transition: 'transform 0.16s ease, background 0.16s ease, box-shadow 0.16s ease',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            Schedule a Demo
                        </Link>
                    </div>

                    {/* Trust strip */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
                        {trustPoints.map(t => (
                            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: SK.textMuted, fontFamily: 'Roboto, sans-serif' }}>
                                <CheckMini /> {t}
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}


