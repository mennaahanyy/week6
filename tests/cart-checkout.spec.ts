
import { test, expect } from '@playwright/test';
import { credentials } from './fixtures/credentials';

test.describe('E2E-602: Cart and Checkout', () => {

  test('should add a product to the cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
    await page.getByPlaceholder('Password').fill(credentials.standardUser.password);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await expect(page.getByText('Your Cart')).toBeVisible();

    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
  });


test('should validate required checkout fields', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
  await page.getByPlaceholder('Password').fill(credentials.standardUser.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  await page.locator('.shopping_cart_link').click();

  await page.getByRole('button', { name: 'Checkout' }).click();

  // Try continuing without entering checkout information
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.locator('[data-test="error"]'))
    .toContainText('First Name is required');
});

test('should display correct order details in checkout overview', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
  await page.getByPlaceholder('Password').fill(credentials.standardUser.password);
  await page.getByRole('button', { name: 'Login' }).click();

  // Add backpack to cart
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('.shopping_cart_link').click();

  // Start checkout
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Enter customer information
  await page.getByPlaceholder('First Name').fill('Test');
  await page.getByPlaceholder('Last Name').fill('User');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');

  await page.getByRole('button', { name: 'Continue' }).click();

  // Verify checkout overview
  await expect(page.getByText('Checkout: Overview')).toBeVisible();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  await expect(page.locator('.summary_subtotal_label')).toHaveText('Item total: $29.99');
  await expect(page.locator('.summary_tax_label')).toHaveText('Tax: $2.40');
  await expect(page.locator('.summary_total_label')).toHaveText('Total: $32.39');
});

test('should complete checkout successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.getByPlaceholder('Username').fill(credentials.standardUser.username);
  await page.getByPlaceholder('Password').fill(credentials.standardUser.password);
  await page.getByRole('button', { name: 'Login' }).click();

  // Add product
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('.shopping_cart_link').click();

  // Checkout
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByPlaceholder('First Name').fill('Test');
  await page.getByPlaceholder('Last Name').fill('User');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');

  await page.getByRole('button', { name: 'Continue' }).click();

  // Finish purchase
  await page.getByRole('button', { name: 'Finish' }).click();

  // Verify confirmation
  await expect(page.getByText('Checkout: Complete!')).toBeVisible();

  await expect(
    page.getByText('Thank you for your order!')
  ).toBeVisible();
});

});
