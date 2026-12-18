import { test, expect } from '@playwright/test';
import fs from 'fs';

const macChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (fs.existsSync(macChrome)) {
  test.use({ launchOptions: { executablePath: macChrome } });
}

test.describe('Aerator HP Categorization, Model Numbers, Search & Redirects', () => {
  test('Aerator sets page places compact HP buttons below brand filter without extra category headings', async ({ page }) => {
    await page.goto('/aerator-sets');
    await expect(page.locator('nav[aria-label="Breadcrumbs"]')).toContainText('Aerators');

    // No extra clutter headings
    await expect(page.getByText('Choose Motor HP Category')).toHaveCount(0);
    await expect(page.getByText(/Ascending HP Order/i)).toHaveCount(0);
    await expect(page.getByText(/HP CATEGORIES/)).toHaveCount(0);

    // Removed inline search/phase/price/stock filter bar is not present
    await expect(page.getByRole('searchbox', { name: /Search aerators/i })).toHaveCount(0);
    await expect(page.getByLabel('Filter by motor phase')).toHaveCount(0);

    // Compact Paddle filter bar shows 2, 4, 6, 8 Paddle (without 10HP)
    const paddleGroup = page.getByRole('group', { name: 'Filter by Paddle' });
    await expect(paddleGroup).toBeVisible();
    await expect(paddleGroup.getByRole('button')).toHaveText(['2 Paddle', '4 Paddle', '6 Paddle', '8 Paddle']);
    await expect(paddleGroup.getByRole('button', { name: /10/i })).toHaveCount(0);

    // Clicking Aqualion shows Aqualion models & 2, 4, 6, 8 Paddle buttons (10HP removed)
    await page.getByRole('button', { name: /Aqualion/i }).click();
    await expect(page.locator('.product-grid')).toContainText('PR 14 BX');
    await expect(page.locator('.product-grid')).toContainText('PR 14 BX - ULTRA');
    await expect(page.locator('.product-grid')).not.toContainText('AQL -');
    await expect(paddleGroup.getByRole('button')).toHaveText(['2 Paddle', '4 Paddle', '6 Paddle', '8 Paddle']);
  });

  test('SEA BOSS brand page displays compact Paddle filter and only SEA BOSS models', async ({ page }) => {
    await page.goto('/aerators/seaboss');
    const paddleGroup = page.getByRole('group', { name: 'Filter by Paddle' });
    await expect(paddleGroup.getByRole('button')).toHaveText(['2 Paddle', '4 Paddle', '6 Paddle', '8 Paddle']);
    await expect(page.getByText('Choose Motor HP Category')).toHaveCount(0);

    await paddleGroup.getByRole('button', { name: '4 Paddle', exact: true }).click();
    const expectedModels = ['HV 14 W', 'HV 14 B', 'PR 14 W', 'PR 14 B', 'PR 14 BX'];
    for (const model of expectedModels) {
      await expect(page.locator('.product-grid')).toContainText(model);
    }
    await expect(page.locator('.product-grid')).not.toContainText('AQUA LION');
  });

  test('AQUA LION 4 Paddle page displays updated AQUA LION 4 Paddle models only', async ({ page }) => {
    await page.goto('/aerators/aqualion/4hp');
    await expect(page.getByRole('heading', { name: 'AQUA LION 4 Paddle' })).toBeVisible();
    await expect(page.locator('.product-grid')).toContainText('PR 14 BX');
    await expect(page.locator('.product-grid')).toContainText('PR 14 BX - ULTRA');
    await expect(page.locator('.product-grid')).not.toContainText('SEA BOSS');
  });

  test('Invalid brand/HP combination (SEA BOSS 10HP) returns 404', async ({ request }) => {
    const res = await request.get('/aerators/seaboss/10hp');
    expect(res.status()).toBe(404);
  });

  test('Draft/incomplete category (SEA BOSS 6 Paddle) hides unpublished ₹0 models and shows back link', async ({ page }) => {
    await page.goto('/aerators/seaboss/6hp');
    await expect(page.getByRole('heading', { name: 'SEA BOSS 6 Paddle', exact: true })).toBeVisible();
    await expect(page.locator('.product-grid')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Back to SEA BOSS/i }).first()).toBeVisible();
  });

  test('Paddle buttons filter products cleanly and show Coming Soon for unpublished tiers', async ({ page }) => {
    await page.goto('/aerator-sets');
    const paddleGroup = page.getByRole('group', { name: 'Filter by Paddle' });

    await paddleGroup.getByRole('button', { name: '6 Paddle', exact: true }).click();
    await expect(page.getByRole('heading', { name: /6 Paddle — Coming Soon/i })).toBeVisible();

    await page.getByRole('button', { name: 'Show all models' }).click();
    await expect(page.locator('.product-grid')).toContainText('HV 14 W');
  });

  test('Header search modal returns updated model when searching old model HV 13 W', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Meta+k');
    const modalInput = page.getByPlaceholder(/Search aerators, model numbers/i);
    if (!(await modalInput.isVisible())) {
      await page.keyboard.press('Control+k');
    }
    await expect(modalInput).toBeVisible();
    await modalInput.fill('HV 13 W');
    await expect(page.getByText('SB - HV 14 W').first()).toBeVisible();
  });

  test('Legacy aerator product URLs permanently redirect to new canonical URLs', async ({ request }) => {
    const legacyPairs: Array<[string, string]> = [
      ['/aerator-sets/seaboss-2hp-4-paddle-hv13w', '/aerator-sets/seaboss-4hp-sb-hv-14-w'],
      ['/aerator-sets/seaboss-2hp-4-paddle-hv13b', '/aerator-sets/seaboss-4hp-sb-hv-14-b'],
      ['/aerator-sets/seaboss-2hp-4-paddle-pr14w', '/aerator-sets/seaboss-4hp-sb-pr-14-w'],
      ['/aerator-sets/seaboss-2hp-4-paddle-pr14b', '/aerator-sets/seaboss-4hp-sb-pr-14-b'],
      ['/aerator-sets/seaboss-2hp-4-paddle-pr14bss', '/aerator-sets/seaboss-4hp-sb-pr-14-bx'],
      ['/aerator-sets/aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t', '/aerator-sets/aqualion-4hp-aql-pr-14-bx'],
      ['/aerator-sets/aqualion-2hp-4-paddle-pr20b', '/aerator-sets/aqualion-4hp-aql-pr-14-bx'],
      ['/aerator-sets/aqualion-2hp-4-paddle-pr20nb', '/aerator-sets/aqualion-4hp-aql-pr-14-bx-ultra'],
    ];

    for (const [oldUrl, newUrl] of legacyPairs) {
      const res = await request.get(oldUrl, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()['location']).toBe(newUrl);
    }
  });

  test('Product detail page renders updated model, Paddle category, phase, and Add to Cart works', async ({ page }) => {
    await page.goto('/aerator-sets/seaboss-4hp-sb-hv-14-w');
    await expect(page.getByText('SB - HV 14 W').first()).toBeVisible();
    await expect(page.getByText('4 Paddle').first()).toBeVisible();
    await expect(page.getByText('Three Phase').first()).toBeVisible();
    await expect(page.locator('nav[aria-label="Breadcrumbs"]').first()).toContainText('SEA BOSS');
    await expect(page.locator('nav[aria-label="Breadcrumbs"]').first()).toContainText('4 Paddle');

    await page.getByRole('button', { name: 'Add to Cart' }).first().click();
    await expect(page.getByText('1 in Cart')).toBeVisible();
  });

  test('Aerator cards show phase instead of brand badge, strip AQL/SB prefixes, hide HP label, and do not truncate on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/aerator-sets');

    const grid = page.locator('.product-grid');
    await expect(grid).toBeVisible();

    // No "4HP Aerators" / "2HP Aerators" badges on cards
    await expect(grid.getByText(/\b\d+HP Aerators\b/)).toHaveCount(0);

    // Phase badges present ("Three Phase")
    const phaseBadges = grid.getByTestId('card-phase-badge');
    await expect(phaseBadges.first()).toHaveText(/Three Phase|Single Phase/);

    // Model badges have AQL - and SB - prefixes removed and fit completely without horizontal clipping
    const modelBadges = grid.getByTestId('card-model-badge');
    const count = await modelBadges.count();
    expect(count).toBeGreaterThanOrEqual(7);

    for (let i = 0; i < count; i++) {
      const badge = modelBadges.nth(i);
      const text = (await badge.innerText()).trim();
      expect(text).not.toMatch(/^(AQL|SB)\s*-/i);
      const isNotClipped = await badge.evaluate((el) => el.scrollWidth <= el.clientWidth + 1);
      expect(isNotClipped).toBe(true);
    }

    await expect(modelBadges.filter({ hasText: 'PR 14 BX - ULTRA' })).toHaveCount(1);
    await expect(modelBadges.filter({ hasText: 'HV 14 W' })).toHaveCount(1);
    await expect(grid).not.toContainText('SB -');
    await expect(grid).not.toContainText('AQL -');
  });

  test('Select Your State filter and product detail view fit inside mobile viewport without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/aerator-sets/seaboss-4hp-sb-hv-14-w');

    const stateSelect = page.locator('#state-select').first();
    await expect(stateSelect).toBeVisible();
    const box = await stateSelect.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x + box!.width).toBeLessThanOrEqual(375);

    const overflowDetail = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowDetail).toBe(false);

    await page.goto('/products');
    const overflowProducts = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowProducts).toBe(false);
  });

  test('Sitemap contains brand, HP category, and active updated product URLs without drafts', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect(xml).toContain('/aerators/seaboss/4hp');
    expect(xml).toContain('/aerators/aqualion/10hp');
    expect(xml).toContain('/aerator-sets/seaboss-4hp-sb-hv-14-w');
    expect(xml).toContain('/aerator-sets/aqualion-4hp-aql-pr-14-bx');
    expect(xml).toContain('/aerator-sets/seaboss-2hp-sb-pr-12-b');
    expect(xml).not.toContain('seaboss-6hp-sb-pr-16-b');
  });
});
