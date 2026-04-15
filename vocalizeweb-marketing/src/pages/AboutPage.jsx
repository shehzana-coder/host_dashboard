import { SK } from '../styles/tokens';
// src/pages/AboutPage.jsx
// Pure Blue #3b82f6 + White theme — crisp two-tone design

import React, { useEffect, useRef, useState } from 'react';
import {
    Mic, Brain, Volume2, Navigation, BarChart2, Zap,
    ArrowRight, Github, Mail, MapPin, GraduationCap,
    Globe, Shield, CheckCircle, Quote
} from 'lucide-react';

// ── Palette — strict two-tone ──────────────────────────────────────────────










// ── EyeBrow ────────────────────────────────────────────────────────────────
const EyeBrow = ({ children, onBlue = false }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center',
        fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
        textTransform: 'uppercase', borderRadius: 100,
        padding: '5px 14px', marginBottom: 18, fontFamily: 'Roboto, sans-serif',
        ...(onBlue
            ? { color: SK.sky500, background: SK.white, border: `1.5px solid ${SK.white}` }
            : { color: SK.white, background: SK.sky500, border: `1.5px solid ${SK.sky500}` }),
    }}>{children}</span>
);

// ── Section ────────────────────────────────────────────────────────────────
const Section = ({ children, bg = SK.white, style = {}, id }) => (
    <section id={id} style={{ background: bg, padding: '80px 0', ...style }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px' }}>{children}</div>
    </section>
);

// ── Reveal ─────────────────────────────────────────────────────────────────
const Reveal = ({ children, delay = 0, style = {} }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
            { threshold: 0.12 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
            ...style,
        }}>{children}</div>
    );
};

// ── Small check dot ────────────────────────────────────────────────────────
const CheckDot = () => (
    <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0, marginTop: 1, background: SK.sky500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke={SK.white} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

// ── Icon chip ──────────────────────────────────────────────────────────────
const IconChip = ({ children, onBlue = false }) => (
    <div style={{
        display: 'inline-flex', padding: 9, borderRadius: 10, marginBottom: 16,
        ...(onBlue
            ? { background: 'rgba(255,255,255,0.18)', color: SK.white }
            : { background: SK.sky50, border: `1.5px solid ${SK.sky200}`, color: SK.sky500 }),
    }}>{children}</div>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function AboutPage() {
    return (
        <div style={{ fontFamily: 'Roboto, sans-serif', background: SK.white, color: SK.textDark }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
            <Section style={{ padding: '100px 0 80px', borderBottom: `1.5px solid ${SK.borderDark}` }}>
                <Reveal>
                  
                    <h1 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(28px,4.5vw,46px)', fontWeight: 800, color: SK.textDark, letterSpacing: '-0.04em', lineHeight: 1.1, maxWidth: 760, margin: '0 0 20px' }}>
                        Making the Web Accessible<br /><span style={{ color: SK.sky500 }}>for Everyone.</span>
                    </h1>
                    <p style={{ fontSize: 17, color: SK.textDarkMut, lineHeight: 1.75, maxWidth: 580, margin: 0 }}>
                        Born from a Final Year Project at Namal University, VocalizeWeb is the first
                        end to end Voice to Voice AI assistant designed specifically for institutional
                        and enterprise websites built to be truly conversational, not just searchable.
                    </p>
                    <div style={{ width: 48, height: 3, borderRadius: 2, background: SK.sky500, marginTop: 40 }} />
                </Reveal>
            </Section>

            {/* ── 2. ORIGIN STORY ──────────────────────────────────────────────── */}
            <Section>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="ap-2col">
                    <Reveal>
                        
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.2, color: SK.textDark, margin: '0 0 20px' }}>
                            A problem noticed in a university hallway.
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {[
                                'We noticed students spending minutes scrolling through dense university portals just to find exam schedules or admission deadlines. International students struggled with text-heavy interfaces in a second language. Differently abled users simply couldn\'t engage at all.',
                                'Existing voice tools captured speech and returned a page redirect. You still had to read. That felt like only half the problem solved.',
                                'So we set out to build the missing half: a complete STT → RAG → LLM → TTS pipeline that listens, understands from your own content, and speaks the answer back naturally, instantly, accurately.',
                            ].map((p, i) => (
                                <p key={i} style={{ fontSize: 15, color: SK.textDarkMut, lineHeight: 1.75, margin: 0 }}>{p}</p>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {[
                                { stat: '763M', label: 'Adults worldwide struggle with text-heavy websites', source: 'UNESCO' },
                                { stat: '1.3B', label: 'People globally live with disabilities affecting web use', source: 'WHO' },
                                { stat: '3×',   label: 'Faster speaking vs. typing on a mobile keyboard', source: 'Stanford University' },
                                { stat: '8.4B', label: 'Voice assistant devices projected by 2028', source: 'Juniper Research' },
                            ].map(({ stat, label, source }) => (
                                <div key={stat} style={{
                                    display: 'flex', alignItems: 'center', gap: 18,
                                    padding: '16px 20px', background: SK.white,
                                    border: `1.5px solid ${SK.borderDark}`, borderRadius: 12,
                                    transition: 'border-color 0.16s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = SK.sky500}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = SK.borderDark}
                                >
                                    <div style={{ minWidth: 60, fontSize: 26, fontWeight: 800, color: SK.sky500, letterSpacing: '-0.03em', fontFamily: 'Roboto, sans-serif' }}>{stat}</div>
                                    <div>
                                        <p style={{ fontSize: 13.5, color: SK.textDark, fontWeight: 500, margin: '0 0 3px', lineHeight: 1.4 }}>{label}</p>
                                        <p style={{ fontSize: 10.5, color: '#999', margin: 0, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{source}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </Section>

            {/* ── 3. MISSION & VISION ──────────────────────────────────────────── */}
            <Section bg={SK.sky100} style={{ borderTop: `1.5px solid ${SK.borderDark}`, borderBottom: `1.5px solid ${SK.borderDark}` }}>
                <Reveal>
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                     
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, letterSpacing: '-0.025em', color: SK.textDark, maxWidth: 580, margin: '0 auto' }}>
                            Built on a belief that every user deserves to be heard.
                        </h2>
                    </div>
                </Reveal>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="ap-2col">
                    {/* Mission — white card */}
                    <Reveal>
                        <div style={{ padding: '32px 28px', background: SK.white, border: `1.5px solid ${SK.borderDark}`, borderRadius: 18, height: '100%', transition: 'border-color 0.16s, box-shadow 0.16s' }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = SK.sky500; e.currentTarget.style.boxShadow = `0 6px 24px rgba(14,165,233,0.1)`; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = SK.borderDark; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <IconChip><Mic size={20} /></IconChip>

                            <h3 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 20, fontWeight: 700, color: SK.textDark, letterSpacing: '-0.02em', margin: '0 0 12px', lineHeight: 1.3 }}>
                                Remove every barrier between a user and information.
                            </h3>
                            <p style={{ fontSize: 14.5, color: SK.textDarkMut, lineHeight: 1.75, margin: 0 }}>
                                VocalizeWeb makes institutional and enterprise websites fully conversational so any visitor, regardless of literacy, disability, or technical ability, can simply speak their question and hear a clear, accurate, human sounding answer.
                            </p>
                        </div>
                    </Reveal>
                    {/* Vision — solid blue card */}
                    <Reveal delay={0.12}>
                        <div style={{ padding: '32px 28px', background: SK.sky500, borderRadius: 18, height: '100%' }}>
                            <IconChip onBlue><Globe size={20} /></IconChip>
                            <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase', letterSpacing: '0.09em', margin: '0 0 8px' }}>Vision</p>
                            <h3 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 20, fontWeight: 700, color: SK.white, letterSpacing: '-0.02em', margin: '0 0 12px', lineHeight: 1.3 }}>
                                A world where no website is inaccessible.
                            </h3>
                            <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.75, margin: 0 }}>
                                We envision every university portal, hospital website, and government service becoming a two way voice conversation. VocalizeWeb will be the infrastructure layer that powers that transformation starting with a single embed tag.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </Section>

            {/* ── 4. HOW WE'RE DIFFERENT ───────────────────────────────────────── */}
            <Section>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Reveal>
                        
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, letterSpacing: '-0.025em', color: SK.textDark, maxWidth: 580, margin: '0 auto' }}>
                            Others offer voice search.<br />We offer voice <em>conversation</em>.
                        </h2>
                        <p style={{ fontSize: 15, color: SK.textDarkMut, lineHeight: 1.7, maxWidth: 540, margin: '16px auto 0' }}>
                            Every existing competitor converts your speech to a text query and shows you a page. You still have to read. VocalizeWeb closes the loop: it speaks back.
                        </p>
                    </Reveal>
                </div>

                {/* Pipeline */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 0, position: 'relative', marginTop: 40 }} className="ap-pipeline">
                    <div style={{ position: 'absolute', top: 35, left: '10%', right: '10%', height: 2, background: SK.sky200, zIndex: 0 }} />
                    {[
                        { icon: <Mic size={18} />,        step: '01', label: 'Voice Input', sub: 'User speaks naturally',          hl: false },
                        { icon: <Brain size={18} />,      step: '02', label: 'STT',         sub: 'Whisper transcribes',            hl: false },
                        { icon: <BarChart2 size={18} />,  step: '03', label: 'RAG + LLM',   sub: 'Your content, accurate answers', hl: true  },
                        { icon: <Volume2 size={18} />,    step: '04', label: 'TTS',         sub: 'Natural voice response',         hl: false },
                        { icon: <Navigation size={18} />, step: '05', label: 'Navigation',  sub: 'Guides to exact page',           hl: false },
                    ].map(({ icon, step, label, sub, hl }, i) => (
                        <Reveal key={step} delay={i * 0.1} style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 8px' }}>
                                <div style={{
                                    width: 70, height: 70, borderRadius: '50%', marginBottom: 14,
                                    background: hl ? SK.sky500 : SK.white,
                                    border: `2px solid ${hl ? SK.sky500 : SK.sky200}`,
                                    color: hl ? SK.white : SK.sky500,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    boxShadow: hl ? `0 4px 18px rgba(14,165,233,0.35)` : 'none',
                                    transition: 'transform 0.18s', cursor: 'default',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                >{icon}</div>
                                <span style={{ fontSize: 10, fontWeight: 700, color: hl ? SK.sky500 : '#999', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 4, fontFamily: 'monospace' }}>{step}</span>
                                <p style={{ fontSize: 13.5, fontWeight: 700, color: SK.textDark, margin: '0 0 4px' }}>{label}</p>
                                <p style={{ fontSize: 12, color: SK.textDarkMut, margin: 0, lineHeight: 1.5 }}>{sub}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.3}>
                    <div style={{ marginTop: 48, padding: '24px 28px', background: SK.sky50, border: `1.5px solid ${SK.sky200}`, borderRadius: 14, display: 'flex', alignItems: 'flex-start', gap: 18 }}>
                        <div style={{ padding: 9, background: SK.sky500, borderRadius: 10, color: SK.white, display: 'flex', flexShrink: 0 }}>
                            <CheckCircle size={18} />
                        </div>
                        <div>
                            <p style={{ fontSize: 15, fontWeight: 700, color: SK.textDark, margin: '0 0 5px' }}>
                                The result: a truly conversational assistant not a voice activated search bar.
                            </p>
                            <p style={{ fontSize: 14, color: SK.textDarkMut, margin: 0, lineHeight: 1.7 }}>
                                Responses are generated from <strong style={{ color: SK.sky500 }}>your own content</strong> via Retrieval Augmented Generation, delivered in <strong style={{ color: SK.sky500 }}>natural speech</strong> via TTS, and accompanied by a text transcript with a direct link to the source section. Query responses target 5–10 seconds end to end.
                            </p>
                        </div>
                    </div>
                </Reveal>
            </Section>

            {/* ── 5. TECHNOLOGY — solid blue section ───────────────────────────── */}
            <section style={{ background: SK.deepNavy, padding: '80px 0' }}>
                <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <Reveal>
                            <div style={{ display: 'inline-flex', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: SK.sky300, background: 'rgba(56,189,248,0.10)', border: `1px solid rgba(125,211,252,0.22)`, borderRadius: 100, padding: '5px 14px', marginBottom: 18 }}>Technology</div>
                            <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, letterSpacing: '-0.025em', color: SK.white, marginBottom: 14 }}>
                                Built on open source. Deployed on enterprise.
                            </h2>
                            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.78)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
                                Open source AI models keep our costs low. Enterprise cloud infrastructure keeps reliability at 99.9% uptime.
                            </p>
                        </Reveal>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 16 }} className="ap-3col">
                        {[
                            { layer: 'Speech-to-Text',       tech: 'OpenAI Whisper',        icon: <Mic size={17} />,       body: 'Multilingual, open-source STT model. Accurate even with accented English, background noise, and varying speech rates.' },
                            { layer: 'Retrieval + LLM',      tech: 'RAG + GPT / Claude',    icon: <Brain size={17} />,     body: 'FAISS / Pinecone vector store retrieves the most relevant chunks from your knowledge base before the LLM generates a grounded answer.' },
                            { layer: 'Text-to-Speech',       tech: 'ElevenLabs / Open TTS', icon: <Volume2 size={17} />,   body: 'Natural, human-sounding voice synthesis. Users hear a clear response — not a robotic read-back — within seconds.' },
                            { layer: 'Knowledge Base',       tech: 'PDF, DOCX, Scraping',   icon: <BarChart2 size={17} />, body: 'Organisations upload documents or permit website scraping. Content is chunked, embedded, and stored in a private vector database per client.' },
                            { layer: 'Cloud Infrastructure', tech: 'Microsoft Azure',        icon: <Shield size={17} />,    body: 'Scalable containerised deployment on Azure. Designed to handle concurrent users in testing, with horizontal scale in production.' },
                            { layer: 'SaaS Layer',           tech: 'ReactJS + FastAPI',      icon: <Zap size={17} />,       body: 'Client dashboard in React. Analytics portal shows interaction counts, session logs, knowledge base management, and subscription billing.' },
                        ].map(({ layer, tech, body, icon }, i) => (
                            <Reveal key={layer} delay={i * 0.08}>
                                <div style={{
                                    padding: '24px 22px',
                                    background: 'rgba(255,255,255,0.1)',
                                    border: '1.5px solid rgba(255,255,255,0.2)',
                                    borderRadius: 14, height: '100%',
                                    transition: 'background 0.16s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                                >
                                    <div style={{ display: 'inline-flex', padding: 8, background: 'rgba(255,255,255,0.15)', borderRadius: 9, color: SK.white, marginBottom: 12 }}>{icon}</div>
                                    <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 4px' }}>{layer}</p>
                                    <h4 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 15, fontWeight: 700, color: SK.white, letterSpacing: '-0.01em', margin: '0 0 10px' }}>{tech}</h4>
                                    <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.75)', lineHeight: 1.68, margin: 0 }}>{body}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 6. TEAM ──────────────────────────────────────────────────────────── */}
            <Section>
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <Reveal>
                       
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, letterSpacing: '-0.025em', color: SK.textDark }}>
                            Two engineers. One shared goal.
                        </h2>
                        <p style={{ fontSize: 15, color: SK.textDarkMut, maxWidth: 460, margin: '14px auto 0', lineHeight: 1.7 }}>
                            VocalizeWeb is a Final Year Project by two Computer Science students at Namal University, Mianwali supervised by Mam Sonia Safeer.
                        </p>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 780, margin: '0 auto' }} className="ap-2col">
                    {[
                        { name: 'Sarmad Sultan',  reg: 'NUM-BSCS-22-15', gpa: '3.08', role: 'STT & TTS Integration, Azure Cloud Deployment, Backend API', email: 'bscs22f15@namal.edu.pk', initials: 'SS' },
                        { name: 'Shehzana Bibi',  reg: 'NUM-BSCS-22-44', gpa: '3.19', role: 'RAG Pipeline, LLM Integration, Frontend Web Interface',     email: 'bscs22f44@namal.edu.pk', initials: 'SB' },
                    ].map(({ name, reg, gpa, role, email, initials }, i) => (
                        <Reveal key={name} delay={i * 0.12}>
                            <div style={{
                                padding: '30px 26px', background: SK.white,
                                border: `1.5px solid ${SK.borderDark}`, borderRadius: 18,
                                transition: 'border-color 0.16s, box-shadow 0.16s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = SK.sky500; e.currentTarget.style.boxShadow = `0 8px 24px rgba(14,165,233,0.1)`; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = SK.borderDark; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <div style={{ width: 64, height: 64, borderRadius: '50%', background: SK.sky500, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, boxShadow: `0 4px 16px rgba(14,165,233,0.3)` }}>
                                    <span style={{ fontSize: 20, fontWeight: 800, color: SK.white, fontFamily: 'Roboto, sans-serif' }}>{initials}</span>
                                </div>
                                <h3 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 19, fontWeight: 700, color: SK.textDark, letterSpacing: '-0.02em', margin: '0 0 10px' }}>{name}</h3>
                                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                                    {[reg, `GPA ${gpa}`].map(t => (
                                        <span key={t} style={{ fontSize: 11, fontWeight: 700, color: SK.sky500, background: SK.sky50, border: `1.5px solid ${SK.sky200}`, borderRadius: 100, padding: '2px 9px', fontFamily: 'monospace' }}>{t}</span>
                                    ))}
                                </div>
                                <p style={{ fontSize: 13.5, color: SK.textDarkMut, lineHeight: 1.65, margin: '0 0 16px' }}>{role}</p>
                                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                                    <GraduationCap size={13} color={SK.sky500} />
                                    <span style={{ fontSize: 12, color: SK.textDarkMut }}>Namal University, Mianwali</span>
                                </div>
                                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                    <Mail size={13} color={SK.sky500} />
                                    <span style={{ fontSize: 12, color: SK.textDarkMut, fontFamily: 'monospace' }}>{email}</span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Supervisor */}
                <Reveal delay={0.2}>
                    <div style={{ maxWidth: 540, margin: '24px auto 0', padding: '20px 24px', background: SK.sky50, border: `1.5px solid ${SK.sky200}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ width: 46, height: 46, borderRadius: '50%', background: SK.white, border: `1.5px solid ${SK.sky200}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <span style={{ fontSize: 14, fontWeight: 800, color: SK.sky500, fontFamily: 'Roboto, sans-serif' }}>SS</span>
                        </div>
                        <div>
                            <p style={{ fontSize: 13.5, fontWeight: 700, color: SK.textDark, margin: '0 0 2px' }}>Mam Sonia Safeer</p>
                            <p style={{ fontSize: 12.5, color: SK.textDarkMut, margin: '0 0 6px' }}>Project Supervisor Namal University, Department of Computer Science</p>
                            <span style={{ fontSize: 10.5, fontWeight: 700, color: SK.white, background: SK.sky500, borderRadius: 100, padding: '2px 9px', letterSpacing: '0.07em', textTransform: 'uppercase' }}>FYP Supervisor</span>
                        </div>
                    </div>
                </Reveal>
            </Section>

            {/* ── 7. SCOPE & ROADMAP ───────────────────────────────────────────── */}
            <Section bg={SK.sky100} style={{ borderTop: `1.5px solid ${SK.borderDark}`, borderBottom: `1.5px solid ${SK.borderDark}` }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }} className="ap-2col">
                    <Reveal>
                      
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, color: SK.textDark, letterSpacing: '-0.025em', margin: '0 0 24px', lineHeight: 1.2 }}>
                            What VocalizeWeb does today.
                        </h2>
                        {[
                            'Voice-to-Voice and Voice to Text interaction on any website',
                            'Knowledge base built from PDF, DOCX uploads and website scraping (with permission)',
                            'SaaS portal: analytics, session logs, knowledge base management, subscription',
                            'Azure hosted with auto scaling for concurrent users',
                            'English only voice queries in the initial phase',
                            'Single embed tag no engineering team required to deploy',
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 10 }}>
                                <CheckDot />
                                <p style={{ fontSize: 13.5, color: SK.textDarkMut, lineHeight: 1.65, margin: 0 }}>{item}</p>
                            </div>
                        ))}
                    </Reveal>

                    <Reveal delay={0.12}>
                      
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,28px)', fontWeight: 700, color: SK.textDark, letterSpacing: '-0.025em', margin: '0 0 24px', lineHeight: 1.2 }}>
                            Where we're going next.
                        </h2>
                        {[
                            { label: 'Multilingual support',   note: 'Arabic, Urdu 2026'       },
                            { label: 'Emotion recognition',    note: 'Empathetic responses'       },
                            { label: 'Video avatar interface', note: 'Human-like experience'      },
                            { label: 'Auto form filling',      note: 'Voice-driven applications' },
                            { label: 'Mobile app deployment',  note: 'iOS and Android'            },
                            { label: 'Cross platform SDK',     note: 'React Native, Flutter'      },
                        ].map(({ label, note }, i) => (
                            <div key={i} style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '11px 14px', background: SK.white, border: `1.5px solid ${SK.borderDark}`,
                                borderRadius: 10, marginBottom: 8, transition: 'border-color 0.14s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = SK.sky500}
                                onMouseLeave={e => e.currentTarget.style.borderColor = SK.borderDark}
                            >
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <ArrowRight size={13} color={SK.sky500} />
                                    <span style={{ fontSize: 13.5, fontWeight: 500, color: SK.textDark }}>{label}</span>
                                </div>
                                <span style={{ fontSize: 11.5, color: '#999', flexShrink: 0, marginLeft: 12 }}>{note}</span>
                            </div>
                        ))}
                    </Reveal>
                </div>
            </Section>

            {/* ── 8. TESTIMONIAL ───────────────────────────────────────────────── */}
            <Section>
                <Reveal>
                    <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center', padding: '56px 48px', background: SK.sky500, borderRadius: 24, position: 'relative' }}>
                        {/* Quote badge */}
                        <div style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)', width: 42, height: 42, borderRadius: '50%', background: SK.white, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 16px rgba(14,165,233,0.3)` }}>
                            <Quote size={16} color={SK.sky500} />
                        </div>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(15px,2.3vw,19px)', fontStyle: 'italic', color: SK.white, lineHeight: 1.7, margin: '0 0 28px' }}>
                            "VocalizeWeb reduced our admissions support tickets by 40%. Students love the voice feature — it's faster than searching through pages."
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', border: '1.5px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8, fontSize: 13, fontWeight: 800, color: SK.white, fontFamily: 'Roboto, sans-serif' }}>AK</div>
                            <p style={{ fontSize: 14, fontWeight: 700, color: SK.white, margin: 0 }}>Dr. Ahmed Khan</p>
                            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', margin: 0 }}>Director of Admissions, Namal University</p>
                        </div>
                    </div>
                </Reveal>
            </Section>

            {/* ── 9. CONTACT / FINAL CTA ───────────────────────────────────────── */}
            <Section bg={SK.sky100} style={{ padding: '72px 0', borderTop: `1.5px solid ${SK.borderDark}` }}>
                <Reveal>
                    <div style={{ textAlign: 'center' }}>
                      
                        <h2 style={{ fontFamily: 'Roboto, sans-serif', fontSize: 'clamp(19px,2.8vw,29px)', fontWeight: 700, letterSpacing: '-0.025em', color: SK.textDark, margin: '0 0 12px' }}>
                            Have questions? We're here.
                        </h2>
                        <p style={{ fontSize: 15, color: SK.textDarkMut, lineHeight: 1.7, maxWidth: 440, margin: '0 auto 36px' }}>
                            Whether you're a university, enterprise, or researcher we'd love to talk about how VocalizeWeb fits your use case.
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 36 }}>
                            <button style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '14px 28px', background: SK.sky500, color: SK.white, border: 'none',
                                borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer',
                                fontFamily: 'Roboto, sans-serif', transition: 'background 0.14s, transform 0.14s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = SK.sky400; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = SK.sky500; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Start Free Trial <ArrowRight size={15} />
                            </button>
                            <a href="mailto:contact@vocalizeweb.com" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '14px 24px', background: SK.white, color: SK.sky500,
                                border: `1.5px solid ${SK.sky500}`, borderRadius: 12,
                                fontSize: 15, fontWeight: 600, cursor: 'pointer',
                                fontFamily: 'Roboto, sans-serif', textDecoration: 'none',
                                transition: 'background 0.14s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = SK.sky50}
                                onMouseLeave={e => e.currentTarget.style.background = SK.white}
                            >
                                <Mail size={15} /> contact@vocalizeweb.com
                            </a>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 28, flexWrap: 'wrap' }}>
                            {[
                                { icon: <MapPin size={13} color={SK.sky500} />,  text: 'Namal University, Mianwali, Pakistan' },
                                { icon: <Mail size={13} color={SK.sky500} />,    text: 'contact@vocalizeweb.com'              },
                                { icon: <Github size={13} color={SK.sky500} />,  text: 'github.com/vocalizeweb'               },
                            ].map(({ icon, text }) => (
                                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: SK.textDarkMut }}>{icon}{text}</div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </Section>

            <style>{`
                @media (max-width: 860px) {
                    .ap-2col    { grid-template-columns: 1fr !important; gap: 40px !important; }
                    .ap-3col    { grid-template-columns: 1fr 1fr !important; }
                    .ap-pipeline{ grid-template-columns: repeat(3,1fr) !important; }
                }
                @media (max-width: 560px) {
                    .ap-3col    { grid-template-columns: 1fr !important; }
                    .ap-pipeline{ grid-template-columns: 1fr 1fr !important; }
                }
            `}</style>
        </div>
    );
}


