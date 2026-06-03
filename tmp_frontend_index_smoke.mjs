import { readFile } from 'node:fs';

const port = 3001;
const url = `http://localhost:${port}/index.html`;

const res = await fetch(url);
console.log('STATUS', res.status);
const text = await res.text();
console.log('LEN', text.length);
console.log(text.slice(0, 400).replace(/\s+/g, ' '));
