import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buildPackageJson } from '../src/utils/pkg.js';
import { app as appTemplate } from '../src/templates/base.js';
import { generate } from '../src/generator.js';

describe('buildPackageJson', () => {
  it('includes graphql-tag and Apollo deps when apiStyle is graphql', () => {
    const pkg = buildPackageJson({
      projectName: 'gql-app',
      language: 'javascript',
      database: 'none',
      auth: 'none',
      validation: 'none',
      apiStyle: 'graphql',
      swagger: false,
    });

    assert.ok(pkg.dependencies['@apollo/server']);
    assert.ok(pkg.dependencies['graphql']);
    assert.ok(pkg.dependencies['graphql-tag']);
    assert.ok(pkg.dependencies['@as-integrations/express4']);
  });

  it('omits graphql deps when apiStyle is rest', () => {
    const pkg = buildPackageJson({
      projectName: 'rest-app',
      language: 'typescript',
      database: 'none',
      auth: 'none',
      validation: 'none',
      apiStyle: 'rest',
      swagger: true,
    });

    assert.equal(pkg.dependencies['graphql-tag'], undefined);
    assert.ok(pkg.dependencies['swagger-jsdoc']);
    assert.ok(pkg.dependencies['swagger-ui-express']);
  });
});

describe('app template', () => {
  it('imports Application only once in TypeScript', () => {
    const output = appTemplate({
      apiStyle: 'rest',
      language: 'typescript',
      swagger: true,
    });

    const matches = output.match(/\bApplication\b/g) || [];
    // Once in `import express, { Application }`, once in `const app: Application`
    assert.equal(matches.length, 2);
  });

  it('places all static imports before executable statements in GraphQL mode', () => {
    const output = appTemplate({
      apiStyle: 'graphql',
      language: 'typescript',
      swagger: true,
    });

    const lines = output.split('\n');
    const firstNonImportIdx = lines.findIndex((line) => {
      const trimmed = line.trim();
      return trimmed && !trimmed.startsWith('import ') && !trimmed.startsWith('//');
    });
    const lastImportIdx = lines.reduce(
      (last, line, idx) => (line.trim().startsWith('import ') ? idx : last),
      -1
    );

    assert.ok(lastImportIdx < firstNonImportIdx, 'All import statements must precede executable code');
    assert.match(output, /import \{ setupSwagger \} from '\.\/swagger\/index\.js';/);
  });
});

describe('generate', () => {
  let tmpRoot;
  let origCwd;

  afterEach(async () => {
    if (origCwd) process.chdir(origCwd);
    if (tmpRoot) await fs.rm(tmpRoot, { recursive: true, force: true });
    tmpRoot = undefined;
    origCwd = undefined;
  });

  it('scaffolds src/swagger/index.ts and GraphQL files cleanly', async () => {
    tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'wabck-test-'));
    origCwd = process.cwd();
    process.chdir(tmpRoot);

    const projectDir = await generate({
      projectName: 'sample-api',
      language: 'typescript',
      packageManager: 'npm',
      database: 'none',
      auth: 'none',
      validation: 'zod',
      apiStyle: 'graphql',
      docker: true,
      swagger: true,
      installDeps: false,
    });

    const expectedFiles = [
      'package.json',
      'tsconfig.json',
      'openapi.yaml',
      'Dockerfile',
      'docker-compose.yml',
      'src/app.ts',
      'src/server.ts',
      'src/swagger/index.ts',
      'src/graphql/schema.ts',
      'src/graphql/resolvers.ts',
      'src/graphql/server.ts',
    ];

    for (const rel of expectedFiles) {
      const stat = await fs.stat(path.join(projectDir, rel));
      assert.ok(stat.isFile(), `Expected ${rel} to exist`);
    }
  });
});

