/**
 * InteractUp API Adapter — Single Source of Truth for Backend Integration
 *
 * Set VITE_API_BASE_URL in .env once the live backend is available.
 * When unconfigured, every method returns an honest `{ connected: false }` state
 * rather than fabricating fake users, blocks, opportunities, or certificates.
 */

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const isBackendConnected = Boolean(API_BASE);

async function fetchJson(path, options = {}) {
  if (!API_BASE) {
    return {
      connected: false,
      ok: false,
      data: null,
      message: 'Live InteractUp backend endpoint (VITE_API_BASE_URL) is not configured in this environment.',
    };
  }
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (!res.ok) {
      return {
        connected: true,
        ok: false,
        status: res.status,
        data: null,
        message: `Server returned status ${res.status}.`,
      };
    }
    const data = await res.json();
    return { connected: true, ok: true, data };
  } catch (err) {
    return {
      connected: true,
      ok: false,
      data: null,
      message: err?.message || 'Unable to reach the InteractUp server.',
    };
  }
}

export async function verifyCertificateById(certificateId) {
  const clean = certificateId.trim();
  if (!clean) {
    return { connected: isBackendConnected, ok: false, message: 'Enter an exact unique Certificate ID.' };
  }
  return fetchJson(`/certificates/verify?id=${encodeURIComponent(clean)}`);
}

export async function fetchStreakArenaState() {
  return fetchJson('/streak-arena/state');
}

export async function fetchArchiveMedia(category = 'all') {
  return fetchJson(`/archive?category=${encodeURIComponent(category)}`);
}

export async function fetchOpportunities() {
  return fetchJson('/opportunities');
}

export async function fetchEvents() {
  return fetchJson('/events');
}

export async function fetchMentors() {
  return fetchJson('/mentors');
}

export async function fetchResources() {
  return fetchJson('/resources');
}

export async function fetchAnnouncements() {
  return fetchJson('/announcements');
}

export async function fetchCommitteeRoster() {
  return fetchJson('/governance/committee');
}

export async function fetchLiveProjects() {
  return fetchJson('/projects/live');
}

export async function fetchImpactCampaigns() {
  return fetchJson('/impact/campaigns');
}

export async function submitPartnershipInquiry(payload) {
  return fetchJson('/partnerships/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitIdeaPitch(payload) {
  return fetchJson('/startups/ideas', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitApplication(kind, payload) {
  return fetchJson(`/applications/${encodeURIComponent(kind)}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
