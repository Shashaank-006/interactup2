import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

/**
 * InteractUp Real Backend API Server (Zero external native deps — runs on Node 20+)
 *
 * Provides:
 * - Real password hashing (scrypt) + HMAC-SHA256 signed session tokens
 * - Strict RBAC middleware: member | chapter_lead | admin
 * - Persistent atomic JSON store at server/data/db.json (swap store.js for Postgres/Supabase in production)
 * - ZERO fabricated users, certificates, blocks, events, or opportunities seeded by default
 * - Optional admin bootstrap strictly from ADMIN_EMAIL + ADMIN_PASSWORD env vars
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const PORT = Number(process.env.PORT || 4000);
const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const EMPTY_DB = {
  users: [],
  opportunities: [],
  events: [],
  mentors: [],
  resources: [],
  announcements: [],
  committee: [],
  archive: [],
  certificates: [],
  streakLedger: [], // append-only immutable server-verified transactions
  projects: [],
  skillExchanges: [],
  chapters: [],
  impactCampaigns: [],
  appreciations: [],
  startupIdeas: [],
  partnershipInquiries: [],
  applications: [],
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(EMPTY_DB, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  try {
    return { ...EMPTY_DB, ...JSON.parse(fs.readFileSync(DB_PATH, 'utf8')) };
  } catch {
    return { ...EMPTY_DB };
  }
}

function writeDb(db) {
  ensureDb();
  const tmp = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_PATH);
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, key] = String(stored || '').split(':');
  if (!salt || !key) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(key, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function signToken(payload) {
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest('base64url');
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function safeUser(u) {
  const { passwordHash, ...rest } = u;
  void passwordHash;
  return rest;
}

function getAuthUser(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const payload = verifyToken(auth.slice(7));
  if (!payload) return null;
  const db = readDb();
  return db.users.find((u) => u.id === payload.sub) || null;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

// Compute live Streak Arena state strictly from append-only server-verified ledger
function computeArenaState(db) {
  const blocksMap = new Map();
  const statsMap = new Map();

  const ensurePlayer = (handle) => {
    if (!statsMap.has(handle)) {
      statsMap.set(handle, { handle, blocksOwned: 0, opponents: new Set(), centralWins: 0, challengeWins: 0 });
    }
    return statsMap.get(handle);
  };

  for (const tx of db.streakLedger) {
    const key = `${tx.x},${tx.z}`;
    blocksMap.set(key, {
      x: tx.x,
      z: tx.z,
      ownerHandle: tx.toHandle,
      originEvent: tx.originEvent,
      tier: tx.tier || 1,
      updatedAt: tx.createdAt,
    });
    const winner = ensurePlayer(tx.toHandle);
    if (tx.kind === 'central_mint') winner.centralWins += 1;
    if (tx.kind === 'challenge_capture' && tx.fromHandle) {
      winner.challengeWins += 1;
      winner.opponents.add(tx.fromHandle);
    }
  }

  for (const b of blocksMap.values()) {
    ensurePlayer(b.ownerHandle).blocksOwned += 1;
  }

  const leaderboard = Array.from(statsMap.values())
    .map((p) => ({
      handle: p.handle,
      blocksOwned: p.blocksOwned,
      uniqueOpponentsDefeated: p.opponents.size,
      centralEventsWon: p.centralWins,
      challengeWins: p.challengeWins,
    }))
    .sort(
      (a, b) =>
        b.blocksOwned - a.blocksOwned ||
        b.uniqueOpponentsDefeated - a.uniqueOpponentsDefeated ||
        b.centralEventsWon - a.centralEventsWon
    );

  return {
    blocks: Array.from(blocksMap.values()),
    leaderboard,
    recentLedger: db.streakLedger.slice(-20).reverse(),
  };
}

function bootstrapAdminIfConfigured() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const pass = process.env.ADMIN_PASSWORD || '';
  if (!email || !pass) return;
  const db = readDb();
  if (db.users.some((u) => u.email === email)) return;
  db.users.push({
    id: crypto.randomUUID(),
    email,
    name: process.env.ADMIN_NAME || 'InteractUp Admin',
    role: 'admin',
    handle: 'admin',
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword(pass),
  });
  writeDb(db);
  console.log(`[InteractUp API] Bootstrapped admin account from env: ${email}`);
}

bootstrapAdminIfConfigured();

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;

  try {
    // Health
    if (req.method === 'GET' && pathname === '/health') {
      return sendJson(res, 200, { ok: true, service: 'interactup-api', timestamp: new Date().toISOString() });
    }

    // --- Authentication ---
    if (req.method === 'POST' && pathname === '/auth/register') {
      const body = await parseBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const password = String(body.password || '');
      if (!email || !name || password.length < 8) {
        return sendJson(res, 400, { error: 'Name, valid email, and password (8+ chars) are required.' });
      }
      const db = readDb();
      if (db.users.some((u) => u.email === email)) {
        return sendJson(res, 409, { error: 'An account with this email already exists.' });
      }
      // First user registered on an empty instance becomes member (admin strictly via ADMIN_EMAIL env)
      const user = {
        id: crypto.randomUUID(),
        email,
        name,
        handle: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 20) || 'member',
        role: 'member',
        createdAt: new Date().toISOString(),
        passwordHash: hashPassword(password),
      };
      db.users.push(user);
      writeDb(db);
      return sendJson(res, 201, { token: signToken({ sub: user.id, role: user.role }), user: safeUser(user) });
    }

    if (req.method === 'POST' && pathname === '/auth/login') {
      const body = await parseBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const db = readDb();
      const user = db.users.find((u) => u.email === email);
      if (!user || !verifyPassword(password, user.passwordHash)) {
        return sendJson(res, 401, { error: 'Invalid email or password.' });
      }
      return sendJson(res, 200, { token: signToken({ sub: user.id, role: user.role }), user: safeUser(user) });
    }

    if (req.method === 'GET' && pathname === '/auth/me') {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Authentication required.' });
      return sendJson(res, 200, { user: safeUser(user) });
    }

    // --- Public Read Endpoints ---
    if (req.method === 'GET' && pathname === '/certificates/verify') {
      const id = (url.searchParams.get('id') || '').trim();
      if (!id) return sendJson(res, 400, { error: 'Exact unique Certificate ID is required.' });
      const db = readDb();
      const cert = db.certificates.find((c) => c.certificateId === id);
      if (!cert) return sendJson(res, 404, { error: 'No verified certificate matches that exact Certificate ID.' });
      return sendJson(res, 200, { certificate: cert });
    }

    if (req.method === 'GET' && pathname === '/streak-arena/state') {
      return sendJson(res, 200, computeArenaState(readDb()));
    }

    if (req.method === 'GET' && pathname === '/archive') {
      const cat = (url.searchParams.get('category') || 'all').toLowerCase();
      const items = readDb().archive.filter((i) => cat === 'all' || String(i.category).toLowerCase() === cat);
      return sendJson(res, 200, { items });
    }

    const simpleCollections = {
      '/opportunities': 'opportunities',
      '/events': 'events',
      '/mentors': 'mentors',
      '/resources': 'resources',
      '/announcements': 'announcements',
      '/governance/committee': 'committee',
      '/projects/live': 'projects',
      '/skill-exchange': 'skillExchanges',
      '/chapters': 'chapters',
      '/impact/campaigns': 'impactCampaigns',
    };

    if (req.method === 'GET' && simpleCollections[pathname]) {
      const key = simpleCollections[pathname];
      const db = readDb();
      // Only return opted-in mentors publicly
      const items = key === 'mentors' ? db.mentors.filter((m) => m.optedIn !== false) : db[key];
      return sendJson(res, 200, { items });
    }

    if (req.method === 'GET' && pathname === '/leaderboard/appreciation') {
      const db = readDb();
      const totals = new Map();
      for (const rec of db.appreciations) {
        totals.set(rec.toName, (totals.get(rec.toName) || 0) + Number(rec.points || 1));
      }
      const leaderboard = Array.from(totals.entries())
        .map(([name, points]) => ({ name, points }))
        .sort((a, b) => b.points - a.points);
      return sendJson(res, 200, { leaderboard, logs: db.appreciations.slice(-20).reverse() });
    }

    // --- Public Inquiry & Idea Submissions ---
    if (req.method === 'POST' && pathname === '/partnerships/inquiries') {
      const body = await parseBody(req);
      if (!body.institution || !body.contact) return sendJson(res, 400, { error: 'Institution and contact are required.' });
      const db = readDb();
      const record = { id: crypto.randomUUID(), ...body, status: 'received', createdAt: new Date().toISOString() };
      db.partnershipInquiries.push(record);
      writeDb(db);
      return sendJson(res, 201, { ok: true, id: record.id, message: 'Partnership inquiry recorded.' });
    }

    if (req.method === 'POST' && pathname === '/startups/ideas') {
      const body = await parseBody(req);
      if (!body.title || !body.problem) return sendJson(res, 400, { error: 'Title and problem statement are required.' });
      const user = getAuthUser(req);
      const db = readDb();
      const record = {
        id: crypto.randomUUID(),
        authorId: user?.id || null,
        title: String(body.title),
        problem: String(body.problem),
        visibility: ['private', 'team', 'showcase'].includes(body.visibility) ? body.visibility : 'private',
        checklist: body.checklist || {},
        createdAt: new Date().toISOString(),
      };
      db.startupIdeas.push(record);
      writeDb(db);
      return sendJson(res, 201, { ok: true, id: record.id, message: 'Idea saved with your chosen confidentiality level.' });
    }

    // --- Authenticated Member Actions ---
    if (req.method === 'POST' && pathname === '/skill-exchange') {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Sign in to post a skill offer or request.' });
      const body = await parseBody(req);
      if (!body.kind || !body.skill) return sendJson(res, 400, { error: 'Kind (offer/request) and skill are required.' });
      const db = readDb();
      const item = {
        id: crypto.randomUUID(),
        userId: user.id,
        memberName: user.name,
        kind: body.kind === 'request' ? 'request' : 'offer',
        skill: String(body.skill),
        domain: String(body.domain || 'General'),
        note: String(body.note || ''),
        createdAt: new Date().toISOString(),
      };
      db.skillExchanges.push(item);
      writeDb(db);
      return sendJson(res, 201, { item });
    }

    if (req.method === 'POST' && pathname === '/appreciations') {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Sign in to send peer appreciation.' });
      const body = await parseBody(req);
      if (!body.toName || !body.note) return sendJson(res, 400, { error: 'Recipient name and appreciation note are required.' });
      const db = readDb();
      const rec = {
        id: crypto.randomUUID(),
        fromUserId: user.id,
        fromName: user.name,
        toName: String(body.toName).trim(),
        points: 1,
        note: String(body.note).trim(),
        createdAt: new Date().toISOString(),
      };
      db.appreciations.push(rec);
      writeDb(db);
      return sendJson(res, 201, { record: rec });
    }

    // --- Admin / RBAC CMS Routes ---
    if (pathname.startsWith('/admin/')) {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Authentication required.' });
      if (user.role !== 'admin') return sendJson(res, 403, { error: 'Admin role required.' });

      const db = readDb();

      if (req.method === 'GET' && pathname === '/admin/overview') {
        return sendJson(res, 200, {
          counts: {
            users: db.users.length,
            opportunities: db.opportunities.length,
            events: db.events.length,
            mentors: db.mentors.length,
            resources: db.resources.length,
            certificates: db.certificates.length,
            streakLedger: db.streakLedger.length,
            chapters: db.chapters.length,
            impactCampaigns: db.impactCampaigns.length,
            inquiries: db.partnershipInquiries.length,
            startupIdeas: db.startupIdeas.length,
          },
          partnershipInquiries: db.partnershipInquiries.slice(-20).reverse(),
          startupIdeas: db.startupIdeas.slice(-20).reverse(),
        });
      }

      if (req.method === 'POST' && pathname === '/admin/certificates') {
        const body = await parseBody(req);
        if (!body.recipientName || !body.achievement) {
          return sendJson(res, 400, { error: 'Recipient name and achievement title are required.' });
        }
        const certId = `IU-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
        const cert = {
          certificateId: certId,
          recipientName: String(body.recipientName),
          achievement: String(body.achievement),
          level: Number(body.level || 1),
          issuedAt: new Date().toISOString(),
          issuedBy: user.name,
        };
        db.certificates.push(cert);
        writeDb(db);
        return sendJson(res, 201, { certificate: cert });
      }

      if (req.method === 'POST' && pathname === '/admin/streak-ledger') {
        const body = await parseBody(req);
        if (body.x === undefined || body.z === undefined || !body.toHandle || !body.originEvent) {
          return sendJson(res, 400, { error: 'Coordinates (x, z), toHandle, and originEvent are required.' });
        }
        const tx = {
          id: crypto.randomUUID(),
          kind: body.kind === 'challenge_capture' ? 'challenge_capture' : 'central_mint',
          x: Number(body.x),
          z: Number(body.z),
          fromHandle: body.fromHandle ? String(body.fromHandle) : null,
          toHandle: String(body.toHandle),
          originEvent: String(body.originEvent),
          tier: Number(body.tier || 1),
          verifiedBy: user.id,
          createdAt: new Date().toISOString(),
        };
        db.streakLedger.push(tx);
        writeDb(db);
        return sendJson(res, 201, { transaction: tx });
      }

      const publishMap = {
        '/admin/opportunities': 'opportunities',
        '/admin/events': 'events',
        '/admin/mentors': 'mentors',
        '/admin/resources': 'resources',
        '/admin/announcements': 'announcements',
        '/admin/committee': 'committee',
        '/admin/chapters': 'chapters',
        '/admin/impact': 'impactCampaigns',
        '/admin/archive': 'archive',
      };

      if (req.method === 'POST' && publishMap[pathname]) {
        const body = await parseBody(req);
        const key = publishMap[pathname];
        const record = { id: crypto.randomUUID(), ...body, publishedBy: user.name, createdAt: new Date().toISOString() };
        db[key].push(record);
        writeDb(db);
        return sendJson(res, 201, { item: record });
      }
    }

    return sendJson(res, 404, { error: `Route not found: ${req.method} ${pathname}` });
  } catch (err) {
    return sendJson(res, 400, { error: err?.message || 'Request failed.' });
  }
});

server.listen(PORT, () => {
  console.log(`[InteractUp API] Listening on http://localhost:${PORT}`);
});
