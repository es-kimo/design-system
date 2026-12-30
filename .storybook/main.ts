import type { StorybookConfig } from '@storybook/react-vite';
import { cssTarget } from '../vite.config.ts';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({ ...config, build: { ...config.build, cssTarget } }),
};

export default config;
