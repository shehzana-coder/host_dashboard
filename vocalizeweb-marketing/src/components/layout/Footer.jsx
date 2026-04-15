import { SK } from '../../styles/tokens';
// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { Mic, Twitter, Linkedin, Github, Mail } from 'lucide-react';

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
    { icon: <Twitter size={15} />, href: '#', label: 'Twitter' },
    { icon: <Linkedin size={15} />, href: '#', label: 'LinkedIn' },
    { icon: <Github size={15} />, href: '#', label: 'GitHub' },
    { icon: <Mail size={15} />, href: 'mailto:hello@vocalizeweb.com', label: 'Email' },
];

const socialBase = {
    width: 34, height: 34, borderRadius: 9,
    background: SK.sky50,
    border: '1px solid rgba(14,165,233,0.14)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: SK.textDarkMut, textDecoration: 'none',
    transition: 'background 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s',
};

export default function Footer() {
    return (
        <footer style={{
            background: SK.white,
            color: SK.deepNavy,
            borderTop: '1px solid rgba(14,165,233,0.12)',
            fontFamily: 'Roboto, sans-serif',
        }}>
            <div style={{ maxWidth: 1080, margin: '0 auto', padding: '72px 24px 0' }}>

                {/* Main grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '220px repeat(4, 1fr)',
                    gap: 48,
                    paddingBottom: 56,
                    borderBottom: '1px solid rgba(14,165,233,0.1)',
                }}>
                    {/* Brand column */}
                    <div>
                        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 14 }}>
                            <div style={{
                                width: 32, height: 32, borderRadius: 9,
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 2px 10px rgba(99,102,241,0.28)',
                            }}>
                                <Mic size={15} color={SK.white} strokeWidth={2.5} />
                            </div>
                            <span style={{ fontSize: 16, fontWeight: 700, color: SK.deepNavy, letterSpacing: '-0.04em', fontFamily: 'Roboto, sans-serif' }}>
                                VocalizeWeb
                            </span>
                        </Link>

                        <p style={{ fontSize: 13.5, lineHeight: 1.75, color: SK.textDarkMut, margin: '0 0 22px' }}>
                            AI-powered voice assistant that makes any website accessible to everyone.
                        </p>

                        <div style={{ display: 'flex', gap: 8 }}>
                            {SOCIALS.map(({ icon, href, label }) => (
                                <a
                                    key={label} href={href} aria-label={label}
                                    style={socialBase}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = SK.white;
                                        e.currentTarget.style.color = SK.sky500;
                                        e.currentTarget.style.borderColor = 'rgba(14,165,233,0.3)';
                                        e.currentTarget.style.boxShadow = '0 2px 10px rgba(14,165,233,0.12)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = SK.sky50;
                                        e.currentTarget.style.color = SK.textDarkMut;
                                        e.currentTarget.style.borderColor = 'rgba(14,165,233,0.14)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(LINKS).map(([col, links]) => (
                        <div key={col}>
                            <p style={{
                                fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
                                letterSpacing: '0.1em', color: SK.sky500,
                                margin: '0 0 16px', fontFamily: 'Roboto, sans-serif',
                            }}>{col}</p>
                            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {links.map(({ label, to }) => (
                                    <li key={label}>
                                        <Link
                                            to={to}
                                            style={{ fontSize: 13.5, color: SK.textDarkMut, textDecoration: 'none', letterSpacing: '-0.005em', transition: 'color 0.14s' }}
                                            onMouseEnter={e => e.currentTarget.style.color = SK.deepNavy}
                                            onMouseLeave={e => e.currentTarget.style.color = SK.textDarkMut}
                                        >{label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '20px 0', gap: 16, flexWrap: 'wrap',
                }}>
                    <p style={{ fontSize: 12.5, color: '#8badd4', margin: 0, letterSpacing: '-0.005em' }}>
                        &copy; {new Date().getFullYear()} VocalizeWeb. All rights reserved.
                    </p>
                    <p style={{ fontSize: 12.5, color: '#8badd4', margin: 0 }}>
                        Built with care at Namal University, Pakistan
                    </p>
                </div>
            </div>
        </footer>
    );
}

