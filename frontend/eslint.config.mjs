import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
    {
        // Migrated Radix UI kit includes controlled sync patterns flagged by the stricter React Compiler lint.
        // Keep the rule as a warning so foundation work stays unblocked; tighten per-component later.
        files: ['src/components/**/*.{ts,tsx}'],
        rules: {
            'react-hooks/set-state-in-effect': 'warn',
            'react-hooks/exhaustive-deps': 'warn',
            'react-hooks/refs': 'warn',
        },
    },
    {
        files: ['src/core/**/*.{ts,tsx}', 'src/features/**/*.{ts,tsx}', 'src/providers/**/*.{ts,tsx}'],
        rules: {
            'react-hooks/set-state-in-effect': 'warn',
            'react-hooks/refs': 'warn',
        },
    },
]);

export default eslintConfig;
