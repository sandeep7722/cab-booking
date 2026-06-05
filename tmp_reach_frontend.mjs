const urls = [
  'http://192.168.1.10:3005/index.html',
  'http://192.168.1.14:3005/index.html',
  'http://100.112.208.16:3005/index.html',
];

async function test(url) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(url, { method: 'GET', signal: controller.signal });
    const bodyLen = (await res.text()).length;
    return { url, ok: true, status: res.status, bodyLen };
  } catch (e) {
    return { url, ok: false, error: e?.name || 'ERROR', message: e?.message || '' };
  } finally {
    clearTimeout(t);
  }
}

for (const url of urls) {
  const r = await test(url);
  if (r.ok) {
    console.log('OK', r.status, r.url, 'len=', r.bodyLen);
  } else {
    console.log('FAIL', r.error, r.url, r.message);
  }
}
