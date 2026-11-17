import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

export interface EnvConfig {
  baseUrl: string;
  headless: boolean;
  workers: number;
  retries: number;
  defaultTimeout: number;
  blockAds: boolean;
}

export const envConfig: EnvConfig = {
  baseUrl: process.env.BASE_URL || 'https://automationexercise.com',
  headless: process.env.HEADLESS !== 'false',
  workers: Number(process.env.WORKERS) || 1,
  retries: Number(process.env.RETRIES) || 2,
  defaultTimeout: Number(process.env.DEFAULT_TIMEOUT) || 30000,
  blockAds: process.env.BLOCK_ADS !== 'false',
};
