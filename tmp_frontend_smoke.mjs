import http from 'node:http';

const url = 'http://localhost:3005/';

const req = http.request(url, { method: 'GET' }, (res) => {
  let data = '';
  res.setEncoding('utf8');
  res.on('data', (chunk) => (data += chunk));
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    console.log('CONTENT-LENGTH', data.length);
    console.log(data.slice(0, 300).replace(/\s+/g, ' '));
  });
});

req.on('error', (err) => {
  console.error('ERROR', err.message);
  process.exit(1);
});

req.end();
