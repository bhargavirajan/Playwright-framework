import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('add two products, remove one',{tag : '@smoke'} ,async ({ page }) => {
  const inventory = new InventoryPage(page);

  await inventory.open();
  await inventory.addToCart('Sauce Labs Backpack');
  await inventory.addToCart('Sauce Labs Bike Light');
  await expect(inventory.cartBadge).toHaveText('2');       // two items now

  await inventory.removeFromCart('Sauce Labs Backpack');
  await expect(inventory.cartBadge).toHaveText('1');      // one left
});


test('Check item in Cartpage ',{ tag: ['@regression', '@cart'] },async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await inventory.open();
  await inventory.addToCart('Sauce Labs Backpack');
  await inventory.addToCart('Sauce Labs Bike Light');
  await inventory.openCart();

  
  await expect(page).toHaveURL(/cart\.html/);
  await expect(cart.items).toHaveCount(2);

  await cart.remove('Sauce Labs Backpack');
  await expect(cart.items).toHaveCount(1);
  });


 
 



