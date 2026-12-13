import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

function loadEnv() {
  const envPath = path.join(process.cwd(), '.env.local');
  const raw = fs.readFileSync(envPath, 'utf8');
  const env = {};
  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) continue;
    const idx = trimmed.indexOf('=');
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  }
  return env;
}

async function run() {
  const env = loadEnv();
  const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Load latest backup
  const backupDir = path.join(process.cwd(), 'scripts', 'backups');
  const backups = fs.readdirSync(backupDir).filter((f) => f.endsWith('.json')).sort();
  if (backups.length === 0) throw new Error('No DB backup file found in scripts/backups');
  const latestBackup = JSON.parse(fs.readFileSync(path.join(backupDir, backups[backups.length - 1]), 'utf8'));

  const { data: products, error } = await sb.from('products').select('*');
  if (error) throw error;

  const aerators = products.filter((p) => p.category === 'aerators');
  const migrated = aerators.filter((p) => Boolean(p.specifications?.hp_category));

  console.log('Total DB products:', products.length);
  console.log('Total aerator rows:', aerators.length);
  console.log('Total migrated HP-categorized models:', migrated.length);

  // Verify target catalogue counts
  const assert = (cond, msg) => {
    if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
  };

  const sbModels = migrated.filter((p) => p.brand === 'seaboss');
  const aqlModels = migrated.filter((p) => p.brand === 'aqualion');

  assert(migrated.length === 16, `Expected 16 total models, got ${migrated.length}`);
  assert(sbModels.length === 9, `Expected 9 SEA BOSS models, got ${sbModels.length}`);
  assert(aqlModels.length === 7, `Expected 7 AQUA LION models, got ${aqlModels.length}`);

  assert(sbModels.filter((p) => p.specifications?.hp_category === '2HP').length === 1, 'SEA BOSS 2HP count != 1');
  assert(sbModels.filter((p) => p.specifications?.hp_category === '4HP').length === 6, 'SEA BOSS 4HP count != 6');
  assert(sbModels.filter((p) => p.specifications?.hp_category === '6HP').length === 1, 'SEA BOSS 6HP count != 1');
  assert(sbModels.filter((p) => p.specifications?.hp_category === '8HP').length === 1, 'SEA BOSS 8HP count != 1');
  assert(sbModels.filter((p) => p.specifications?.hp_category === '10HP').length === 0, 'SEA BOSS should not have 10HP');

  assert(aqlModels.filter((p) => p.specifications?.hp_category === '2HP').length === 1, 'AQUA LION 2HP count != 1');
  assert(aqlModels.filter((p) => p.specifications?.hp_category === '4HP').length === 3, 'AQUA LION 4HP count != 3');
  assert(aqlModels.filter((p) => p.specifications?.hp_category === '6HP').length === 1, 'AQUA LION 6HP count != 1');
  assert(aqlModels.filter((p) => p.specifications?.hp_category === '8HP').length === 1, 'AQUA LION 8HP count != 1');
  assert(aqlModels.filter((p) => p.specifications?.hp_category === '10HP').length === 1, 'AQUA LION 10HP count != 1');

  const threePhase = migrated.filter((p) => p.specifications?.phase === 'Three Phase');
  const singlePhase = migrated.filter((p) => p.specifications?.phase === 'Single Phase');
  assert(threePhase.length === 14, `Expected 14 Three Phase models, got ${threePhase.length}`);
  assert(singlePhase.length === 2, `Expected 2 Single Phase models, got ${singlePhase.length}`);

  const singlePhaseNames = singlePhase.map((p) => p.specifications?.model).sort();
  assert(
    JSON.stringify(singlePhaseNames) === JSON.stringify(['AQL - PR 14 BX - SP', 'SB - PR 14 B - SP']),
    `Unexpected Single Phase models: ${JSON.stringify(singlePhaseNames)}`
  );

  // Verify the 7 updated products preserved price, mrp, stock, images, warranty, Motor Power, No. of Paddle
  const updatedIds = [
    '4a25a9b4-acf3-4e0b-a023-29852be6ca48',
    '7150a6b5-6a6a-43b8-b3a9-86b481e7f1de',
    'd83fc682-fcff-40ec-ace3-6b368887bf7e',
    '65826a19-b3e1-4273-9ed5-dc596bb5f1db',
    '6479c83b-29dd-4827-baed-6cafbef609bd',
    'dbd03f32-ba0c-48a6-b33a-1f3435e4683d',
    '60c151a1-d012-4a48-bbf8-922c432d0bf7',
  ];

  for (const id of updatedIds) {
    const before = latestBackup.products.find((p) => p.id === id);
    const after = products.find((p) => p.id === id);
    assert(before && after, `Missing product ${id}`);
    assert(Number(before.price) === Number(after.price), `Price mutated for ${id}`);
    assert(Number(before.mrp) === Number(after.mrp), `MRP mutated for ${id}`);
    assert(Number(before.stock) === Number(after.stock), `Stock mutated for ${id}`);
    assert(JSON.stringify(before.images) === JSON.stringify(after.images), `Images mutated for ${id}`);
    assert(before.is_active === after.is_active, `is_active mutated for ${id}`);
    assert(
      before.specifications?.['Motor Power'] === after.specifications?.['Motor Power'],
      `Motor Power mutated for ${id}`
    );
    assert(
      before.specifications?.['No. of Paddle'] === after.specifications?.['No. of Paddle'],
      `Paddle count mutated for ${id}`
    );
  }

  // Verify the 9 newly added models are unpublished drafts with no invented prices/images/stock
  const drafts = migrated.filter((p) => !updatedIds.includes(p.id));
  assert(drafts.length === 9, `Expected 9 draft additions, got ${drafts.length}`);
  for (const d of drafts) {
    assert(d.is_active === false, `Draft ${d.slug} must have is_active=false`);
    assert(Number(d.price) === 0, `Draft ${d.slug} must not invent price`);
    assert(d.mrp === null, `Draft ${d.slug} must not invent MRP`);
    assert(Number(d.stock) === 0, `Draft ${d.slug} must not invent stock`);
    assert(Array.isArray(d.images) && d.images.length === 0, `Draft ${d.slug} must not invent images`);
  }

  // Verify legacy placeholders preserved untouched
  const legacyInactive1 = products.find((p) => p.id === 'f0e691d1-bae6-4960-a577-ddaf9a3c97b8');
  const legacyInactive2 = products.find((p) => p.id === '5bff7178-331c-4607-905a-9e639724716a');
  assert(legacyInactive1 && legacyInactive1.is_active === false, 'HV 20 B should remain untouched inactive');
  assert(legacyInactive2 && legacyInactive2.is_active === false, 'PR 20 CMB should remain untouched inactive');

  console.log('✅ All 16 models, counts, phase classifications, draft protections, and preserved fields verified!');
}

run().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
