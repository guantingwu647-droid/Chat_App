import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Enable globals like 'describe', 'it', 'expect' (optional)
        globals: true,
        environment: 'jsdom',
        include: ['./tests/**/*.{test,spec}.tsx'],
        exclude: [
            ...configDefaults.exclude,
            'tests/setup.ts',
            'dist',
            'coverage',
        ], // Exclude setup file from test files
        // Setup file for environment variables or global mocks
        setupFiles: ['./tests/setup.ts'],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: ['node_modules/', 'tests/'],
        },
    },
});
