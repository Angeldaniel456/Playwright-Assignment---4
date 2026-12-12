const { test, expect } = require('@playwright/test');

const loginUrl = 'https://freelance-learn-automation.vercel.app/login';

// Test 1: Both email and password are empty
test('Show validation when both fields are empty', async ({ page }) => {
  await page.goto(loginUrl);

  await page.locator('input[type="email"]').fill('');
  await page.locator('input[type="password"]').fill('');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(5000);

  await expect(
    page.getByText('Email and Password is required')
  ).toBeVisible();
});

// Test 2: Email is entered, password is empty
test('Show password required validation', async ({ page }) => {
  await page.goto(loginUrl);

  await page.locator('input[type="email"]').fill('sibi@gmail.com');
  await page.locator('input[type="password"]').fill('');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(5000);

  await expect(page.getByText('Password is required')).toBeVisible();
});

// Test 3: Password is entered, email is empty
test('Show email required validation', async ({ page }) => {
  await page.goto(loginUrl);

  await page.locator('input[type="email"]').fill('');
  await page.locator('input[type="password"]').fill('12345');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(5000);

  await expect(page.getByText('Email is required')).toBeVisible();
});

// Test 4: Both fields contain invalid credentials
test('Show error for invalid credentials', async ({ page }) => {
  await page.goto(loginUrl);

  await page.locator('input[type="email"]').fill('sibi@gmail.com');
  await page.locator('input[type="password"]').fill('54321');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(5000);

  await expect( page.getByText("Email and password Doesn't match") ).toBeVisible();
});