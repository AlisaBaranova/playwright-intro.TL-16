import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const link = page.getByRole ('link', { name: 'Get started'})
  await link.click ();

  await page.waitForTimeout(5000);

  const heading = page.getByRole('heading', { name: 'Installation'})
  await expect(heading).toBeVisible();
});

test('has element GitHub', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const github = page.locator ('#github');
  await expect(github).toBeDefined();
});

test('has element Discord', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const discord = page.locator ('#discord');
  await expect(discord).toBeDefined();
});

test('has dark theme button', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const darkThemeBtn = page.locator ('[class="clean-btn toggleButton_gllP"]');
  await expect(darkThemeBtn).toBeVisible();
});
