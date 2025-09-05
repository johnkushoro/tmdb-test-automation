# TMDB Test Automation Framework

A comprehensive test automation framework for The Movie Database (TMDB) using Playwright and TypeScript, following the Page Object Model pattern.

##  Project Overview

This framework validates the functionality of TMDB's search and actor profile features through automated testing. It demonstrates professional automation practices with clean, maintainable, and scalable code.

##  Architecture

The framework follows the **Page Object Model (POM)** pattern with clear separation of concerns:

```
tmdb-test-automation/
├── ui/
│   ├── pages/           # Page Objects (locators)
│   ├── steps/           # Business Logic (test actions)
│   ├── helpers/         # Utility classes
│   ├── base/           # Base classes
│   └── config/         # Configuration
├── tests/              # Test files
├── utils/              # Test utilities and data
└── reports/            # Test reports (generated)
```

##  Test Cases Implemented

### Test Case 1: Actor Profile Information Display
- **File**: `test_actor_profile_information_displayed.spec.ts`
- **Purpose**: Verifies that actor profile pages display all relevant information
- **Steps**:
  1. Navigate to TMDB homepage
  2. Search for an actor (e.g., "Keanu Reeves")
  3. Select actor from search results
  4. Verify profile information is displayed (name, image, biography, known for)

### Test Case 2: Search Results Validation (Data-Driven)
- **File**: `test_actor_search_results_contain_expected_person.spec.ts`
- **Purpose**: Validates search functionality with multiple test data sets
- **Test Data**:
  - Search "T Newton" → Expect "T.J. Newton"
  - Search "Reeves" → Expect "Keanu Reeves"
- **Steps**:
  1. Navigate to TMDB homepage
  2. Enter search keyword
  3. Filter results to "People"
  4. Verify expected person appears in results

##  Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone/Download the project**
   ```bash
   cd tmdb-test-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npm run install:browsers
   ```

### Configuration

The framework uses environment variables for configuration. Update `.env` file as needed:

```env
BASE_URL=https://www.themoviedb.org
TIMEOUT=30000
HEADLESS=true
DEFAULT_ACTOR_NAME=Keanu Reeves
SEARCH_TIMEOUT=10000
```

##  Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode (See Browser)
```bash
npm run test:headed
```

### Run Tests with UI Mode
```bash
npm run test:ui
```

### Debug Tests
```bash
npm run test:debug
```

### View Test Reports
```bash
npm run report
```

##  Test Reporting

The framework generates multiple types of reports:

1. **HTML Report**: Comprehensive visual report with screenshots
2. **JSON Report**: Machine-readable test results
3. **Allure Report**: Professional reporting with detailed analytics

Reports are automatically generated after test execution and can be viewed by running:
```bash
npm run report
```

##  Framework Features

###  Professional Patterns
- **Page Object Model**: Clean separation of locators and business logic
- **Step Pattern**: Reusable business logic components
- **Helper Classes**: Common utilities for actions, assertions, and waits
- **Data-Driven Testing**: Parameterized tests with external test data

###  Robust Design
- **Multiple Locator Strategies**: Fallback selectors for reliability
- **Smart Waiting**: Intelligent wait conditions and timeouts
- **Error Handling**: Comprehensive error messages and debugging info
- **Cross-Browser Support**: Chrome, Firefox, Safari

###  Maintainability
- **TypeScript**: Type safety and better IDE support
- **Clean Code**: Easy to read and understand
- **Modular Design**: Reusable components
- **Configuration Management**: Environment-based settings

##  Key Files Explained

### Page Objects
- `HomePage.ts`: TMDB homepage interactions
- `ActorProfilePage.ts`: Actor profile page interactions

### Steps (Business Logic)
- `SearchSteps.ts`: Search-related test workflows

### Helpers
- `ActionHelper.ts`: Common UI interactions
- `WaitHelper.ts`: Smart waiting strategies
- `AssertionHelper.ts`: Validation utilities
- `LocatorHelper.ts`: Element finding utilities

### Test Data
- `testData.ts`: Test data for data-driven tests

##  Best Practices Demonstrated

1. **Separation of Concerns**: Clear distinction between page structure, business logic, and test data
2. **Reusability**: Common actions abstracted into helper classes
3. **Maintainability**: Easy to update locators and test logic
4. **Scalability**: Framework can easily accommodate new test cases
5. **Debugging**: Comprehensive logging and error messages
6. **Reporting**: Multiple report formats for different audiences

##  Test Execution Flow

```
Test File → Steps Class → Page Object → Helper Classes → Browser Actions
```

1. **Test File**: Defines test scenarios and assertions
2. **Steps Class**: Contains business logic and workflows
3. **Page Object**: Manages page elements and basic interactions
4. **Helper Classes**: Provide common utilities and smart actions
5. **Browser Actions**: Actual Playwright browser interactions

##  Extending the Framework

### Adding New Tests
1. Create test data in `utils/testData.ts`
2. Add new page objects if needed in `ui/pages/`
3. Create or extend step classes in `ui/steps/`
4. Write test file in `tests/`

### Adding New Pages
1. Create new page class extending `BasePage`
2. Define locators and basic page methods
3. Create corresponding step class for business logic

##  Demo Preparation

For interview demonstration:

1. **Show Framework Structure**: Explain the POM pattern and architecture
2. **Run Tests**: Execute tests in headed mode to show browser automation
3. **Show Reports**: Display HTML and Allure reports
4. **Explain Code**: Walk through page objects, steps, and test files
5. **Demonstrate Debugging**: Show how to debug failing tests
6. **Discuss Scalability**: Explain how to add new tests and pages

##  Metrics & Coverage

The framework provides:
- Test execution time tracking
- Pass/fail rates
- Screenshot capture on failures
- Video recording for debugging
- Detailed error messages with context

##  Contributing

When extending this framework:
1. Follow the existing patterns and naming conventions
2. Add appropriate error handling and logging
3. Update documentation for new features
4. Ensure tests are independent and can run in any order

---

**Framework Author**: Test Engineer  
**Created**: 2025  
**Purpose**: Technical Assessment - TMDB Test Automation