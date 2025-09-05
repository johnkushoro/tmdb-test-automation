# Test Reporting Guide

This guide explains how to generate and view different types of test reports in the TMDB Test Automation project.

## Automatic Report Display

The HTML report will **automatically open in your browser** after every test run due to the configuration:
```typescript
['html', { open: 'always' }]
```

## Available Report Types

### 1. HTML Report (Built-in Playwright) - **Auto-Opens**
The default Playwright HTML report provides an interactive view of test results.

**Automatic Display:** Opens after every test run
**Manual Access:** `npm run report`

**Features:**
- Interactive test results with pass/fail status
- Screenshots on failure
- Video recordings of test execution
- Trace viewer for detailed debugging
- Test execution timeline and duration

### 2. Allure Report (Advanced Analytics)
Comprehensive reporting with rich visualizations and trends.

**Setup:** `npm run install:allure`
**Generate:** `npm run report:allure`

**Features:**
- Test execution trends and history
- Detailed step-by-step execution
- Flaky test detection
- Test categorization and tagging

### 3. Additional Reports
- **JSON Report:** `test-results/results.json` (for CI/CD integration)
- **JUnit XML:** `test-results/junit-results.xml` (for Jenkins/Azure DevOps)
- **Console Output:** Real-time progress during test execution

## Quick Commands

```bash
# Run tests (HTML report opens automatically)
npm test

# View last HTML report manually
npm run report

# Generate and view Allure report
npm run report:allure

# Run specific test with automatic report
npm test -- --grep "test name"
```

## Report Locations

```
project-root/
├── playwright-report/          # HTML reports (auto-opens)
├── allure-results/            # Allure raw data
├── test-results/              # JSON, JUnit, artifacts
```

## Configuration

All reporters are configured in [`playwright.config.ts`](playwright.config.ts):
- HTML report opens automatically after each test run
- Screenshots and videos captured on failure
- Trace files generated for debugging
- Multiple output formats for different use cases

The automatic report opening ensures you always see test results immediately after execution, making it easy to review failures, view screenshots, and analyze test performance.