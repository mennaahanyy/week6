
import { test, expect } from '@playwright/test';
import { credentials } from './fixtures/credentials';

test.describe('E2E-601: Authentication Tests', () => {

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
    await page.getByPlaceholder('Password').fill(credentials.standardUser.password);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('should reject a locked out user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(credentials.lockedOutUser.username);
    await page.getByPlaceholder('Password').fill(credentials.lockedOutUser.password);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Sorry, this user has been locked out.');
  });

  test('should reject an invalid password', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
    await page.getByPlaceholder('Password').fill('wrong_password');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });

  test('should show an error when username is empty', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Password').fill(credentials.standardUser.password);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username is required');
  });

  test('should show an error when password is empty', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(credentials.standardUser.username);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Password is required');
  });

  
test('should logout successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
  await page.getByPlaceholder('Password').fill(credentials.standardUser.password);

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await page.getByRole('button', { name: 'Open Menu' }).click();

  const logoutLink = page.locator('[data-test="logout-sidebar-link"]');

  await expect(logoutLink).toBeVisible();

  await logoutLink.click();

  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});
 
})