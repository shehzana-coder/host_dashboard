// src/components/sections/ProblemStatement.jsx
import { useRef, useState, useEffect, cloneElement } from 'react';
import { FileText, Zap, Globe } from 'lucide-react';
import secondPageImage from '../../assets/images/Secondpageimage.png';
import { SK } from '../../styles/tokens';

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

const cards = [
    { stat: '763M', label: 'Adults worldwide struggle with text heavy websites', source: 'UNESCO', icon: <FileText size={18} />, },
    { stat: '3×', label: 'Faster speaking vs. typing on a mobile keyboard', source: 'Stanford', icon: <Zap size={18} />, },
    { stat: '1.3B', label: 'People globally live with disabilities affecting web', source: 'WHO', icon: <Globe size={18} />, },
];
// Icon colors — preserved as-is (distinct per stat card)
const iconPalette = ['#ff7a59', '#1e88e5', '#2ca58d'];

const StatCard = ({ stat, label, source, icon, iconColor, span }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                gridColumn: span ? 'span 2' : undefined,
                padding: '20px 22px',
                borderRadius: 18,
                background: hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.78)',
                border: `1px solid ${hovered ? `rgba(14,165,233,0.22)` : `rgba(14,165,233,0.12)`}`,
                backdropFilter: 'blur(6px)',
                transition: 'transform 0.22s ease, background 0.2s ease, border-color 0.2s ease',
                transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
                cursor: 'default',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div style={{
                    display: 'inline-flex', padding: 9, borderRadius: 12,
                    background: `${iconColor}12`,
                    border: `1px solid ${iconColor}30`,
                    color: iconColor,
                    flexShrink: 0,
                }}>
                    {cloneElement(icon, { color: iconColor })}
                </div>
                <p style={{
                    fontSize: 30, fontWeight: 800,
                    color: SK.textDark,
                    letterSpacing: '-0.04em', lineHeight: 1, margin: 0,
                    fontFamily: 'Roboto, sans-serif',
                }}>{stat}</p>
            </div>
            <p style={{ fontSize: 13.5, color: SK.textDarkMut, fontWeight: 500, lineHeight: 1.55, margin: '0 0 10px', fontFamily: 'Roboto, sans-serif' }}>
                {label}
            </p>
            <p style={{
                fontSize: 10.5, fontWeight: 700, color: SK.textDarkMut,
                textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0,
                fontFamily: 'Roboto, sans-serif',
            }}>
                Source: {source}
            </p>
        </div>
    );
};

export default function ProblemStatement() {
    return (
        <>
            <style>{`
                .prob-section { padding: 96px 0; }
                .prob-container { max-width: 1200px; margin: 0 auto; padding: 0 40px; position: relative; z-index: 1; }
                .prob-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 72px; align-items: center; }
                .prob-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
                @media (max-width: 960px) {
                    .prob-grid { grid-template-columns: 1fr; gap: 48px; }
                    .prob-image-col { order: -1; }
                }
                @media (max-width: 560px) {
                    .prob-section { padding: 64px 0; }
                    .prob-container { padding: 0 20px; }
                    .prob-cards { grid-template-columns: 1fr; }
                    .prob-cards > *:last-child { grid-column: span 1 !important; }
                }
            `}</style>

            <section
                className="prob-section"
                style={{
                    background: `linear-gradient(150deg, ${SK.sky50} 0%, #ffffff 50%, ${SK.sky50} 100%)`,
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

                {/* Decorative orbs */}
                <div style={{
                    position: 'absolute', top: '-160px', right: '-120px',
                    width: '480px', height: '480px', borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(125,211,252,0.28) 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: '-120px', left: '-100px',
                    width: '380px', height: '380px', borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(186,230,253,0.22) 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />

                <div className="prob-container">
                    <div className="prob-grid">

                        {/* Left: text + cards */}
                        <div>
                            <Reveal>

                                <h2 style={{
                                    fontSize: 'clamp(26px, 3.2vw, 42px)',
                                    fontWeight: 800,
                                    lineHeight: 1.14,
                                    margin: '0 0 18px',
                                    color: SK.textDark,
                                    letterSpacing: '-0.02em',
                                    maxWidth: 520,
                                    fontFamily: 'Roboto, sans-serif',
                                }}>
                                    Billions of people are locked out of the web.
                                </h2>

                                <p style={{
                                    fontSize: 15.5,
                                    color: SK.textDarkMut,
                                    lineHeight: 1.78,
                                    margin: '0 0 32px',
                                    maxWidth: 460,
                                    fontFamily: 'Roboto, sans-serif',
                                }}>
                                    Traditional chatbots and web forms weren't built for the real world. They require literacy, dexterity, and patience most users don't have.
                                </p>
                            </Reveal>

                            <div className="prob-cards">
                                {cards.map(({ stat, label, source, icon }, i) => (
                                    <Reveal key={stat} delay={0.08 + i * 0.07}>
                                        <StatCard
                                            stat={stat}
                                            label={label}
                                            source={source}
                                            icon={icon}
                                            iconColor={iconPalette[i]}
                                            span={i === 2}
                                        />
                                    </Reveal>
                                ))}
                            </div>

                            <Reveal delay={0.35}>
                                <div style={{
                                    marginTop: 28,
                                    padding: '16px 20px',
                                    borderLeft: `3px solid rgba(14,165,233,0.35)`,
                                    borderRadius: '0 12px 12px 0',
                                    background: `rgba(14,165,233,0.05)`,
                                }}>
                                    <p style={{
                                        fontSize: 14.5,
                                        color: SK.textDarkMut,
                                        lineHeight: 1.72,
                                        fontStyle: 'italic',
                                        margin: 0,
                                        fontFamily: 'Roboto, sans-serif',
                                    }}>
                                        "Traditional chatbots aren't enough. Users need natural, voice based interaction that feels human."
                                    </p>
                                </div>
                            </Reveal>
                        </div>

                        {/* Right: image — no background, bare */}
                        <div className="prob-image-col">
                            <Reveal delay={0.12}>
                                <img
                                    src={secondPageImage}
                                    alt="Accessibility illustration"
                                    style={{
                                        width: '100%',
                                        height: 'auto',
                                        display: 'block',
                                        objectFit: 'contain',
                                        mixBlendMode: 'multiply',
                                    }}
                                />
                            </Reveal>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}


