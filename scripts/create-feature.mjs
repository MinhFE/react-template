#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

const featureName = process.argv[2];

if (!featureName) {
  console.error('Usage: npx create-feature <name>');
  process.exit(1);
}

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src', 'features');
const featureDir = path.join(srcDir, featureName);

if (fs.existsSync(featureDir)) {
  console.error(`Feature "${featureName}" already exists at ${featureDir}`);
  process.exit(1);
}

const folders = ['api', 'hooks', 'pages', 'components', 'store', 'types'];

for (const folder of folders) {
  fs.mkdirSync(path.join(featureDir, folder), { recursive: true });
}

// Basic example files
fs.writeFileSync(
  path.join(featureDir, 'pages', `${featureName}.page.tsx`),
  `export const ${capitalize(
    featureName,
  )}Page = () => <div>${capitalize(featureName)} feature works!</div>;\n`,
);

fs.writeFileSync(
  path.join(featureDir, 'api', `${featureName}.api.ts`),
  `// API calls for ${featureName} feature go here.\n`,
);

fs.writeFileSync(
  path.join(featureDir, 'hooks', `use${capitalize(featureName)}.ts`),
  `// Hooks for ${featureName} feature go here.\n`,
);

fs.writeFileSync(
  path.join(featureDir, 'store', `${featureName}.store.ts`),
  `// Zustand store for ${featureName} feature go here.\n`,
);

fs.writeFileSync(
  path.join(featureDir, 'types', `${featureName}.type.ts`),
  `// Types for ${featureName} feature go here.\n`,
);

console.log(`Feature "${featureName}" created under src/features/${featureName}`);

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
