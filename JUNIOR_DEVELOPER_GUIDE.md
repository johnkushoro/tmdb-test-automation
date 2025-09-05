# Junior Developer Guide - TMDB Test Automation

## 📚 Overview

This guide explains the improved codebase structure and helps junior developers understand the patterns and principles used in this Playwright test automation project.

## 🏗️ Architecture Overview

### Page Object Model (POM)
We use the Page Object Model pattern to separate test logic from page interactions:

```
ui/
├── base/BasePage.ts          # Common functionality for all pages
├── pages/HomePage.ts         # TMDB homepage interactions
├── pages/ActorProfilePage.ts # Actor profile page interactions
├── steps/SearchSteps.ts      # Business logic for search workflows
└── helpers/                  # Utility classes
```

### Key Principles Applied

1. **DRY (Don't Repeat Yourself)**: Eliminated duplicate code
2. **Single Responsibility**: Each class has one clear purpose
3. **Reusability**: Shared components like WaitHelper are reused
4. **Maintainability**: Clear structure and comprehensive comments

## 🔧 Code Improvements Made

### 1. Removed Duplicate Code

**Before**: Multiple similar methods in HomePage
```typescript
getPersonCardByName(name: string): Locator { /* same logic */ }
getPersonLinkByName(name: string): Locator { /* same logic */ }
```

**After**: Single method with clear purpose
```typescript
getPersonLinkByName(name: string): Locator {
    return this.page.locator('a').filter({ hasText: name }).first();
}
```

### 2. Consolidated Helper Classes

**Before**: Multiple WaitHelper instances created separately
```typescript
// In SearchSteps
this.waitHelper = new WaitHelper(page);
// In ActionHelper  
constructor(private page: Page, private wait = new WaitHelper(page))
```

**After**: Shared WaitHelper instance from BasePage
```typescript
// In SearchSteps
this.actions = new ActionHelper(page, this.homePage.waitHelper);
```

### 3. Unified Logging System

**Before**: Multiple separate logging methods
```typescript
logAction(action: string, details?: string): void
logStep(stepNumber: number, description: string): void  
logSection(title: string): void
```

**After**: Unified logging with type parameter
```typescript
log(type: 'action' | 'step' | 'section', message: string, details?: string | number): void
```

### 4. Centralized Test Data

**Before**: Scattered constants and potential typos
```typescript
// Different files had different actor names
const actor = "Keanu Reeves";  // Potential for typos
```

**After**: Centralized constants with helper functions
```typescript
// In testData.ts
export const ACTORS = {
    KEANU_REEVES: "Keanu Reeves",
    TJ_NEWTON: "T.J. Newton",
} as const;

export function getSearchKeywordForActor(actorName: string): string {
    // Maps actors to their search keywords
}
```

## 📁 File Structure Explained

### Core Files

| File | Purpose | Key Features |
|------|---------|--------------|
| `BasePage.ts` | Base class for all page objects | Shared WaitHelper, common navigation |
| `ActionHelper.ts` | Common UI interactions | Click, fill, wait, assertions |
| `WaitHelper.ts` | Advanced waiting strategies | Network idle, element stability |
| `SearchSteps.ts` | Business logic for search flows | High-level test workflows |

### Test Files

| File | Purpose | Pattern Used |
|------|---------|--------------|
| `test_actor_search_results_contain_expected_person.spec.ts` | Search functionality tests | Data-driven testing |
| `test_actor_profile_information_displayed.spec.ts` | Profile verification tests | Page Object Model |

### Configuration

| File | Purpose | Benefits |
|------|---------|----------|
| `EnvConfig.ts` | Environment settings | Centralized configuration, fallback values |
| `testData.ts` | Test data management | Type safety, reusability, consistency |

## 🎯 Best Practices for Junior Developers

### 1. Always Use Type Safety
```typescript
// Good: Use interfaces for type safety
interface SearchTestData {
    searchKeyword: string;
    expectedPerson: string;
}

// Bad: Using any or no types
const testData: any = { /* ... */ };
```

### 2. Follow the Page Object Pattern
```typescript
// Good: Keep locators in page objects
class HomePage extends BasePage {
    private readonly searchInput = this.page.locator('input[name="query"]');
    
    getSearchInput(): Locator {
        return this.searchInput;
    }
}

// Bad: Locators in test files
test('search test', async ({ page }) => {
    await page.locator('input[name="query"]').fill('search term');
});
```

### 3. Use Descriptive Method Names
```typescript
// Good: Clear intent
async verifyPersonInSearchResults(expectedPersonName: string): Promise<void>

// Bad: Unclear purpose  
async check(name: string): Promise<void>
```

### 4. Add Helpful Comments
```typescript
/**
 * Wait for search results to load with fallback options
 * @param primaryLocator - Main locator to wait for
 * @param fallbackLocator - Alternative locator if primary fails
 * @param timeout - Maximum wait time in milliseconds
 */
async waitForSearchResults(primaryLocator: Locator, fallbackLocator: Locator, timeout = 10000): Promise<void>
```

## 🚀 How to Add New Tests

### 1. Adding a New Actor Test
```typescript
// 1. Add actor to testData.ts
export const ACTORS = {
    KEANU_REEVES: "Keanu Reeves",
    NEW_ACTOR: "New Actor Name",  // Add here
} as const;

// 2. Add search keyword mapping
export function getSearchKeywordForActor(actorName: string): string {
    const searchMap: Record<string, string> = {
        [ACTORS.NEW_ACTOR]: "New Actor",  // Add mapping
        // ... existing mappings
    };
    return searchMap[actorName] || actorName;
}

// 3. Use in test
test('new_actor_test', async ({ page }) => {
    await searchSteps.performDataDrivenSearch(
        getSearchKeywordForActor(ACTORS.NEW_ACTOR), 
        ACTORS.NEW_ACTOR
    );
});
```

### 2. Adding a New Page Object
```typescript
// 1. Create new page class extending BasePage
export class NewPage extends BasePage {
    constructor(page: Page) {
        super(page);  // Always call super()
    }
    
    // Add locators as private readonly
    private readonly newElement = this.page.locator('.new-element');
    
    // Provide getter methods
    getNewElement(): Locator {
        return this.newElement;
    }
}

// 2. Use in SearchSteps or create new Steps class
```

## 🔍 Debugging Tips

### 1. Use the Logging System
```typescript
// Log actions for debugging
this.actions.log('action', 'Searching for actor', actorName);
this.actions.log('step', 'Navigate to homepage', 1);
this.actions.log('section', 'Starting Search Tests');
```

### 2. Check Element Visibility
```typescript
// Use exists() method to check if elements are present
const isVisible = await this.actions.exists(locator, 5000);
console.log(`Element visible: ${isVisible}`);
```

### 3. Wait for Stability
```typescript
// Use waitForElement with stability option for dynamic content
await this.waitHelper.waitForElement(locator, { 
    state: 'visible', 
    timeout: 10000, 
    stable: true 
});
```

## 📋 Common Patterns

### Data-Driven Testing
```typescript
// Define test data
const testCases = [
    { input: "search1", expected: "result1" },
    { input: "search2", expected: "result2" },
];

// Execute all test cases
for (const testCase of testCases) {
    await searchSteps.performDataDrivenSearch(testCase.input, testCase.expected);
}
```

### Error Handling with Fallbacks
```typescript
// Try primary approach, fall back to alternative
try {
    await this.waitForElement(primaryLocator, { timeout });
} catch {
    await this.waitForElement(fallbackLocator, { timeout });
}
```

### Reusable Assertions
```typescript
// Create reusable assertion methods
async expectVisible(locator: Locator, message?: string, timeout = 5000): Promise<void> {
    await locator.first().waitFor({ state: 'visible', timeout });
    await expect(locator.first(), message).toBeVisible();
}
```

## 🎓 Learning Resources

1. **Playwright Documentation**: https://playwright.dev/
2. **Page Object Model**: Design pattern for maintainable tests
3. **TypeScript**: Type safety and better IDE support
4. **Test Automation Pyramid**: Understanding different test levels

## 🤝 Contributing

When adding new code:
1. Follow existing patterns and naming conventions
2. Add comprehensive comments for complex logic
3. Use TypeScript types and interfaces
4. Reuse existing helpers and utilities
5. Write tests that are easy to understand and maintain

Remember: Code is read more often than it's written. Make it clear for the next developer!