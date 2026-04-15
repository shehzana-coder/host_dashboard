import { SK } from '../../styles/tokens';
// src/components/layout/Header.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mic, Menu, X } from 'lucide-react';

const NAV = [
    { label: 'Features', to: '/features' },
    { label: 'Demo', to: '/demo' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const prevPath = useRef(location.pathname);

    useEffect(() => {
        if (prevPath.current !== location.pathname) {
            const t = setTimeout(() => setMobileOpen(false), 0);
            prevPath.current = location.pathname;
            return () => clearTimeout(t);
        }
    }, [location.pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (to) => location.pathname === to;

    const navLinkStyle = (to) => ({
        padding: '6px 14px',
        fontSize: 14, fontWeight: 500,
        color: isActive(to) ? SK.sky500 : SK.textDarkSub,
        textDecoration: 'none', borderRadius: 8,
        letterSpacing: '-0.01em',
        background: isActive(to) ? 'rgba(14,165,233,0.09)' : 'transparent',
        transition: 'color 0.14s, background 0.14s',
        fontFamily: 'Roboto, sans-serif',
    });

    return (
        <>
            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 90,
                height: 56,
                background: SK.white,
                borderBottom: '1px solid rgba(14,165,233,0.12)',
                boxShadow: scrolled ? '0 8px 28px rgba(8,21,38,0.1)' : '0 2px 16px rgba(8,21,38,0.04)',
                transition: 'box-shadow 0.3s ease',
            }}>
                <div style={{
                    maxWidth: 1080, margin: '0 auto', padding: '0 24px',
                    height: '100%', display: 'flex', alignItems: 'center',
                }}>
                    {/* Logo */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
                        <div style={{
                            width: 30, height: 30, borderRadius: 9,
                            background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 2px 10px rgba(99,102,241,0.3)',
                        }}>
                            <Mic size={15} color={SK.white} strokeWidth={2.5} />
                        </div>
                        <span style={{
                            fontSize: 16, fontWeight: 700, color: SK.deepNavy,
                            letterSpacing: '-0.04em', fontFamily: 'Roboto, sans-serif',
                        }}>VocalizeWeb</span>
                    </Link>

                    {/* Desktop nav */}
                    <nav style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, justifyContent: 'center' }} aria-label="Main navigation">
                        {NAV.map(({ label, to }) => (
                            <Link
                                key={to} to={to}
                                style={navLinkStyle(to)}
                                onMouseEnter={e => { if (!isActive(to)) { e.currentTarget.style.color = SK.sky500; e.currentTarget.style.background = 'rgba(14,165,233,0.09)'; } }}
                                onMouseLeave={e => { if (!isActive(to)) { e.currentTarget.style.color = SK.textDarkSub; e.currentTarget.style.background = 'transparent'; } }}
                            >{label}</Link>
                        ))}
                    </nav>

                    {/* CTA cluster */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                        <Link
                            to="/login"
                            style={{ fontSize: 14, fontWeight: 500, color: SK.textDarkSub, textDecoration: 'none', padding: '6px 14px', borderRadius: 8, letterSpacing: '-0.01em', transition: 'color 0.14s, background 0.14s', fontFamily: 'Roboto, sans-serif' }}
                            onMouseEnter={e => { e.currentTarget.style.color = SK.sky500; e.currentTarget.style.background = 'rgba(14,165,233,0.09)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = SK.textDarkSub; e.currentTarget.style.background = 'transparent'; }}
                        >Sign in</Link>

                        <Link
                            to="/signup"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                fontSize: 13.5, fontWeight: 600, padding: '8px 18px',
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                color: SK.white, border: 'none', borderRadius: 10,
                                textDecoration: 'none', letterSpacing: '-0.01em',
                                boxShadow: '0 2px 12px rgba(99,102,241,0.3)',
                                transition: 'transform 0.14s ease, box-shadow 0.14s ease',
                                fontFamily: 'Roboto, sans-serif',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(99,102,241,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(99,102,241,0.3)'; }}
                        >Start Free Trial</Link>

                        {/* Hamburger (mobile) */}
                        <button
                            onClick={() => setMobileOpen(v => !v)}
                            className="mobile-hamburger"
                            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 8, color: SK.textDarkSub, marginLeft: 4 }}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Spacer */}
            <div style={{ height: 56 }} />

            {/* Mobile overlay */}
            {mobileOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(8,21,38,0.2)', zIndex: 88,
                    animation: 'fadeIn 0.2s ease',
                }} onClick={() => setMobileOpen(false)} />
            )}

            {/* Mobile drawer */}
            <div style={{
                position: 'fixed', top: 56, left: 0, right: 0, zIndex: 89,
                background: SK.white,
                borderBottom: '1px solid rgba(14,165,233,0.12)',
                padding: mobileOpen ? '20px 20px 24px' : '0 20px',
                maxHeight: mobileOpen ? 400 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.3s ease, padding 0.25s ease',
            }}>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {NAV.map(({ label, to }) => (
                        <Link
                            key={to} to={to}
                            onClick={() => setMobileOpen(false)}
                            style={{
                                padding: '11px 14px', fontSize: 16, fontWeight: 500,
                                color: isActive(to) ? SK.sky500 : SK.textDarkSub,
                                textDecoration: 'none', borderRadius: 10,
                                background: isActive(to) ? 'rgba(14,165,233,0.09)' : 'transparent',
                                letterSpacing: '-0.01em', transition: 'background 0.14s',
                            }}
                        >{label}</Link>
                    ))}
                    <div style={{ borderTop: '1px solid rgba(14,165,233,0.1)', marginTop: 10, paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <Link to="/login" style={{ padding: '11px 14px', fontSize: 15, fontWeight: 500, color: SK.textDarkSub, textDecoration: 'none', borderRadius: 10, transition: 'background 0.14s' }}>
                            Sign in
                        </Link>
                        <Link to="/signup" style={{
                            padding: '13px 14px', fontSize: 15, fontWeight: 600,
                            color: SK.white, textDecoration: 'none', borderRadius: 10, textAlign: 'center',
                            background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                            boxShadow: '0 2px 12px rgba(99,102,241,0.3)',
                        }}>
                            Start Free Trial
                        </Link>
                    </div>
                </nav>
            </div>

            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @media (max-width: 768px) {
                    .mobile-hamburger { display: flex !important; }
                    nav[aria-label="Main navigation"] { display: none !important; }
                }
            `}</style>
        </>
    );
}


