
import React from 'react';
import { Check, ArrowRight, Zap, Shield, Mic, Globe } from 'lucide-react';
import { C } from '../styles/tokens';

const PlanCard = ({ name, price, priceSuffix, sub, features, cta, main = false }) => (
    <div style={{
        background: C.white,
        padding: '40px 32px',
        borderRadius: 20,
        border: `1px solid ${main ? C.black : C.border}`,
        boxShadow: main ? '0 12px 32px rgba(0,0,0,0.08)' : '0 1px 3px rgba(0,0,0,0.04)',
        display: 'flex', flexDirection: 'column',
        position: 'relative',
        transition: 'transform 0.2s ease',
    }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
        {main && (
            <div style={{
                position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                background: C.white, color: C.textPrimary, fontSize: 11, fontWeight: 800,
                border: `1px solid ${C.black}`,
                padding: '4px 14px', borderRadius: 999, textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>
                Most Popular
            </div>
        )}
        <div style={{ marginBottom: 32 }}>
            <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 19,
                fontWeight: 600,
                color: C.textPrimary,
                margin: '0 0 8px',
                letterSpacing: '1px'
            }}>{name}</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 12 }}>
                <span style={{ fontSize: 40, fontWeight: 800, color: C.textPrimary, letterSpacing: '0px' }}>{price}</span>
                {priceSuffix && <span style={{ fontSize: 14, color: C.textMuted }}>{priceSuffix}</span>}
            </div>
            <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.6, margin: 0 }}>{sub}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40, flex: 1 }}>
            {features.map(f => (
                <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{
                        width: 18, height: 18, borderRadius: '50%', background: C.surfaceAlt,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2,
                    }}>
                        <Check size={11} color={C.black} strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: 13.5, color: C.textSecond }}>{f}</span>
                </div>
            ))}
        </div>

        <button style={{
            width: '100%', padding: '13px 20px', borderRadius: 12,
            background: main ? C.black : C.white,
            border: `1px solid ${main ? C.black : C.black}`,
            color: main ? C.white : C.textPrimary,
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
            transition: 'all 0.13s ease',
        }}
            onMouseEnter={e => { e.currentTarget.style.background = main ? C.grey700 : C.surfaceAlt; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = main ? C.black : C.white; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
            {cta}
        </button>
    </div>
);

export default function PricingPage() {
    return (
        <div style={{ background: C.white, minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
            {/* Hero */}
            <section style={{ padding: '120px 0 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, rgba(206,206,206,0.18) 1px, transparent 1px)',
                    backgroundSize: '22px 22px', opacity: 0.22, pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: "url('/textures/noise.svg')",
                    backgroundRepeat: 'repeat',
                    backgroundSize: '240px 240px',
                    opacity: 0.08,
                    pointerEvents: 'none',
                    filter: 'invert(1)',
                }} />
                <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <span className="eyebrow" style={{ marginBottom: 18, background: '#14213d', border: '1px solid #14213d', color: 'rgb(206,206,206)' }}>Pay as you go</span>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(25px, 4.5vw, 41px)', fontWeight: 700,
                        color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.15,
                        margin: '0 0 24px',
                    }}>
                        Prepaid credits that scale<br />
                        <span style={{ color: C.textPrimary }}>with your traffic.</span>
                    </h1>
                    <p style={{ fontSize: 18, color: C.textSecond, lineHeight: 1.7, maxWidth: 540, margin: '0 auto' }}>
                        Choose a credit pack, launch instantly, and top up whenever you need. No subscriptions, no long-term contracts.
                    </p>
                </div>
            </section>

            {/* Plans Grid */}
            <section style={{ padding: '0 0 100px' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                    <PlanCard
                        name="Starter Pack"
                        price="$29"
                        priceSuffix="/ 1,000 interactions"
                        sub="Launch quickly and top up whenever you need."
                        features={['1,000 interaction credits', '1 knowledge base', 'Core voice engine', 'Standard analytics', 'One-tag installation']}
                        cta="Buy credits"
                    />
                    <PlanCard
                        name="Growth Pack"
                        price="$99"
                        priceSuffix="/ 10,000 interactions"
                        sub="Best value for growing teams and campus sites."
                        main={true}
                        features={['10,000 interaction credits', '5 knowledge bases', 'Custom voice options', 'Advanced session logs', 'Priority support', 'White-labeled widget']}
                        cta="Buy credits"
                    />
                    <PlanCard
                        name="Enterprise Volume"
                        price="Custom"
                        priceSuffix="usage"
                        sub="Flexible pricing for high-traffic portals and custom deployments."
                        features={['Custom credit bundles', 'Unlimited documents', 'SLA guarantees', 'Custom deployments', 'Dedicated account manager', 'On-premise options']}
                        cta="Contact Sales"
                    />
                </div>
            </section>

            {/* Features Table Placeholder / FAQ */}
            <section style={{ padding: '100px 0', borderTop: `1px solid ${C.border}`, background: C.surface }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: 64 }}>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(19px, 3.2vw, 31px)',
                            fontWeight: 700,
                            letterSpacing: '-0.04em',
                            color: C.textPrimary
                        }}>Included in all plans</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
                        {[
                            { icon: <Zap size={22} color={C.black} />, title: '5-10s Latency', desc: 'Optimized voice pipeline for near-instant responses.' },
                            { icon: <Shield size={22} color={C.black} />, title: 'GDPR Aware', desc: 'Secure data handling with encryption at rest and in transit.' },
                            { icon: <Mic size={22} color={C.black} />, title: 'Whisper STT', desc: 'Powered by industry-leading speech recognition models.' },
                            { icon: <Globe size={22} color={C.black} />, title: 'Multilingual', desc: 'Understands and speaks over 50+ languages natively.' },
                            { icon: <Check size={22} color={C.black} />, title: 'Easy Embed', desc: 'Works with React, Vue, WordPress, and simple HTML.' },
                            { icon: <Check size={22} color={C.black} />, title: 'Auto Scraping', desc: 'Keep your knowledge base synced with your site automatically.' },
                        ].map(f => (
                            <div key={f.title} style={{ display: 'flex', gap: 16 }}>
                                <div style={{ flexShrink: 0, padding: 10, background: C.white, borderRadius: 12, border: `1px solid ${C.border}`, height: 'fit-content' }}>
                                    {f.icon}
                                </div>
                                <div>
                                    <h4 style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 15,
                                        fontWeight: 700,
                                        color: C.textPrimary,
                                        margin: '0 0 6px',
                                        letterSpacing: '1px'
                                    }}>{f.title}</h4>
                                    <p style={{ fontSize: 13.5, color: C.textSecond, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

