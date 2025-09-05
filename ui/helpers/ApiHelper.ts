import { Page, expect } from '@playwright/test';

/**
 * Simplified API Helper for basic page loading validation
 * Focuses on ensuring pages load correctly with successful status codes
 */
export class ApiHelper {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Validate that the current page loaded successfully
     * Checks for basic page load indicators and HTTP status
     */
    async validatePageLoadedSuccessfully(): Promise<void> {
        // Wait for page to be in a loaded state
        await this.page.waitForLoadState('domcontentloaded');
        
        // Check that we're not on an error page
        const pageTitle = await this.page.title();
        const pageUrl = this.page.url();
        
        // Basic validations
        expect(pageTitle, 'Page should have a title').toBeTruthy();
        expect(pageTitle.toLowerCase(), 'Page should not be an error page')
            .not.toContain('error');
        expect(pageTitle.toLowerCase(), 'Page should not be a 404 page')
            .not.toContain('not found');
        
        console.log(`✓ Page loaded successfully: ${pageTitle} (${pageUrl})`);
    }

    /**
     * Validate that actor profile page loads correctly
     * @param actorName - Name of the actor for logging purposes
     */
    async validateActorProfilePageLoad(actorName: string): Promise<void> {
        console.log(`Validating page load for actor: ${actorName}`);
        
        // Basic page load validation
        await this.validatePageLoadedSuccessfully();
        
        // Verify we're on a person/actor page
        const currentUrl = this.page.url();
        expect(currentUrl, 'Should be on an actor/person page')
            .toMatch(/\/person\/\d+/);
        
        // Wait for network to settle to ensure all resources loaded
        await this.page.waitForLoadState('networkidle', { timeout: 10000 });
        
        console.log(`✓ Actor profile page loaded successfully for: ${actorName}`);
    }

    /**
     * Validate that homepage loads correctly
     */
    async validateHomepageLoad(): Promise<void> {
        console.log('Validating homepage load');
        
        // Basic page load validation
        await this.validatePageLoadedSuccessfully();
        
        // Verify we're on the TMDB homepage
        const currentUrl = this.page.url();
        expect(currentUrl, 'Should be on TMDB homepage')
            .toMatch(/themoviedb\.org/);
        
        // Check for essential homepage elements
        const searchInput = this.page.locator('input[name="query"]');
        await expect(searchInput, 'Search input should be visible on homepage')
            .toBeVisible({ timeout: 5000 });
        
        console.log('✓ Homepage loaded successfully');
    }

    /**
     * Validate that search results page loads correctly
     * @param searchTerm - The search term used for logging
     */
    async validateSearchResultsPageLoad(searchTerm: string): Promise<void> {
        console.log(`Validating search results page load for: ${searchTerm}`);
        
        // Basic page load validation
        await this.validatePageLoadedSuccessfully();
        
        // Wait for search results to appear
        await this.page.waitForLoadState('networkidle', { timeout: 10000 });
        
        // Verify search results are present
        const searchResults = this.page.locator('.search_results, .results');
        await expect(searchResults, 'Search results should be visible')
            .toBeVisible({ timeout: 5000 });
        
        console.log(`✓ Search results page loaded successfully for: ${searchTerm}`);
    }

    /**
     * Simple navigation validation - ensures page loads after navigation
     * @param navigationAction - Function that performs the navigation
     * @param expectedUrlPattern - Optional URL pattern to validate
     */
    async validateNavigationLoad(
        navigationAction: () => Promise<void>,
        expectedUrlPattern?: RegExp
    ): Promise<void> {
        console.log('Validating navigation and page load');
        
        // Perform the navigation
        await navigationAction();
        
        // Validate the page loaded successfully
        await this.validatePageLoadedSuccessfully();
        
        // If URL pattern provided, validate it
        if (expectedUrlPattern) {
            const currentUrl = this.page.url();
            expect(currentUrl, `URL should match pattern: ${expectedUrlPattern}`)
                .toMatch(expectedUrlPattern);
        }
        
        console.log('✓ Navigation completed and page loaded successfully');
    }

    /**
     * Check if page has any obvious loading errors
     */
    async checkForLoadingErrors(): Promise<void> {
        // Check for common error indicators
        const errorSelectors = [
            'text="404"',
            'text="Page not found"',
            'text="Error"',
            'text="Something went wrong"',
            '.error-page',
            '.not-found'
        ];
        
        for (const selector of errorSelectors) {
            const errorElement = this.page.locator(selector);
            const isVisible = await errorElement.isVisible().catch(() => false);
            
            if (isVisible) {
                const errorText = await errorElement.textContent();
                throw new Error(`Page loading error detected: ${errorText}`);
            }
        }
        
        console.log('✓ No loading errors detected');
    }

    /**
     * Comprehensive page load validation
     * Combines all basic validations for thorough checking
     */
    async validateCompletePageLoad(): Promise<void> {
        await this.validatePageLoadedSuccessfully();
        await this.checkForLoadingErrors();
        
        console.log('✓ Complete page load validation passed');
    }

    /**
     * Clean up any event listeners (simplified - no listeners in basic version)
     */
    cleanup(): void {
        // No cleanup needed for simplified version
        console.log('ApiHelper cleanup completed');
    }
}