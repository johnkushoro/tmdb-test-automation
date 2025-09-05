# TMDB Test Automation - Setup Instructions

##  Quick Start Guide

Follow these steps to set up and run the TMDB test automation framework.

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

### Step-by-Step Setup

#### 1. Project Setup
```bash
# Navigate to the project directory
cd tmdb-test-automation

# Install all dependencies
npm install

# Install Playwright browsers (required for first-time setup)
npm run install:browsers
```

#### 2. Environment Configuration
The project uses a `.env` file for configuration. The default settings should work, but you can modify them if needed:

```env
BASE_URL=https://www.themoviedb.org
TIMEOUT=30000
HEADLESS=true
DEFAULT_ACTOR_NAME=Keanu Reeves
SEARCH_TIMEOUT=10000
```

#### 3. Verify Installation
Run a quick test to ensure everything is set up correctly:
```bash
# Run tests in headless mode
npm test

# Or run with visible browser (recommended for first run)
npm run test:headed
```

##  Running Tests

### Basic Commands

```bash
# Run all tests (headless)
npm test

# Run tests with visible browser
npm run test:headed

# Run tests with Playwright UI (interactive mode)
npm run test:ui

# Debug tests (step-by-step execution)
npm run test:debug

# View test reports
npm run report
```

### Running Specific Tests

```bash
# Run only actor profile tests
npx playwright test test_actor_profile_information_displayed

# Run only search results tests
npx playwright test test_actor_search_results_contain_expected_person

# Run tests in specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

##  Understanding Test Reports

After running tests, several reports are generated:

### 1. HTML Report (Default)
- Automatically opens after test completion
- Shows test results with screenshots and videos
- Access manually: `npm run report`

### 2. Console Output
- Real-time test execution logs
- Detailed step-by-step information
- Error messages and debugging info

### 3. Allure Report (Advanced)
- Professional reporting with analytics
- Requires additional setup for full features

##  Troubleshooting

### Common Issues and Solutions

#### Issue: "Cannot find module '@playwright/test'"
**Solution:**
```bash
npm install
npm run install:browsers
```

#### Issue: Tests fail with timeout errors
**Solution:**
1. Check internet connection
2. Increase timeout in `.env` file:
   ```env
   TIMEOUT=60000
   SEARCH_TIMEOUT=20000
   ```

#### Issue: Browser doesn't open in headed mode
**Solution:**
```bash
# Reinstall browsers
npm run install:browsers

# Try with specific browser
npx playwright test --project=chromium --headed
```

#### Issue: TMDB website changes cause test failures
**Solution:**
1. Check if TMDB website is accessible
2. Update locators in page objects if needed
3. Run tests with `--debug` flag to inspect elements

### Debug Mode

For detailed debugging:
```bash
# Run with debug flag
npm run test:debug

# Run specific test with debug
npx playwright test test_actor_profile_information_displayed --debug

# Run with trace viewer
npx playwright test --trace on
```

##  Demo Preparation

### For Interview Demonstration

1. **Prepare Environment**
   ```bash
   npm install
   npm run install:browsers
   ```

2. **Test Run (Headed Mode)**
   ```bash
   npm run test:headed
   ```

3. **Show Reports**
   ```bash
   npm run report
   ```

4. **Demonstrate Debugging**
   ```bash
   npm run test:debug
   ```

### Key Points to Highlight

1. **Framework Architecture**: Page Object Model with clear separation
2. **Test Coverage**: Both functional and data-driven tests
3. **Reporting**: Multiple report formats with detailed information
4. **Maintainability**: Easy to extend and modify
5. **Best Practices**: Professional automation patterns

##  Project Structure Overview

```
tmdb-test-automation/
├── ui/
│   ├── pages/              # Page Objects (locators)
│   │   ├── HomePage.ts
│   │   └── ActorProfilePage.ts
│   ├── steps/              # Business Logic
│   │   └── SearchSteps.ts
│   ├── helpers/            # Utility Classes
│   │   ├── ActionHelper.ts
│   │   ├── WaitHelper.ts
│   │   ├── AssertionHelper.ts
│   │   └── LocatorHelper.ts
│   ├── base/               # Base Classes
│   │   └── BasePage.ts
│   └── config/             # Configuration
│       └── EnvConfig.ts
├── tests/                  # Test Files
│   ├── test_actor_profile_information_displayed.spec.ts
│   └── test_actor_search_results_contain_expected_person.spec.ts
├── utils/                  # Test Utilities
│   ├── testData.ts
│   └── testSetupHelper.ts
├── playwright.config.ts    # Playwright Configuration
├── package.json           # Dependencies and Scripts
├── .env                   # Environment Variables
└── README.md              # Documentation
```

## 🔄 Continuous Integration

The framework is ready for CI/CD integration. Example GitHub Actions workflow:

```yaml
name: TMDB Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: test-results
          path: test-results/
```

## 📞 Support

If you encounter any issues:

1. Check this troubleshooting guide
2. Review the main README.md for detailed information
3. Check Playwright documentation: https://playwright.dev/
4. Verify TMDB website accessibility

---

**Happy Testing! **