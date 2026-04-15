import React, { useState, useEffect } from 'react';
import {
    Search, X, ChevronRight, Database, Mic, MessageSquare,
    Download, Clock, AlertTriangle, PhoneCall, CheckCircle,
    Activity, Flag
} from 'lucide-react';

/* ── Shared tokens ───────────────────────────────────────────────────────── */
const t = {
    white: '#0c1a2e',
    surface: '#0e2240',
    border: '1px solid rgba(125,211,252,0.18)',
    borderColor: 'rgba(125,211,252,0.18)',
    blue: '#0ea5e9',
    blue50: 'rgba(14,165,233,0.10)',
    blue200: 'rgba(56,189,248,0.25)',
    blue300: 'rgba(56,189,248,0.40)',
    textPrimary: '#ffffff',
    textSecond: '#e0f2fe',
    textMuted: 'rgba(186,230,253,0.65)',
    radius: 12,
    radiusSm: 8,
};

/* ── Status config ───────────────────────────────────────────────────────── */
const STATUS = {
    success: { dot: '#10B981', text: '#10B981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.22)', label: 'Completed', icon: CheckCircle },
    exception: { dot: '#EF4444', text: '#EF4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.22)', label: 'Exception', icon: AlertTriangle },
    callback: { dot: '#F59E0B', text: '#D97706', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.22)', label: 'Callback', icon: PhoneCall },
};

/* ── Helpers ─────────────────────────────────────────────────────────────── */
const msToDuration = (ms) => {
    const m = Math.floor(ms / 60000);
    const s = ((ms % 60000) / 1000).toFixed(0);
    return `${m}m ${s}s`;
};

const FieldLabel = ({ children }) => (
    <label style={{
        display: 'block', fontSize: 11, fontWeight: 700,
        color: t.textMuted, textTransform: 'uppercase',
        letterSpacing: '0.07em', marginBottom: 8
    }}>
        {children}
    </label>
);

const inputStyle = (focused) => ({
    width: '100%', padding: '10px 13px',
    background: t.surface,
    border: `1px solid ${focused ? t.blue300 : t.borderColor}`,
    borderRadius: t.radiusSm,
    fontSize: 13.5, color: t.textPrimary,
    fontFamily: 'var(--font-body)',
    outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.14s'
});

/* ── VoiceInteractionsPage ───────────────────────────────────────────────── */
const VoiceInteractionsPage = () => {
    const [sessions, setSessions] = useState([]);
    const [filteredSessions, setFilteredSessions] = useState([]);
    const [selectedSession, setSelectedSession] = useState(null);
    const [filters, setFilters] = useState({ search: '', status: 'all' });
    const [currentPage, setCurrentPage] = useState(1);
    const [isReportOpen, setIsReportOpen] = useState(false);
    const [reportContext, setReportContext] = useState(null);

    const itemsPerPage = 8;

    const openReport = (ctx = { type: 'general' }) => {
        setReportContext(ctx);
        setIsReportOpen(true);
    };

    /* Generate mock data */
    useEffect(() => {
        const data = Array.from({ length: 25 }, (_, i) => {
            const start = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000);
            const durMin = Math.floor(Math.random() * 20) + 1;
            const end = new Date(start.getTime() + durMin * 60000);
            const count = Math.floor(Math.random() * 8) + 2;
            const queries = ['How do I reset my password?', 'Show me sales for Q3', 'Call support', 'What is the refund policy?', 'Navigate to settings', 'Export detailed report'];
            const responses = ['To reset your password, go to settings and click "Security".', 'Displaying sales data for Q3 2024...', 'Initiating call to support line...', 'Refunds are processed within 5-7 business days.', 'Redirecting to settings page...', 'Report exported successfully to PDF.'];

            const interactions = Array.from({ length: count }, (_, j) => {
                const r = Math.random();
                const status = r > 0.85 ? 'exception' : r > 0.75 ? 'callback' : 'success';
                return {
                    id: `INT-${1000 + i}-${j}`,
                    timestamp: new Date(start.getTime() + (j * (durMin * 60000 / count))).toISOString(),
                    query: queries[Math.floor(Math.random() * queries.length)],
                    response: responses[Math.floor(Math.random() * responses.length)],
                    duration: (Math.random() * 2 + 0.3).toFixed(2),
                    status,
                    type: Math.random() > 0.3 ? 'voice' : 'text',
                };
            });

            const hasEx = interactions.some(x => x.status === 'exception');
            const hasCb = interactions.some(x => x.status === 'callback');

            return {
                id: `SES-${2000 + i}`,
                userId: `USER-${Math.floor(Math.random() * 500)}`,
                startTime: start.toISOString(),
                endTime: end.toISOString(),
                duration: msToDuration(end - start),
                interactionCount: count,
                status: hasEx ? 'exception' : hasCb ? 'callback' : 'success',
                interactions,
            };
        }).sort((a, b) => new Date(b.startTime) - new Date(a.startTime));

        setSessions(data);
        setFilteredSessions(data);
    }, []);

    /* Filter */
    useEffect(() => {
        const f = sessions.filter(s => {
            const q = filters.search.toLowerCase();
            return (s.id.toLowerCase().includes(q) || s.userId.toLowerCase().includes(q))
                && (filters.status === 'all' || s.status === filters.status);
        });
        setFilteredSessions(f);
        setCurrentPage(1);
    }, [filters, sessions]);

    const paginated = filteredSessions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
    const totalPages = Math.ceil(filteredSessions.length / itemsPerPage);

    return (
        <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* ── Header ────────────────────────────────────────────────── */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingTop: 8 }}>
                <div>
                    <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 6px', fontFamily: 'var(--font-display)', color: t.textPrimary, letterSpacing: '-0.03em' }}>
                        Session Logs
                    </h1>
                    <p style={{ fontSize: 14, color: t.textSecond, margin: 0, lineHeight: 1.6 }}>
                        Detailed history of all voice & text interaction sessions
                    </p>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                    {/* Report Issue — subtle red */}
                    <button
                        onClick={() => openReport()}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 6,
                            padding: '7px 14px',
                            background: 'rgba(239,68,68,0.07)',
                            border: '1px solid rgba(239,68,68,0.22)',
                            borderRadius: t.radiusSm,
                            fontSize: 12, fontWeight: 600, color: '#EF4444',
                            cursor: 'pointer', fontFamily: 'var(--font-body)',
                            transition: 'background 0.13s'
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.12)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.07)'}
                    >
                        <Flag size={13} /> Report Issue
                    </button>

                    {/* Export Logs — ghost */}
                    <button style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '7px 14px',
                        background: t.white, border: t.border,
                        borderRadius: t.radiusSm,
                        fontSize: 12, fontWeight: 500, color: t.textSecond,
                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                        transition: 'background 0.13s, color 0.13s'
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = t.textPrimary; }}
                        onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.color = t.textSecond; }}
                    >
                        <Download size={13} /> Export Logs
                    </button>

                    {/* Monitor Live — blue CTA */}
                    <button style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '7px 16px',
                        background: t.blue, color: '#fff',
                        border: 'none', borderRadius: t.radiusSm,
                        fontSize: 12, fontWeight: 600,
                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                        boxShadow: '0 1px 3px rgba(37,99,235,0.25)',
                        transition: 'background 0.13s, transform 0.13s'
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#1D4ED8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        <Activity size={13} /> Monitor Live
                    </button>
                </div>
            </div>

            {/* ── Filter Bar ──────────────────────────────────────────────── */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '9px 14px',
                background: t.white, border: t.border,
                borderRadius: t.radius,
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
            }}>
                <Search size={14} color={t.textMuted} style={{ flexShrink: 0 }} />
                <input
                    type="text"
                    placeholder="Search Session ID or User ID..."
                    value={filters.search}
                    onChange={e => setFilters({ ...filters, search: e.target.value })}
                    style={{
                        flex: 1, border: 'none', outline: 'none',
                        background: 'transparent',
                        fontSize: 13.5, color: t.textPrimary,
                        fontFamily: 'var(--font-body)'
                    }}
                />
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    {['success', 'callback', 'exception'].map(s => (
                        <FilterChip
                            key={s}
                            label={s === 'success' ? 'Success' : s === 'callback' ? 'Callback' : 'Exception'}
                            active={filters.status === s}
                            status={s}
                            onClick={() => setFilters({ ...filters, status: filters.status === s ? 'all' : s })}
                        />
                    ))}
                </div>
            </div>

            {/* ── Sessions Table ───────────────────────────────────────────── */}
            <div className="linear-card" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: t.surface, borderBottom: t.border }}>
                            {['Started', 'Session ID', 'Duration', 'Interactions', 'Status'].map((h, i) => (
                                <th key={h} style={{
                                    padding: '10px 24px',
                                    fontSize: 10, fontWeight: 700, color: t.textMuted,
                                    textTransform: 'uppercase', letterSpacing: '0.08em',
                                    textAlign: 'left', fontFamily: 'var(--font-body)'
                                }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paginated.map((session, idx) => (
                            <tr
                                key={session.id}
                                onClick={() => setSelectedSession(session)}
                                style={{
                                    borderBottom: idx < paginated.length - 1 ? t.border : 'none',
                                    cursor: 'pointer', transition: 'background 0.12s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.06)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                {/* Date */}
                                <td style={{ padding: '13px 24px' }}>
                                    <div style={{ fontSize: 13, fontWeight: 500, color: t.textPrimary }}>
                                        {new Date(session.startTime).toLocaleDateString()}
                                    </div>
                                    <div style={{ fontSize: 11, color: t.textMuted, marginTop: 1 }}>
                                        {new Date(session.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </td>
                                {/* Session ID */}
                                <td style={{ padding: '13px 24px' }}>
                                    <div style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-mono)', color: t.textSecond }}>
                                        {session.id}
                                    </div>
                                    <div style={{ fontSize: 11, color: t.textMuted, marginTop: 1 }}>{session.userId}</div>
                                </td>
                                {/* Duration */}
                                <td style={{ padding: '13px 24px' }}>
                                    <span style={{ fontSize: 12.5, fontWeight: 600, fontFamily: 'var(--font-mono)', color: t.textSecond }}>
                                        {session.duration}
                                    </span>
                                </td>
                                {/* Count chip — blue accent */}
                                <td style={{ padding: '13px 24px' }}>
                                    <span style={{
                                        fontSize: 12, fontWeight: 700,
                                        fontFamily: 'var(--font-mono)',
                                        color: t.blue, background: t.blue50,
                                        border: `1px solid ${t.blue200}`,
                                        borderRadius: 6, padding: '3px 9px'
                                    }}>
                                        {session.interactionCount}
                                    </span>
                                </td>
                                {/* Status */}
                                <td style={{ padding: '13px 24px' }}>
                                    <StatusBadge status={session.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ── Pagination ───────────────────────────────────────────────── */}
            {filteredSessions.length > itemsPerPage && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
                    <span style={{ fontSize: 12.5, color: t.textSecond }}>
                        Showing {paginated.length} of {filteredSessions.length} sessions
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <PaginationBtn onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                            <ChevronRight size={14} style={{ transform: 'rotate(180deg)' }} />
                        </PaginationBtn>
                        <span style={{
                            fontSize: 12, fontWeight: 700,
                            color: t.blue, background: t.blue50,
                            border: `1px solid ${t.blue200}`,
                            borderRadius: 6, padding: '3px 12px',
                            fontFamily: 'var(--font-mono)'
                        }}>
                            {currentPage} / {totalPages}
                        </span>
                        <PaginationBtn onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                            <ChevronRight size={14} />
                        </PaginationBtn>
                    </div>
                </div>
            )}

            {/* ── Session Detail Modal ─────────────────────────────────────── */}
            {selectedSession && (
                <Modal onClose={() => setSelectedSession(null)} maxWidth={860}>
                    {/* Modal header */}
                    <div style={{
                        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                        padding: '20px 24px', borderBottom: t.border,
                        background: t.surface, flexShrink: 0
                    }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                                <div style={{ padding: 7, borderRadius: t.radiusSm, background: t.blue50, border: `1px solid ${t.blue200}`, color: t.blue, display: 'flex' }}>
                                    <Activity size={14} />
                                </div>
                                <h3 style={{ fontSize: 15, fontWeight: 700, color: t.textPrimary, margin: 0, fontFamily: 'var(--font-display)' }}>
                                    Session Detail
                                </h3>
                                <StatusBadge status={selectedSession.status} />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: t.textSecond }}>
                                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: t.blue }}>{selectedSession.id}</span>
                                <span style={{ color: t.textMuted }}>·</span>
                                <span>{new Date(selectedSession.startTime).toLocaleString()}</span>
                                <span style={{ color: t.textMuted }}>·</span>
                                <span>{selectedSession.duration}</span>
                            </div>
                        </div>
                        <CloseBtn onClick={() => setSelectedSession(null)} />
                    </div>

                    {/* Scrollable interaction log */}
                    <div className="custom-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 0 }}>
                        {selectedSession.interactions.map((it, idx) => {
                            const cfg = STATUS[it.status];
                            const isLast = idx === selectedSession.interactions.length - 1;
                            return (
                                <div key={it.id} style={{ display: 'flex', gap: 14, paddingBottom: isLast ? 0 : 20, position: 'relative' }}>
                                    {/* Timeline stem */}
                                    {!isLast && (
                                        <div style={{
                                            position: 'absolute', left: 10, top: 26,
                                            width: 1, bottom: 0,
                                            background: 'rgba(125,211,252,0.15)'
                                        }} />
                                    )}
                                    {/* Step number dot */}
                                    <div style={{
                                        width: 22, height: 22, borderRadius: '50%',
                                        border: `1.5px solid ${cfg.border}`,
                                        background: cfg.bg,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0, marginTop: 2,
                                        zIndex: 1
                                    }}>
                                        <span style={{ fontSize: 9, fontWeight: 800, color: cfg.text, fontFamily: 'var(--font-mono)' }}>
                                            {idx + 1}
                                        </span>
                                    </div>

                                    {/* Card */}
                                    <div style={{
                                        flex: 1, background: t.white, border: t.border,
                                        borderRadius: t.radiusSm, padding: '14px 16px',
                                        transition: 'border-color 0.12s'
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(125,211,252,0.35)'}
                                        onMouseLeave={e => e.currentTarget.style.borderColor = t.borderColor}
                                    >
                                        {/* Card top row */}
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <div style={{
                                                    padding: 5, borderRadius: 6,
                                                    background: t.blue50, border: `1px solid ${t.blue200}`,
                                                    color: t.blue, display: 'flex'
                                                }}>
                                                    {it.type === 'voice' ? <Mic size={11} /> : <MessageSquare size={11} />}
                                                </div>
                                                <span style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: t.textMuted }}>
                                                    {it.timestamp.split('T')[1].split('.')[0]}
                                                </span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <span style={{ fontSize: 11.5, color: t.textMuted, display: 'flex', alignItems: 'center', gap: 4 }}>
                                                    <Clock size={11} /> {it.duration}s
                                                </span>
                                                {it.status !== 'success' && <StatusBadge status={it.status} small />}
                                            </div>
                                        </div>

                                        {/* Query + Response */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                            <div>
                                                <p style={{ fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', margin: '0 0 4px' }}>User Query</p>
                                                <p style={{ fontSize: 13.5, color: t.textPrimary, margin: 0, lineHeight: 1.55 }}>{it.query}</p>
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', margin: '0 0 4px' }}>Agent Response</p>
                                                <p style={{ fontSize: 13.5, color: t.textSecond, margin: 0, lineHeight: 1.55 }}>{it.response}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* End marker */}
                        <div style={{ display: 'flex', gap: 14, alignItems: 'center', paddingTop: 16 }}>
                            <div style={{
                                width: 22, height: 22, borderRadius: '50%',
                                border: t.border, background: t.surface,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(125,211,252,0.3)' }} />
                            </div>
                            <span style={{ fontSize: 12, color: t.textMuted }}>
                                Session ended at {new Date(selectedSession.endTime).toLocaleTimeString()}
                            </span>
                        </div>
                    </div>

                    {/* Modal footer */}
                    <div style={{
                        display: 'flex', justifyContent: 'flex-end', gap: 10,
                        padding: '14px 24px', borderTop: t.border,
                        background: t.surface, flexShrink: 0
                    }}>
                        <button
                            onClick={() => openReport({ type: 'session', sessionId: selectedSession.id })}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 6,
                                padding: '7px 14px',
                                background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.20)',
                                borderRadius: t.radiusSm, fontSize: 12, fontWeight: 600,
                                color: '#EF4444', cursor: 'pointer', fontFamily: 'var(--font-body)',
                                transition: 'background 0.13s'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.11)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.06)'}
                        >
                            <Flag size={12} /> Report Session
                        </button>
                        <button style={{
                            padding: '7px 16px',
                            background: t.blue, color: '#fff',
                            border: 'none', borderRadius: t.radiusSm,
                            fontSize: 12, fontWeight: 600,
                            cursor: 'pointer', fontFamily: 'var(--font-body)',
                            boxShadow: '0 1px 3px rgba(37,99,235,0.25)',
                            transition: 'background 0.13s'
                        }}
                            onMouseEnter={e => e.currentTarget.style.background = '#1D4ED8'}
                            onMouseLeave={e => e.currentTarget.style.background = t.blue}
                        >
                            Download Transcript
                        </button>
                    </div>
                </Modal>
            )}

            {/* ── Report Modal ─────────────────────────────────────────────── */}
            {isReportOpen && (
                <Modal onClose={() => setIsReportOpen(false)} maxWidth={480}>
                    <div style={{ padding: 28 }}>
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{
                                    padding: 9, borderRadius: t.radiusSm,
                                    background: 'rgba(239,68,68,0.08)',
                                    border: '1px solid rgba(239,68,68,0.22)',
                                    color: '#EF4444', display: 'flex'
                                }}>
                                    <Flag size={16} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: 15, fontWeight: 700, color: t.textPrimary, margin: '0 0 3px', fontFamily: 'var(--font-display)' }}>
                                        Report Issue
                                    </h3>
                                    <p style={{ fontSize: 12.5, color: t.textSecond, margin: 0 }}>Submit a complaint to the admin portal</p>
                                </div>
                            </div>
                            <CloseBtn onClick={() => setIsReportOpen(false)} />
                        </div>

                        <form onSubmit={e => { e.preventDefault(); setIsReportOpen(false); }}
                            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                            {/* Session context chip */}
                            {reportContext?.type === 'session' && (
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 8,
                                    padding: '10px 14px',
                                    background: t.blue50, border: `1px solid ${t.blue200}`,
                                    borderRadius: t.radiusSm,
                                    fontSize: 12.5, color: t.textSecond,
                                    fontFamily: 'var(--font-mono)'
                                }}>
                                    <Database size={13} color={t.blue} />
                                    Reporting Session:{' '}
                                    <span style={{ fontWeight: 700, color: t.blue }}>{reportContext.sessionId}</span>
                                </div>
                            )}

                            <div>
                                <FieldLabel>Issue Type</FieldLabel>
                                <select style={{
                                    width: '100%', padding: '10px 13px',
                                    background: t.surface, border: t.border,
                                    borderRadius: t.radiusSm,
                                    fontSize: 13.5, color: t.textPrimary,
                                    fontFamily: 'var(--font-body)', outline: 'none',
                                    cursor: 'pointer'
                                }}
                                    onFocus={e => e.target.style.borderColor = t.blue300}
                                    onBlur={e => e.target.style.borderColor = t.borderColor}
                                >
                                    {['Incorrect Response', 'System Error', 'Performance Issue', 'Privacy Concern', 'Other'].map(o => (
                                        <option key={o}>{o}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <FieldLabel>Description</FieldLabel>
                                <textarea
                                    placeholder="Describe the issue in detail..."
                                    rows={4}
                                    autoFocus
                                    style={{
                                        ...inputStyle(false),
                                        resize: 'none', lineHeight: 1.65,
                                        border: `1px solid ${t.borderColor}`
                                    }}
                                    onFocus={e => e.target.style.borderColor = t.blue300}
                                    onBlur={e => e.target.style.borderColor = t.borderColor}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 4 }}>
                                <button type="button" onClick={() => setIsReportOpen(false)} style={{
                                    padding: '8px 16px', background: 'none',
                                    border: t.border, borderRadius: t.radiusSm,
                                    fontSize: 12.5, fontWeight: 500, color: t.textSecond,
                                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                                    transition: 'background 0.13s, color 0.13s'
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = '#F9FAFB'; e.currentTarget.style.color = t.textPrimary; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.textSecond; }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" style={{
                                    padding: '8px 20px',
                                    background: t.blue, color: '#fff',
                                    border: 'none', borderRadius: t.radiusSm,
                                    fontSize: 12.5, fontWeight: 600,
                                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                                    boxShadow: '0 1px 3px rgba(37,99,235,0.25)',
                                    transition: 'background 0.13s, transform 0.13s'
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = '#1D4ED8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; }}
                                >
                                    Submit Report
                                </button>
                            </div>
                        </form>
                    </div>
                </Modal>
            )}

        </div>
    );
};

/* ── Shared Modal wrapper ────────────────────────────────────────────────── */
const Modal = ({ children, onClose, maxWidth = 560 }) => (
    <div style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24, animation: 'fadeUp 0.2s ease both'
    }}>
        <div
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.40)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
        />
        <div style={{
            position: 'relative', width: '100%', maxWidth,
            background: '#fff', border: '1px solid #E5E7EB',
            borderRadius: 14,
            boxShadow: '0 20px 48px rgba(0,0,0,0.12)',
            maxHeight: '90vh', display: 'flex', flexDirection: 'column',
            overflow: 'hidden',
            animation: 'fadeUp 0.22s ease both'
        }}>
            {children}
        </div>
    </div>
);

/* ── Close button ────────────────────────────────────────────────────────── */
const CloseBtn = ({ onClick }) => (
    <button onClick={onClick} style={{
        padding: 6, background: 'none',
        border: '1px solid transparent',
        borderRadius: 7, cursor: 'pointer',
        color: '#9CA3AF', display: 'flex',
        transition: 'background 0.12s, color 0.12s, border-color 0.12s',
        flexShrink: 0
    }}
        onMouseEnter={e => { e.currentTarget.style.background = '#F3F4F6'; e.currentTarget.style.color = '#111827'; e.currentTarget.style.borderColor = '#E5E7EB'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#9CA3AF'; e.currentTarget.style.borderColor = 'transparent'; }}
    >
        <X size={16} />
    </button>
);

/* ── Pagination button ───────────────────────────────────────────────────── */
const PaginationBtn = ({ onClick, disabled, children }) => (
    <button onClick={onClick} disabled={disabled} style={{
        padding: 7, display: 'flex', alignItems: 'center',
        background: disabled ? 'rgba(125,211,252,0.04)' : t.white,
        border: `1px solid ${t.borderColor}`,
        borderRadius: 7, cursor: disabled ? 'not-allowed' : 'pointer',
        color: disabled ? 'rgba(125,211,252,0.2)' : t.textMuted,
        transition: 'background 0.12s, color 0.12s'
    }}
        onMouseEnter={e => { if (!disabled) { e.currentTarget.style.background = t.blue50; e.currentTarget.style.color = t.blue; } }}
        onMouseLeave={e => { if (!disabled) { e.currentTarget.style.background = t.white; e.currentTarget.style.color = t.textMuted; } }}
    >
        {children}
    </button>
);

/* ── Filter chip ─────────────────────────────────────────────────────────── */
const FilterChip = ({ label, active, status, onClick }) => {
    const cfg = STATUS[status];
    return (
        <button onClick={onClick} style={{
            padding: '4px 11px',
            borderRadius: 999,
            fontSize: 11, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'var(--font-body)',
            border: active ? `1px solid ${cfg.border}` : `1px solid ${t.borderColor}`,
            background: active ? cfg.bg : 'transparent',
            color: active ? cfg.text : t.textMuted,
            transition: 'all 0.14s'
        }}
            onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = t.textSecond; } }}
            onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = t.textMuted; } }}
        >
            {label}
        </button>
    );
};

/* ── Status Badge ────────────────────────────────────────────────────────── */
const StatusBadge = ({ status, small }) => {
    const cfg = STATUS[status] ?? STATUS.success;
    const Icon = cfg.icon;
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: small ? 4 : 5,
            padding: small ? '2px 7px' : '3px 9px',
            background: cfg.bg,
            border: `1px solid ${cfg.border}`,
            borderRadius: 999,
            fontSize: small ? 10 : 10.5, fontWeight: 700,
            color: cfg.text,
            textTransform: 'uppercase', letterSpacing: '0.06em',
            fontFamily: 'var(--font-body)'
        }}>
            <Icon size={small ? 9 : 10} />
            {cfg.label}
        </span>
    );
};

export default VoiceInteractionsPage;