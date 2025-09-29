# Basic Utility

# Run all tests

npx playwright test

# Run tests in specific file

npx playwright test tests/automation2.spec.ts

# Run tests with title matching pattern

npx playwright test -g "login"

# Run tests in headed mode (see browser)

npx playwright test --headed

# Run tests with specific browser

npx playwright test --project=chromium

# Run tests in UI mode

npx playwright test --ui

# Run tests on specific browsers

npx playwright test --browser=chromium
npx playwright test --browser=all

# Run tests in debug mode

npx playwright test --debug

# Run tests with specific reporter

npx playwright test --reporter=html

# Run tests matching tags

npx playwright test --grep @smoke

# Run with specific viewport size

npx playwright test --viewport-size=1280,720

# Later, open the report manually

npx playwright test tests/automation2.spec.ts show-report

# qa-nctv-playwright-tests
