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

const EXISTING_UPDATES = [
  {
    id: '4a25a9b4-acf3-4e0b-a023-29852be6ca48',
    oldModel: 'HV 13 W',
    oldSlug: 'seaboss-2hp-4-paddle-hv13w',
    newModel: 'SB - HV 14 W',
    newSlug: 'seaboss-4hp-sb-hv-14-w',
    newName: 'SEA BOSS 4HP Aerator (SB - HV 14 W) | 6.2 Kg Float / SS 7.3 Kg Frame',
    brand: 'seaboss',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
  {
    id: '7150a6b5-6a6a-43b8-b3a9-86b481e7f1de',
    oldModel: 'HV 13 B',
    oldSlug: 'seaboss-2hp-4-paddle-hv13b',
    newModel: 'SB - HV 14 B',
    newSlug: 'seaboss-4hp-sb-hv-14-b',
    newName: 'SEA BOSS 4HP Aerator (SB - HV 14 B) | 6.2 Kg Float / SS 7.3 Kg Frame',
    brand: 'seaboss',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
  {
    id: 'd83fc682-fcff-40ec-ace3-6b368887bf7e',
    oldModel: 'PR 14 W',
    oldSlug: 'seaboss-2hp-4-paddle-pr14w',
    newModel: 'SB - PR 14 W',
    newSlug: 'seaboss-4hp-sb-pr-14-w',
    newName: 'SEA BOSS 4HP Aerator (SB - PR 14 W) | SS 202 8 Kg Frame / 6.5 Kg Float',
    brand: 'seaboss',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
  {
    id: '65826a19-b3e1-4273-9ed5-dc596bb5f1db',
    oldModel: 'PR 14 B',
    oldSlug: 'seaboss-2hp-4-paddle-pr14b',
    newModel: 'SB - PR 14 B',
    newSlug: 'seaboss-4hp-sb-pr-14-b',
    newName: 'SEA BOSS 4HP Aerator (SB - PR 14 B) | SS 202 8 Kg Frame / 6.5 Kg Float',
    brand: 'seaboss',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
  {
    id: '6479c83b-29dd-4827-baed-6cafbef609bd',
    oldModel: 'PR 14 BSS',
    oldSlug: 'seaboss-2hp-4-paddle-pr14bss',
    newModel: 'SB - PR 14 BX',
    newSlug: 'seaboss-4hp-sb-pr-14-bx',
    newName: 'SEA BOSS 4HP Aerator (SB - PR 14 BX) | SS 304 8 Kg Frame / 6.5 Kg Float',
    brand: 'seaboss',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
  {
    id: 'dbd03f32-ba0c-48a6-b33a-1f3435e4683d',
    oldModel: 'PR 20 B',
    oldSlug: 'aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t',
    newModel: 'AQL - PR 14 BX',
    newSlug: 'aqualion-4hp-aql-pr-14-bx',
    newName: 'AQUA LION 4HP Aerator (AQL - PR 14 BX) | SS 304 8 Kg Frame / 7 Kg IMP Float',
    brand: 'aqualion',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
  {
    id: '60c151a1-d012-4a48-bbf8-922c432d0bf7',
    oldModel: 'PR 20 ULT',
    oldSlug: 'aqualion-2hp-4-paddle-pr20nb',
    newModel: 'AQL - PR 14 BX - ULTRA',
    newSlug: 'aqualion-4hp-aql-pr-14-bx-ultra',
    newName: 'AQUA LION 4HP Aerator (AQL - PR 14 BX - ULTRA) | SS 304 9 Kg Frame / 7 Kg IMP Float',
    brand: 'aqualion',
    hpCategory: '4HP',
    phase: 'Three Phase',
  },
];

const NEW_DRAFT_MODELS = [
  {
    brand: 'seaboss',
    brandLabel: 'SEA BOSS',
    hpCategory: '2HP',
    model: 'SB - PR 12 B',
    slug: 'seaboss-2hp-sb-pr-12-b',
    name: 'SEA BOSS 2HP Aerator (SB - PR 12 B)',
    phase: 'Three Phase',
  },
  {
    brand: 'seaboss',
    brandLabel: 'SEA BOSS',
    hpCategory: '4HP',
    model: 'SB - PR 14 B - SP',
    slug: 'seaboss-4hp-sb-pr-14-b-sp',
    name: 'SEA BOSS 4HP Aerator (SB - PR 14 B - SP)',
    phase: 'Single Phase',
  },
  {
    brand: 'seaboss',
    brandLabel: 'SEA BOSS',
    hpCategory: '6HP',
    model: 'SB - PR 16 B',
    slug: 'seaboss-6hp-sb-pr-16-b',
    name: 'SEA BOSS 6HP Aerator (SB - PR 16 B)',
    phase: 'Three Phase',
  },
  {
    brand: 'seaboss',
    brandLabel: 'SEA BOSS',
    hpCategory: '8HP',
    model: 'SB - PR 18 B',
    slug: 'seaboss-8hp-sb-pr-18-b',
    name: 'SEA BOSS 8HP Aerator (SB - PR 18 B)',
    phase: 'Three Phase',
  },
  {
    brand: 'aqualion',
    brandLabel: 'AQUA LION',
    hpCategory: '2HP',
    model: 'AQL - PR 12 BX',
    slug: 'aqualion-2hp-aql-pr-12-bx',
    name: 'AQUA LION 2HP Aerator (AQL - PR 12 BX)',
    phase: 'Three Phase',
  },
  {
    brand: 'aqualion',
    brandLabel: 'AQUA LION',
    hpCategory: '4HP',
    model: 'AQL - PR 14 BX - SP',
    slug: 'aqualion-4hp-aql-pr-14-bx-sp',
    name: 'AQUA LION 4HP Aerator (AQL - PR 14 BX - SP)',
    phase: 'Single Phase',
  },
  {
    brand: 'aqualion',
    brandLabel: 'AQUA LION',
    hpCategory: '6HP',
    model: 'AQL - PR 16 BX',
    slug: 'aqualion-6hp-aql-pr-16-bx',
    name: 'AQUA LION 6HP Aerator (AQL - PR 16 BX)',
    phase: 'Three Phase',
  },
  {
    brand: 'aqualion',
    brandLabel: 'AQUA LION',
    hpCategory: '8HP',
    model: 'AQL - PR 18 BX',
    slug: 'aqualion-8hp-aql-pr-18-bx',
    name: 'AQUA LION 8HP Aerator (AQL - PR 18 BX)',
    phase: 'Three Phase',
  },
  {
    brand: 'aqualion',
    brandLabel: 'AQUA LION',
    hpCategory: '10HP',
    model: 'AQL - PR 20 BX',
    slug: 'aqualion-10hp-aql-pr-20-bx',
    name: 'AQUA LION 10HP Aerator (AQL - PR 20 BX)',
    phase: 'Three Phase',
  },
];

const HP_CATEGORIES = [
  { name: '2HP Aerators', slug: '2hp-aerators' },
  { name: '4HP Aerators', slug: '4hp-aerators' },
  { name: '6HP Aerators', slug: '6hp-aerators' },
  { name: '8HP Aerators', slug: '8hp-aerators' },
  { name: '10HP Aerators', slug: '10hp-aerators' },
];

async function run() {
  const env = loadEnv();
  const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // 1. Backup affected tables BEFORE modifying anything
  const { data: allProducts, error: fetchErr } = await sb.from('products').select('*');
  if (fetchErr) throw new Error(`Failed to fetch products: ${fetchErr.message}`);

  const { data: allCategories } = await sb.from('categories').select('*');
  const { data: allOrderItems } = await sb.from('order_items').select('*');

  const backupDir = path.join(process.cwd(), 'scripts', 'backups');
  fs.mkdirSync(backupDir, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFile = path.join(backupDir, `db-backup-before-aerator-hp-migration-${ts}.json`);
  fs.writeFileSync(
    backupFile,
    JSON.stringify(
      {
        createdAt: new Date().toISOString(),
        productsCount: allProducts.length,
        products: allProducts,
        categories: allCategories || [],
        orderItems: allOrderItems || [],
      },
      null,
      2
    )
  );
  console.log(`✅ Backup saved: ${backupFile} (${allProducts.length} products)`);

  // Check if top-level hp_category / phase columns exist in DB
  const sampleCols = allProducts[0] ? Object.keys(allProducts[0]) : [];
  const hasHpCol = sampleCols.includes('hp_category');
  const hasPhaseCol = sampleCols.includes('phase');
  const hasLegacyModelCol = sampleCols.includes('legacy_model');
  const hasLegacySlugCol = sampleCols.includes('legacy_slug');

  // 2. Ensure HP categories exist in categories table (idempotent)
  for (const cat of HP_CATEGORIES) {
    const exists = (allCategories || []).some((c) => c.slug === cat.slug);
    if (!exists) {
      const { error: catErr } = await sb.from('categories').insert(cat);
      if (catErr) console.warn(`Category insert warning (${cat.slug}): ${catErr.message}`);
      else console.log(`✅ Added category: ${cat.name} (${cat.slug})`);
    }
  }

  // 3. Update the 7 existing aerator products IN PLACE
  let updatedCount = 0;
  for (const u of EXISTING_UPDATES) {
    const existing = allProducts.find((p) => p.id === u.id);
    if (!existing) {
      throw new Error(`Expected existing product ID ${u.id} (${u.oldModel}) not found in DB!`);
    }

    const existingSpecs = typeof existing.specifications === 'object' && existing.specifications ? { ...existing.specifications } : {};
    const updatedSpecs = {
      ...existingSpecs,
      brand: u.brand,
      category: existingSpecs.category || 'aerator-set',
      model: u.newModel,
      'Model number': u.newModel,
      legacy_model: existingSpecs.legacy_model || u.oldModel,
      legacy_slug: existingSpecs.legacy_slug || u.oldSlug,
      hp_category: u.hpCategory,
      'HP Category': `${u.hpCategory} Aerators`,
      phase: u.phase,
      'Motor Phase': u.phase,
      'Product Name': `${u.brand === 'aqualion' ? 'AQUA LION' : 'SEA BOSS'} ${u.hpCategory} Aerator (${u.newModel})`,
      publish_status: existing.is_active ? 'published' : 'draft',
    };

    const payload = {
      name: u.newName,
      slug: u.newSlug,
      specifications: updatedSpecs,
    };
    if (hasHpCol) payload.hp_category = u.hpCategory;
    if (hasPhaseCol) payload.phase = u.phase;
    if (hasLegacyModelCol) payload.legacy_model = updatedSpecs.legacy_model;
    if (hasLegacySlugCol) payload.legacy_slug = updatedSpecs.legacy_slug;

    const { error: updErr } = await sb.from('products').update(payload).eq('id', u.id);
    if (updErr) throw new Error(`Failed updating ${u.id} (${u.newModel}): ${updErr.message}`);
    updatedCount++;
    console.log(`🔄 Updated [${u.id}]: ${u.oldModel} -> ${u.newModel} (${u.hpCategory}, ${u.phase})`);
  }

  // 4. Insert the 9 missing draft models if not already present (check by slug or model)
  const { data: refreshedProducts } = await sb.from('products').select('*');
  let addedCount = 0;
  for (const m of NEW_DRAFT_MODELS) {
    const alreadyExists = (refreshedProducts || []).find((p) => {
      const pModel = (p.specifications?.model || p.specifications?.['Model number'] || '').trim();
      return p.slug === m.slug || pModel === m.model;
    });

    if (alreadyExists) {
      // Ensure hp_category, phase, model are normalized idempotently without overwriting price/stock/images
      const specs = {
        ...(alreadyExists.specifications || {}),
        brand: m.brand,
        Brand: m.brandLabel,
        category: 'aerator-set',
        model: m.model,
        'Model number': m.model,
        hp_category: m.hpCategory,
        'HP Category': `${m.hpCategory} Aerators`,
        phase: m.phase,
        'Motor Phase': m.phase,
        publish_status: alreadyExists.is_active ? 'published' : 'draft',
      };
      const patch = { specifications: specs };
      if (hasHpCol) patch.hp_category = m.hpCategory;
      if (hasPhaseCol) patch.phase = m.phase;
      await sb.from('products').update(patch).eq('id', alreadyExists.id);
      console.log(`ℹ️ Already exists (synced metadata): ${m.model} [${alreadyExists.id}]`);
      continue;
    }

    const insertPayload = {
      name: m.name,
      slug: m.slug,
      category: 'aerators',
      brand: m.brand,
      price: 0,
      mrp: null,
      stock: 0,
      is_active: false, // Draft / unpublished until price, images, stock & specs are verified
      is_best_selling: false,
      images: [],
      description: null,
      specifications: {
        brand: m.brand,
        Brand: m.brandLabel,
        category: 'aerator-set',
        model: m.model,
        'Model number': m.model,
        hp_category: m.hpCategory,
        'HP Category': `${m.hpCategory} Aerators`,
        phase: m.phase,
        'Motor Phase': m.phase,
        publish_status: 'draft',
      },
    };
    if (hasHpCol) insertPayload.hp_category = m.hpCategory;
    if (hasPhaseCol) insertPayload.phase = m.phase;

    const { error: insErr } = await sb.from('products').insert([insertPayload]);
    if (insErr) throw new Error(`Failed inserting ${m.model}: ${insErr.message}`);
    addedCount++;
    console.log(`➕ Added Draft: ${m.model} (${m.brandLabel}, ${m.hpCategory}, ${m.phase})`);
  }

  // 5. Final Verification against Target Catalogue
  const { data: finalProducts } = await sb.from('products').select('*').eq('category', 'aerators');
  const migratedModels = (finalProducts || []).filter((p) => Boolean(p.specifications?.hp_category));

  const sbModels = migratedModels.filter((p) => p.brand === 'seaboss');
  const aqlModels = migratedModels.filter((p) => p.brand === 'aqualion');
  const threePhase = migratedModels.filter((p) => p.specifications?.phase === 'Three Phase');
  const singlePhase = migratedModels.filter((p) => p.specifications?.phase === 'Single Phase');

  console.log('\n--- Migration Validation Summary ---');
  console.log(`Updated existing: ${updatedCount} (expected 7)`);
  console.log(`Newly added drafts: ${addedCount}`);
  console.log(`SEA BOSS total: ${sbModels.length} (expected 9)`);
  console.log(`  - 2HP: ${sbModels.filter((p) => p.specifications?.hp_category === '2HP').length} (expected 1)`);
  console.log(`  - 4HP: ${sbModels.filter((p) => p.specifications?.hp_category === '4HP').length} (expected 6)`);
  console.log(`  - 6HP: ${sbModels.filter((p) => p.specifications?.hp_category === '6HP').length} (expected 1)`);
  console.log(`  - 8HP: ${sbModels.filter((p) => p.specifications?.hp_category === '8HP').length} (expected 1)`);
  console.log(`AQUA LION total: ${aqlModels.length} (expected 7)`);
  console.log(`  - 2HP: ${aqlModels.filter((p) => p.specifications?.hp_category === '2HP').length} (expected 1)`);
  console.log(`  - 4HP: ${aqlModels.filter((p) => p.specifications?.hp_category === '4HP').length} (expected 3)`);
  console.log(`  - 6HP: ${aqlModels.filter((p) => p.specifications?.hp_category === '6HP').length} (expected 1)`);
  console.log(`  - 8HP: ${aqlModels.filter((p) => p.specifications?.hp_category === '8HP').length} (expected 1)`);
  console.log(`  - 10HP: ${aqlModels.filter((p) => p.specifications?.hp_category === '10HP').length} (expected 1)`);
  console.log(`Total migrated models: ${migratedModels.length} (expected 16)`);
  console.log(`Three Phase: ${threePhase.length} (expected 14)`);
  console.log(`Single Phase: ${singlePhase.length} (expected 2)`);

  // Check for duplicates
  const modelSet = new Set();
  for (const p of migratedModels) {
    const m = p.specifications?.model;
    if (modelSet.has(m)) throw new Error(`Duplicate model detected: ${m}`);
    modelSet.add(m);
  }
  console.log('✅ Zero duplicate models detected.');
}

run().catch((err) => {
  console.error('❌ Migration failed:', err);
  process.exit(1);
});
