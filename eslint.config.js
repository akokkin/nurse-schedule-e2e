const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
    {
        ignores: [
            'node_modules/**',
            '.appium/**',
            'allure-results/**',
            'allure-report/**',
            'logs/**',
        ],
    },
    js.configs.recommended,
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'commonjs',
            globals: {
                ...globals.node,
                // WebdriverIO / Appium runtime globals
                $: 'readonly',
                $$: 'readonly',
                browser: 'readonly',
                driver: 'readonly',
                expect: 'readonly',
            },
        },
        rules: {
            'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
            'no-console': 'off',
        },
    },
];
