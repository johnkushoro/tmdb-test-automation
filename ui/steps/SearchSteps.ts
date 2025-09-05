import { ActionHelper } from '@helpers/ActionHelper';
import { ApiHelper } from '@helpers/ApiHelper';
import { Locator, Page, expect } from "@playwright/test";
import { HomePage } from "@pages/HomePage";
import { ActorProfilePage } from "@pages/ActorProfilePage";
import { WaitHelper } from "@helpers/WaitHelper";
import { SearchTestData } from "@utils/testData";
import { TIMEOUTS } from "@config/TimeoutConfig";

/**
 * Search Steps - Business logic for search functionality
 * Refactored for better readability and reusability
 */
export class SearchSteps {
    private homePage: HomePage;
    private actorProfilePage: ActorProfilePage;
    private actions: ActionHelper;
    private apiHelper: ApiHelper;

    constructor(private page: Page) {
        this.homePage = new HomePage(page);
        this.actorProfilePage = new ActorProfilePage(page);
        this.apiHelper = new ApiHelper(page);
        // Reuse the WaitHelper from BasePage to avoid duplication
        this.actions = new ActionHelper(page, this.homePage.waitHelper);
    }

    // Getter for waitHelper to maintain compatibility
    private get waitHelper(): WaitHelper {
        return this.homePage.waitHelper;
    }

    // ========== CORE NAVIGATION METHODS ==========

    /**
     * Navigate to TMDB homepage and handle cookie consent
     */
    async navigateToHomepage(): Promise<void> {
        await this.homePage.navigateTo();
        await this.actions.dismissIfVisible(this.homePage.getCookieAcceptButton(), TIMEOUTS.COOKIE_DISMISSAL);
        await this.homePage.waitForPageLoad();
    }

    /**
     * Wait for actor profile page to load completely
     */
    async waitForActorProfilePageLoad(): Promise<void> {
        await this.actorProfilePage.waitForPageLoad();
        await this.actions.expectVisible(this.actorProfilePage.getActorName(), 'Actor name should be visible', TIMEOUTS.ACTOR_NAME_VISIBLE);
    }

    // ========== SEARCH OPERATIONS ==========

    /**
     * Perform search for an actor
     */
    async searchForActor(actorName: string): Promise<void> {
        this.actions.logAction('Searching for actor', actorName);
        await this.actions.typeAndSubmit(this.homePage.getSearchInput(), actorName, 'Enter');
    }

    /**
     * Apply people filter to search results
     */
    async filterSearchResultsToPeople(): Promise<void> {
        this.actions.logAction('Applying people filter');
        await this.actions.click(this.homePage.getPeopleFilter(), { waitForIdle: true });
    }

    /**
     * Wait for search results to load with fallback
     */
    async waitForSearchResults(): Promise<void> {
        await this.waitHelper.waitForSearchResults(
            this.homePage.getSearchResults(),
            this.homePage.getMainSearchResults(),
            TIMEOUTS.SEARCH_RESULTS_LOAD
        );
    }

    // ========== SEARCH RESULT VERIFICATION ==========

    /**
     * Check if person exists in search results
     */
    async isPersonInResults(name: string): Promise<boolean> {
        return this.actions.exists(this.homePage.getPersonLinkByName(name), TIMEOUTS.PERSON_EXISTENCE_CHECK);
    }

    /**
     * Get all person names from search results
     */
    async getAllPersonNames(): Promise<string[]> {
        return this.actions.getAllTexts(this.homePage.getPersonLinks());
    }

    /**
     * Get all person names from current results with proper waiting
     */
    async getAllPersonNamesFromResults(): Promise<string[]> {
        await this.waitForSearchResults();
        return await this.getAllPersonNames();
    }

    /**
     * Verify that expected person appears in search results
     */
    async verifyPersonInSearchResults(expectedPersonName: string): Promise<void> {
        this.actions.logAction('Looking for person in results', expectedPersonName);

        await this.waitForSearchResults();
        
        const isPersonFound = await this.isPersonInResults(expectedPersonName);
        expect(isPersonFound, `${expectedPersonName} not found in results`).toBeTruthy();

        this.actions.logAction('Person found', expectedPersonName);
    }

    /**
     * Click on person from search results
     */
    async clickOnPersonFromResults(personName: string): Promise<void> {
        this.actions.logAction('Clicking on person', personName);
        await this.actions.click(this.homePage.getPersonLinkByName(personName), { waitForIdle: true });
    }

    // ========== PROFILE VERIFICATION ==========

    /**
     * Check if actor name is displayed
     */
    async isActorNameDisplayed(): Promise<boolean> {
        return this.actions.exists(this.actorProfilePage.getActorName(), TIMEOUTS.ACTOR_NAME_VISIBLE);
    }

    /**
     * Check if actor image is displayed
     */
    async isActorImageDisplayed(): Promise<boolean> {
        return this.actions.exists(this.actorProfilePage.getActorImage(), TIMEOUTS.ACTOR_IMAGE_VISIBLE);
    }

    /**
     * Check if biography has content
     */
    async isBiographyDisplayed(): Promise<boolean> {
        return this.actions.hasTextContent(this.actorProfilePage.getBiography(), TIMEOUTS.BIOGRAPHY_VISIBLE);
    }

    /**
     * Check if known for section is displayed with fallback
     */
    async isKnownForDisplayed(): Promise<boolean> {
        return this.actions.existsWithFallback([
            this.actorProfilePage.getKnownForHeading(),
            this.actorProfilePage.getKnownForSection()
        ], TIMEOUTS.KNOWN_FOR_VISIBLE);
    }

    /**
     * Get actor name text
     */
    async getActorNameText(): Promise<string> {
        return this.actions.getTextContent(this.actorProfilePage.getActorName());
    }

    /**
     * Get known for titles with multiple approaches
     */
    async getKnownForTitles(): Promise<string[]> {
        try {
            // Approach 1: Look for movie links after "Known For" heading
            const movieLinks = this.actorProfilePage.getMovieLinks();
            let titles = await this.actions.getAllTexts(movieLinks);

            // If no titles found, try fallback approach
            if (titles.length === 0) {
                const allMovieLinks = this.actorProfilePage.getAllMovieLinks();
                const allTitles = await this.actions.getAllTexts(allMovieLinks);
                // Take first 8 movie links as they are likely the "Known For" movies
                titles = allTitles.slice(0, 8);
            }

            return titles;
        } catch (error) {
            console.log('Error getting known for titles:', error);
            return [];
        }
    }

    /**
     * Verify all profile information is displayed
     */
    async verifyProfileInformationDisplayed(): Promise<{
        name: boolean;
        image: boolean;
        biography: boolean;
        knownFor: boolean;
    }> {
        return {
            name: await this.isActorNameDisplayed(),
            image: await this.isActorImageDisplayed(),
            biography: await this.isBiographyDisplayed(),
            knownFor: await this.isKnownForDisplayed()
        };
    }

    /**
     * Comprehensive actor profile verification
     */
    async verifyActorProfileInformation(expectedActorName: string): Promise<void> {
        this.actions.logAction('Checking profile for actor', expectedActorName);

        await this.waitForActorProfilePageLoad();
        const profileInfo = await this.verifyProfileInformationDisplayed();

        // Verify all required information is present
        expect(profileInfo.name, 'Actor name should be displayed').toBeTruthy();
        expect(profileInfo.image, 'Actor image should be displayed').toBeTruthy();
        expect(profileInfo.biography, 'Biography should be displayed').toBeTruthy();
        expect(profileInfo.knownFor, 'Known for section should be displayed').toBeTruthy();

        // Verify known for titles exist
        const knownForTitles = await this.getKnownForTitles();
        expect(knownForTitles.length, 'Should have known for titles').toBeGreaterThan(0);

        // Verify actor name matches expected
        const displayedName = await this.getActorNameText();
        expect(displayedName.toLowerCase(), `Name should contain ${expectedActorName}`)
            .toContain(expectedActorName.toLowerCase());

        this.actions.logAction('Profile verified for actor', expectedActorName);
    }

    // ========== UTILITY METHODS ==========

    /**
     * Generic visibility check (alias for actions.exists)
     */
    async isVisible(locator: Locator, timeout = TIMEOUTS.DEFAULT_VISIBILITY): Promise<boolean> {
        return this.actions.exists(locator, timeout);
    }

    /**
     * Log search results for debugging
     */
    async logSearchResults(): Promise<void> {
        const personNames = await this.getAllPersonNamesFromResults();
        console.log('Search Results:');
        personNames.forEach((name, index) => {
            console.log(`  ${index + 1}. ${name}`);
        });
    }

    // ========== HIGH-LEVEL TEST WORKFLOWS ==========

    /**
     * Complete data-driven search workflow
     */
    async performDataDrivenSearch(searchKeyword: string, expectedPerson: string): Promise<void> {
        this.actions.logSection('Testing Search');
        this.actions.logAction('Search keyword', searchKeyword);
        this.actions.logAction('Expected person', expectedPerson);

        await this.navigateToHomepage();
        await this.searchForActor(searchKeyword);
        await this.filterSearchResultsToPeople();
        await this.verifyPersonInSearchResults(expectedPerson);

        this.actions.logAction('Search test completed successfully');
    }

    /**
     * Complete search test with detailed logging
     */
    async performCompleteSearchTest(searchKeyword: string, expectedPerson: string): Promise<void> {
        this.actions.logSection(`Testing: "${searchKeyword}" -> "${expectedPerson}"`);

        await this.verifyHomepageNavigation();
        await this.performSearchWithVerification(searchKeyword);
        await this.applyPeopleFilterWithVerification();
        await this.verifyPersonInResultsWithLogging(expectedPerson);
        await this.logSearchResultsForDebugging();

        this.actions.logAction('Test completed successfully');
    }

    /**
     * Complete actor profile information test with API validation
     */
    async performActorProfileInformationTest(actorName: string): Promise<void> {
        this.actions.logSection(`Testing Profile for: ${actorName}`);

        this.actions.logStep(1, 'Navigate to homepage');
        await this.navigateToHomepage();
        await this.actions.expectUrl(/themoviedb\.org/);
        this.actions.logAction('Homepage loaded');

        this.actions.logStep(2, `Search for "${actorName}"`);
        await this.searchForActor(actorName);
        this.actions.logAction('Search completed');

        this.actions.logStep(3, 'Click on actor with page load validation');
        await this.apiHelper.validateNavigationLoad(
            async () => {
                await this.clickOnPersonFromResults(actorName);
            },
            /\/person\/\d+/ // Expect to be on an actor profile page
        );
        this.actions.logAction('Actor clicked and page loaded successfully');

        this.actions.logStep(4, 'Verify profile page loaded and information displayed');
        await this.apiHelper.validateActorProfilePageLoad(actorName);
        await this.verifyActorProfileInformation(actorName);
        this.actions.logAction('Profile verified');

        await this.waitHelper.waitForUrlPattern(/\/person\//, TIMEOUTS.URL_PATTERN_MATCH);
        this.actions.logAction('Profile page confirmed');

        this.actions.logAction('Profile test completed successfully with page load validation');
    }

    /**
     * Test search edge cases
     */
    async performSearchEdgeCasesTest(): Promise<void> {
        this.actions.logSection('Testing Edge Cases');

        // Test lowercase search
        this.actions.logAction('Testing lowercase search');
        await this.navigateToHomepage();
        await this.searchForActor("keanu reeves");
        await this.filterSearchResultsToPeople();
        await this.verifyPersonInSearchResults("Keanu Reeves");
        this.actions.logAction('Lowercase search works');

        // Test partial name search
        this.actions.logAction('Testing partial name search');
        await this.navigateToHomepage();
        await this.searchForActor("Reeves");
        await this.filterSearchResultsToPeople();
        await this.verifyPersonInSearchResults("Keanu Reeves");
        this.actions.logAction('Partial name search works');

        this.actions.logAction('Edge cases testing completed');
    }

    // ========== INDIVIDUAL WORKFLOW STEPS ==========

    /**
     * Navigate and verify homepage
     */
    async verifyHomepageNavigation(): Promise<void> {
        this.actions.logAction('Navigating to TMDB homepage');
        await this.navigateToHomepage();
        await this.actions.expectUrl(/themoviedb\.org/);
        this.actions.logAction('Homepage loaded successfully');
    }

    /**
     * Search with verification
     */
    async performSearchWithVerification(searchKeyword: string): Promise<void> {
        this.actions.logAction('Performing search', searchKeyword);
        await this.searchForActor(searchKeyword);
        this.actions.logAction('Search completed');
    }

    /**
     * Apply people filter with verification
     */
    async applyPeopleFilterWithVerification(): Promise<void> {
        this.actions.logAction('Applying people filter');
        await this.filterSearchResultsToPeople();
        this.actions.logAction('People filter applied');
    }

    /**
     * Verify person in results with logging
     */
    async verifyPersonInResultsWithLogging(expectedPerson: string): Promise<void> {
        this.actions.logAction('Verifying person in results', expectedPerson);
        await this.verifyPersonInSearchResults(expectedPerson);
        this.actions.logAction('Person verification completed');
    }

    /**
     * Log search results for debugging
     */
    async logSearchResultsForDebugging(): Promise<void> {
        this.actions.logAction('Logging search results for debugging');
        await this.logSearchResults();
    }

    // ========== DATA-DRIVEN TEST METHODS ==========
    // Force TypeScript language server refresh - updated

    /**
     * Execute data-driven search tests for multiple test cases
     */
    async executeDataDrivenSearchTests(testDataArray: SearchTestData[]): Promise<void> {
        this.actions.logSection('Executing Data-Driven Search Tests');
        
        for (const testData of testDataArray) {
            const { searchKeyword, expectedPerson } = testData;
            
            this.actions.logAction('Starting test case', `${searchKeyword} -> ${expectedPerson}`);
            
            try {
                await this.performCompleteSearchTest(searchKeyword, expectedPerson);
                this.actions.logAction('Test case passed', `${searchKeyword} -> ${expectedPerson}`);
            } catch (error) {
                this.actions.logAction('Test case failed', `${searchKeyword} -> ${expectedPerson}: ${error}`);
                throw error;
            }
        }
        
        this.actions.logAction('All data-driven tests completed successfully');
    }

    /**
     * Execute a single data-driven test case
     */
    async executeDataDrivenSearchTest(testData: SearchTestData): Promise<void> {
        const { searchKeyword, expectedPerson } = testData;
        
        this.actions.logAction('Executing single test case', `${searchKeyword} -> ${expectedPerson}`);
        await this.performCompleteSearchTest(searchKeyword, expectedPerson);
    }

    // ========== API VALIDATION METHODS ==========

    /**
     * Validate API responses for actor profile page
     */
    async validateActorProfilePageLoad(actorName: string): Promise<void> {
        this.actions.logAction('Validating page load for actor profile', actorName);
        await this.apiHelper.validateActorProfilePageLoad(actorName);
        this.actions.logAction('Page load validation completed successfully');
    }

    /**
     * Validate network requests during search operation
     */
    async validateSearchPageLoad(searchTerm: string): Promise<void> {
        this.actions.logAction('Validating search page load', searchTerm);
        
        await this.apiHelper.validateNavigationLoad(
            async () => {
                await this.searchForActor(searchTerm);
                await this.filterSearchResultsToPeople();
            }
        );
        
        await this.apiHelper.validateSearchResultsPageLoad(searchTerm);
        this.actions.logAction('Search page load validation completed');
    }

    /**
     * Perform complete actor profile test with comprehensive API validation
     */
    async performActorProfileTestWithPageLoadValidation(actorName: string): Promise<void> {
        this.actions.logSection(`Complete Page Load Validation Test for: ${actorName}`);

        try {
            this.actions.logStep(1, 'Navigate to homepage with validation');
            await this.navigateToHomepage();
            await this.apiHelper.validateHomepageLoad();
            await this.actions.expectUrl(/themoviedb\.org/);

            this.actions.logStep(2, 'Search with page load validation');
            await this.validateSearchPageLoad(actorName);

            this.actions.logStep(3, 'Verify search results');
            await this.verifyPersonInSearchResults(actorName);

            this.actions.logStep(4, 'Navigate to profile with page load validation');
            await this.apiHelper.validateNavigationLoad(
                async () => {
                    await this.clickOnPersonFromResults(actorName);
                    await this.waitForActorProfilePageLoad();
                },
                /\/person\/\d+/
            );

            this.actions.logStep(5, 'Verify profile page and information');
            await this.apiHelper.validateActorProfilePageLoad(actorName);
            await this.verifyActorProfileInformation(actorName);

            this.actions.logAction('Complete page load validation test passed successfully');

        } catch (error) {
            this.actions.logAction('Page load validation test failed', String(error));
            throw error;
        } finally {
            // Clean up
            this.apiHelper.cleanup();
        }
    }

    /**
     * Clean up resources and event listeners
     */
    cleanup(): void {
        this.apiHelper.cleanup();
    }
}
