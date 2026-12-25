// Cloudflare helper, used ONLY for the .mp4 videos (see run_worker_first in wrangler.jsonc).
// iPhones and iPads (Safari) ask for a video in parts ("Range") and may refuse to play it if the whole file
// comes back. Cloudflare's static files always send the whole file, so this sends just the part that was asked for.
export default {
  async fetch(request, env) {
    const range = request.headers.get('Range');
    const headers = new Headers(request.headers);
    headers.delete('Range');
    if (range) { headers.delete('If-None-Match'); headers.delete('If-Modified-Since'); }
    const res = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
    const out = new Headers(res.headers);
    if (res.status === 200) out.set('Accept-Ranges', 'bytes');
    const whole = () => new Response(res.body, { status: res.status, headers: out });

    const m = /^bytes=(\d*)-(\d*)$/.exec(range || '');
    if (request.method !== 'GET' || res.status !== 200 || !m || (!m[1] && !m[2])) return whole();
    const ifRange = request.headers.get('If-Range');
    if (ifRange && ifRange !== res.headers.get('ETag')) return whole();

    const data = await res.arrayBuffer();
    const size = data.byteLength;
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    out.delete('Content-Length');
    if (start >= size || start > end) {
      out.set('Content-Range', `bytes */${size}`);
      return new Response(null, { status: 416, headers: out });
    }
    out.set('Content-Range', `bytes ${start}-${end}/${size}`);
    return new Response(data.slice(start, end + 1), { status: 206, headers: out });
  },
};
