const path = require('path');
const { spawnSync } = require('child_process');

const wdioCucumberDir = path.resolve(__dirname, '../node_modules/@wdio/cucumber-framework');
const cucumberPkgPath = require.resolve('@cucumber/cucumber/package.json', {
    paths: [wdioCucumberDir],
});
const cucumberBin = path.join(path.dirname(cucumberPkgPath), 'bin', 'cucumber-js');

const args = [
    cucumberBin,
    '--dry-run',
    '--strict',
    'test/features',
    '--require',
    'test/step-definitions/**/*.js',
    '--format',
    'summary',
    '--format',
    'usage',
];

const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
process.exit(result.status ?? 1);
