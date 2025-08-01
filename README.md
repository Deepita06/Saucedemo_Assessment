# Saucedemo_Assessment
Automated Test Suite Development Assignment

1. Setup Instructions
Install Node.js
Make sure Node.js is installed. You can check by running:
node -v
Install dependencies
In the project root, run:
npm install
Install Playwright browsers (if not already done):
npx playwright install


2. To run all tests, use:

npx playwright test
To run a specific test file like checkoutTest.spec.js:

npx playwright test tests/checkoutTest.spec.js
To view results with the Playwright HTML reporter:

npx playwright show-report

3. Test Flow (checkoutTest.spec.js)
Launches saucedemo.com
Logs in as a test user
Adds 3 random items to the cart
Logs each selected item and price to console
Proceeds to checkout
Verifies that all selected items are shown correctly in the checkout summary
Completes checkout
Verifies success message: "Thank you for your order!"
