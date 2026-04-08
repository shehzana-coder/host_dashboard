// src/components/sections/PricingTeaser.jsx
import { useRef, useState, useEffect } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { C } from '../../styles/tokens';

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

const plans = [
    {
        name: 'Starter', price: '$29', period: '/1,000 interactions',
        desc: 'Pay as you go � credits, not subscriptions',
        features: ['1,000 interaction credits', 'Top-up anytime', '1 knowledge base', 'Email support', 'Analytics portal'],
        cta: 'Buy credits', to: '/pricing', highlight: false,
    },
    {
        name: 'Professional', price: '$99', period: '/10,000 interactions',
        desc: 'Volume pricing for universities & growing teams',
        features: ['10,000 interaction credits', 'Top-up anytime', '3 knowledge bases', 'Priority support', 'Advanced analytics'],
        cta: 'Buy credits', to: '/pricing', highlight: true, badge: 'Most Popular',
    },
    {
        name: 'Enterprise', price: 'Custom', period: '',
        desc: 'Custom volume credits & deployment options',
        features: ['Custom interaction credits', 'Unlimited knowledge bases', 'Dedicated manager', 'White-label option', 'SLA guarantee'],
        cta: 'Contact Sales', to: '/contact', highlight: false,
    },
];

export default function PricingTeaser() {
    const [hovered, setHovered] = useState(null);
    const LIGHT = {
        bg: 'rgb(206,206,206)',
        text: '#14213d',
        muted: 'rgba(206,206,206,0.78)',
        subtle: 'rgba(206,206,206,0.62)',
        border: 'rgba(206,206,206,0.18)',
        borderStrong: 'rgba(206,206,206,0.32)',
        surface: 'rgba(255,255,255,0.55)',
    };

    return (
        <section style={{ background: LIGHT.bg, color: LIGHT.text, padding: '120px 0' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 60 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ background: LIGHT.bg, border: '1px solid rgb(163, 163, 163)', color: '#14213d' }}>
                            Pricing
                        </span>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-display)', color: LIGHT.text }}>
                            Pay-as-you-go pricing.
                        </h2>
                        <p style={{ fontSize: 16, color: LIGHT.muted, maxWidth: 440, margin: '16px auto 0', lineHeight: 1.75 }}>
                            Buy interaction credits and top up anytime. No subscriptions. No hidden fees.
                        </p>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, maxWidth: 980, margin: '0 auto' }}>
                    {plans.map(({ name, price, period, desc, features, cta, to, highlight, badge }, i) => (
                        <Reveal key={name} delay={i * 0.08}>
                            <div
                                style={{
                                    padding: highlight ? '40px 30px' : '34px 30px',
                                    background: highlight ? '#14213d' : 'rgb(206,206,206)',
                                    border: `1px solid ${highlight ? 'rgb(206,206,206)' : '#14213d'}`,
                                    borderRadius: 22, height: '100%',
                                    display: 'flex', flexDirection: 'column', position: 'relative',
                                    boxShadow: highlight ? '0 20px 60px rgba(20,33,61,0.18)' : (hovered === i ? '0 8px 32px rgba(20,33,61,0.07)' : 'none'),
                                    transform: hovered === i ? 'translateY(-3px)' : 'translateY(0)',
                                    transition: 'all 0.22s ease',
                                }}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                {badge && (
                                    <div style={{
                                        position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                                        background: '#14213d', color: 'rgb(206,206,206)', border: `1px solid rgb(206,206,206)`,
                                        fontSize: 10.5, fontWeight: 800, padding: '4px 14px', borderRadius: 999,
                                        textTransform: 'uppercase', letterSpacing: '0.07em',
                                        whiteSpace: 'nowrap',
                                    }}>
                                        {badge}
                                    </div>
                                )}
                                <div style={{ marginBottom: 24 }}>
                                    <p style={{
                                        fontSize: 11.5, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase',
                                        color: highlight ? 'rgb(206,206,206)' : '#14213d', margin: '0 0 10px',
                                    }}>{name}</p>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                                        <span style={{
                                            fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800,
                                            color: highlight ? 'rgb(206,206,206)' : '#14213d', letterSpacing: '-0.045em',
                                        }}>{price}</span>
                                        {period && <span style={{ fontSize: 14, color: highlight ? 'rgb(206,206,206)' : '#14213d' }}>{period}</span>}
                                    </div>
                                    <p style={{ fontSize: 13.5, color: highlight ? 'rgb(206,206,206)' : '#14213d', margin: 0 }}>{desc}</p>
                                </div>

                                <div style={{ flex: 1, marginBottom: 28 }}>
                                    {features.map(f => (
                                        <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '7px 0', borderBottom: highlight ? 'none' : `1px solid rgba(206,206,206,0.10)` }}>
                                            <CheckCircle size={13} color={highlight ? 'rgb(206,206,206)' : '#14213d'} strokeWidth={2.5} />
                                            <span style={{ fontSize: 13.5, color: highlight ? 'rgb(206,206,206)' : '#14213d' }}>{f}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link to={to} style={{
                                    display: 'block', padding: '13px 20px', textAlign: 'center',
                                    background: highlight ? '#14213d' : 'rgb(206,206,206)',
                                    color: highlight ? 'rgb(206,206,206)' : '#14213d',
                                    border: `1px solid ${highlight ? 'rgb(206,206,206)' : '#14213d'}`,
                                    borderRadius: 12, fontSize: 14.5, fontWeight: 600,
                                    cursor: 'pointer', textDecoration: 'none', fontFamily: 'var(--font-body)',
                                    boxShadow: highlight ? '0 2px 10px rgba(20,33,61,0.08)' : 'none',
                                    transition: 'all 0.14s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(20,33,61,0.08)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = highlight ? '0 2px 10px rgba(20,33,61,0.08)' : 'none'; }}
                                >
                                    <span style={{ color: highlight ? 'rgb(206,206,206)' : '#14213d' }}>{cta}</span>
                                </Link>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.25}>
                    <div style={{ textAlign: 'center', marginTop: 32 }}>
                        <Link to="/pricing" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            padding: '10px 20px', background: 'rgb(206,206,206)', color: '#14213d',
                            border: `1px solid #4a4a4a`, borderRadius: 10,
                            fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
                            textDecoration: 'none', fontFamily: 'var(--font-body)',
                            transition: 'background 0.14s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.background = '#d8d8d8'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgb(206,206,206)'}
                        >
                            View Detailed Pricing & Features <ArrowRight size={13} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}



