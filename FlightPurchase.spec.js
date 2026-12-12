const { test, expect } = require('@playwright/test');

test('End-to-End Flight Purchase - BlazeDemo', async ({ page }) => {

  // Step 1: Open BlazeDemo Website
  await page.goto('https://blazedemo.com/');
  await page.selectOption('select[name="fromPort"]', 'Boston');
  await page.selectOption('select[name="toPort"]', 'New York');
  await page.getByRole('button', { name: 'Find Flights' }).click();

  // Step 2: Select Lufthansa Flight
  const lufthansaRow = page.locator('tr', { hasText: 'Lufthansa' }).first();
  await lufthansaRow.getByRole('button', { name: 'Choose This Flight' }).click();

  // Step 3: Verify Purchase Page
  await expect(page).toHaveURL(/.*purchase.*/);
  await expect(page).toHaveTitle(/.*purchase.*/i);

  // Step 4: Verify Flight Details 
  await expect(page.locator('body')).toContainText('United');
  await expect(page.locator('body')).toContainText('UA954');
  await expect(page.locator('body')).toContainText('400');
  await expect(page.locator('body')).toContainText('514.76');
  await expect(page.locator('body')).toContainText('914.76');

  // Step 5: Fill Passenger and Payment Details
  await page.locator('#inputName').fill('Playwright JS');
  await page.locator('#address').fill('Bangalore');
  await page.locator('#state').fill('Karnataka');
  await page.locator('#cardType').selectOption('American Express');
  await page.locator('#creditCardNumber').fill('556622337788');
  await page.locator('#creditCardYear').fill('2025');
  await page.locator('#nameOnCard').fill('Playwright By Microsoft');

  // Step 6: Verify Remember Me Checkbox
  await page.locator('#rememberMe').check();
  await expect(page.locator('#rememberMe')).toBeChecked();

  // Step 7: Purchase Flight
  await page.getByRole('button', { name: 'Purchase Flight' }).click();
  await expect(page).toHaveURL(/.*confirmation.*/);

  // Step 8: Verify Confirmation Page - Order ID
  const orderId = await page.locator('table tr td').nth(1).innerText();
  console.log('Generated Order ID: ' + orderId);
  expect(orderId).not.toBeNull();
  expect(orderId.trim().length).toBeGreaterThan(0);
});