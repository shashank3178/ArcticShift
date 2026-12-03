import { z } from 'zod';
export const env = z.object({ DATABASE_URL:z.string().url(), AUTH0_DOMAIN:z.string().min(1), AUTH0_CLIENT_ID:z.string().min(1), AUTH0_CLIENT_SECRET:z.string().min(1), AUTH0_SECRET:z.string().min(32), APP_BASE_URL:z.string().url(), APP_ENCRYPTION_KEY:z.string().regex(/^[a-fA-F0-9]{64}$/) }).parse(process.env);
