import { BasePage } from "../base/BasePage";
import { Locator, Page } from "@playwright/test";

/**
 * TMDB Homepage Page Object
 * Contains only locators and basic getters - business logic is in SearchSteps
 */
export class HomePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // Page locators
    private readonly peopleFilter = this.page.locator('a#person[title="People"]');
    private readonly cookieAcceptButton = this.page.getByRole('button', { name: 'Accept All Cookies' });
    private readonly searchInput = this.page.locator('input[name="query"]').first();
    private readonly searchResults = this.page.locator('.search_results.person');
    private readonly mainSearchResults = this.page.locator('section.main_content.search_results');

    // Locator getters
    getSearchInput(): Locator {
        return this.searchInput;
    }

    getSearchResults(): Locator {
        return this.searchResults;
    }

    getMainSearchResults(): Locator {
        return this.mainSearchResults;
    }

    getPeopleFilter(): Locator {
        return this.peopleFilter;
    }

    getCookieAcceptButton(): Locator {
        return this.cookieAcceptButton;
    }

    // Dynamic locator getters
    /**
     * Get a person link by name (for search results)
     * @param name - The person's name to search for
     * @returns Locator for the person's link
     */
    getPersonLinkByName(name: string): Locator {
        return this.page.locator('a').filter({ hasText: name }).first();
    }

    getPersonLinks(): Locator {
        return this.page.locator('.search_results.person a[href*="/person/"]');
    }
}