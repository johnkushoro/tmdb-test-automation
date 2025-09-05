import { BasePage } from "../base/BasePage";
import { Locator, Page } from "@playwright/test";

/**
 * TMDB Actor Profile Page Object
 * Contains only locators and basic getters - business logic is in ActorProfileSteps
 */
export class ActorProfilePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // Page locators
    private readonly actorName = this.page.locator('h2.title, h1.title, .name');
    private readonly actorImage = this.page.locator('.profile img, .poster img');
    private readonly biography = this.page.locator('.biography, .overview');
    private readonly knownForSection = this.page.locator('h3:text("Known For"), .known_for, .credits');
    private readonly knownForHeading = this.page.locator('h3:text("Known For")');
    private readonly movieLinks = this.page.locator('h3:text("Known For") ~ * a[href*="/movie/"]');
    private readonly allMovieLinks = this.page.locator('a[href*="/movie/"]');

    // Alternative selectors
    private readonly actorNameAlt = this.page.locator('[data-testid="actor-name"], .person_name');
    private readonly biographyAlt = this.page.locator('[data-testid="biography"], .person_biography');

    // Locator getters
    getActorName(): Locator {
        return this.actorName.or(this.actorNameAlt);
    }

    getActorImage(): Locator {
        return this.actorImage;
    }

    getBiography(): Locator {
        return this.biography.or(this.biographyAlt);
    }

    getKnownForSection(): Locator {
        return this.knownForSection;
    }

    getKnownForHeading(): Locator {
        return this.knownForHeading;
    }

    getMovieLinks(): Locator {
        return this.movieLinks;
    }

    getAllMovieLinks(): Locator {
        return this.allMovieLinks;
    }
}