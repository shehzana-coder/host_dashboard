// src/services/api.js
// Central API client for the VocalizeWeb marketing site.
// All fetch calls go through here so the base URL is managed in one place.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// ── helpers ──────────────────────────────────────────────────────────────────

async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { 'Content-Type': 'application/json', ...options.headers },
        ...options,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        // Throw the server's message if available, otherwise a generic one
        throw new Error(data.message || `Request failed (${res.status})`);
    }

    return data;
}

// ── Auth ──────────────────────────────────────────────────────────────────────

/**
 * Register a new user.
 * @param {{ name: string, email: string, password: string, org?: string, plan?: string }} payload
 * @returns {{ message, token, user }}
 */
export async function registerUser(payload) {
    return request('/api/users/register', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

/**
 * Log in an existing user.
 * @param {{ email: string, password: string }} payload
 * @returns {{ message, token, user }}
 */
export async function loginUser(payload) {
    return request('/api/users/login', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

// ── Contact ───────────────────────────────────────────────────────────────────

/**
 * Submit the contact form.
 * @param {{ name, email, org?, type?, subject?, message }} payload
 * @returns {{ message }}
 */
export async function submitContact(payload) {
    return request('/api/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

/**
 * Book a live demo slot.
 * @param {{ name, email, org?, role?, date, time, notes? }} payload
 * @returns {{ message }}
 */
export async function bookDemo(payload) {
    return request('/api/contact/demo', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}
