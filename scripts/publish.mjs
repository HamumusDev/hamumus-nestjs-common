// @ts-check
/**
 * Publishes each workspace package only if that exact version
 * is not already in the registry. Skips instead of erroring.
 */

import { execSync } from 'child_process';
import { readdirSync, readFileSync } from 'fs';

const packagesDir = './packages';
const packages = readdirSync(packagesDir);

for (const pkg of packages) {
  const pkgJsonPath = `${packagesDir}/${pkg}/package.json`;
  const { name, version } = JSON.parse(readFileSync(pkgJsonPath, 'utf8'));

  try {
    // Check if this exact version is already published
    execSync(`npm view ${name}@${version} version`, { stdio: 'pipe' });
    console.warn(`⏭  ${name}@${version} already published, skipping.`);
  } catch {
    // npm view throws if the version doesn't exist — safe to publish
    console.warn(`📦 Publishing ${name}@${version}...`);
    execSync(`npm publish --access public`, {
      cwd: `${packagesDir}/${pkg}`,
      stdio: 'inherit',
    });
    console.warn(`✅ ${name}@${version} published.`);
  }
}
