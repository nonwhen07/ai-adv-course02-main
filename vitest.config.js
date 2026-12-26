import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    fileParallelism: false,
    env: {
      NODE_ENV: 'test',
      DATABASE_PATH: ':memory:',
      JWT_SECRET: 'isolated-vitest-only-secret',
      ADMIN_EMAIL: 'admin@hexschool.com',
      ADMIN_PASSWORD: '12345678',
      ECPAY_ENV: 'staging',
      ECPAY_MERCHANT_ID: '3002607',
      ECPAY_HASH_KEY: 'pwFHCqoQZGmho4w6',
      ECPAY_HASH_IV: 'EkRm7iFT261dpevs',
    },
    hookTimeout: 10000,
  },
});
