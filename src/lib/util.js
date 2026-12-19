import raw from '../data/stories.json';
import { SECTIONS, SERIES } from '../data/site.js';

export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const fmt = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? `${+m[3]} ${MON[+m[2]-1]} ${m[1]}` : ''; };
export const short = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? `${+m[3]} ${MON[+m[2]-1]}` : ''; };
export const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const ser = (s) => (s.series && s.series !== 'Unassigned' ? s.series : '');
export const label = (s) => ser(s) || s.pillar || '';
export const mins = (s) => Math.max(2, Math.round(String(s.body || s.summary || '').split(/\s+/).length / 220) + 1);
export const pillarOf = (s) => (SECTIONS.includes(s.pillar) ? s.pillar : 'Faith');
export const safeUrl = (u) => (/^https:\/\//i.test(u || '') ? u : '');
export const safeImg = (u) => (/^(https:\/\/|\/images\/)/i.test(u || '') ? u : '');
export const safeVid = (u) => (/^(https:\/\/|\/video\/)/i.test(u || '') && /\.(mp4|webm)(\?|$)/i.test(u) ? u : '');
// Official YouTube video: accepts an 11-character id or a youtube.com / youtu.be link.
export const ytId = (u) => { const v = String(u || '').trim(); if (/^[\w-]{11}$/.test(v)) return v; const m = /^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i.exec(v); return m ? m[1] : ''; };
export const bibleUrl = (r) => 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(String(r).replace(/–/g, '-')) + '&version=NIVUK';

// A creator's own TikTok post, embedded with TikTok's player. Accepts https://www.tiktok.com/@handle/video/<id>.
export const tiktok = (u) => { const m = /^https:\/\/(?:www\.)?tiktok\.com\/@([\w.-]+)\/video\/(\d{8,25})(?:[/?#]|$)/i.exec(String(u || '').trim()); return m ? { handle: m[1], id: m[2], url: `https://www.tiktok.com/@${m[1]}/video/${m[2]}` } : null; };

// An Instagram post or reel on the creator's own account. Accepts https://www.instagram.com/p/<code>/ or /reel/<code>/.
export const insta = (u) => { const m = /^https:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel)\/([\w-]{5,20})\/?(?:[?#]|$)/i.exec(String(u || '').trim()); return m ? { code: m[2], url: `https://www.instagram.com/${m[1].toLowerCase()}/${m[2]}/` } : null; };
// A story's creator videos: the subject's own posts, each played with the platform's official player.
export const creatorVideos = (s) => (Array.isArray(s && s.videos) ? s.videos : []).map((v) => ({ title: String((v && v.title) || ''), tt: tiktok(v && v.tiktok), ig: insta(v && v.instagram) })).filter((v) => v.tt || v.ig).slice(0, 4);

// Only stories the newsroom marked verified ever reach this file (the sync filters them).
const ALL = (Array.isArray(raw) ? raw : []).filter((s) => s && s.id && s.title);
// Best Reels This Week items live on /reels only; everything else is a story.
export const REELS = ALL.filter((s) => tiktok(s.tiktok));
export const STORIES = ALL.filter((s) => !tiktok(s.tiktok));

export const BRAND = { id: 'brand', title: 'Made of dust. Given breath.', summary: 'Stories worth your attention. Sport, culture, music, life and faith, from London.', pillar: 'Faith', series: 'DUST + BREATH', scripture: 'Genesis 2:7', brand: true };
export const TRAILERS = SERIES.map((x) => ({ id: 'trailer-' + slug(x.n), title: x.n, summary: x.d, pillar: x.p, series: 'Series trailer', trailer: true, link: '/series/' + slug(x.n) }));

// What the client-side short player needs (public fields only).
export const shortData = (s) => ({ id: s.id, title: s.title, summary: s.summary, pillar: s.pillar, series: s.series, scripture: s.scripture, image: safeImg(s.image), video: safeVid(s.video), brand: !!s.brand, trailer: !!s.trailer, link: s.trailer ? s.link : s.brand ? '/letter' : '/story/' + s.id });

// Responsive images. Unsplash serves any width from the same URL, so we ask for the size each screen needs.
const UNSPLASH = /^https:\/\/images\.unsplash\.com\//i;
const withW = (u, w) => { const url = new URL(u); url.searchParams.set('w', String(w)); url.searchParams.set('q', '75'); url.searchParams.set('auto', 'format'); url.searchParams.set('fit', 'crop'); return url.href; };
export const imgSrc = (u, w = 1200) => (UNSPLASH.test(u || '') ? withW(u, w) : safeImg(u));
export const imgSet = (u) => (UNSPLASH.test(u || '') ? [480, 800, 1200, 1600, 2000].map((w) => `${withW(u, w)} ${w}w`).join(', ') : '');
export const iso = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d || '') ? `${d}T08:00:00+00:00` : d);
// When a story has no written standfirst, use the summary's first sentence as the dek and the rest as the opening.
const SENT = /^(.+?[.!?])(?:["'’”]?)\s+(?=[A-Z0-9“‘"'])/;
export const dekOf = (s) => { if (s.standfirst) return s.standfirst; const t = String(s.summary || '').trim(); const m = SENT.exec(t); return m && m[1].length >= 40 ? m[0].trim() : t; };
export const restOf = (s) => { if (s.standfirst) return String(s.summary || '').trim(); const t = String(s.summary || '').trim(); const d = dekOf(s); return t.startsWith(d) ? t.slice(d.length).trim() : ''; };
