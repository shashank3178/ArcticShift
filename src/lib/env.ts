import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  AUTH0_DOMAIN: z.string().min(1),
  AUTH0_CLIENT_ID: z.string().min(1),
  AUTH0_CLIENT_SECRET: z.string().min(1),
  AUTH0_SECRET: z.string().min(32),
  APP_BASE_URL: z.string().url(),
  APP_ENCRYPTION_KEY: z
    .string({
      error: 'APP_ENCRYPTION_KEY is required. Generate a 32-byte key with: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"',
    })
    .regex(
      /^[a-fA-F0-9]{64}$/,
      'APP_ENCRYPTION_KEY must be exactly 64 hexadecimal characters (32 bytes). Generate one with: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"',
    ),
});

export const env = envSchema.parse(process.env);
