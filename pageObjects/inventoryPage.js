export class InventoryPage {
    constructor(page) {
        this.page = page;
        this.addToCartButtons = page.locator('.inventory_item button');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async addRandomItemsAndTrackPrices(count = 3) {
        const selectedItems = [];
        const buttons = await this.addToCartButtons;

        for (let i = 0; i < count; i++) {
            const button = buttons.nth(i);
            const parent = button.locator('xpath=../../..');
            const name = (await parent.locator('.inventory_item_name').textContent()).trim();
            const priceText = (await parent.locator('.inventory_item_price').textContent()).trim();

            await button.click();
            selectedItems.push({ name, priceText });
        }

        return selectedItems;
    }

    async goToCart() {
        await this.cartIcon.click();
    }
}