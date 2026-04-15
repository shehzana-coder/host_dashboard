import { SK } from '../styles/tokens';
// src/pages/PricingPage.jsx
import React from 'react';
import { Zap, Shield, Mic, Globe, Code, MessageSquare } from 'lucide-react';

const CheckMini = ({ highlight }) => (
    <div style={{
        width: 18, height: 18, borderRadius: '50%', flexShrink: 0, marginTop: 1,
        background: highlight ? 'rgba(14,165,233,0.25)' : SK.sky100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke={highlight ? SK.sky300 : SK.sky500} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const PlanCard = ({ name, price, priceSuffix, sub, features, cta, main = false }) => (
    <div
        style={{
            background: main
                ? `linear-gradient(155deg, ${SK.navy} 0%, ${SK.navyMid} 60%, ${SK.deepNavy} 100%)`
                : SK.white,
            padding: '40px 32px',
            borderRadius: 20,
            border: main ? '1px solid rgba(125,211,252,0.2)' : '1px solid rgba(14,165,233,0.14)',
            boxShadow: main
                ? '0 20px 56px rgba(8,21,38,0.28), 0 4px 16px rgba(14,165,233,0.14)'
                : '0 2px 16px rgba(8,21,38,0.05)',
            display: 'flex', flexDirection: 'column',
            position: 'relative',
            transform: main ? 'translateY(-8px)' : 'translateY(0)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={e => {
            e.currentTarget.style.transform = main ? 'translateY(-12px)' : 'translateY(-4px)';
            e.currentTarget.style.boxShadow = main
                ? '0 28px 68px rgba(8,21,38,0.34)'
                : '0 12px 36px rgba(8,21,38,0.1)';
        }}
        onMouseLeave={e => {
            e.currentTarget.style.transform = main ? 'translateY(-8px)' : 'translateY(0)';
            e.currentTarget.style.boxShadow = main
                ? '0 20px 56px rgba(8,21,38,0.28), 0 4px 16px rgba(14,165,233,0.14)'
                : '0 2px 16px rgba(8,21,38,0.05)';
        }}
    >
        {main && (
            <div style={{
                position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                background: `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`,
                color: SK.white, fontSize: 10, fontWeight: 700,
                padding: '4px 14px', borderRadius: 100, whiteSpace: 'nowrap',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                boxShadow: '0 4px 14px rgba(99,102,241,0.38)',
            }}>Most Popular</div>
        )}

        <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: main ? 'rgba(125,211,252,0.75)' : SK.textDarkMut, margin: '0 0 10px',
        }}>{name}</p>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
            <span style={{
                fontSize: name === 'Enterprise Volume' ? 34 : 42, fontWeight: 800,
                color: main ? SK.white : SK.deepNavy, letterSpacing: '-0.04em', lineHeight: 1,
            }}>{price}</span>
            {priceSuffix && <span style={{ fontSize: 14, color: main ? 'rgba(125,211,252,0.7)' : SK.textDarkMut, marginLeft: 2 }}>{priceSuffix}</span>}
        </div>

        <p style={{ fontSize: 13.5, color: main ? 'rgba(125,211,252,0.8)' : SK.textDarkMut, lineHeight: 1.6, margin: '0 0 0' }}>{sub}</p>

        <div style={{ height: 1, background: main ? 'rgba(125,211,252,0.15)' : 'rgba(14,165,233,0.1)', margin: '24px 0' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginBottom: 32, flex: 1 }}>
            {features.map(f => (
                <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '5px 0' }}>
                    <CheckMini highlight={main} />
                    <span style={{ fontSize: 13.5, color: main ? 'rgba(219,234,254,0.92)' : SK.textDarkSub }}>{f}</span>
                </div>
            ))}
        </div>

        <button
            style={{
                width: '100%', padding: '13px 20px', borderRadius: 12,
                background: main ? SK.white : SK.navy,
                color: main ? SK.navy : SK.white,
                border: 'none', fontSize: 14, fontWeight: 700, cursor: 'pointer',
                boxShadow: main ? '0 4px 18px rgba(255,255,255,0.15)' : '0 4px 14px rgba(8,21,38,0.2)',
                transition: 'transform 0.13s ease, box-shadow 0.13s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = main ? '0 8px 28px rgba(255,255,255,0.25)' : '0 8px 24px rgba(8,21,38,0.28)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = main ? '0 4px 18px rgba(255,255,255,0.15)' : '0 4px 14px rgba(8,21,38,0.2)'; }}
        >{cta}</button>
    </div>
);

const featureIconStyle = {
    flexShrink: 0, padding: 10,
    background: SK.white, borderRadius: 12,
    border: '1px solid rgba(14,165,233,0.14)',
    boxShadow: '0 2px 8px rgba(8,21,38,0.06)',
    height: 'fit-content',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const iconProps = { size: 22, color: SK.sky500, strokeWidth: 2 };

const features = [
    { icon: <Zap {...iconProps} />, title: '5–10s Latency', desc: 'Optimized voice pipeline for near-instant responses.' },
    { icon: <Shield {...iconProps} />, title: 'GDPR Aware', desc: 'Secure data handling with encryption at rest and in transit.' },
    { icon: <Mic {...iconProps} />, title: 'Whisper STT', desc: 'Powered by industry-leading speech recognition models.' },
    { icon: <Globe {...iconProps} />, title: 'Multilingual', desc: 'Understands and speaks over 50+ languages natively.' },
    { icon: <Code {...iconProps} />, title: 'Easy Embed', desc: 'Works with React, Vue, WordPress, and simple HTML.' },
    { icon: <MessageSquare {...iconProps} />, title: 'Auto Scraping', desc: 'Keep your knowledge base synced with your site automatically.' },
];

export default function PricingPage() {
    return (
        <div style={{ background: SK.white, minHeight: '100vh', fontFamily: 'Roboto, sans-serif' }}>

            {/* Hero */}
            <section style={{
                padding: '120px 24px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden',
                background: `linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 60%, ${SK.white} 100%)`,
            }}>
                <div style={{
                    position: 'absolute', top: -160, left: '50%', transform: 'translateX(-50%)',
                    width: 800, height: 560, borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(14,165,233,0.12) 0%, transparent 68%)',
                    pointerEvents: 'none',
                }} />
                <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <span style={{
                        display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                        textTransform: 'uppercase', color: SK.sky500, background: 'rgba(14,165,233,0.09)',
                        border: '1px solid rgba(14,165,233,0.22)', borderRadius: 100,
                        padding: '5px 14px', marginBottom: 20,
                    }}>Pay as you go</span>
                    <h1 style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: 'clamp(26px, 4.5vw, 44px)', fontWeight: 800,
                        color: SK.deepNavy, letterSpacing: '-0.04em', lineHeight: 1.12,
                        margin: '0 0 24px',
                    }}>
                        Prepaid credits that scale<br />
                        <span style={{ color: SK.sky500 }}>with your traffic.</span>
                    </h1>
                    <p style={{ fontSize: 18, color: SK.textDarkMut, lineHeight: 1.7, maxWidth: 520, margin: '0 auto' }}>
                        Choose a credit pack, launch instantly, and top up whenever you need. No subscriptions, no long-term contracts.
                    </p>
                </div>
            </section>

            {/* Plans Grid */}
            <section style={{ padding: '0 24px 100px' }}>
                <div style={{
                    maxWidth: 1080, margin: '0 auto',
                    display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: 24, alignItems: 'start',
                }}>
                    <PlanCard
                        name="Starter Pack" price="$29" priceSuffix="/ 1,000 interactions"
                        sub="Launch quickly and top up whenever you need."
                        features={['1,000 interaction credits', '1 knowledge base', 'Core voice engine', 'Standard analytics', 'One-tag installation']}
                        cta="Buy credits"
                    />
                    <PlanCard
                        name="Growth Pack" price="$99" priceSuffix="/ 10,000 interactions"
                        sub="Best value for growing teams and campus sites."
                        main={true}
                        features={['10,000 interaction credits', '5 knowledge bases', 'Custom voice options', 'Advanced session logs', 'Priority support', 'White-labeled widget']}
                        cta="Buy credits"
                    />
                    <PlanCard
                        name="Enterprise Volume" price="Custom" priceSuffix="usage"
                        sub="Flexible pricing for high-traffic portals and custom deployments."
                        features={['Custom credit bundles', 'Unlimited documents', 'SLA guarantees', 'Custom deployments', 'Dedicated account manager', 'On-premise options']}
                        cta="Contact Sales"
                    />
                </div>
            </section>

            {/* Included Features */}
            <section style={{
                padding: '100px 24px',
                background: `linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 100%)`,
                borderTop: '1px solid rgba(14,165,233,0.1)',
            }}>
                <div style={{ maxWidth: 1080, margin: '0 auto' }}>
                    <h2 style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: 'clamp(20px, 3.2vw, 32px)', fontWeight: 700,
                        color: SK.deepNavy, letterSpacing: '-0.035em',
                        textAlign: 'center', margin: '0 0 64px',
                    }}>Included in all plans</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 48 }}>
                        {features.map(({ icon, title, desc }) => (
                            <div key={title} style={{ display: 'flex', gap: 16 }}>
                                <div style={featureIconStyle}>{icon}</div>
                                <div>
                                    <h4 style={{ fontSize: 15, fontWeight: 700, color: SK.deepNavy, margin: '0 0 6px', letterSpacing: '-0.01em' }}>{title}</h4>
                                    <p style={{ fontSize: 13.5, color: SK.textDarkMut, lineHeight: 1.6, margin: 0 }}>{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

