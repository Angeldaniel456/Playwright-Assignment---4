const { test, expect } = require('@playwright/test');

test('Verify login and logout functionality', async ({ page }) => {
  // 1. Open the SauceDemo login page
  await page.goto('https://www.saucedemo.com/v1/index.html');

  // 2. Enter the provided username and password
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.waitForTimeout(5000);

  // 3. Click Login
  await page.locator('#login-button').click();

  // 4. Verify successful login and inventory page
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator('.inventory_list')).toBeVisible();
  await page.waitForTimeout(5000);

  // 5. Open the hamburger menu and log out
  await page.locator('#react-burger-menu-btn').click();
  await expect(page.locator('#logout_sidebar_link')).toBeVisible();
  await page.locator('#logout_sidebar_link').click();
  await page.waitForTimeout(5000);

  // 6. Verify return to the login page
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#login-button')).toBeVisible();
});