import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite",
  async viteFinal(config, { configType }) {
    // Provide complete Vite config to avoid loading project's vite.config.ts
    return mergeConfig(config, {
      plugins: [react()],
      resolve: {
        alias: {
          "@": path.resolve(__dirname, "../src"),
          "@assets": path.resolve(__dirname, "../../attached_assets"),
        },
        dedupe: ["react", "react-dom"],
      },
    });
  },
};
export default config;