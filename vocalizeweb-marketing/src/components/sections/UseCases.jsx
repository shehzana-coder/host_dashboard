// src/components/sections/UseCases.jsx
import { useRef, useState, useEffect } from 'react';
import { GraduationCap, Building2, Heart, Landmark, CheckCircle, FileText, ChevronRight } from 'lucide-react';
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
            transform: vis ? 'translateY(0)' : 'translateY(28px)',
            transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
        }}>
            {children}
        </div>
    );
};

const useCases = {
    universities: {
        icon: <GraduationCap size={16} />, label: 'Universities',
        headline: 'Transform campus experience.',
        items: [
            { title: 'Admissions Inquiries', desc: 'Handle "When does semester start?" automatically, 24/7.' },
            { title: 'Course Information', desc: 'Students ask about prerequisites, schedules, and professors via voice.' },
            { title: 'Campus Navigation', desc: '"Where is the library?" the assistant answers and navigates.' },
            { title: 'Event Schedules', desc: 'Instantly answer questions about seminars, deadlines, and exam dates.' },
        ],
    },
    enterprises: {
        icon: <Building2 size={16} />, label: 'Enterprises',
        headline: 'Reduce support load by 40%.',
        items: [
            { title: 'Product Knowledge', desc: 'Answer complex product questions from your documentation, not generic AI.' },
            { title: 'Onboarding Assistance', desc: 'Guide new employees through HR portals and company policies via voice.' },
            { title: 'Customer Support', desc: '24/7 voice first support that escalates to a human when needed.' },
            { title: 'Internal Wikis', desc: 'Make internal knowledge bases conversationally accessible to all staff.' },
        ],
    },
    healthcare: {
        icon: <Heart size={16} />, label: 'Healthcare',
        headline: 'Accessible to every patient.',
        items: [
            { title: 'Appointment Booking', desc: 'Patients ask about availability and book without navigating menus.' },
            { title: 'Department Finder', desc: '"Where is the radiology department?" spoken, answered, navigated.' },
            { title: 'Service Information', desc: 'Explain procedures, visiting hours, and specialist availability in plain voice.' },
            { title: 'Accessibility First', desc: 'Serves elderly and differently-abled patients who struggle with text.' },
        ],
    },
    government: {
        icon: <Landmark size={16} />, label: 'Government',
        headline: 'Make public services human.',
        items: [
            { title: 'Citizen Services', desc: 'Answer questions about permits, deadlines, and procedures in natural voice.' },
            { title: 'Form Navigation', desc: 'Guide citizens to the exact form they need without getting lost in menus.' },
            { title: 'Multilingual Ready', desc: 'Multilingual support on the 2026 roadmap — serve every citizen equally.' },
            { title: 'Literacy Barrier', desc: 'Serves the 62.8% adult literacy rate challenge in Pakistan and beyond.' },
        ],
    },
};

const FeatureCard = ({ title, desc, hovered, onEnter, onLeave }) => (
    <div
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        style={{
            padding: '16px 18px',
            background: hovered ? SK.white : 'rgba(255,255,255,0.72)',
            border: `1px solid ${hovered ? `rgba(14,165,233,0.28)` : `rgba(14,165,233,0.12)`}`,
            borderRadius: 16,
            transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
            boxShadow: hovered ? `0 8px 28px rgba(14,165,233,0.11)` : `0 2px 8px rgba(14,165,233,0.04)`,
            transition: 'all 0.2s ease',
            cursor: 'default',
            backdropFilter: 'blur(6px)',
        }}
    >
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{
                width: 24, height: 24, borderRadius: '50%',
                background: `rgba(14,165,233,0.10)`,
                border: `1px solid rgba(14,165,233,0.20)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginTop: 1,
            }}>
                <CheckCircle size={12} color={SK.sky500} strokeWidth={2.5} />
            </div>
            <div>
                <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13.5, fontWeight: 700, color: SK.textDark, margin: '0 0 3px' }}>{title}</p>
                <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, color: SK.textDarkMut, margin: 0, lineHeight: 1.6 }}>{desc}</p>
            </div>
        </div>
    </div>
);

const ChatPanel = ({ uc }) => (
    <div style={{
        borderRadius: 24,
        overflow: 'hidden',
        border: `1px solid rgba(14,165,233,0.14)`,
        background: `linear-gradient(160deg, ${SK.sky50} 0%, ${SK.white} 60%, ${SK.sky50} 100%)`,
        position: 'relative',
        height: '100%',
        minHeight: 460,
        display: 'flex',
        flexDirection: 'column',
    }}>
        {/* Panel header */}
        <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '18px 22px',
            borderBottom: `1px solid rgba(14,165,233,0.10)`,
            background: 'rgba(255,255,255,0.60)',
            backdropFilter: 'blur(8px)',
        }}>
            <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: `rgba(14,165,233,0.10)`,
                border: `1px solid rgba(14,165,233,0.18)`,
                color: SK.sky500,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
            }}>
                {uc.icon}
            </div>
            <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 14, fontWeight: 700, color: SK.textDark, margin: 0 }}>
                {uc.label} Assistant
            </p>
            <div style={{
                marginLeft: 'auto',
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: 'Roboto, sans-serif',
                fontSize: 11, fontWeight: 600, color: SK.green,
            }}>
                <div style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: SK.green,
                    boxShadow: `0 0 0 3px rgba(16,185,129,0.20)`,
                }} />
                Live
            </div>
        </div>

        {/* Chat area */}
        <div style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            gap: 10, padding: '20px 22px',
        }}>
            <div style={{
                padding: '11px 15px',
                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                borderRadius: '16px 16px 4px 16px',
                fontFamily: 'Roboto, sans-serif',
                fontSize: 13.5, color: SK.white, lineHeight: 1.55,
                alignSelf: 'flex-end', maxWidth: '82%',
                boxShadow: `0 4px 12px rgba(14,165,233,0.25)`,
            }}>
                {uc.items[0].title}?
            </div>

            <div style={{
                padding: '11px 15px',
                background: SK.white,
                border: `1px solid rgba(14,165,233,0.12)`,
                borderRadius: '16px 16px 16px 4px',
                fontFamily: 'Roboto, sans-serif',
                fontSize: 13.5, color: SK.textDark, lineHeight: 1.55,
                alignSelf: 'flex-start', maxWidth: '88%',
                boxShadow: `0 2px 8px rgba(14,165,233,0.07)`,
            }}>
                {uc.items[0].desc}
            </div>

            <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '4px 11px',
                background: `rgba(14,165,233,0.07)`,
                border: `1px solid rgba(14,165,233,0.14)`,
                borderRadius: 999,
                fontFamily: 'Roboto, sans-serif',
                fontSize: 11, color: SK.sky500, fontWeight: 600,
                alignSelf: 'flex-start',
            }}>
                <FileText size={10} /> Source verified · 94% confidence
            </div>

            <div style={{
                padding: '11px 15px',
                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                borderRadius: '16px 16px 4px 16px',
                fontFamily: 'Roboto, sans-serif',
                fontSize: 13.5, color: SK.white, lineHeight: 1.55,
                alignSelf: 'flex-end', maxWidth: '82%',
                marginTop: 6,
                boxShadow: `0 4px 12px rgba(14,165,233,0.25)`,
            }}>
                {uc.items[1].title}?
            </div>

            <div style={{
                padding: '11px 15px',
                background: SK.white,
                border: `1px solid rgba(14,165,233,0.12)`,
                borderRadius: '16px 16px 16px 4px',
                fontFamily: 'Roboto, sans-serif',
                fontSize: 13.5, color: SK.textDark, lineHeight: 1.55,
                alignSelf: 'flex-start', maxWidth: '88%',
                boxShadow: `0 2px 8px rgba(14,165,233,0.07)`,
            }}>
                {uc.items[1].desc}
            </div>
        </div>

        {/* CTA */}
        <div style={{ padding: '0 22px 22px' }}>
            <button
                style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '10px 18px',
                    background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                    color: SK.white,
                    border: 'none', borderRadius: 11,
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: 13, fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                    boxShadow: `0 4px 14px rgba(14,165,233,0.30)`,
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = `0 6px 20px rgba(14,165,233,0.40)`;
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = `0 4px 14px rgba(14,165,233,0.30)`;
                }}
            >
                View Case Study <ChevronRight size={13} />
            </button>
        </div>
    </div>
);

export default function UseCases() {
    const [activeTab, setActiveTab] = useState('universities');
    const [hoveredCard, setHoveredCard] = useState(null);
    const uc = useCases[activeTab];

    return (
        <>
            <style>{`
                .uc-section { padding: 96px 0; }
                .uc-container { max-width: 1160px; margin: 0 auto; padding: 0 40px; position: relative; z-index: 1; }
                .uc-content-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 40px; align-items: start; }
                .uc-tabs { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; background: rgba(14,165,233,0.05); border: 1px solid rgba(14,165,233,0.12); border-radius: 16px; padding: 6px; width: fit-content; margin: 0 auto 52px; }
                @media (max-width: 960px) {
                    .uc-content-grid { grid-template-columns: 1fr; gap: 28px; }
                    .uc-section { padding: 64px 0; }
                }
                @media (max-width: 560px) {
                    .uc-container { padding: 0 20px; }
                    .uc-tabs { width: 100%; }
                }
            `}</style>

            <section
                className="uc-section"
                style={{
                    background: `linear-gradient(160deg, ${SK.sky50} 0%, ${SK.white} 50%, ${SK.sky50} 100%)`,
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
                    position: 'absolute', top: '-180px', right: '-180px',
                    width: '560px', height: '560px', borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: '-120px', left: '-120px',
                    width: '460px', height: '460px', borderRadius: '50%',
                    background: `radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)`,
                    pointerEvents: 'none',
                }} />

                <div className="uc-container">

                    {/* Header */}
                    <Reveal>
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                           
                            <h2 style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 'clamp(28px, 4vw, 44px)',
                                fontWeight: 800,
                                color: SK.textDark,
                                letterSpacing: '-0.03em',
                                margin: '0 0 12px',
                                lineHeight: 1.14,
                            }}>
                                Transform your experience.
                            </h2>
                            <p style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 16,
                                color: SK.textDarkMut,
                                lineHeight: 1.65,
                                margin: '0 auto',
                                maxWidth: 480,
                            }}>
                                Built for the industries that need it most voice first, knowledge powered.
                            </p>
                        </div>
                    </Reveal>

                    {/* Tabs */}
                    <Reveal delay={0.1}>
                        <div className="uc-tabs">
                            {Object.entries(useCases).map(([key, { icon, label }]) => {
                                const active = activeTab === key;
                                return (
                                    <button
                                        key={key}
                                        onClick={() => setActiveTab(key)}
                                        style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 7,
                                            padding: '10px 22px', borderRadius: 11,
                                            fontFamily: 'Roboto, sans-serif',
                                            fontSize: 13.5, fontWeight: 600,
                                            cursor: 'pointer',
                                            border: 'none', outline: 'none',
                                            whiteSpace: 'nowrap',
                                            transition: 'all 0.22s ease',
                                            background: active ? SK.sky500 : 'transparent',
                                            color: active ? SK.white : SK.textDarkMut,
                                            boxShadow: active ? `0 4px 16px rgba(14,165,233,0.32)` : 'none',
                                        }}
                                        onMouseEnter={e => {
                                            if (!active) {
                                                e.currentTarget.style.background = `rgba(14,165,233,0.08)`;
                                                e.currentTarget.style.color = SK.sky500;
                                            }
                                        }}
                                        onMouseLeave={e => {
                                            if (!active) {
                                                e.currentTarget.style.background = 'transparent';
                                                e.currentTarget.style.color = SK.textDarkMut;
                                            }
                                        }}
                                    >
                                        {icon} {label}
                                    </button>
                                );
                            })}
                        </div>
                    </Reveal>

                    {/* Content grid */}
                    <Reveal key={activeTab}>
                        <div className="uc-content-grid">

                            {/* Left: feature cards */}
                            <div>
                                <h3 style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 'clamp(18px, 2.5vw, 26px)',
                                    fontWeight: 800,
                                    color: SK.textDark,
                                    letterSpacing: '-0.03em',
                                    margin: '0 0 20px',
                                    lineHeight: 1.2,
                                }}>
                                    {uc.headline}
                                </h3>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {uc.items.map(({ title, desc }, i) => (
                                        <FeatureCard
                                            key={title}
                                            title={title}
                                            desc={desc}
                                            hovered={hoveredCard === i}
                                            onEnter={() => setHoveredCard(i)}
                                            onLeave={() => setHoveredCard(null)}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Right: chat panel */}
                            <ChatPanel uc={uc} />

                        </div>
                    </Reveal>

                </div>
            </section>
        </>
    );
}


