import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/pretendard';
import '../src/generated/tokens.css';
import './preview.css';

const preview: Preview = {
  globalTypes: {
    scheme: {
      description: 'Color scheme',
      toolbar: { icon: 'mirror', items: ['light dark', 'light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { scheme: 'light dark' },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.style.colorScheme = globals.scheme;
      return Story();
    },
  ],
};

export default preview;
