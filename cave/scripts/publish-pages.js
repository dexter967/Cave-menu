import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const appDirectory = resolve(scriptDirectory, '..');
const repositoryDirectory = resolve(appDirectory, '..');
const buildDirectory = resolve(appDirectory, 'dist');
const assetsDirectory = resolve(repositoryDirectory, 'assets');

mkdirSync(assetsDirectory, { recursive: true });
const builtIndex = readFileSync(resolve(buildDirectory, 'index.html'), 'utf8');
writeFileSync(
  resolve(repositoryDirectory, 'index.html'),
  `${builtIndex.replace(/\r\n/g, '\n').trimEnd()}\n`,
);
cpSync(resolve(buildDirectory, 'assets'), assetsDirectory, { recursive: true });
