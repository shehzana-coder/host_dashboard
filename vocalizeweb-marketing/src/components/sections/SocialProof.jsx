// src/components/sections/SocialProof.jsx
import { useRef, useState, useEffect } from 'react';
import { SK } from '../../styles/tokens';

import namalLogo    from '../../assets/logos/namal_logo.png';
import cityHospital from '../../assets/logos/CityHospital_logo.jpeg';
import techCorp     from '../../assets/logos/TechCorp_logo.jpeg';
import govtServices from '../../assets/logos/GovtServices_logo.jpeg';
import pideLogo     from '../../assets/logos/pide-logo.png';
import medHub       from '../../assets/logos/MedHub_logo.jpeg';
import civicOs      from '../../assets/logos/civic_oslogo.png';

/* ── Scroll-reveal wrapper ─────────────────────────────────────────────── */
const Reveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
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
            transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        }}>
            {children}
        </div>
    );
};

/* ── Data ──────────────────────────────────────────────────────────────── */
const logos = [
    { name: 'Namal University', src: namalLogo },
    { name: 'City Hospital',    src: cityHospital },
    { name: 'TechCorp',         src: techCorp },
    { name: 'Govt. Services',   src: govtServices },
    { name: 'PIDE',             src: pideLogo },
    { name: 'MedHub',           src: medHub },
    { name: 'CivicOS',          src: civicOs },
];

const stats = [
    { value: '10,000+', label: 'Voice Queries Daily',  sub: 'Across all deployed instances' },
    { value: '94%',     label: 'Response Accuracy',    sub: 'RAG-grounded from your content' },
    { value: '6.2s',    label: 'Avg Response Time',    sub: 'End-to-end, voice to voice' },
];

/* ── Logo tile — image + name, greyscale → colour on hover ────────────── */
const LogoTile = ({ name, src }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                flexShrink: 0,
                opacity: hovered ? 1 : 0.72,
                transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
                transition: 'opacity 0.22s ease, transform 0.22s ease',
                cursor: 'default',
            }}
        >
            {/* Logo image */}
            <div style={{
                width: 80,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <img
                    src={src}
                    alt={name}
                    style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        filter: hovered ? 'grayscale(0%) brightness(1)' : 'grayscale(100%) brightness(0.85)',
                        transition: 'filter 0.22s ease',
                    }}
                />
            </div>

            {/* Organisation name */}
            <span style={{
                fontSize: 11,
                fontWeight: 700,
                color: hovered ? SK.sky500 : SK.textDarkSub,
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
                fontFamily: 'Roboto, sans-serif',
                transition: 'color 0.22s ease',
            }}>
                {name}
            </span>
        </div>
    );
};

/* ── Stat card ─────────────────────────────────────────────────────────── */
const StatCard = ({ value, label, sub }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                textAlign: 'center',
                padding: '40px 28px',
                borderRadius: 20,
                background: hovered
                    ? `linear-gradient(145deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`
                    : `linear-gradient(145deg, #0b7cc4 0%, ${SK.sky500} 100%)`,
                border: `1px solid ${hovered ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)'}`,
                transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'transform 0.22s ease, background 0.2s ease, border-color 0.2s ease',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div style={{
                position: 'absolute', top: '-40px', left: '50%',
                transform: 'translateX(-50%)',
                width: 160, height: 160, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />
            <p style={{
                fontSize: 'clamp(32px, 4vw, 46px)', fontWeight: 800,
                color: SK.white, letterSpacing: '-0.04em',
                margin: '0 0 10px', lineHeight: 1,
                fontFamily: 'Roboto, sans-serif',
            }}>
                {value}
            </p>
            <p style={{
                fontSize: 14, color: 'rgba(255,255,255,0.90)',
                fontWeight: 600, lineHeight: 1.5,
                margin: '0 0 8px', fontFamily: 'Roboto, sans-serif',
            }}>
                {label}
            </p>
            <p style={{
                fontSize: 11, fontWeight: 700,
                color: 'rgba(255,255,255,0.58)',
                textTransform: 'uppercase', letterSpacing: '0.10em',
                margin: 0, fontFamily: 'Roboto, sans-serif',
            }}>
                {sub}
            </p>
        </div>
    );
};

/* ── Section ───────────────────────────────────────────────────────────── */
export default function SocialProof() {
    return (
        <>
            <style>{`
                .sp-section  { padding: 96px 0; }
                .sp-container{ max-width: 1200px; margin: 0 auto; padding: 0 40px; position: relative; z-index: 1; }
                .sp-stats    { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
                @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
                .marquee-track { display: flex; gap: 64px; align-items: center; width: max-content; animation: marquee 32s linear infinite; }
                .marquee-track:hover { animation-play-state: paused; }
                @media (max-width: 768px) {
                    .sp-stats    { grid-template-columns: 1fr; gap: 14px; }
                    .sp-section  { padding: 64px 0; }
                    .sp-container{ padding: 0 20px; }
                }
                @media (min-width: 769px) and (max-width: 960px) {
                    .sp-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
                }
            `}</style>

            <section
                className="sp-section"
                style={{
                    background: `linear-gradient(160deg, ${SK.sky50} 0%, #ffffff 50%, ${SK.sky50} 100%)`,
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Dot texture */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `radial-gradient(circle, rgba(14,165,233,0.10) 1px, transparent 1px)`,
                    backgroundSize: '28px 28px',
                    pointerEvents: 'none',
                }} />

                {/* Orbs */}
                <div style={{
                    position: 'absolute', top: '-140px', right: '-100px',
                    width: 420, height: 420, borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(125,211,252,0.25) 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: '-100px', left: '-80px',
                    width: 340, height: 340, borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(186,230,253,0.20) 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />

                <div className="sp-container">

                    {/* Heading */}
                    <Reveal>
                        <div style={{ textAlign: 'center', marginBottom: 56 }}>
                            <span style={{
                                display: 'inline-flex', alignItems: 'center',
                                fontSize: 18, fontWeight: 750,
                                letterSpacing: '0.1em', textTransform: 'uppercase',
                                color: SK.sky500, fontFamily: 'Roboto, sans-serif',
                            }}>
                                Trusted by leading institutions
                            </span>
                        </div>
                    </Reveal>

                    {/* Marquee — real logos + names */}
                    <Reveal delay={0.1}>
                        <div style={{
                            overflow: 'hidden',
                            marginBottom: 64,
                            maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
                            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
                        }}>
                            <div className="marquee-track">
                                {[...logos, ...logos].map((org, i) => (
                                    <LogoTile key={i} name={org.name} src={org.src} />
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    {/* Divider */}
                    <Reveal delay={0.12}>
                        <div style={{
                            width: '100%', height: 1,
                            background: `linear-gradient(90deg, transparent, ${SK.borderDark}, transparent)`,
                            marginBottom: 48,
                        }} />
                    </Reveal>

                    {/* Stats */}
                    <Reveal delay={0.18}>
                        <div className="sp-stats">
                            {stats.map(({ value, label, sub }) => (
                                <StatCard key={label} value={value} label={label} sub={sub} />
                            ))}
                        </div>
                    </Reveal>

                </div>
            </section>
        </>
    );
}
