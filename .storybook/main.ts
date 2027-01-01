import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  staticDirs: ['../public'],
  addons: [
    '@storybook/addon-themes',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    defaultName: 'Documentation',
  },
  viteFinal: async (config) => {
    config.plugins = config.plugins?.filter(
      (plugin) =>
        !plugin?.name?.includes('dts') &&
        !plugin?.name?.includes('static-copy'),
    );

    if (config.build) {
      delete config.build.lib;
    }

    return mergeConfig(config, {
      // Keep preview assets relative to iframe.html on GitHub Pages.
      base: process.env.STORYBOOK_BASE_PATH ?? './',
      optimizeDeps: {
        exclude: ['@pandacss/dev'],
      },
    });
  },
};

export default config;
