import { expect, Locator, Page } from '@playwright/test';

/**
 * Wait Helper with intelligent polling and synchronization
 * Contains only the methods that are actually used in the codebase
 */
export class WaitHelper {
    private readonly defaultTimeout: number = 30000;
    private readonly pollingInterval: number = 100;

    constructor(private page: Page) {}

    /**
     * Advanced element visibility waiter with custom conditions
     */
    async waitForElement(
        locator: Locator, 
        options?: { 
            state?: 'visible' | 'hidden' | 'attached' | 'detached';
            timeout?: number;
            stable?: boolean;
        }
    ): Promise<void> {
        const timeout = options?.timeout || this.defaultTimeout;
        const state = options?.state || 'visible';
        
        await locator.waitFor({ state, timeout });
        
        // Wait for element to be stable (no position/size changes)
        if (options?.stable) {
            await this.waitForElementStability(locator, timeout);
        }
    }


    /**
     * Network idle waiter for dynamic content loading
     */
    async waitForNetworkIdle(options?: { timeout?: number; idleTime?: number }): Promise<void> {
        const timeout = options?.timeout || this.defaultTimeout;
        const idleTime = options?.idleTime || 500;
        
        await this.page.waitForLoadState('networkidle', { timeout });
        await this.page.waitForTimeout(idleTime); // Additional buffer for any delayed requests
    }

    /**
     * Element stability waiter - ensures element position/size is stable
     */
    private async waitForElementStability(
        locator: Locator, 
        timeout: number = 5000
    ): Promise<void> {
        const startTime = Date.now();
        let lastBoundingBox: any = null;
        let stableCount = 0;
        const requiredStableChecks = 3;
        
        while (Date.now() - startTime < timeout) {
            try {
                const currentBoundingBox = await locator.boundingBox();
                
                if (lastBoundingBox && 
                    currentBoundingBox?.x === lastBoundingBox.x &&
                    currentBoundingBox?.y === lastBoundingBox.y &&
                    currentBoundingBox?.width === lastBoundingBox.width &&
                    currentBoundingBox?.height === lastBoundingBox.height) {
                    stableCount++;
                    if (stableCount >= requiredStableChecks) {
                        return;
                    }
                } else {
                    stableCount = 0;
                }
                
                lastBoundingBox = currentBoundingBox;
                await this.page.waitForTimeout(this.pollingInterval);
            } catch (error) {
                // Element might not be ready yet, continue waiting
                await this.page.waitForTimeout(this.pollingInterval);
            }
        }
        
        throw new Error(`Element did not stabilize within ${timeout}ms`);
    }

    /**
     * Wait for search results to load with fallback options
     */
    async waitForSearchResults(primaryLocator: Locator, fallbackLocator: Locator, timeout = 10000): Promise<void> {
        try {
            await this.waitForElement(primaryLocator, { timeout });
        } catch {
            await this.waitForElement(fallbackLocator, { timeout });
        }
    }

    /**
     * Wait for page URL to match pattern
     */
    async waitForUrlPattern(pattern: RegExp, timeout = 10000): Promise<void> {
        await this.page.waitForURL(pattern, { timeout });
    }

    /**
     * Wait for multiple conditions with timeout
     */
    async waitForConditions(conditions: (() => Promise<boolean>)[], timeout = 10000): Promise<void> {
        const startTime = Date.now();
        
        while (Date.now() - startTime < timeout) {
            const results = await Promise.all(conditions.map(condition =>
                condition().catch(() => false)
            ));
            
            if (results.every(result => result === true)) {
                return;
            }
            
            await this.page.waitForTimeout(this.pollingInterval);
        }
        
        throw new Error(`Not all conditions met within ${timeout}ms`);
    }
}