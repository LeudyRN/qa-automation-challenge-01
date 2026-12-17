const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const cucumberPackage = require('@cucumber/cucumber/package.json');

const cucumberRoot = path.dirname(require.resolve('@cucumber/cucumber/package.json'));
const cucumberBin = path.resolve(cucumberRoot, cucumberPackage.bin['cucumber-js']);
const reportDir = path.join('reports', new Date().toISOString().replace(/[:.]/g, '-'));
fs.mkdirSync(reportDir, { recursive: true });

const result = spawnSync(process.execPath, [
  cucumberBin,
  '--require-module', 'ts-node/register',
  '--require', 'src/**/*.ts',
  '--format', 'progress',
  '--format', `html:${path.join(reportDir, 'report.html')}`,
  '--format', `json:${path.join(reportDir, 'report.json')}`,
  ...process.argv.slice(2),
], { stdio: 'inherit' });

if (result.error) console.error(result.error.message);
console.log(`Reportes: ${reportDir}`);
process.exitCode = result.status ?? 1;
