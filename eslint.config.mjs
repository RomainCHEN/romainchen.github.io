import coreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  ...coreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      'out/**',
      '.next/**',
      'node_modules/**',
      'next-env.d.ts',
      // Local process output, gitignored: QA screenshots and scratch scripts.
      '.qa/**',
      '.review/**',
      '.scratch/**',
      '.oil-ui/**',
    ],
  },
];

export default eslintConfig;
