import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';
import { router } from './routes.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, '../../client/dist');

app.use(helmet());
app.use(
  cors({
    origin: config.nodeEnv === 'production' ? false : true
  })
);
app.use(express.json({ limit: '100kb' }));
app.use(morgan(config.nodeEnv === 'production' ? 'combined' : 'dev'));
  app.use(
    '/api',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      // Increased to prevent UI failures during repeated testing / refreshes
      max: 1000,
      standardHeaders: 'draft-7',
      legacyHeaders: false
    })
  );

app.use('/api', router);

if (config.nodeEnv === 'production') {
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    message: statusCode === 500 ? 'Internal server error.' : error.message
  });
});

app.listen(config.port, () => {
  console.log(`SwiftRide API running on port ${config.port}`);
});
