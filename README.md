# Saucedemo_Assessment
Automated Test Suite Development Assignment

##  Setup Instructions

1. **Install Node.js**  
   Confirm Node.js is installed:
   ```bash
   node -v
   ```

2. **Install dependencies**  
   From the root folder:
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

---

##  Running the Test Suite

To run all tests:
```bash
npx playwright test
```

To run a specific test:
```bash
npx playwright test tests/checkoutTest.spec.js
```

To open the HTML report after running tests:
```bash
npx playwright show-report
```

---

##  Test Flow (checkoutTest.spec.js)

- Navigates to SauceDemo
- Logs in using test credentials
- Adds 3 random items to cart
- Logs selected item names and prices to console
- Proceeds to checkout
- Verifies all selected items are shown in checkout summary
- Completes checkout
- Verifies success message: **"Thank you for your order!"**
