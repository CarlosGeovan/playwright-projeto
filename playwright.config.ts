import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [['list'], ['html']],
  // outras configurações...
});