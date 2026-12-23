import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  ...next,
  ...typescript,
  {
    rules: {
      // Uploads are already resized by the API. The Next.js image cache would keep serving hidden photos.
      '@next/next/no-img-element': 'off',
    },
  },
  { ignores: ['.next/**', 'next-env.d.ts', 'test-results/**', 'playwright-report/**'] },
];
export default config;
