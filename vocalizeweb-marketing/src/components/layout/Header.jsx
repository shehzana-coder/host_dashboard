// src/components/layout/Header.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mic, Menu, X } from 'lucide-react';
import { C } from '../../styles/tokens';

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

    // Close mobile menu on route change
    useEffect(() => {
        if (prevPath.current !== location.pathname) {
            setMobileOpen(false);
            prevPath.current = location.pathname;
        }
    }, [location.pathname]);

    // Apple-style translucent on scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (to) => location.pathname === to;

    return (
        <>
            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 90,
                height: 56,
                background: scrolled
                    ? 'rgba(0,0,0,0.82)'
                    : 'rgba(0,0,0,0.96)',
                backdropFilter: 'saturate(180%) blur(20px)',
                WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                borderBottom: `1px solid ${scrolled ? 'rgba(31,41,55,0.95)' : 'transparent'}`,
                transition: 'background 0.3s, border-color 0.3s',
            }}>
                <div style={{
                    maxWidth: 1200, margin: '0 auto', padding: '0 24px',
                    height: '100%', display: 'flex', alignItems: 'center', gap: 0,
                }}>
                    {/* Logo */}
                    <Link to="/" style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        textDecoration: 'none', flexShrink: 0,
                    }}>
                        <div style={{
                            width: 30, height: 30, borderRadius: 9,
                            background: 'rgba(255,255,255,0.08)',
                            border: `1px solid rgba(255,255,255,0.4)`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                        }}>
                            <Mic size={15} color="#ffffff" strokeWidth={2.5} />
                        </div>
                        <span style={{
                            fontSize: 16, fontWeight: 700, color: '#ffffff',
                            letterSpacing: '-0.04em', fontFamily: 'var(--font-display)',
                        }}>
                            VocalizeWeb
                        </span>
                    </Link>

                    {/* Desktop nav — centered */}
                    <nav style={{
                        display: 'flex', alignItems: 'center', gap: 2,
                        flex: 1, justifyContent: 'center',
                    }} aria-label="Main navigation">
                        {NAV.map(({ label, to }) => (
                            <Link key={to} to={to} style={{
                                padding: '6px 14px',
                                fontSize: 14, fontWeight: 500,
                                color: isActive(to) ? '#ffffff' : 'rgba(255,255,255,0.75)',
                                textDecoration: 'none',
                                borderRadius: 8,
                                letterSpacing: '-0.01em',
                                fontFamily: 'var(--font-body)',
                                background: isActive(to) ? 'rgba(255,255,255,0.1)' : 'transparent',
                                transition: 'color 0.14s, background 0.14s',
                            }}
                                onMouseEnter={e => {
                                    if (!isActive(to)) {
                                        e.currentTarget.style.color = '#ffffff';
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                                    }
                                }}
                                onMouseLeave={e => {
                                    if (!isActive(to)) {
                                        e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
                                        e.currentTarget.style.background = 'transparent';
                                    }
                                }}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA cluster */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                        <Link to="/login" style={{
                            fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.75)',
                            textDecoration: 'none', padding: '6px 14px', borderRadius: 8,
                            letterSpacing: '-0.01em',
                            transition: 'color 0.14s, background 0.14s',
                            fontFamily: 'var(--font-body)',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; e.currentTarget.style.background = 'transparent'; }}
                        >
                            Sign in
                        </Link>
                        <Link to="/signup" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            fontSize: 13.5, fontWeight: 600,
                            padding: '8px 18px',
                            background: '#ffffff', color: '#000000',
                            border: `1px solid #ffffff`,
                            borderRadius: 10, textDecoration: 'none',
                            letterSpacing: '-0.01em',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                            transition: 'background 0.14s, transform 0.14s, box-shadow 0.14s',
                            fontFamily: 'var(--font-body)',
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.85)';
                                e.currentTarget.style.transform = 'translateY(-1px)';
                                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = '#ffffff';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
                            }}
                        >
                            Start Free Trial
                        </Link>

                        {/* Hamburger (mobile) */}
                        <button
                            onClick={() => setMobileOpen(v => !v)}
                            style={{
                                display: 'none', // shown via @media in MobileMenu
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 6, borderRadius: 8, color: C.textPrimary,
                                marginLeft: 4,
                            }}
                            aria-label="Toggle menu"
                            className="mobile-hamburger"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Spacer to push page content below fixed header */}
            <div style={{ height: 56 }} />

            {/* Mobile menu overlay */}
            {mobileOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    zIndex: 88,
                    animation: 'fadeIn 0.2s ease',
                }} onClick={() => setMobileOpen(false)} />
            )}
            <div style={{
                position: 'fixed', top: 56, left: 0, right: 0,
                zIndex: 89,
                background: 'rgba(0,0,0,0.96)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderBottom: `1px solid ${C.border}`,
                padding: mobileOpen ? '20px 20px 24px' : '0 20px',
                maxHeight: mobileOpen ? 400 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.3s ease, padding 0.25s ease',
            }}>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {NAV.map(({ label, to }) => (
                        <Link key={to} to={to} onClick={() => setMobileOpen(false)} style={{
                            padding: '11px 14px',
                            fontSize: 16, fontWeight: 500,
                            color: isActive(to) ? '#ffffff' : 'rgba(255,255,255,0.75)',
                            textDecoration: 'none',
                            borderRadius: 10,
                            background: isActive(to) ? 'rgba(255,255,255,0.08)' : 'transparent',
                            letterSpacing: '-0.01em',
                            transition: 'background 0.14s',
                        }}>
                            {label}
                        </Link>
                    ))}
                    <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 10, paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <Link to="/login" style={{
                            padding: '11px 14px', fontSize: 15, fontWeight: 500,
                            color: '#ffffff', textDecoration: 'none', borderRadius: 10,
                            transition: 'background 0.14s',
                        }}>
                            Sign in
                        </Link>
                        <Link to="/signup" style={{
                            padding: '13px 14px', fontSize: 15, fontWeight: 600,
                            color: '#000000', textDecoration: 'none', borderRadius: 10,
                            border: `1px solid #ffffff`,
                            background: '#ffffff', textAlign: 'center',
                        }}>
                            Start Free Trial
                        </Link>
                    </div>
                </nav>
            </div>

            <style>{`
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @media (max-width: 768px) {
          .mobile-hamburger { display: flex !important; }
          nav[aria-label="Main navigation"] { display: none !important; }
        }
      `}</style>
        </>
    );
}

