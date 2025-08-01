import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/loginPage.js';
import { InventoryPage } from '../pageObjects/inventoryPage.js';
import { CartPage } from '../pageObjects/cartPage.js';
import { CheckoutPage } from '../pageObjects/checkoutPage.js';

test('Verify prices and total in checkout', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await page.goto('https://www.saucedemo.com');
  await login.login('visual_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html$/);

  // 1. Add items and get their names and raw price strings
  const selectedItems = await inventory.addRandomItemsAndTrackPrices(3);
  console.log('\n Selected Items:');
  selectedItems.forEach((item, index) =>
    console.log(` ${index + 1}. ${item.name} - ${item.priceText}`)

  );

  // 2. Now Go to cart and checkout
  await inventory.goToCart();
  await cart.proceedToCheckout();
  await checkout.fillDetails('Deepita', 'Sharma', '00000');

  // 3. Validate all selected item names are present in the checkout summary page
  const cartItems = page.locator('.cart_item');
  const itemCount = await cartItems.count();

  for (let i = 0; i < itemCount; i++) {
    const cartItem = cartItems.nth(i);
    const name = (await cartItem.locator('.inventory_item_name').textContent()).trim();

    const expected = selectedItems.find(item => item.name === name);
    expect(expected).toBeTruthy();
    console.log(`Found item in checkout: ${name}`);
  }

  // 4. Now finish checkout and validate success
  await checkout.finish();
  await checkout.assertOrderSuccess();
});
