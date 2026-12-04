const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

const IMMUTABLE = 'public, max-age=31536000, immutable';
const STATIC_EXT =
  /\.(?:js|mjs|css|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|otf|map|txt|xml|webmanifest)$/i;
const BOT_UA =
  /bot|crawl|spider|slurp|headless|curl|wget|python-requests|go-http-client|lighthouse|uptime/i;

function toDouble(value) {
  const num = typeof value === 'number' ? value : Number.parseFloat(String(value ?? ''));
  return Number.isFinite(num) ? num : 0;
}

function writeAnalyticsPoint(env, { path, referer, cf, ua, tz, indexKey }) {
  const org = cf.asOrganization || '';
  try {
    env.ANALYTICS?.writeDataPoint({
      blobs: [
        path, // blob1 path
        referer, // blob2 referer
        cf.country || '', // blob3 country
        cf.region || '', // blob4 region ("California")
        cf.regionCode || '', // blob5 regionCode ("CA")
        cf.city || '', // blob6 city ("Mountain View")
        org, // blob7 organization ("Google LLC")
        ua, // blob8 user agent
        cf.postalCode || '', // blob9 postal code
        tz || cf.timezone || '', // blob10 timezone
      ],
      doubles: [
        toDouble(cf.latitude), // double1 latitude
        toDouble(cf.longitude), // double2 longitude
        toDouble(cf.asn), // double3 ASN
      ],
      indexes: [indexKey],
    });
  } catch (err) {
    console.error('analytics writeDataPoint failed', err);
  }
}

async function handleHumanBeacon(request, env) {
  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOT_UA.test(ua)) {
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  }

  let ref = '';
  let tz = '';
  try {
    const body = await request.json();
    if (body && typeof body.ref === 'string') ref = body.ref.slice(0, 512);
    if (body && typeof body.tz === 'string') tz = body.tz.slice(0, 100);
  } catch {
    // Ignore malformed or empty beacon bodies
  }

  const cf = request.cf || {};
  const referer = ref || request.headers.get('referer') || '';
  const org = cf.asOrganization || '';

  writeAnalyticsPoint(env, {
    path: '/_human',
    referer,
    cf,
    ua,
    tz,
    indexKey: 'human',
  });

  console.log(
    JSON.stringify({
      type: 'human_visit',
      referer: referer || null,
      country: cf.country ?? null,
      region: cf.region ?? null,
      regionCode: cf.regionCode ?? null,
      city: cf.city ?? null,
      org: org || null,
      asn: cf.asn ?? null,
      tz: tz || cf.timezone || null,
    })
  );

  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

function recordVisit(env, request, url, cf) {
  if (request.method !== 'GET') return;
  if (
    STATIC_EXT.test(url.pathname) ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/photos/') ||
    url.pathname.startsWith('/logos/')
  ) {
    return;
  }

  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOT_UA.test(ua)) return;

  const referer = request.headers.get('referer') || '';
  const org = cf.asOrganization || '';

  writeAnalyticsPoint(env, {
    path: url.pathname,
    referer,
    cf,
    ua,
    tz: cf.timezone || '',
    indexKey: org || cf.country || 'unknown',
  });

  console.log(
    JSON.stringify({
      type: 'visit',
      path: url.pathname,
      referer: referer || null,
      country: cf.country ?? null,
      region: cf.region ?? null,
      regionCode: cf.regionCode ?? null,
      city: cf.city ?? null,
      org: org || null,
      asn: cf.asn ?? null,
      colo: cf.colo ?? null,
    })
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'POST' && url.pathname === '/_v') {
      return handleHumanBeacon(request, env);
    }

    recordVisit(env, request, url, request.cf || {});

    let response = await env.ASSETS.fetch(request);

    if (
      response.status === 404 &&
      (request.method === 'GET' || request.method === 'HEAD') &&
      !url.pathname.includes('.')
    ) {
      response = await env.ASSETS.fetch(new Request(new URL('/index.html', url), request));
    }

    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      headers.set(name, value);
    }
    if (url.pathname.startsWith('/assets/')) {
      headers.set('Cache-Control', IMMUTABLE);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
