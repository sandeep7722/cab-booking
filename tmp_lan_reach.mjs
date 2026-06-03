const url = 'http://192.168.1.14:3005/';

try {
  const res = await fetch(url, { method: 'GET' });
  console.log('URL', url);
  console.log('STATUS', res.status);
  const text = await res.text();
  console.log('BODY_LEN', text.length);
} catch (e) {
  console.error('ERROR', e.message);
  process.exit(1);
}
