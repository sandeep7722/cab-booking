const http = await import('node:http');

const ports = [3001, 3002, 3003, 3004, 3005];

function getStatus(url) {
  return new Promise((resolve) => {
    const req = http.default.get(url, (res) => {
      // Drain body so the socket is closed cleanly.
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', () => resolve('ERR'));
  });
}

for (const port of ports) {
  const rootUrl = `http://localhost:${port}/`;
  const indexUrl = `http://localhost:${port}/index.html`;
  const rootStatus = await getStatus(rootUrl);
  const indexStatus = await getStatus(indexUrl);
  console.log(`PORT ${port} /=${rootStatus} /index.html=${indexStatus}`);
}
