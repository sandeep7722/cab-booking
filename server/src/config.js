import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: Number(process.env.PORT || 5001),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  companyPhone: process.env.COMPANY_PHONE || '7458836059',
  nodeEnv: process.env.NODE_ENV || 'development'
};
