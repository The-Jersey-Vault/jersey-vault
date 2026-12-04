import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '../..');

test('r2Service.js does not contain hardcoded R2 credentials', () => {
  const r2Src = fs.readFileSync(path.join(repoRoot, 'server/src/services/r2Service.js'), 'utf8');
  assert.equal(r2Src.includes('DEFAULT_R2_ACCESS_KEY_ID'), false);
  assert.equal(r2Src.includes('DEFAULT_R2_SECRET_ACCESS_KEY'), false);
  assert.equal(r2Src.includes('DEFAULT_R2_ACCOUNT_ID'), false);
});

test('uploadRoutes.js enforces protect and adminOnly and re-encodes images with sharp', () => {
  const uploadSrc = fs.readFileSync(path.join(repoRoot, 'server/src/routes/uploadRoutes.js'), 'utf8');
  assert.match(uploadSrc, /router\.post\(\s*['"]\/['"]\s*,\s*protect\s*,\s*adminOnly\s*,/);
  assert.equal(uploadSrc.includes('sharp('), true);
});

test('server.js does not allow wildcard .vercel.app CORS origins', () => {
  const serverSrc = fs.readFileSync(path.join(repoRoot, 'server/src/server.js'), 'utf8');
  assert.equal(serverSrc.includes("endsWith('.vercel.app')"), false);
});

test('orderController.js trackOrder minimizes returned order fields', () => {
  const orderCtrlSrc = fs.readFileSync(path.join(repoRoot, 'server/src/controllers/orderController.js'), 'utf8');
  const trackMatch = orderCtrlSrc.match(/export const trackOrder[\s\S]*?\.maybeSingle\(\)/);
  assert.ok(trackMatch, 'trackOrder query should exist');
  const queryBlock = trackMatch[0];
  assert.equal(queryBlock.includes('customer_name'), false);
  assert.equal(queryBlock.includes('customer_email'), false);
  assert.equal(queryBlock.includes('customer_phone'), false);
  assert.equal(queryBlock.includes('items'), false);
  assert.equal(queryBlock.includes('total'), false);
});

test('supabase/config.toml enforces verify_jwt = true for send-invoice and chatbot', () => {
  const configToml = fs.readFileSync(path.join(repoRoot, 'supabase/config.toml'), 'utf8');
  assert.equal(configToml.includes('verify_jwt = false'), false);
  assert.match(configToml, /\[functions\.send-invoice\][\s\S]*?verify_jwt\s*=\s*true/);
  assert.match(configToml, /\[functions\.chatbot\][\s\S]*?verify_jwt\s*=\s*true/);
});
