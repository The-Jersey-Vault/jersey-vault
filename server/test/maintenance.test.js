import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMaintenanceEnabled } from '../src/routes/maintenanceRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '../..');

test('parseMaintenanceEnabled defaults to false when unset or malformed', () => {
  assert.equal(parseMaintenanceEnabled(null), false);
  assert.equal(parseMaintenanceEnabled([]), false);
  assert.equal(parseMaintenanceEnabled([{ key: 'other', value: 'true' }]), false);
  assert.equal(parseMaintenanceEnabled([{ key: 'maintenance_mode', value: 'false' }]), false);
});

test('parseMaintenanceEnabled returns true when maintenance_mode is enabled', () => {
  assert.equal(parseMaintenanceEnabled([{ key: 'maintenance_mode', value: 'true' }]), true);
  assert.equal(parseMaintenanceEnabled([{ key: 'maintenance_mode', value: true }]), true);
});

test('maintenanceRoutes enforces protect and adminOnly on admin-check and PUT /', () => {
  const src = fs.readFileSync(path.join(repoRoot, 'server/src/routes/maintenanceRoutes.js'), 'utf8');
  assert.match(src, /router\.get\(\s*['"]\/admin-check['"]\s*,\s*protect\s*,\s*adminOnly\s*,/);
  assert.match(src, /router\.put\(\s*['"]\/['"]\s*,\s*protect\s*,\s*adminOnly\s*,/);
});
