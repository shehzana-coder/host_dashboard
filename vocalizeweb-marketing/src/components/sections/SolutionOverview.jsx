import { useRef, useState, useEffect, cloneElement } from 'react';
import { CheckCircle, Mic, MessageSquare, Brain, Zap, Volume2 } from 'lucide-react';
import fourthImage from '../../assets/images/4thimage.png';
import { LOCKED_LIGHT } from '../../styles/themes';

const LIGHT = LOCKED_LIGHT;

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

const PipelineVisual = () => {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setActive(a => (a + 1) % 5), 1800);
        return () => clearInterval(t);
    }, []);

    const steps = [
        { label: 'Voice Input', icon: <Mic size={15} /> },
        { label: 'Whisper STT', icon: <MessageSquare size={15} /> },
        { label: 'RAG Retrieval', icon: <Brain size={15} /> },
        { label: 'LLM Reasoning', icon: <Zap size={15} /> },
        { label: 'TTS Output', icon: <Volume2 size={15} /> },
    ];

    return (
        <div style={{ background: LIGHT.card, border: `1px solid ${LIGHT.border}`, borderRadius: 20, overflow: 'hidden', boxShadow: LIGHT.shadow }}>
            <div style={{ padding: '14px 20px', borderBottom: `1px solid ${LIGHT.border}`, background: LIGHT.card, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 12.5, fontWeight: 700, color: LIGHT.text, margin: 0, letterSpacing: '-0.01em' }}>STT → RAG → LLM → TTS Pipeline</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: LIGHT.text, animation: 'blink 1.2s ease-in-out infinite' }} />
                    <span style={{ fontSize: 11, color: LIGHT.subtle }}>Processing</span>
                </div>
            </div>
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 7 }}>
                {steps.map(({ label, icon }, i) => {
                    const isActive = active === i;
                    const border = isActive ? LIGHT.borderStrong : LIGHT.border;
                    const chipBg = isActive ? LIGHT.text : LIGHT.chipBg;
                    const chipBorder = isActive ? LIGHT.text : LIGHT.border;
                    const chipColor = isActive ? LIGHT.card : LIGHT.muted;
                    const textColor = isActive ? LIGHT.text : LIGHT.muted;

                    return (
                        <div key={label} style={{
                            padding: '11px 14px', borderRadius: 12,
                            background: LIGHT.card,
                            border: `1px solid ${border}`,
                            display: 'flex', alignItems: 'center', gap: 12,
                            transition: 'all 0.35s ease',
                        }}>
                            <div style={{
                                padding: 8, borderRadius: 9, flexShrink: 0,
                                background: chipBg,
                                border: `1px solid ${chipBorder}`,
                                color: chipColor,
                                display: 'flex', transition: 'all 0.35s ease',
                            }}>{cloneElement(icon, { color: chipColor })}</div>
                            <span style={{ fontSize: 13, fontWeight: isActive ? 700 : 400, color: textColor, transition: 'all 0.35s ease', flex: 1 }}>
                                {label}
                            </span>
                            {isActive && (
                                <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                                    {[0, 1, 2, 3].map(j => (
                                        <div key={j} style={{
                                            width: 3, borderRadius: 2, background: LIGHT.text,
                                            height: 4 + (j % 3) * 5,
                                            animation: `barBounce 0.6s ease-in-out infinite`,
                                            animationDelay: `${j * 0.12}s`,
                                        }} />
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div style={{ padding: '12px 20px', borderTop: `1px solid ${LIGHT.border}`, background: LIGHT.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: LIGHT.muted, fontWeight: 600 }}>End-to-end latency</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: LIGHT.text, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>5–10 seconds</span>
            </div>
            <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}} @keyframes barBounce{0%,100%{transform:scaleY(0.4)}50%{transform:scaleY(1.6)}}`}</style>
        </div>
    );
};

const checkItems = [
    { label: 'Voice-to-Voice', desc: 'Users speak. The assistant responds in natural voice + text.' },
    { label: 'RAG-Powered', desc: 'Answers from your content — not generic AI training data.' },
    { label: 'Smart Navigation', desc: 'Guides users to the exact page and highlights the section.' },
    { label: 'One-Tag Install', desc: 'Paste one script tag. Works on any website or platform.' },
];

export default function SolutionOverview() {
    return (
        <section style={{ background: LIGHT.bg, color: LIGHT.text, padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div className="zigzag-grid reverse">
                    {/* Left: image */}
                    <Reveal>
                        <div style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%',
                            height: '100%',
                        }}>
                            <img
                                src="/images/3rdimage.png"
                                alt="VocalizeWeb Assistant"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: 26,
                                    objectFit: 'contain',
                                    transform: 'translateY(clamp(-180px, -13.5vw, -99px)) scale(1.3)',
                                }}
                            />
                        </div>
                    </Reveal>

                    {/* Right: text + pipeline */}
                    <div>
                        <Reveal>
                            <span className="eyebrow" style={{ background: 'rgb(206,206,206)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}>
                                The Solution
                            </span>
                            <h2 className="section-title" style={{
                                fontFamily: 'var(--font-display)',
                                margin: '0 0 24px',
                                lineHeight: 1.15,
                                color: LIGHT.text,
                            }}>
                                Meet <span style={{ color: LIGHT.text }}>VocalizeWeb.</span><br />
                                The complete voice-to-voice AI.
                            </h2>
                            <p style={{ fontSize: 15.5, color: LIGHT.muted, lineHeight: 1.78, margin: '0 0 28px' }}>
                                Not just voice search. Not just a chatbot. A full STT → RAG → LLM → TTS pipeline that listens to your users, finds the answer in your own content, and speaks it back — in real time.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                {checkItems.map(({ label, desc }) => (
                                    <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                        <div style={{
                                            width: 22, height: 22, borderRadius: '50%',
                                            background: LIGHT.chipBg, border: `1px solid ${LIGHT.border}`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0, marginTop: 1,
                                        }}>
                                            <CheckCircle size={11} color={LIGHT.text} strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <span style={{ fontSize: 14, fontWeight: 700, color: LIGHT.text }}>{label}</span>
                                            <span style={{ fontSize: 14, color: LIGHT.muted }}> — {desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                        <Reveal delay={0.12}>
                            <div style={{ marginTop: 26, width: '100%' }}>
                                <img
                                    src={fourthImage}
                                    alt="Voice Assistant Pipeline"
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        height: 'auto',
                                        objectFit: 'contain',
                                        transform: 'scale(1)',
                                    }}
                                />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
