import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e', timeout: 60000, workers: 10, fullyParallel: true, reporter: [['line']], expect: { timeout: 8000 },
  use: { baseURL: 'http://127.0.0.1:5198/', actionTimeout: 8000, viewport: { width: 1366, height: 768 }, launchOptions: { args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] } },
  webServer: { command: 'npx vite preview --port 5198 --strictPort --host 127.0.0.1', url: 'http://127.0.0.1:5198/', reuseExistingServer: false, timeout: 30000 },
});
