/**
 * InteractUp API Adapter — Single Source of Truth for Backend Integration
 *
 * Set VITE_API_BASE_URL in .env (e.g. http://localhost:4000 for local `npm run server`).
 * When unconfigured, every method returns an honest `{ connected: false }` state
 * rather than fabricating fake users, blocks, opportunities, or certificates.
 */

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'interactup_auth_token';

export const isBackendConnected = Boolean(API_BASE);

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAuthToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
}

async function fetchJson(path, options = {}) {
  if (!API_BASE) {
    return {
      connected: false,
      ok: false,
      data: null,
      message: 'This live service is currently unavailable. Please check back soon or visit interactup.in.',
    };
  }
  try {
    const token = getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };
    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        connected: true,
        ok: false,
        status: res.status,
        data,
        message: data?.error || `Server returned status ${res.status}.`,
      };
    }
    return { connected: true, ok: true, data };
  } catch (err) {
    return {
      connected: true,
      ok: false,
      data: null,
      message: err?.message || 'Unable to reach this service right now. Please try again later.',
    };
  }
}

// Auth
export const registerMember = (payload) =>
  fetchJson('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
export const loginMember = (payload) =>
  fetchJson('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
export const fetchMe = () => fetchJson('/auth/me');

// Public Reads
export async function verifyCertificateById(certificateId) {
  const clean = certificateId.trim();
  if (!clean) return { connected: isBackendConnected, ok: false, message: 'Enter an exact unique Certificate ID.' };
  return fetchJson(`/certificates/verify?id=${encodeURIComponent(clean)}`);
}
export const fetchStreakArenaState = () => fetchJson('/streak-arena/state');
export const fetchArchiveMedia = (category = 'all') => fetchJson(`/archive?category=${encodeURIComponent(category)}`);
export const fetchOpportunities = () => fetchJson('/opportunities');
export const fetchEvents = () => fetchJson('/events');
export const fetchMentors = () => fetchJson('/mentors');
export const fetchResources = () => fetchJson('/resources');
export const fetchAnnouncements = () => fetchJson('/announcements');
export const fetchCommitteeRoster = () => fetchJson('/governance/committee');
export const fetchLiveProjects = () => fetchJson('/projects/live');
export const fetchSkillExchanges = () => fetchJson('/skill-exchange');
export const fetchChapters = () => fetchJson('/chapters');
export const fetchImpactCampaigns = () => fetchJson('/impact/campaigns');
export const fetchAppreciationLeaderboard = () => fetchJson('/leaderboard/appreciation');

// Member / Public Writes
export const submitPartnershipInquiry = (payload) =>
  fetchJson('/partnerships/inquiries', { method: 'POST', body: JSON.stringify(payload) });
export const submitIdeaPitch = (payload) =>
  fetchJson('/startups/ideas', { method: 'POST', body: JSON.stringify(payload) });
export const createSkillExchange = (payload) =>
  fetchJson('/skill-exchange', { method: 'POST', body: JSON.stringify(payload) });
export const sendAppreciation = (payload) =>
  fetchJson('/appreciations', { method: 'POST', body: JSON.stringify(payload) });
export const submitApplication = (kind, payload) =>
  fetchJson(`/applications/${encodeURIComponent(kind)}`, { method: 'POST', body: JSON.stringify(payload) });

// Admin CMS (RBAC: admin)
export const fetchAdminOverview = () => fetchJson('/admin/overview');
export const adminPublish = (resource, payload) =>
  fetchJson(`/admin/${resource}`, { method: 'POST', body: JSON.stringify(payload) });
