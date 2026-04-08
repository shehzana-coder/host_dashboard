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
            backgroundImage: `linear-gradient(rgba(179, 179, 179, 0.92), rgba(179, 179, 179, 0.92)), url(${abstractDarkBackground})`,
            backgroundSize: '100% 100%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            padding: '120px 0',
            color: '#14213d',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ background: '#b9b9b9', border: '1px solid rgb(177, 177, 177)', color: '#14213d' }}>Use Cases</span>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-display)', color: '#14213d' }}>Transform your experience.</h2>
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
                                    background: active ? '#afafaf' : '#afafaf',
                                    color: '#14213d',
                                    border: '1px solid rgb(160, 158, 158)',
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
                                color: '#14213d', letterSpacing: '-0.04em',
                                margin: '0 0 16px', lineHeight: 1.2,
                            }}>
                                {uc.headline}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {uc.items.map(({ title, desc }) => (
                                    <div key={title} style={{
                                        padding: '14px 16px',
                                        background: 'rgb(184, 184, 184)',
                                        border: '1px solid #9e9e9e',
                                        borderRadius: 12,
                                        transition: 'transform 0.14s ease, background 0.14s ease, border-color 0.14s ease',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.background = 'rgb(184, 184, 184)'; e.currentTarget.style.borderColor = '#e2e2e2'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgb(184, 184, 184)'; e.currentTarget.style.borderColor = '#ececec'; }}
                                    >
                                        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                            <CheckCircle size={14} color={'#14213d'} style={{ marginTop: 2, flexShrink: 0 }} />
                                            <div>
                                                <p style={{ fontSize: 14, fontWeight: 700, color: '#14213d', margin: '0 0 2px' }}>{title}</p>
                                                <p style={{ fontSize: 13.5, color: '#14213d', margin: 0, lineHeight: 1.6 }}>{desc}</p>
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
                            border: '1px solid rgb(167, 165, 165)',
                            backgroundColor: 'rgb(184, 184, 184)',
                        }}>
                            <div style={{ position: 'relative', zIndex: 1, padding: 24, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                                <div style={{
                                    background: 'rgba(170, 170, 170, 0.06)',
                                    border: '1px solid rgb(167, 165, 165)',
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
                                            color: '#14213d', display: 'flex',
                                        }}>
                                            {uc.icon}
                                        </div>
                                        <p style={{ fontSize: 14, fontWeight: 700, color: '#14213d', margin: 0 }}>
                                            {uc.label} Example
                                        </p>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                                        <div style={{
                                            padding: '10px 14px', background: '#14213d', border: '1px solid rgb(206,206,206)',
                                            borderRadius: '12px 12px 4px 12px', fontSize: 13, color: 'rgb(206,206,206)',
                                            lineHeight: 1.55, alignSelf: 'flex-end', maxWidth: '85%',
                                        }}>
                                            {uc.items[0].title}?
                                        </div>
                                        <div style={{
                                            padding: '10px 14px',
                                            background: '#14213d',
                                            border: '1px solid rgb(206,206,206)',
                                            borderRadius: '12px 12px 12px 4px', fontSize: 13, color: 'rgb(206,206,206)',
                                            lineHeight: 1.55, alignSelf: 'flex-start', maxWidth: '90%',
                                        }}>
                                            {uc.items[0].desc}
                                        </div>
                                        <div style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 5,
                                            padding: '3px 10px',
                                            background: '#a8a8a8',
                                            border: '1px solid rgb(167, 167, 167)',
                                            borderRadius: 999, fontSize: 11, color: '#14213d', fontWeight: 600,
                                            alignSelf: 'flex-start',
                                        }}>
                                            <FileText size={10} /> Source verified · 94% confidence
                                        </div>
                                    </div>

                                    <button style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 6,
                                        padding: '9px 16px', background: 'rgb(184, 184, 184)', color: '#14213d',
                                        border: '1px solid rgb(146, 146, 146)', borderRadius: 10,
                                        fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
                                        fontFamily: 'var(--font-body)', alignSelf: 'flex-start',
                                        transition: 'background 0.13s, transform 0.13s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgb(184, 184, 184)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'rgb(184, 184, 184)'; e.currentTarget.style.transform = 'translateY(0)'; }}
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
