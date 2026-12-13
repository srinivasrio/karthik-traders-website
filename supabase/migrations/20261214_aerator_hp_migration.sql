-- Migration: Karthik Traders Aerator HP Categorization, Model Number & Phase Update
-- Safe, repeatable (idempotent) SQL migration for Postgres / self-hosted Supabase.
-- Preserves existing product IDs, prices, MRP, stock, images, descriptions, and technical specs.
-- Adds structured phase/hp attributes on products and historical snapshot columns on order_items.

-- 1. Optional structured columns on products (app also reads/writes specifications JSONB for full compatibility)
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS hp_category TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS phase TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS legacy_model TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS legacy_slug TEXT;

-- 2. Historical order item snapshot columns so old orders/invoices keep original model names
ALTER TABLE public.order_items ADD COLUMN IF NOT EXISTS product_name TEXT;
ALTER TABLE public.order_items ADD COLUMN IF NOT EXISTS product_model TEXT;

-- Backfill order_items snapshots from current products BEFORE updating products (only where product_name is NULL)
UPDATE public.order_items oi
SET
  product_name = p.name,
  product_model = COALESCE(p.specifications->>'Model number', p.specifications->>'model', p.specifications->>'Model')
FROM public.products p
WHERE oi.product_name IS NULL
  AND (oi.product_id = p.id::text OR oi.product_id = p.slug);

-- 3. Ensure categories table has HP category records cleanly (idempotent on slug)
INSERT INTO public.categories (name, slug)
VALUES
  ('2HP Aerators', '2hp-aerators'),
  ('4HP Aerators', '4hp-aerators'),
  ('6HP Aerators', '6hp-aerators'),
  ('8HP Aerators', '8hp-aerators'),
  ('10HP Aerators', '10hp-aerators')
ON CONFLICT (slug) DO NOTHING;

-- 4. Update the 7 existing aerator records IN PLACE (preserving ID, images, specs, price, mrp, stock, warranty)
-- 4a. SEA BOSS: HV 13 W -> SB - HV 14 W (4HP, Three Phase)
UPDATE public.products
SET
  name = 'SEA BOSS 4HP Aerator (SB - HV 14 W) | 6.2 Kg Float / SS 7.3 Kg Frame',
  slug = 'seaboss-4hp-sb-hv-14-w',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'HV 13 W',
  legacy_slug = 'seaboss-2hp-4-paddle-hv13w',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'SB - HV 14 W',
    'Model number', 'SB - HV 14 W',
    'legacy_model', 'HV 13 W',
    'legacy_slug', 'seaboss-2hp-4-paddle-hv13w',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'SEA BOSS 4HP Aerator (SB - HV 14 W)'
  ),
  updated_at = now()
WHERE id = '4a25a9b4-acf3-4e0b-a023-29852be6ca48';

-- 4b. SEA BOSS: HV 13 B -> SB - HV 14 B (4HP, Three Phase)
UPDATE public.products
SET
  name = 'SEA BOSS 4HP Aerator (SB - HV 14 B) | 6.2 Kg Float / SS 7.3 Kg Frame',
  slug = 'seaboss-4hp-sb-hv-14-b',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'HV 13 B',
  legacy_slug = 'seaboss-2hp-4-paddle-hv13b',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'SB - HV 14 B',
    'Model number', 'SB - HV 14 B',
    'legacy_model', 'HV 13 B',
    'legacy_slug', 'seaboss-2hp-4-paddle-hv13b',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'SEA BOSS 4HP Aerator (SB - HV 14 B)'
  ),
  updated_at = now()
WHERE id = '7150a6b5-6a6a-43b8-b3a9-86b481e7f1de';

-- 4c. SEA BOSS: PR 14 W -> SB - PR 14 W (4HP, Three Phase)
UPDATE public.products
SET
  name = 'SEA BOSS 4HP Aerator (SB - PR 14 W) | SS 202 8 Kg Frame / 6.5 Kg Float',
  slug = 'seaboss-4hp-sb-pr-14-w',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'PR 14 W',
  legacy_slug = 'seaboss-2hp-4-paddle-pr14w',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'SB - PR 14 W',
    'Model number', 'SB - PR 14 W',
    'legacy_model', 'PR 14 W',
    'legacy_slug', 'seaboss-2hp-4-paddle-pr14w',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'SEA BOSS 4HP Aerator (SB - PR 14 W)'
  ),
  updated_at = now()
WHERE id = 'd83fc682-fcff-40ec-ace3-6b368887bf7e';

-- 4d. SEA BOSS: PR 14 B -> SB - PR 14 B (4HP, Three Phase)
UPDATE public.products
SET
  name = 'SEA BOSS 4HP Aerator (SB - PR 14 B) | SS 202 8 Kg Frame / 6.5 Kg Float',
  slug = 'seaboss-4hp-sb-pr-14-b',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'PR 14 B',
  legacy_slug = 'seaboss-2hp-4-paddle-pr14b',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'SB - PR 14 B',
    'Model number', 'SB - PR 14 B',
    'legacy_model', 'PR 14 B',
    'legacy_slug', 'seaboss-2hp-4-paddle-pr14b',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'SEA BOSS 4HP Aerator (SB - PR 14 B)'
  ),
  updated_at = now()
WHERE id = '65826a19-b3e1-4273-9ed5-dc596bb5f1db';

-- 4e. SEA BOSS: PR 14 BSS -> SB - PR 14 BX (4HP, Three Phase)
UPDATE public.products
SET
  name = 'SEA BOSS 4HP Aerator (SB - PR 14 BX) | SS 304 8 Kg Frame / 6.5 Kg Float',
  slug = 'seaboss-4hp-sb-pr-14-bx',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'PR 14 BSS',
  legacy_slug = 'seaboss-2hp-4-paddle-pr14bss',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'SB - PR 14 BX',
    'Model number', 'SB - PR 14 BX',
    'legacy_model', 'PR 14 BSS',
    'legacy_slug', 'seaboss-2hp-4-paddle-pr14bss',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'SEA BOSS 4HP Aerator (SB - PR 14 BX)'
  ),
  updated_at = now()
WHERE id = '6479c83b-29dd-4827-baed-6cafbef609bd';

-- 4f. AQUA LION: PR 20 B -> AQL - PR 14 BX (4HP, Three Phase)
UPDATE public.products
SET
  name = 'AQUA LION 4HP Aerator (AQL - PR 14 BX) | SS 304 8 Kg Frame / 7 Kg IMP Float',
  slug = 'aqualion-4hp-aql-pr-14-bx',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'PR 20 B',
  legacy_slug = 'aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'AQL - PR 14 BX',
    'Model number', 'AQL - PR 14 BX',
    'legacy_model', 'PR 20 B',
    'legacy_slug', 'aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'AQUA LION 4HP Aerator (AQL - PR 14 BX)'
  ),
  updated_at = now()
WHERE id = 'dbd03f32-ba0c-48a6-b33a-1f3435e4683d';

-- 4g. AQUA LION: PR 20 ULT -> AQL - PR 14 BX - ULTRA (4HP, Three Phase)
UPDATE public.products
SET
  name = 'AQUA LION 4HP Aerator (AQL - PR 14 BX - ULTRA) | SS 304 9 Kg Frame / 7 Kg IMP Float',
  slug = 'aqualion-4hp-aql-pr-14-bx-ultra',
  hp_category = '4HP',
  phase = 'Three Phase',
  legacy_model = 'PR 20 ULT',
  legacy_slug = 'aqualion-2hp-4-paddle-pr20nb',
  specifications = COALESCE(specifications, '{}'::jsonb) || jsonb_build_object(
    'model', 'AQL - PR 14 BX - ULTRA',
    'Model number', 'AQL - PR 14 BX - ULTRA',
    'legacy_model', 'PR 20 ULT',
    'legacy_slug', 'aqualion-2hp-4-paddle-pr20nb',
    'hp_category', '4HP',
    'HP Category', '4HP Aerators',
    'phase', 'Three Phase',
    'Motor Phase', 'Three Phase',
    'Product Name', 'AQUA LION 4HP Aerator (AQL - PR 14 BX - ULTRA)'
  ),
  updated_at = now()
WHERE id = '60c151a1-d012-4a48-bbf8-922c432d0bf7';

-- 5. Insert the 9 missing aerator models in DRAFT/UNPUBLISHED status (is_active = false)
-- Do NOT invent prices, images, stock, or technical specifications.
INSERT INTO public.products (
  name, slug, category, brand, price, mrp, stock, is_active, is_best_selling, images,
  hp_category, phase, specifications
)
VALUES
  (
    'SEA BOSS 2HP Aerator (SB - PR 12 B)',
    'seaboss-2hp-sb-pr-12-b',
    'aerators', 'seaboss', 0, NULL, 0, false, false, ARRAY[]::text[],
    '2HP', 'Three Phase',
    '{"brand":"seaboss","Brand":"SEA BOSS","category":"aerator-set","model":"SB - PR 12 B","Model number":"SB - PR 12 B","hp_category":"2HP","HP Category":"2HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'SEA BOSS 4HP Aerator (SB - PR 14 B - SP)',
    'seaboss-4hp-sb-pr-14-b-sp',
    'aerators', 'seaboss', 0, NULL, 0, false, false, ARRAY[]::text[],
    '4HP', 'Single Phase',
    '{"brand":"seaboss","Brand":"SEA BOSS","category":"aerator-set","model":"SB - PR 14 B - SP","Model number":"SB - PR 14 B - SP","hp_category":"4HP","HP Category":"4HP Aerators","phase":"Single Phase","Motor Phase":"Single Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'SEA BOSS 6HP Aerator (SB - PR 16 B)',
    'seaboss-6hp-sb-pr-16-b',
    'aerators', 'seaboss', 0, NULL, 0, false, false, ARRAY[]::text[],
    '6HP', 'Three Phase',
    '{"brand":"seaboss","Brand":"SEA BOSS","category":"aerator-set","model":"SB - PR 16 B","Model number":"SB - PR 16 B","hp_category":"6HP","HP Category":"6HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'SEA BOSS 8HP Aerator (SB - PR 18 B)',
    'seaboss-8hp-sb-pr-18-b',
    'aerators', 'seaboss', 0, NULL, 0, false, false, ARRAY[]::text[],
    '8HP', 'Three Phase',
    '{"brand":"seaboss","Brand":"SEA BOSS","category":"aerator-set","model":"SB - PR 18 B","Model number":"SB - PR 18 B","hp_category":"8HP","HP Category":"8HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'AQUA LION 2HP Aerator (AQL - PR 12 BX)',
    'aqualion-2hp-aql-pr-12-bx',
    'aerators', 'aqualion', 0, NULL, 0, false, false, ARRAY[]::text[],
    '2HP', 'Three Phase',
    '{"brand":"aqualion","Brand":"AQUA LION","category":"aerator-set","model":"AQL - PR 12 BX","Model number":"AQL - PR 12 BX","hp_category":"2HP","HP Category":"2HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'AQUA LION 4HP Aerator (AQL - PR 14 BX - SP)',
    'aqualion-4hp-aql-pr-14-bx-sp',
    'aerators', 'aqualion', 0, NULL, 0, false, false, ARRAY[]::text[],
    '4HP', 'Single Phase',
    '{"brand":"aqualion","Brand":"AQUA LION","category":"aerator-set","model":"AQL - PR 14 BX - SP","Model number":"AQL - PR 14 BX - SP","hp_category":"4HP","HP Category":"4HP Aerators","phase":"Single Phase","Motor Phase":"Single Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'AQUA LION 6HP Aerator (AQL - PR 16 BX)',
    'aqualion-6hp-aql-pr-16-bx',
    'aerators', 'aqualion', 0, NULL, 0, false, false, ARRAY[]::text[],
    '6HP', 'Three Phase',
    '{"brand":"aqualion","Brand":"AQUA LION","category":"aerator-set","model":"AQL - PR 16 BX","Model number":"AQL - PR 16 BX","hp_category":"6HP","HP Category":"6HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'AQUA LION 8HP Aerator (AQL - PR 18 BX)',
    'aqualion-8hp-aql-pr-18-bx',
    'aerators', 'aqualion', 0, NULL, 0, false, false, ARRAY[]::text[],
    '8HP', 'Three Phase',
    '{"brand":"aqualion","Brand":"AQUA LION","category":"aerator-set","model":"AQL - PR 18 BX","Model number":"AQL - PR 18 BX","hp_category":"8HP","HP Category":"8HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  ),
  (
    'AQUA LION 10HP Aerator (AQL - PR 20 BX)',
    'aqualion-10hp-aql-pr-20-bx',
    'aerators', 'aqualion', 0, NULL, 0, false, false, ARRAY[]::text[],
    '10HP', 'Three Phase',
    '{"brand":"aqualion","Brand":"AQUA LION","category":"aerator-set","model":"AQL - PR 20 BX","Model number":"AQL - PR 20 BX","hp_category":"10HP","HP Category":"10HP Aerators","phase":"Three Phase","Motor Phase":"Three Phase","publish_status":"draft"}'::jsonb
  )
ON CONFLICT (slug) DO NOTHING;

NOTIFY pgrst, 'reload schema';
