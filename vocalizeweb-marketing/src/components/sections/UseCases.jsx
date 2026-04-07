// src/components/sections/UseCases.jsx
import { useRef, useState, useEffect } from 'react';
import { GraduationCap, Building2, Heart, Landmark, CheckCircle, FileText, ChevronRight } from 'lucide-react';
import { C } from '../../styles/tokens';
import abstractDarkBackground from '../../assets/images/background4.png';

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

const useCases = {
    universities: {
        icon: <GraduationCap size={16} />, label: 'Universities',
        headline: 'Transform campus experience.',
        items: [
            { title: 'Admissions Inquiries', desc: 'Handle "When does semester start?" automatically, 24/7.' },
            { title: 'Course Information', desc: 'Students ask about prerequisites, schedules, and professors via voice.' },
            { title: 'Campus Navigation', desc: '"Where is the library?" — the assistant answers and navigates.' },
            { title: 'Event Schedules', desc: 'Instantly answer questions about seminars, deadlines, and exam dates.' },
        ],
    },
    enterprises: {
        icon: <Building2 size={16} />, label: 'Enterprises',
        headline: 'Reduce support load by 40%.',
        items: [
            { title: 'Product Knowledge', desc: 'Answer complex product questions from your documentation, not generic AI.' },
            { title: 'Onboarding Assistance', desc: 'Guide new employees through HR portals and company policies via voice.' },
            { title: 'Customer Support', desc: '24/7 voice-first support that escalates to a human when needed.' },
            { title: 'Internal Wikis', desc: 'Make internal knowledge bases conversationally accessible to all staff.' },
        ],
    },
    healthcare: {
        icon: <Heart size={16} />, label: 'Healthcare',
        headline: 'Accessible to every patient.',
        items: [
            { title: 'Appointment Booking', desc: 'Patients ask about availability and book without navigating menus.' },
            { title: 'Department Finder', desc: '"Where is the radiology department?" — spoken, answered, navigated.' },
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

export default function UseCases() {
    const [activeTab, setActiveTab] = useState('universities');
    const uc = useCases[activeTab];

    return (
        <section style={{
            backgroundColor: '#000000',
            backgroundImage: `url(${abstractDarkBackground})`,
            backgroundSize: '100% 100%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            padding: '120px 0',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ background: '#000000', border: '1px solid #000000', color: 'rgb(206,206,206)' }}>Use Cases</span>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-display)' }}>Built for universities and enterprises.</h2>
                    </Reveal>
                </div>

                {/* Tab row */}
                <Reveal delay={0.1}>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 52, flexWrap: 'wrap' }}>
                        {Object.entries(useCases).map(([key, { icon, label }]) => {
                            const active = activeTab === key;
                            return (
                                <button key={key} onClick={() => setActiveTab(key)} style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 8,
                                    padding: '10px 20px',
                                    background: active ? C.surfaceAlt : C.surface,
                                    color: active ? C.black : C.textSecond,
                                    border: `1px solid ${active ? C.black : C.border}`,
                                    borderRadius: 12, fontSize: 13.5, fontWeight: 600,
                                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                                    boxShadow: active ? '0 4px 16px rgba(0,0,0,0.08)' : 'none',
                                    transition: 'all 0.18s ease',
                                }}>
                                    {icon} {label}
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                {/* Tab content */}
                <Reveal key={activeTab}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
                        {/* Left */}
                        <div>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(17px, 3vw, 25px)', fontWeight: 700,
                                color: C.textPrimary, letterSpacing: '-0.04em',
                                margin: '0 0 28px', lineHeight: 1.2,
                            }}>
                                {uc.headline}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {uc.items.map(({ title, desc }) => (
                                    <div key={title} style={{
                                        padding: '18px 20px',
                                        background: C.surface, border: `1px solid ${C.border}`,
                                        borderRadius: 14,
                                        transition: 'border-color 0.14s, background 0.14s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderDark; e.currentTarget.style.background = C.white; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.surface; e.currentTarget.style.transform = 'translateY(0)'; }}
                                    >
                                        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                            <CheckCircle size={14} color={C.black} style={{ marginTop: 2, flexShrink: 0 }} />
                                            <div>
                                                <p style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, margin: '0 0 3px' }}>{title}</p>
                                                <p style={{ fontSize: 13.5, color: C.textSecond, margin: 0, lineHeight: 1.6 }}>{desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: image panel + mockup */}
                        <div style={{
                            position: 'relative',
                            borderRadius: 26,
                            overflow: 'hidden',
                            minHeight: 520,
                            border: `1px solid ${C.border}`,
                            backgroundColor: '#000000',
                        }}>
                            <div style={{ position: 'relative', zIndex: 1, padding: 24, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                                <div style={{
                                    background: 'rgba(0,0,0,0.62)',
                                    border: '1px solid rgba(206,206,206,0.14)',
                                    borderRadius: 20,
                                    padding: '28px 24px',
                                    backdropFilter: 'blur(12px)',
                                    WebkitBackdropFilter: 'blur(12px)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 16,
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <div style={{
                                            padding: 10, borderRadius: 12,
                                            background: 'rgba(206,206,206,0.08)',
                                            border: '1px solid rgba(206,206,206,0.14)',
                                            color: C.textPrimary, display: 'flex',
                                        }}>
                                            {uc.icon}
                                        </div>
                                        <p style={{ fontSize: 14, fontWeight: 700, color: C.textPrimary, margin: 0 }}>
                                            {uc.label} Example
                                        </p>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                                        <div style={{
                                            padding: '10px 14px', background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                            borderRadius: '12px 12px 4px 12px', fontSize: 13, color: C.textPrimary,
                                            lineHeight: 1.55, alignSelf: 'flex-end', maxWidth: '85%',
                                        }}>
                                            {uc.items[0].title}?
                                        </div>
                                        <div style={{
                                            padding: '10px 14px',
                                            background: 'rgba(206,206,206,0.08)',
                                            border: '1px solid rgba(206,206,206,0.14)',
                                            borderRadius: '12px 12px 12px 4px', fontSize: 13, color: C.textPrimary,
                                            lineHeight: 1.55, alignSelf: 'flex-start', maxWidth: '90%',
                                        }}>
                                            {uc.items[0].desc}
                                        </div>
                                        <div style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 5,
                                            padding: '3px 10px',
                                            background: 'rgba(206,206,206,0.08)',
                                            border: '1px solid rgba(206,206,206,0.14)',
                                            borderRadius: 999, fontSize: 11, color: 'rgba(206,206,206,0.72)', fontWeight: 600,
                                            alignSelf: 'flex-start',
                                        }}>
                                            <FileText size={10} /> Source verified · 94% confidence
                                        </div>
                                    </div>

                                    <button style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 6,
                                        padding: '9px 16px', background: C.black, color: C.white,
                                        border: `1px solid ${C.black}`, borderRadius: 10,
                                        fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
                                        fontFamily: 'var(--font-body)', alignSelf: 'flex-start',
                                        transition: 'background 0.13s, transform 0.13s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = C.grey700; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = C.black; e.currentTarget.style.transform = 'translateY(0)'; }}
                                    >
                                        View Case Study <ChevronRight size={13} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
