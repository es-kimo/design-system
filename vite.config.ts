import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

/** light-dark() must reach the browser untouched: transpiling it breaks `color-scheme` overrides. */
export const cssTarget = ['chrome123', 'edge123', 'firefox120', 'safari17.5'];

export default defineConfig({
  plugins: [react()],
  build: {
    cssTarget,
    lib: {
      entry: { index: 'src/index.ts', icons: 'src/icons.ts', tokens: 'src/tokens.ts' },
      formats: ['es'],
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/],
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: { name: 'node', include: ['scripts/**/*.test.ts', 'test/**/*.test.ts'] },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['src/**/*.test.tsx', 'test/**/*.test.tsx'],
          setupFiles: ['test/setup.ts'],
          browser: {
            enabled: true,
            headless: true,
            // Text must rasterize the same on every Linux machine or screenshots drift.
            provider: playwright({
              launchOptions: {
                args: [
                  '--font-render-hinting=none',
                  '--disable-lcd-text',
                  '--disable-font-subpixel-positioning',
                ],
              },
            }),
            instances: [{ browser: 'chromium' }],
            viewport: { width: 800, height: 480 },
            screenshotFailures: false,
            expect: {
              toMatchScreenshot: {
                comparatorName: 'pixelmatch',
                comparatorOptions: { allowedMismatchedPixelRatio: 0.002 },
              },
            },
          },
        },
      },
    ],
  },
});
