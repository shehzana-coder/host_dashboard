// src/components/sections/Security.jsx
import { useRef, useState, useEffect } from 'react';
import { Shield, Lock, Server } from 'lucide-react';
import { C } from '../../styles/tokens';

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
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const items = [
  { icon: <Shield size={18} />, title: 'Encrypted Transport', desc: 'TLS in transit with locked-down API endpoints.' },
  { icon: <Lock size={18} />, title: 'Scoped Keys', desc: 'Keys are scoped to your site, with rotation support.' },
  { icon: <Server size={18} />, title: 'Reliable Infra', desc: 'Designed for institutional uptime and predictable latency.' },
];

export default function Security() {
  const [hovered, setHovered] = useState(null);

  return (
    <section style={{ background: C.surface, padding: '120px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <Reveal>
            <span className="eyebrow">Security</span>
            <h2 className="section-title" style={{ fontFamily: 'var(--font-display)' }}>
              Built for trust, not hype.
            </h2>
            <p className="section-sub" style={{ margin: '16px auto 0' }}>
              Quiet, practical safeguards so teams can deploy voice experiences with confidence.
            </p>
          </Reveal>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {items.map(({ icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <div
                style={{
                  padding: '28px 26px',
                  background: C.white,
                  border: `1px solid ${hovered === i ? C.borderDark : C.border}`,
                  borderRadius: 18,
                  transition: 'all 0.22s ease',
                  transform: hovered === i ? 'translateY(-3px)' : 'translateY(0)',
                  boxShadow: hovered === i ? '0 18px 48px rgba(0,0,0,0.08)' : 'none',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    padding: 12,
                    borderRadius: 13,
                    background: C.surfaceAlt,
                    border: `1px solid ${C.border}`,
                    color: C.grey700,
                    marginBottom: 14,
                  }}
                >
                  {icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, margin: '0 0 8px', letterSpacing: '-0.04em', color: C.textPrimary }}>
                  {title}
                </h3>
                <p style={{ fontSize: 14, color: C.textSecond, lineHeight: 1.72, margin: 0 }}>
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
