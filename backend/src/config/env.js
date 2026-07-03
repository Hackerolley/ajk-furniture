import path from 'path';
import dotenv from 'dotenv';

const rootEnvPath = path.resolve(process.cwd(), '../.env');
dotenv.config({ path: rootEnvPath, override: false });

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5174',
  baseUrl: process.env.BASE_URL || 'http://localhost:5000',
  apiUrl: process.env.API_URL || 'http://localhost:5000/api',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-before-production',
  mongoUri: process.env.MONGO_URI || '',
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || ''
};
