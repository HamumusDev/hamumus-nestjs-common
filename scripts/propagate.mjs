// @ts-check
/**
 * Reads repos.json and opens a PR in each repo bumping
 * the @hamumusdev/* packages to their latest published versions.
 *
 * Requires GH_TOKEN env var with repo write access.
 */

import { execSync } from 'child_process';
import { readFileSync } from 'fs';

const catalog = JSON.parse(readFileSync('./catalog.json', 'utf8'));
const { repos } = JSON.parse(readFileSync('./repos.json', 'utf8'));

const BRANCH = 'chore/platform-update';

for (const repo of repos) {
  console.warn(`\nProcessing ${repo.name}...`);

  try {
    // Clone the repo into a temp directory
    execSync(`gh repo clone ${repo.name} /tmp/${repo.name.replace('/', '_')} -- --depth=1`, { stdio: 'inherit' });

    const dir = `/tmp/${repo.name.replace('/', '_')}`;
    const pkgPath = `${dir}/package.json`;
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));

    let changed = false;

    // Update each @hamumusdev package version this repo uses
    for (const pkgName of repo.packages) {
      for (const depField of ['dependencies', 'devDependencies']) {
        if (pkg[depField]?.[pkgName]) {
          const localVersion = JSON.parse(
            readFileSync(`./packages/${pkgName.replace('@hamumusdev/', '')}/package.json`, 'utf8')
          ).version;

          if (pkg[depField][pkgName] !== localVersion) {
            console.warn(`  ${pkgName}: ${pkg[depField][pkgName]} → ${localVersion}`);
            pkg[depField][pkgName] = localVersion;
            changed = true;
          }
        }
      }
    }

    if (!changed) {
      console.warn(`  Already up to date, skipping.`);
      continue;
    }

    // Write updated package.json
    execSync(`echo '${JSON.stringify(pkg, null, 2)}' > ${pkgPath}`);

    // Create branch, commit, push, open PR
    execSync(`git -C ${dir} checkout -b ${BRANCH}`, { stdio: 'inherit' });
    execSync(`git -C ${dir} add package.json`, { stdio: 'inherit' });
    execSync(`git -C ${dir} commit -m "chore: update @hamumusdev platform packages"`, { stdio: 'inherit' });
    execSync(`git -C ${dir} push origin ${BRANCH} --force`, { stdio: 'inherit' });

    execSync(
      `gh pr create --repo ${repo.name} --head ${BRANCH} --base main ` +
      `--title "chore: update @hamumusdev platform packages" ` +
      `--body "Automated update from the platform repo. Bumps @hamumusdev/* packages to latest versions."`,
      { stdio: 'inherit' }
    );

    console.warn(`  PR opened in ${repo.name}`);
  } catch (err) {
    console.error(`  Failed for ${repo.name}:`, err.message);
  }
}
