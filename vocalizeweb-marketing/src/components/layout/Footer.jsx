// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { Mic, Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { C } from '../../styles/tokens';

const LINKS = {
    Product: [
        { label: 'Features', to: '/features' },
        { label: 'Demo', to: '/demo' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Changelog', to: '#' },
        { label: 'Roadmap', to: '#' },
    ],
    Company: [
        { label: 'About', to: '/about' },
        { label: 'Contact', to: '/contact' },
        { label: 'Blog', to: '#' },
        { label: 'Careers', to: '#' },
    ],
    Developers: [
        { label: 'Documentation', to: '#' },
        { label: 'API Reference', to: '#' },
        { label: 'Status', to: '#' },
        { label: 'GitHub', to: '#' },
    ],
    Legal: [
        { label: 'Privacy Policy', to: '#' },
        { label: 'Terms of Service', to: '#' },
        { label: 'Security', to: '#' },
    ],
};

const SOCIALS = [
    { icon: <Twitter size={16} />, href: '#', label: 'Twitter' },
    { icon: <Linkedin size={16} />, href: '#', label: 'LinkedIn' },
    { icon: <Github size={16} />, href: '#', label: 'GitHub' },
    { icon: <Mail size={16} />, href: 'mailto:hello@vocalizeweb.com', label: 'Email' },
];

export default function Footer() {
    return (
        <footer style={{
            background: C.white,
            color: C.textPrimary,
            borderTop: `1px solid ${C.border}`,
            fontFamily: 'var(--font-body)',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px 0' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '240px repeat(4, 1fr)',
                    gap: 48,
                    paddingBottom: 64,
                    borderBottom: `1px solid ${C.border}`,
                }}>
                    <div>
                        <Link to="/" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            textDecoration: 'none', marginBottom: 16,
                        }}>
                            <div style={{
                                width: 32, height: 32, borderRadius: 9,
                                background: C.surfaceAlt,
                                border: `1px solid ${C.border}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Mic size={15} color={C.black} strokeWidth={2.5} />
                            </div>
                            <span style={{
                                fontSize: 16, fontWeight: 700, color: C.black,
                                letterSpacing: '-0.04em', fontFamily: 'var(--font-display)',
                            }}>VocalizeWeb</span>
                        </Link>
                        <p style={{
                            fontSize: 13.5, lineHeight: 1.75, color: C.textSecond,
                            margin: '0 0 24px',
                        }}>
                            AI-powered voice assistant that makes any website accessible to everyone.
                        </p>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {SOCIALS.map(({ icon, href, label }) => (
                                <a key={label} href={href} aria-label={label} style={{
                                    width: 34, height: 34, borderRadius: 9,
                                    background: C.surfaceAlt,
                                    border: `1px solid ${C.border}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: C.grey700,
                                    textDecoration: 'none',
                                    transition: 'background 0.15s, color 0.15s, border-color 0.15s',
                                }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = C.white;
                                        e.currentTarget.style.color = C.black;
                                        e.currentTarget.style.borderColor = C.borderDark;
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = C.surfaceAlt;
                                        e.currentTarget.style.color = C.grey700;
                                        e.currentTarget.style.borderColor = C.border;
                                    }}
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {Object.entries(LINKS).map(([col, links]) => (
                        <div key={col}>
                            <p style={{
                                fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
                                letterSpacing: '0.1em', color: C.grey700,
                                margin: '0 0 16px', fontFamily: 'var(--font-display)',
                            }}>
                                {col}
                            </p>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {links.map(({ label, to }) => (
                                    <li key={label}>
                                        <Link to={to} style={{
                                            fontSize: 13.5, color: C.textSecond,
                                            textDecoration: 'none',
                                            transition: 'color 0.14s',
                                            letterSpacing: '-0.005em',
                                        }}
                                            onMouseEnter={e => e.currentTarget.style.color = C.black}
                                            onMouseLeave={e => e.currentTarget.style.color = C.textSecond}
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '22px 0',
                    gap: 16, flexWrap: 'wrap',
                }}>
                    <p style={{ fontSize: 12.5, color: C.textMuted, margin: 0, letterSpacing: '-0.005em' }}>
                        &copy; {new Date().getFullYear()} VocalizeWeb. All rights reserved.
                    </p>
                    <p style={{ fontSize: 12.5, color: C.textMuted, margin: 0 }}>
                        Built with care at Namal University, Pakistan
                    </p>
                </div>
            </div>
        </footer>
    );
}

