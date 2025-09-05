import { test, expect, Page } from '@playwright/test';
import {ACTORS, getSearchKeywordForActor, searchTestData} from '@utils/testData';
import { SearchSteps } from '@steps/SearchSteps';

/**
 * Test Case 2: Verify Search Results Contain Expected Person
 *
 * This test verifies search functionality by testing multiple search keywords
 * and ensuring the expected person appears in results.
 *
 * - Data-driven testing: Uses searchTestData array to run multiple test cases
 * - Page Object Model: SearchSteps contains all business logic
 * - DRY Principle: Avoids duplicate test code by using helper functions
 */

test.describe('Actor Search Results Tests', () => {
    let searchSteps: SearchSteps;

    test.beforeEach(async ({ page }) => {
        // Initialize SearchSteps for each test - this ensures clean state
        searchSteps = new SearchSteps(page);
    });

    /**
     * Data-driven test that runs all test cases from searchTestData
     * This is the main test - others are for specific scenarios
     */
    test('search_results_contain_expected_person_data_driven', async ({ page }: { page: Page }) => {
        // Execute all data-driven test cases using the steps class
        await searchSteps.executeDataDrivenSearchTests(searchTestData);
    });

    /**
     * Individual test cases for specific scenarios
     * These provide better isolation and clearer failure reporting
     */
    test('search_by_partial_name_t_newton', async ({ page }: { page: Page }) => {
        const keyword = getSearchKeywordForActor(ACTORS.TJ_NEWTON);
        await searchSteps.performDataDrivenSearch(keyword, ACTORS.TJ_NEWTON);
    });

    test('search_by_last_name_reeves', async ({ page }: { page: Page }) => {
        const keyword = getSearchKeywordForActor(ACTORS.KEANU_REEVES);
        await searchSteps.performDataDrivenSearch(keyword, ACTORS.KEANU_REEVES);
    });

    test('search_by_full_name_keanu_reeves', async ({ page }: { page: Page }) => {
        // Test searching with full name
        await searchSteps.performDataDrivenSearch(ACTORS.KEANU_REEVES, ACTORS.KEANU_REEVES);
    });

    /**
     * Edge case testing for search functionality
     * Tests various search scenarios like case sensitivity, partial matches, etc.
     */
    test('search_edge_cases', async ({ page }: { page: Page }) => {
        await searchSteps.performSearchEdgeCasesTest();
    });
});