// src/components/sections/PricingTeaser.jsx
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

const CheckIcon = ({ highlight }) => (
    <div style={{
        width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
        background: highlight ? `rgba(14,165,233,0.25)` : SK.sky100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke={highlight ? SK.sky300 : SK.sky500} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const plans = [
    {
        name: 'Starter', price: '$29', period: '/1,000 interactions',
        desc: 'Pay as you go credits, not subscriptions',
        features: ['1,000 interaction credits', 'Top up anytime', '1 knowledge base', 'Email support', 'Analytics portal'],
        cta: 'Buy credits', to: '/pricing', highlight: false,
    },
    {
        name: 'Professional', price: '$99', period: '/10,000 interactions',
        desc: 'Volume pricing for universities & growing teams',
        features: ['10,000 interaction credits', 'Top up anytime', '3 knowledge bases', 'Priority support', 'Advanced analytics'],
        cta: 'Buy credits', to: '/pricing', highlight: true, badge: 'Most Popular',
    },
    {
        name: 'Enterprise', price: 'Custom', period: '',
        desc: 'Custom volume credits & deployment options',
        features: ['Custom interaction credits', 'Unlimited knowledge bases', 'Dedicated manager', 'White label option', 'SLA guarantee'],
        cta: 'Contact Sales', to: '/contact', highlight: false,
    },
];

export default function PricingTeaser() {
    const [hovered, setHovered] = useState(null);

    return (
        <section style={{
            background: `linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 100%)`,
            padding: '96px 24px 80px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Radial glow */}
            <div style={{
                position: 'absolute', top: -180, left: '50%', transform: 'translateX(-50%)',
                width: 800, height: 500, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 68%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center' }}>
                    <Reveal>
                        <h2 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700,
                            color: SK.textDark, margin: '0 0 12px', lineHeight: 1.2, letterSpacing: '-0.025em',
                        }}>Pay as you go pricing.</h2>
                        <p style={{ fontSize: 16, color: SK.textDarkMut, maxWidth: 420, margin: '0 auto', lineHeight: 1.75, fontFamily: 'Roboto, sans-serif' }}>
                            Buy interaction credits and top up anytime. No subscriptions. No hidden fees.
                        </p>
                    </Reveal>
                </div>

                {/* Cards */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: 20, marginTop: 52, alignItems: 'start',
                }}>
                    {plans.map(({ name, price, period, desc, features, cta, to, highlight, badge }, i) => (
                        <Reveal key={name} delay={i * 0.08}>
                            <div
                                style={{
                                    borderRadius: 20,
                                    padding: highlight ? '44px 28px 36px' : '36px 28px 32px',
                                    display: 'flex', flexDirection: 'column', position: 'relative',
                                    background: highlight
                                        ? `linear-gradient(155deg, ${SK.navy} 0%, ${SK.navyMid} 60%, ${SK.deepNavy} 100%)`
                                        : SK.white,
                                    border: highlight ? `1px solid ${SK.borderDark}` : `1px solid rgba(14,165,233,0.14)`,
                                    boxShadow: highlight
                                        ? `0 20px 60px rgba(8,21,38,0.28), 0 4px 16px rgba(14,165,233,0.15)`
                                        : hovered === i
                                            ? `0 12px 36px rgba(14,165,233,0.1)`
                                            : `0 2px 16px rgba(14,165,233,0.06)`,
                                    transform: highlight ? 'translateY(-8px)' : (hovered === i ? 'translateY(-4px)' : 'translateY(0)'),
                                    transition: 'transform 0.22s ease, box-shadow 0.22s ease',
                                }}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                {badge && (
                                    <div style={{
                                        position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                                        background: `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`,
                                        color: SK.white, fontSize: 10, fontWeight: 700,
                                        padding: '4px 14px', borderRadius: 100, whiteSpace: 'nowrap',
                                        letterSpacing: '0.08em', textTransform: 'uppercase',
                                        boxShadow: `0 4px 16px rgba(14,165,233,0.35)`,
                                        fontFamily: 'Roboto, sans-serif',
                                    }}>{badge}</div>
                                )}

                                <p style={{
                                    fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                                    color: highlight ? SK.textMuted : SK.textDarkMut,
                                    margin: '0 0 10px', fontFamily: 'Roboto, sans-serif',
                                }}>{name}</p>

                                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                                    <span style={{
                                        fontFamily: 'Roboto, sans-serif',
                                        fontSize: name === 'Enterprise' ? 36 : 44,
                                        fontWeight: 800, letterSpacing: '-0.045em',
                                        color: highlight ? SK.textWhite : SK.textDark,
                                    }}>{price}</span>
                                    {period && <span style={{ fontSize: 13, color: highlight ? SK.textMuted : SK.textDarkMut, fontFamily: 'Roboto, sans-serif' }}>{period}</span>}
                                </div>

                                <p style={{ fontSize: 13, color: highlight ? SK.textMuted : SK.textDarkMut, margin: '0 0 0', lineHeight: 1.55, fontFamily: 'Roboto, sans-serif' }}>{desc}</p>

                                <div style={{ height: 1, background: highlight ? SK.borderDark : `rgba(14,165,233,0.1)`, margin: '24px 0' }} />

                                <div style={{ flex: 1, marginBottom: 28 }}>
                                    {features.map(f => (
                                        <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
                                            <CheckIcon highlight={highlight} />
                                            <span style={{ fontSize: 13.5, color: highlight ? SK.textSky : SK.textDarkSub, fontFamily: 'Roboto, sans-serif' }}>{f}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    to={to}
                                    style={{
                                        display: 'block', padding: '13px 20px', textAlign: 'center',
                                        borderRadius: 12, fontSize: 14, fontWeight: 600,
                                        textDecoration: 'none', border: 'none',
                                        cursor: 'pointer', fontFamily: 'Roboto, sans-serif',
                                        background: highlight ? SK.white : SK.navy,
                                        color: highlight ? SK.navy : SK.white,
                                        boxShadow: highlight ? '0 4px 18px rgba(255,255,255,0.2)' : `0 4px 14px rgba(8,21,38,0.2)`,
                                        transition: 'transform 0.14s ease, box-shadow 0.14s ease',
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.boxShadow = highlight ? '0 8px 28px rgba(255,255,255,0.3)' : '0 8px 24px rgba(8,21,38,0.28)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = highlight ? '0 4px 18px rgba(255,255,255,0.2)' : '0 4px 14px rgba(8,21,38,0.2)';
                                    }}
                                >{cta}</Link>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Footer link */}
                <Reveal delay={0.25}>
                    <div style={{ textAlign: 'center', marginTop: 36 }}>
                        <Link
                            to="/pricing"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                padding: '10px 20px', borderRadius: 10,
                                fontSize: 13.5, fontWeight: 600, textDecoration: 'none',
                                color: SK.sky500, background: `rgba(14,165,233,0.08)`,
                                border: `1px solid rgba(14,165,233,0.2)`,
                                fontFamily: 'Roboto, sans-serif',
                                transition: 'background 0.14s ease, box-shadow 0.14s ease',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.14)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(14,165,233,0.1)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            View Detailed Pricing & Features <ArrowRight size={13} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}


