import React, { useState, useEffect, useRef } from 'react';

import {
    Upload, FileText, Trash2, Search, CheckCircle, X, Info,
    Mic, MicOff, Send, MessageSquare, Zap, RefreshCw,
    Database, AlertCircle, Volume2, ChevronDown
} from 'lucide-react';

/* ── Shared tokens ─────────────────────────────────────────────────────────── */
const t = {
    border: '1px solid rgba(125,211,252,0.18)',
    borderBlue: '1px solid rgba(56,189,248,0.25)',
    radius: 12, radiusSm: 8, radiusLg: 14,
    textPrimary: '#ffffff',
    textSecond: '#e0f2fe',
    textMuted: 'rgba(186,230,253,0.65)',
    blue: '#0ea5e9',
    blue50: 'rgba(14,165,233,0.10)',
    blue100: 'rgba(14,165,233,0.08)',
    white: '#0c1a2e',
    surface: '#0e2240',
    green: '#10B981',
    amber: '#F59E0B',
    red: '#EF4444',
};

/* ── Status Badge ──────────────────────────────────────────────────────────── */
const StatusBadge = ({ status }) => {
    const cfg = {
        Active:     { dot: t.green, bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.20)',  label: 'Active'     },
        Indexed:    { dot: '#38bdf8', bg: 'rgba(56,189,248,0.08)', border: 'rgba(56,189,248,0.22)', label: 'Indexed'    },
        Indexing:   { dot: t.amber, bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.20)',  label: 'Indexing…'  },
        Processing: { dot: t.amber, bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.20)',  label: 'Processing' },
        Failed:     { dot: t.red,   bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.20)',   label: 'Failed'     },
    };
    const s = cfg[status] ?? cfg.Active;
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 9px', background: s.bg,
            border: `1px solid ${s.border}`, borderRadius: 999,
            fontSize: 10.5, fontWeight: 700, color: s.dot,
            textTransform: 'uppercase', letterSpacing: '0.06em',
            fontFamily: 'var(--font-body)'
        }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
            {s.label}
        </span>
    );
};

/* ── Loading dots ──────────────────────────────────────────────────────────── */
const Dots = () => (
    <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center' }}>
        {[0, 1, 2].map(i => (
            <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%', background: 'currentColor',
                animation: 'kbDot 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
            }} />
        ))}
        <style>{`@keyframes kbDot{0%,100%{opacity:.25;transform:scale(.75)}50%{opacity:1;transform:scale(1)}}`}</style>
    </span>
);

/* ── AI Test Panel ─────────────────────────────────────────────────────────── */
const AITestPanel = ({ documents }) => {
    const [mode, setMode] = useState('text'); // 'text' | 'voice'
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { role: 'assistant', text: 'Hi! Ask me anything about your uploaded documents. I\'ll answer using only the content you\'ve indexed.' }
    ]);
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState('all');
    const chatRef = useRef(null);
    const recognitionRef = useRef(null);

    const indexedDocs = documents.filter(d => d.indexStatus === 'Indexed');

    useEffect(() => {
        if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }, [messages, loading]);

    /* Simulated RAG response — replace with real API call when backend supports it */
    const simulateResponse = (query, docName) => {
        const responses = [
            `Based on ${docName !== 'all' ? `"${docName}"` : 'your indexed documents'}, I found relevant information about "${query}". The document covers this topic in detail — please ensure the backend RAG endpoint is connected to return real answers from your vector store.`,
            `I searched through ${docName !== 'all' ? `"${docName}"` : 'all indexed documents'} for "${query}". The knowledge base contains matching content. Connect the /api/knowledge/query endpoint to get live answers.`,
            `Regarding "${query}" — this appears in ${docName !== 'all' ? `"${docName}"` : 'your documents'}. Once the RAG pipeline is wired up, I'll return the exact passage with a source citation.`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    };

    const sendMessage = async (text) => {
        const query = (text || input).trim();
        if (!query) return;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: query }]);
        setLoading(true);

        /* ── Replace this block with a real fetch to your RAG endpoint ── */
        await new Promise(r => setTimeout(r, 1400 + Math.random() * 800));
        const docName = selectedDoc === 'all' ? 'all' : documents.find(d => d.id === selectedDoc)?.name || 'all';
        const answer = simulateResponse(query, docName);
        /* ─────────────────────────────────────────────────────────────── */

        setMessages(prev => [...prev, {
            role: 'assistant',
            text: answer,
            source: selectedDoc !== 'all' ? documents.find(d => d.id === selectedDoc)?.name : 'All Documents',
        }]);
        setLoading(false);
    };

    const startVoice = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setMessages(prev => [...prev, { role: 'system', text: 'Voice input is not supported in this browser. Try Chrome.' }]);
            return;
        }
        const rec = new SpeechRecognition();
        rec.lang = 'en-US';
        rec.interimResults = false;
        rec.onstart = () => setListening(true);
        rec.onend = () => setListening(false);
        rec.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            sendMessage(transcript);
        };
        rec.onerror = () => {
            setListening(false);
            setMessages(prev => [...prev, { role: 'system', text: 'Microphone error. Please check permissions.' }]);
        };
        recognitionRef.current = rec;
        rec.start();
    };

    const stopVoice = () => {
        recognitionRef.current?.stop();
        setListening(false);
    };

    return (
        <div className="linear-card" style={{ overflow: 'hidden' }}>
            {/* Panel header */}
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 20px', borderBottom: t.border, background: t.surface,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ padding: 7, borderRadius: 8, background: t.blue50, border: t.borderBlue, color: t.blue, display: 'flex' }}>
                        <MessageSquare size={14} />
                    </div>
                    <div>
                        <span style={{ fontSize: 13, fontWeight: 700, color: t.textPrimary }}>Test AI Assistant</span>
                        <span style={{ fontSize: 11, color: t.textMuted, marginLeft: 8 }}>
                            {indexedDocs.length === 0 ? 'Index a document first to test' : `${indexedDocs.length} doc${indexedDocs.length > 1 ? 's' : ''} available`}
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {/* Document selector */}
                    <div style={{ position: 'relative' }}>
                        <select
                            value={selectedDoc}
                            onChange={e => setSelectedDoc(e.target.value)}
                            style={{
                                background: t.white, border: t.border, borderRadius: t.radiusSm,
                                color: t.textSecond, fontSize: 12, padding: '5px 28px 5px 10px',
                                outline: 'none', cursor: 'pointer', appearance: 'none',
                                fontFamily: 'var(--font-body)',
                            }}
                        >
                            <option value="all">All Documents</option>
                            {indexedDocs.map(d => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                        <ChevronDown size={11} color={t.textMuted} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>

                    {/* Mode toggle */}
                    <div style={{ display: 'flex', background: t.white, border: t.border, borderRadius: t.radiusSm, padding: 2, gap: 2 }}>
                        {[{ id: 'text', icon: <MessageSquare size={12} />, label: 'Text' }, { id: 'voice', icon: <Mic size={12} />, label: 'Voice' }].map(m => (
                            <button key={m.id} onClick={() => setMode(m.id)} style={{
                                display: 'flex', alignItems: 'center', gap: 5,
                                padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer',
                                fontSize: 11, fontWeight: 600,
                                background: mode === m.id ? t.blue : 'transparent',
                                color: mode === m.id ? '#fff' : t.textMuted,
                                transition: 'all 0.14s',
                            }}>
                                {m.icon}{m.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chat messages */}
            <div ref={chatRef} style={{
                height: 280, overflowY: 'auto', padding: '16px 20px',
                display: 'flex', flexDirection: 'column', gap: 12,
                background: 'rgba(8,21,38,0.4)',
            }} className="custom-scrollbar">
                {messages.map((msg, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                        gap: 8, alignItems: 'flex-end',
                    }}>
                        {msg.role !== 'system' && (
                            <div style={{
                                width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                                background: msg.role === 'user' ? 'rgba(125,211,252,0.15)' : `linear-gradient(135deg, ${t.blue} 0%, #38bdf8 100%)`,
                                border: t.border,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                {msg.role === 'user'
                                    ? <MessageSquare size={11} color="#7dd3fc" />
                                    : <Zap size={11} color="#fff" />}
                            </div>
                        )}
                        <div style={{ maxWidth: '78%' }}>
                            <div style={{
                                padding: '9px 13px',
                                background: msg.role === 'user'
                                    ? 'rgba(125,211,252,0.10)'
                                    : msg.role === 'system'
                                    ? 'rgba(245,158,11,0.08)'
                                    : 'rgba(255,255,255,0.06)',
                                border: `1px solid ${msg.role === 'system' ? 'rgba(245,158,11,0.2)' : 'rgba(125,211,252,0.12)'}`,
                                borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
                                fontSize: 13, color: t.textSky || t.textSecond, lineHeight: 1.6,
                            }}>
                                {msg.text}
                            </div>
                            {msg.source && (
                                <div style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                    marginTop: 4, padding: '2px 8px',
                                    background: t.blue50, border: t.borderBlue,
                                    borderRadius: 999, fontSize: 10.5, color: t.blue, fontWeight: 600,
                                }}>
                                    <FileText size={9} /> {msg.source}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                        <div style={{ width: 26, height: 26, borderRadius: '50%', background: `linear-gradient(135deg, ${t.blue} 0%, #38bdf8 100%)`, border: t.border, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Zap size={11} color="#fff" />
                        </div>
                        <div style={{ padding: '9px 13px', background: 'rgba(255,255,255,0.06)', border: t.border, borderRadius: '12px 12px 12px 4px', color: t.textMuted }}>
                            <Dots />
                        </div>
                    </div>
                )}
                {indexedDocs.length === 0 && messages.length <= 1 && (
                    <div style={{ textAlign: 'center', padding: '24px 0', color: t.textMuted, fontSize: 13 }}>
                        <Database size={28} color="rgba(125,211,252,0.2)" style={{ marginBottom: 8, display: 'block', margin: '0 auto 8px' }} />
                        No indexed documents yet. Build an index first.
                    </div>
                )}
            </div>

            {/* Input area */}
            <div style={{ padding: '12px 16px', borderTop: t.border, background: t.surface }}>
                {mode === 'text' ? (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input
                            type="text"
                            placeholder="Ask a question about your documents…"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                            disabled={loading || indexedDocs.length === 0}
                            style={{
                                flex: 1, padding: '9px 13px',
                                background: t.white, border: t.border, borderRadius: t.radiusSm,
                                fontSize: 13, color: t.textPrimary, outline: 'none',
                                fontFamily: 'var(--font-body)',
                                opacity: indexedDocs.length === 0 ? 0.5 : 1,
                            }}
                        />
                        <button
                            onClick={() => sendMessage()}
                            disabled={loading || !input.trim() || indexedDocs.length === 0}
                            style={{
                                padding: '9px 14px', background: t.blue, color: '#fff',
                                border: 'none', borderRadius: t.radiusSm, cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: 5,
                                fontSize: 12, fontWeight: 600,
                                opacity: loading || !input.trim() || indexedDocs.length === 0 ? 0.5 : 1,
                                transition: 'opacity 0.14s',
                            }}
                        >
                            <Send size={13} /> Send
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '8px 0' }}>
                        <button
                            onClick={listening ? stopVoice : startVoice}
                            disabled={indexedDocs.length === 0}
                            style={{
                                width: 56, height: 56, borderRadius: '50%', border: 'none', cursor: 'pointer',
                                background: listening
                                    ? `linear-gradient(135deg, ${t.red} 0%, #f87171 100%)`
                                    : `linear-gradient(135deg, ${t.blue} 0%, #38bdf8 100%)`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: listening ? '0 0 0 8px rgba(239,68,68,0.15), 0 0 20px rgba(239,68,68,0.3)' : '0 0 0 6px rgba(14,165,233,0.12), 0 0 16px rgba(14,165,233,0.25)',
                                transition: 'all 0.2s',
                                opacity: indexedDocs.length === 0 ? 0.4 : 1,
                            }}
                        >
                            {listening ? <MicOff size={22} color="#fff" /> : <Mic size={22} color="#fff" />}
                        </button>
                        <span style={{ fontSize: 12, color: listening ? t.red : t.textMuted, fontWeight: 600 }}>
                            {listening ? '● Listening… click to stop' : indexedDocs.length === 0 ? 'Index a document first' : 'Click to speak'}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

/* ── Indexing Portal ───────────────────────────────────────────────────────── */
const IndexingPortal = ({ documents, onIndexStatusChange }) => {
    const [indexingId, setIndexingId] = useState(null);

    const buildIndex = async (doc) => {
        if (doc.indexStatus === 'Indexing') return;
        setIndexingId(doc.id);
        onIndexStatusChange(doc.id, 'Indexing');

        /* ── Replace with real POST /api/knowledge/:id/index when ready ── */
        await new Promise(r => setTimeout(r, 2200 + Math.random() * 1000));
        const success = Math.random() > 0.1; // 90% success rate in simulation
        /* ─────────────────────────────────────────────────────────────── */

        onIndexStatusChange(doc.id, success ? 'Indexed' : 'Failed');
        setIndexingId(null);
    };

    const rebuildAll = async () => {
        for (const doc of documents) {
            if (doc.indexStatus !== 'Indexing') {
                await buildIndex(doc);
            }
        }
    };

    const indexed = documents.filter(d => d.indexStatus === 'Indexed').length;
    const total = documents.length;

    return (
        <div className="linear-card" style={{ overflow: 'hidden' }}>
            {/* Header */}
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 20px', borderBottom: t.border, background: t.surface,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ padding: 7, borderRadius: 8, background: t.blue50, border: t.borderBlue, color: t.blue, display: 'flex' }}>
                        <Database size={14} />
                    </div>
                    <div>
                        <span style={{ fontSize: 13, fontWeight: 700, color: t.textPrimary }}>Indexing Portal</span>
                        <span style={{ fontSize: 11, color: t.textMuted, marginLeft: 8 }}>
                            {indexed}/{total} indexed
                        </span>
                    </div>
                </div>

                {total > 0 && (
                    <button
                        onClick={rebuildAll}
                        disabled={indexingId !== null}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 5,
                            padding: '5px 12px', background: t.blue50, border: t.borderBlue,
                            borderRadius: t.radiusSm, fontSize: 11, fontWeight: 600,
                            color: t.blue, cursor: 'pointer',
                            opacity: indexingId !== null ? 0.5 : 1,
                            transition: 'opacity 0.14s',
                        }}
                    >
                        <RefreshCw size={11} /> Rebuild All
                    </button>
                )}
            </div>

            {/* Progress bar */}
            {total > 0 && (
                <div style={{ padding: '10px 20px 0', background: t.surface }}>
                    <div style={{ height: 4, background: 'rgba(125,211,252,0.1)', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{
                            height: '100%', borderRadius: 999,
                            background: `linear-gradient(90deg, ${t.blue}, #38bdf8)`,
                            width: `${total > 0 ? (indexed / total) * 100 : 0}%`,
                            transition: 'width 0.5s ease',
                            boxShadow: '0 0 6px rgba(14,165,233,0.4)',
                        }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5, paddingBottom: 10, borderBottom: t.border }}>
                        <span style={{ fontSize: 10.5, color: t.textMuted }}>{indexed} of {total} documents indexed</span>
                        <span style={{ fontSize: 10.5, color: t.blue, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                            {total > 0 ? Math.round((indexed / total) * 100) : 0}%
                        </span>
                    </div>
                </div>
            )}

            {/* Document rows */}
            <div style={{ maxHeight: 280, overflowY: 'auto' }} className="custom-scrollbar">
                {documents.length === 0 ? (
                    <div style={{ padding: '32px 20px', textAlign: 'center', color: t.textMuted, fontSize: 13 }}>
                        <Database size={24} color="rgba(125,211,252,0.2)" style={{ display: 'block', margin: '0 auto 8px' }} />
                        No documents uploaded yet.
                    </div>
                ) : (
                    documents.map((doc, idx) => {
                        const isIndexing = doc.indexStatus === 'Indexing';
                        const isIndexed = doc.indexStatus === 'Indexed';
                        const isFailed = doc.indexStatus === 'Failed';

                        return (
                            <div key={doc.id} style={{
                                display: 'flex', alignItems: 'center', gap: 12,
                                padding: '12px 20px',
                                borderBottom: idx < documents.length - 1 ? t.border : 'none',
                                transition: 'background 0.12s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                {/* File icon */}
                                <div style={{
                                    padding: 7, borderRadius: 8, flexShrink: 0,
                                    background: isIndexed ? 'rgba(56,189,248,0.08)' : isFailed ? 'rgba(239,68,68,0.08)' : t.blue50,
                                    border: `1px solid ${isIndexed ? 'rgba(56,189,248,0.22)' : isFailed ? 'rgba(239,68,68,0.22)' : 'rgba(56,189,248,0.25)'}`,
                                    color: isIndexed ? '#38bdf8' : isFailed ? t.red : t.blue,
                                    display: 'flex',
                                }}>
                                    <FileText size={13} />
                                </div>

                                {/* Name + type */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontSize: 13, fontWeight: 600, color: t.textPrimary, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {doc.name}
                                    </p>
                                    <p style={{ fontSize: 11, color: t.textMuted, margin: 0, fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                                        {doc.type} · {doc.uploadDate}
                                    </p>
                                </div>

                                {/* Index status badge */}
                                <StatusBadge status={doc.indexStatus || 'Active'} />

                                {/* Build Index button */}
                                <button
                                    onClick={() => buildIndex(doc)}
                                    disabled={isIndexing || indexingId !== null}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 5,
                                        padding: '5px 12px', borderRadius: t.radiusSm, border: 'none',
                                        fontSize: 11, fontWeight: 600, cursor: isIndexing || indexingId !== null ? 'not-allowed' : 'pointer',
                                        background: isIndexed
                                            ? 'rgba(56,189,248,0.08)'
                                            : isFailed
                                            ? 'rgba(239,68,68,0.08)'
                                            : t.blue50,
                                        color: isIndexed ? '#38bdf8' : isFailed ? t.red : t.blue,
                                        border: `1px solid ${isIndexed ? 'rgba(56,189,248,0.22)' : isFailed ? 'rgba(239,68,68,0.22)' : 'rgba(56,189,248,0.25)'}`,
                                        opacity: indexingId !== null && !isIndexing ? 0.4 : 1,
                                        transition: 'opacity 0.14s',
                                        whiteSpace: 'nowrap',
                                        minWidth: 100,
                                        justifyContent: 'center',
                                    }}
                                >
                                    {isIndexing ? (
                                        <><RefreshCw size={11} style={{ animation: 'spin 1s linear infinite' }} /> Indexing…</>
                                    ) : isIndexed ? (
                                        <><CheckCircle size={11} /> Re-index</>
                                    ) : isFailed ? (
                                        <><AlertCircle size={11} /> Retry</>
                                    ) : (
                                        <><Zap size={11} /> Build Index</>
                                    )}
                                </button>
                            </div>
                        );
                    })
                )}
            </div>
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
        </div>
    );
};

/* ── Main Component ────────────────────────────────────────────────────────── */
const KnowledgeBaseManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [notification, setNotification] = useState(null);
    const [notificationType, setNotificationType] = useState('success');
    const [selectedDoc, setSelectedDoc] = useState(null);
    const [tempDescription, setTempDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [documents, setDocuments] = useState([]);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0]);
    };

    const handleUpload = () => {
        if (!selectedFile) { showNotif('Please select a file first.', 'warning'); return; }
        setIsLoading(true);
        // Simulate upload — replace with real API call when backend is connected
        setTimeout(() => {
            const newDoc = {
                id: Date.now(),
                name: selectedFile.name,
                type: selectedFile.name.split('.').pop().toUpperCase(),
                size: `${(selectedFile.size / 1024).toFixed(0)} KB`,
                uploadDate: new Date().toISOString().split('T')[0],
                status: 'Active',
                indexStatus: 'Active',
                description: tempDescription || 'Uploaded to Knowledge Base.',
            };
            setDocuments(prev => [newDoc, ...prev]);
            showNotif('Document uploaded successfully.', 'success');
            setShowUploadModal(false);
            setSelectedFile(null);
            setTempDescription('');
            setIsLoading(false);
        }, 1000);
    };

    const handleDelete = (id) => {
        setDocuments(docs => docs.filter(d => d.id !== id));
        showNotif('Document removed.', 'success');
    };

    const handleIndexStatusChange = (id, status) => {
        setDocuments(prev => prev.map(d => d.id === id ? { ...d, indexStatus: status } : d));
    };

    const showNotif = (message, type = 'success') => {
        setNotification(message);
        setNotificationType(type);
        setTimeout(() => setNotification(null), 3000);
    };

    const filteredDocs = documents.filter(doc =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const notifColors = {
        success: { bg: t.white, icon: <CheckCircle size={15} color={t.green} />, color: t.textPrimary },
        warning: { bg: 'rgba(245,158,11,0.12)', icon: <AlertCircle size={15} color={t.amber} />, color: t.amber },
        error:   { bg: 'rgba(239,68,68,0.10)',  icon: <AlertCircle size={15} color={t.red} />,   color: t.red   },
    };
    const nc = notifColors[notificationType] || notifColors.success;

    return (
        <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* Toast */}
            {notification && (
                <div style={{
                    position: 'fixed', top: 20, right: 20, zIndex: 200,
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 18px', background: nc.bg, border: t.border,
                    borderRadius: t.radius, boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    fontSize: 13, fontWeight: 600, color: nc.color,
                    animation: 'fadeUp 0.3s ease both',
                }}>
                    {nc.icon} {notification}
                </div>
            )}

            {/* Page header */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingTop: 8 }}>
                <div>
                    <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 6px', fontFamily: 'var(--font-display)', color: t.textPrimary, letterSpacing: '-0.03em' }}>
                        Knowledge Base
                    </h1>
                    <p style={{ fontSize: 14, color: t.textSecond, margin: 0, lineHeight: 1.6 }}>
                        Upload documents, build indexes, and test your AI assistant
                    </p>
                </div>
                <button
                    onClick={() => setShowUploadModal(true)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 7,
                        padding: '9px 18px', background: t.blue, color: '#fff',
                        border: 'none', borderRadius: t.radiusSm,
                        fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
                        boxShadow: '0 1px 3px rgba(14,165,233,0.25)',
                        transition: 'background 0.14s, transform 0.14s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                    <Upload size={14} /> Upload Document
                </button>
            </div>

            {/* Search */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px', background: t.white, border: t.border, borderRadius: t.radius }}>
                <Search size={14} color={t.textMuted} style={{ flexShrink: 0 }} />
                <input
                    type="text"
                    placeholder="Search documents…"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13.5, color: t.textPrimary, fontFamily: 'var(--font-body)' }}
                />
            </div>

            {/* Documents table */}
            <div className="linear-card" style={{ overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 24px', borderBottom: t.border, background: t.surface }}>
                    <FileText size={14} color={t.textMuted} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: t.textPrimary }}>Document History</span>
                    <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)', color: t.blue, background: t.blue50, border: t.borderBlue, borderRadius: 999, padding: '2px 9px' }}>
                        {filteredDocs.length} docs
                    </span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: t.border, background: t.surface }}>
                            {['Name', 'Details', 'Date', 'Status', 'Index', ''].map((h, i) => (
                                <th key={i} style={{ padding: '10px 24px', fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: i === 5 ? 'right' : 'left', fontFamily: 'var(--font-body)', whiteSpace: 'nowrap' }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDocs.length === 0 ? (
                            <tr>
                                <td colSpan={6} style={{ padding: '32px 24px', textAlign: 'center', color: t.textMuted, fontSize: 13 }}>
                                    No documents found. Upload your first document to get started.
                                </td>
                            </tr>
                        ) : filteredDocs.map((doc, idx) => (
                            <tr
                                key={doc.id}
                                onClick={() => setSelectedDoc(doc)}
                                style={{ borderBottom: idx < filteredDocs.length - 1 ? t.border : 'none', cursor: 'pointer', transition: 'background 0.12s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.06)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                <td style={{ padding: '13px 24px' }}>
                                    <span style={{ fontSize: 13.5, fontWeight: 500, color: t.textPrimary }}>{doc.name}</span>
                                </td>
                                <td style={{ padding: '13px 24px' }}>
                                    <span style={{ fontSize: 11, fontWeight: 700, color: t.textMuted, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                        {doc.type} · {doc.size}
                                    </span>
                                </td>
                                <td style={{ padding: '13px 24px' }}>
                                    <span style={{ fontSize: 12.5, color: t.textSecond }}>{doc.uploadDate}</span>
                                </td>
                                <td style={{ padding: '13px 24px' }}>
                                    <StatusBadge status={doc.status} />
                                </td>
                                <td style={{ padding: '13px 24px' }}>
                                    <StatusBadge status={doc.indexStatus || 'Active'} />
                                </td>
                                <td style={{ padding: '13px 24px', textAlign: 'right' }}>
                                    <button
                                        onClick={e => { e.stopPropagation(); handleDelete(doc.id); }}
                                        style={{ padding: 7, background: 'none', border: '1px solid transparent', borderRadius: 7, cursor: 'pointer', color: t.textMuted, display: 'inline-flex', alignItems: 'center', transition: 'all 0.12s' }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.07)'; e.currentTarget.style.color = t.red; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.20)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.textMuted; e.currentTarget.style.borderColor = 'transparent'; }}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ── Indexing Portal + AI Test — side by side ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <IndexingPortal documents={filteredDocs} onIndexStatusChange={handleIndexStatusChange} />
                <AITestPanel documents={filteredDocs} />
            </div>

            {/* Document detail modal */}
            {selectedDoc && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, animation: 'fadeUp 0.2s ease both' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={() => setSelectedDoc(null)} />
                    <div style={{ position: 'relative', width: '100%', maxWidth: 520, background: t.white, border: t.border, borderRadius: t.radiusLg, boxShadow: '0 20px 48px rgba(0,0,0,0.2)', overflow: 'hidden', animation: 'fadeUp 0.22s ease both' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: t.border, background: t.surface }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{ padding: 7, borderRadius: 8, background: t.blue50, border: t.borderBlue, color: t.blue, display: 'flex' }}><FileText size={15} /></div>
                                <span style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, fontFamily: 'var(--font-display)' }}>{selectedDoc.name}</span>
                            </div>
                            <button onClick={() => setSelectedDoc(null)} style={{ padding: 6, background: 'none', border: '1px solid transparent', borderRadius: 7, cursor: 'pointer', color: t.textMuted, display: 'flex', transition: 'all 0.12s' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.10)'; e.currentTarget.style.color = '#fff'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.textMuted; }}>
                                <X size={16} />
                            </button>
                        </div>
                        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                {[{ label: 'File Type', value: selectedDoc.type }, { label: 'File Size', value: selectedDoc.size }, { label: 'Upload Date', value: selectedDoc.uploadDate }].map(({ label, value }) => (
                                    <div key={label}>
                                        <p style={{ fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 5px' }}>{label}</p>
                                        <p style={{ fontSize: 13.5, color: t.textPrimary, margin: 0, fontWeight: 500 }}>{value}</p>
                                    </div>
                                ))}
                                <div>
                                    <p style={{ fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 5px' }}>Index Status</p>
                                    <StatusBadge status={selectedDoc.indexStatus || 'Active'} />
                                </div>
                            </div>
                            <div style={{ borderTop: t.border, paddingTop: 18 }}>
                                <p style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px' }}>
                                    <Info size={11} /> Description / Notes
                                </p>
                                <div style={{ padding: '12px 16px', background: t.surface, border: t.border, borderRadius: t.radiusSm, fontSize: 13.5, color: t.textSecond, lineHeight: 1.65 }}>
                                    {selectedDoc.description}
                                </div>
                            </div>
                            <button style={{ width: '100%', padding: '10px 0', background: t.white, border: t.border, borderRadius: t.radiusSm, fontSize: 12.5, fontWeight: 600, color: t.textPrimary, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontFamily: 'var(--font-body)', transition: 'all 0.13s' }}
                                onMouseEnter={e => { e.currentTarget.style.background = t.blue50; e.currentTarget.style.borderColor = 'rgba(56,189,248,0.35)'; e.currentTarget.style.color = t.blue; }}
                                onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.borderColor = 'rgba(125,211,252,0.18)'; e.currentTarget.style.color = t.textPrimary; }}>
                                <Upload size={13} /> Re-Process Document
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Upload modal */}
            {showUploadModal && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, animation: 'fadeUp 0.2s ease both' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={() => setShowUploadModal(false)} />
                    <div style={{ position: 'relative', width: '100%', maxWidth: 480, background: t.white, border: t.border, borderRadius: t.radiusLg, boxShadow: '0 20px 48px rgba(0,0,0,0.2)', padding: 32, animation: 'fadeUp 0.22s ease both' }}>
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: t.textPrimary, margin: '0 0 6px', fontFamily: 'var(--font-display)' }}>Upload Document</h3>
                            <p style={{ fontSize: 13, color: t.textSecond, margin: 0 }}>Add new content to your knowledge base</p>
                        </div>
                        <input type="file" id="fileInput" hidden onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt" />
                        <div
                            onClick={() => document.getElementById('fileInput').click()}
                            onDragOver={e => { e.preventDefault(); setDragActive(true); }}
                            onDragLeave={() => setDragActive(false)}
                            onDrop={e => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files?.[0]) setSelectedFile(e.dataTransfer.files[0]); }}
                            style={{ border: `2px dashed ${dragActive ? t.blue : 'rgba(125,211,252,0.25)'}`, borderRadius: t.radius, padding: '40px 24px', textAlign: 'center', cursor: 'pointer', background: dragActive ? t.blue50 : t.surface, transition: 'all 0.15s' }}
                            onMouseEnter={e => { if (!dragActive) { e.currentTarget.style.borderColor = t.blue; e.currentTarget.style.background = t.blue50; } }}
                            onMouseLeave={e => { if (!dragActive) { e.currentTarget.style.borderColor = 'rgba(125,211,252,0.25)'; e.currentTarget.style.background = t.surface; } }}
                        >
                            <div style={{ width: 52, height: 52, borderRadius: 12, background: t.blue50, border: t.borderBlue, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: t.blue }}>
                                <Upload size={22} />
                            </div>
                            <p style={{ fontSize: 13.5, fontWeight: 600, color: t.textPrimary, margin: '0 0 5px' }}>
                                {selectedFile ? `Selected: ${selectedFile.name}` : 'Click to upload or drag and drop'}
                            </p>
                            <p style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', margin: 0 }}>
                                {selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB` : 'PDF · DOC · DOCX · TXT — max 50 MB'}
                            </p>
                        </div>
                        <div style={{ marginTop: 20 }}>
                            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
                                Description / Notes
                            </label>
                            <textarea
                                placeholder="Add context about this document…"
                                value={tempDescription}
                                onChange={e => setTempDescription(e.target.value)}
                                rows={3}
                                style={{ width: '100%', resize: 'none', padding: '10px 14px', background: t.surface, border: t.border, borderRadius: t.radiusSm, fontSize: 13.5, color: t.textPrimary, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.13s' }}
                                onFocus={e => e.target.style.borderColor = 'rgba(56,189,248,0.5)'}
                                onBlur={e => e.target.style.borderColor = 'rgba(125,211,252,0.18)'}
                            />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
                            <button onClick={() => setShowUploadModal(false)} style={{ padding: '8px 16px', background: 'none', border: t.border, borderRadius: t.radiusSm, fontSize: 12.5, fontWeight: 500, color: t.textSecond, cursor: 'pointer', fontFamily: 'var(--font-body)', transition: 'all 0.13s' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = '#fff'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = t.textSecond; }}>
                                Cancel
                            </button>
                            <button onClick={handleUpload} disabled={isLoading} style={{ padding: '8px 18px', background: isLoading ? t.textMuted : t.blue, color: '#fff', border: 'none', borderRadius: t.radiusSm, fontSize: 12.5, fontWeight: 600, cursor: isLoading ? 'not-allowed' : 'pointer', boxShadow: '0 1px 3px rgba(14,165,233,0.25)', transition: 'all 0.13s' }}
                                onMouseEnter={e => { if (!isLoading) { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                                onMouseLeave={e => { if (!isLoading) { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; } }}>
                                {isLoading ? 'Uploading…' : 'Upload & Save'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </div>
    );
};

export default KnowledgeBaseManagement;
