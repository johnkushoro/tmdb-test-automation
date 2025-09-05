import { test, expect, Page } from '@playwright/test';
import { ACTORS } from '@utils/testData';
import { SearchSteps } from '@steps/SearchSteps';

/**
 * Test Case 1: Verify Actor Profile Information is Displayed
 *
 * This test verifies that when searching for an actor and navigating to their profile,
 * all relevant information is displayed including name, biography, image, and known for titles.
 *
 * - This test uses the Page Object Model pattern
 * - SearchSteps contains all the business logic
 * - ACTORS constant ensures consistent actor names across tests
 */

test.describe('Actor Profile Information Display Tests', () => {
    let searchSteps: SearchSteps;

    test.beforeEach(async ({ page }) => {
        // Initialize SearchSteps for each test
        searchSteps = new SearchSteps(page);
    });

    test('test_actor_profile_information_displayed - Keanu Reeves', async ({ page }: { page: Page }) => {
        // Use centralized actor constant to avoid typos
        const actorName = ACTORS.KEANU_REEVES;

        // Perform complete actor profile information verification test
        await searchSteps.performActorProfileInformationTest(actorName);
    });

    test('test_actor_profile_information_displayed - Jim Carrey', async ({ page }: { page: Page }) => {
        // Example of testing with a different actor
        const actorName = ACTORS.JIM_CARREY;

        // Perform complete actor profile information verification test
        await searchSteps.performActorProfileInformationTest(actorName);
    });

    test('test_actor_profile_information_displayed - Alternative Actor', async ({ page }: { page: Page }) => {
        // Example of testing with a different actor
        const actorName = ACTORS.LEONARDO_DICAPRIO;

        // Perform complete actor profile information verification test
        await searchSteps.performActorProfileInformationTest(actorName);
    });
});