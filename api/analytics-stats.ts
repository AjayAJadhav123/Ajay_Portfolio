import type { IncomingMessage, ServerResponse } from 'node:http';
import { isAuthenticated } from './_auth.js';

type DateRangeKey = 'today' | '7d' | '30d' | 'all';

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function getDateWindow(range: DateRangeKey): { startAt: number; endAt: number; unit: string } {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  if (range === 'today') {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    return { startAt: start.getTime(), endAt: now, unit: 'hour' };
  }
  if (range === '7d') {
    return { startAt: now - 7 * dayMs, endAt: now, unit: 'day' };
  }
  if (range === '30d') {
    return { startAt: now - 30 * dayMs, endAt: now, unit: 'day' };
  }
  // All time: start from Jan 1, 2025
  return { startAt: Date.UTC(2025, 0, 1), endAt: now, unit: 'month' };
}

function readStatValue(raw: unknown): number {
  if (typeof raw === 'number') return raw;
  if (raw && typeof raw === 'object' && 'value' in raw) {
    const v = (raw as { value?: unknown }).value;
    return typeof v === 'number' ? v : 0;
  }
  return 0;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    return res.end();
  }

  if (!isAuthenticated(req)) {
    return sendJson(res, 401, { error: 'Unauthorized. Please sign in.' });
  }

  const apiUrl = (process.env.UMAMI_API_URL || 'https://api.umami.is/v1').replace(/\/$/, '');
  const apiKey = process.env.UMAMI_API_KEY;
  const websiteId = process.env.UMAMI_WEBSITE_ID;

  const missingEnvVars: string[] = [];
  if (!apiKey) missingEnvVars.push('UMAMI_API_KEY');
  if (!websiteId) missingEnvVars.push('UMAMI_WEBSITE_ID');

  if (missingEnvVars.length > 0) {
    return sendJson(res, 200, {
      configured: false,
      missingEnvVars,
      message:
        'Umami server credentials are not configured yet. Add UMAMI_API_KEY and UMAMI_WEBSITE_ID in Vercel Environment Variables.',
    });
  }

  const reqUrl = new URL(req.url || '/', 'http://localhost');
  const rawRange = reqUrl.searchParams.get('range') || '7d';
  const range: DateRangeKey =
    rawRange === 'today' || rawRange === '7d' || rawRange === '30d' || rawRange === 'all'
      ? rawRange
      : '7d';
  const { startAt, endAt, unit } = getDateWindow(range);

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'x-umami-api-key': apiKey!,
    Authorization: `Bearer ${apiKey!}`,
  };

  const base = `${apiUrl}/websites/${websiteId}`;
  const query = `startAt=${startAt}&endAt=${endAt}`;

  try {
    const [statsRes, pageviewsRes, eventsRes, projectDemoRes, projectRepoRes] = await Promise.all([
      fetch(`${base}/stats?${query}`, { headers }),
      fetch(`${base}/pageviews?${query}&unit=${unit}`, { headers }),
      fetch(`${base}/metrics?${query}&type=event`, { headers }),
      fetch(
        `${base}/event-data/values?${query}&event=project_live_demo_click&propertyName=project_name`,
        { headers }
      ),
      fetch(
        `${base}/event-data/values?${query}&event=project_github_click&propertyName=project_name`,
        { headers }
      ),
    ]);

    if (!statsRes.ok) {
      const errText = await statsRes.text();
      return sendJson(res, 502, {
        configured: true,
        error: `Umami API returned ${statsRes.status}: ${errText.slice(0, 200)}`,
      });
    }

    const statsJson = (await statsRes.json()) as Record<string, unknown>;
    const pageviewsJson = pageviewsRes.ok
      ? ((await pageviewsRes.json()) as {
          pageviews?: Array<{ x: string; y: number }>;
          sessions?: Array<{ x: string; y: number }>;
        })
      : { pageviews: [], sessions: [] };
    const eventsJson = eventsRes.ok
      ? ((await eventsRes.json()) as Array<{ x: string; y: number }>)
      : [];
    const demoValues = projectDemoRes.ok
      ? ((await projectDemoRes.json()) as Array<{ value: string; total: number }>)
      : [];
    const repoValues = projectRepoRes.ok
      ? ((await projectRepoRes.json()) as Array<{ value: string; total: number }>)
      : [];

    const eventMap: Record<string, number> = {};
    eventsJson.forEach((item) => {
      if (item && typeof item.x === 'string') {
        eventMap[item.x] = Number(item.y) || 0;
      }
    });

    const projectMap: Record<string, { name: string; liveDemo: number; github: number; total: number }> =
      {};
    demoValues.forEach((row) => {
      if (!row?.value) return;
      projectMap[row.value] = projectMap[row.value] || {
        name: row.value,
        liveDemo: 0,
        github: 0,
        total: 0,
      };
      projectMap[row.value].liveDemo += Number(row.total) || 0;
      projectMap[row.value].total += Number(row.total) || 0;
    });
    repoValues.forEach((row) => {
      if (!row?.value) return;
      projectMap[row.value] = projectMap[row.value] || {
        name: row.value,
        liveDemo: 0,
        github: 0,
        total: 0,
      };
      projectMap[row.value].github += Number(row.total) || 0;
      projectMap[row.value].total += Number(row.total) || 0;
    });

    const projects = Object.values(projectMap).sort((a, b) => b.total - a.total);

    return sendJson(res, 200, {
      configured: true,
      range,
      summary: {
        totalVisitors: readStatValue(statsJson.visits) || readStatValue(statsJson.visitors),
        uniqueVisitors: readStatValue(statsJson.visitors),
        totalPageViews: readStatValue(statsJson.pageviews),
        resumeClicks: eventMap.resume_download || 0,
        whatsappClicks: eventMap.whatsapp_click || 0,
        emailClicks: eventMap.email_click || 0,
        phoneClicks: eventMap.phone_click || 0,
        linkedinClicks: eventMap.linkedin_click || 0,
        githubProfileClicks: eventMap.github_profile_click || 0,
        leetcodeClicks: eventMap.leetcode_click || 0,
        contactFormSubmissions: eventMap.contact_form_submit || 0,
        sectionEngagements: eventMap.section_engagement || 0,
      },
      trends: {
        pageviews: pageviewsJson.pageviews || [],
        visitors: pageviewsJson.sessions || [],
      },
      projects,
      events: eventsJson,
    });
  } catch (err) {
    return sendJson(res, 502, {
      configured: true,
      error: err instanceof Error ? err.message : 'Failed to query Umami API.',
    });
  }
}
