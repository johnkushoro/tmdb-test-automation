import { WaitHelper } from '@helpers/WaitHelper';
import { Page } from '@playwright/test';
import { getBaseUrl } from '../config/EnvConfig';

/**
 * Base Page class that all page objects extend
 *
 * For Junior Developers:
 * - This is the parent class for all page objects (HomePage, ActorProfilePage, etc.)
 * - It provides common functionality that all pages need
 * - The Page Object Model pattern keeps test logic separate from page interactions
 * - All page classes should extend this to get common functionality
 */
export class BasePage {
    /**
     * WaitHelper instance - shared across all page objects to avoid duplication
     * Public so that other classes (like SearchSteps) can reuse it
     */
    public waitHelper: WaitHelper;
    
    /** Base URL for the application - loaded from environment config */
    protected baseUrl: string;

    constructor(protected page: Page) {
        // Initialize shared helper - this prevents creating multiple WaitHelper instances
        this.waitHelper = new WaitHelper(page);
        this.baseUrl = getBaseUrl();
    }

    /**
     * Navigate to a specific path on the website
     * @param path - Optional path to append to base URL (e.g., '/person/123')
     */
    async navigateTo(path: string = ''): Promise<void> {
        const url = path ? `${this.baseUrl}${path}` : this.baseUrl;
        await this.page.goto(url);
    }

    /**
     * Wait for page to finish loading
     * Uses 'domcontentloaded' which is faster than 'load' and sufficient for most cases
     */
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }
}