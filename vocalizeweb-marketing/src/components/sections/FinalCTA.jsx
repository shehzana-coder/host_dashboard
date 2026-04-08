// src/components/sections/FinalCTA.jsx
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

export default function FinalCTA() {
    return (
        <section style={{
            background: 'rgb(206,206,206)',
            padding: '120px 0',
            position: 'relative',
            overflow: 'hidden',
        }}>

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                <Reveal>
                    <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            fontSize: 11.5, fontWeight: 700, letterSpacing: '0.08em',
                            textTransform: 'uppercase', color: '#14213d',
                            background: 'rgba(20,33,61,0.08)',
                            border: '1px solid rgba(80, 80, 80, 0.6)',
                            borderRadius: 999, padding: '4px 14px', marginBottom: 28,
                        }}>
                            Get Started Today
                        </span>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(25px, 4.5vw, 43px)',
                            fontWeight: 700, letterSpacing: '-0.04em',
                            color: '#14213d', lineHeight: 1.1, margin: '0 0 20px',
                        }}>
                            Ready to transform<br />your website?
                        </h2>
                        <p style={{ fontSize: 17, color: '#14213d', lineHeight: 1.78, margin: '0 0 44px' }}>
                            Join universities and enterprises making their websites accessible to everyone. Setup takes 5 minutes. No credit card required.
                        </p>

                        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 36 }}>
                            <Link to="/signup" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '15px 28px', background: '#14213d', color: 'rgb(206,206,206)',
                                border: '1px solid #14213d',
                                borderRadius: 13, fontSize: 15.5, fontWeight: 600,
                                cursor: 'pointer', textDecoration: 'none', fontFamily: 'var(--font-body)',
                                boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                                transition: 'all 0.16s ease', letterSpacing: '-0.01em',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#1f2c55'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = '#14213d'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)'; }}
                            >
                                Start Free Trial - No Credit Card <ArrowRight size={16} />
                            </Link>
                            <Link to="/demo" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '14px 24px',
                                background: 'transparent', color: '#14213d',
                                border: '1px solid rgba(87, 87, 87, 0.6)',
                                borderRadius: 13, fontSize: 15, fontWeight: 500,
                                cursor: 'pointer', textDecoration: 'none', fontFamily: 'var(--font-body)',
                                transition: 'all 0.16s ease', letterSpacing: '-0.01em',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(20,33,61,0.08)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                Schedule a Demo
                            </Link>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 28, flexWrap: 'wrap' }}>
                            {['Setup in 5 minutes', 'No technical knowledge needed', '14-day free trial', 'Cancel anytime'].map(t => (
                                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#14213d' }}>
                                    <CheckCircle size={13} color="#14213d" />
                                    {t}
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

