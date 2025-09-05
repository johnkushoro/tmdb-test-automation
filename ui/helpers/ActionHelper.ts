// ui/helpers/ActionHelper.ts
import { expect, Locator, Page } from '@playwright/test';
import { WaitHelper } from './WaitHelper';

export type ClickOptions = { timeout?: number; waitForIdle?: boolean };

export class ActionHelper {
    private wait: WaitHelper;
    
    constructor(private page: Page, waitHelper?: WaitHelper) {
        // If no WaitHelper provided, create one
        this.wait = waitHelper || new WaitHelper(page);
    }

    /** Waits for visible then clicks. Optionally waits for network idle. */
    async click(locator: Locator, opts: ClickOptions = {}): Promise<void> {
        await locator.first().waitFor({ state: 'visible', timeout: opts.timeout ?? 5000 });
        await locator.first().click();
        if (opts.waitForIdle) await this.wait.waitForNetworkIdle();
    }

    /** Clicks if it becomes visible within timeout; returns whether it clicked. */
    async clickIfVisible(locator: Locator, timeout = 2000): Promise<boolean> {
        try {
            await locator.first().waitFor({ state: 'visible', timeout });
            await locator.first().click();
            return true;
        } catch {
            return false;
        }
    }

    /** Fill input (optionally clear first). */
    async fill(locator: Locator, value: string, clearFirst = false): Promise<void> {
        await locator.first().waitFor({ state: 'visible' });
        if (clearFirst) await locator.first().clear();
        await locator.first().fill(value);
    }

    /** Fill then press a submit key (default Enter) and wait for network idle. */
    async typeAndSubmit(locator: Locator, value: string, submitKey: 'Enter' | 'Tab' = 'Enter'): Promise<void> {
        await this.fill(locator, value);
        await locator.press(submitKey);
        await this.wait.waitForNetworkIdle();
    }

    /** True if locator becomes visible within timeout. */
    async exists(locator: Locator, timeout = 3000): Promise<boolean> {
        try {
            await locator.first().waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    /** Returns trimmed text content for a list locator. */
    async getAllTexts(listLocator: Locator): Promise<string[]> {
        const n = await listLocator.count();
        const out: string[] = [];
        for (let i = 0; i < n; i++) {
            const text = await listLocator.nth(i).textContent();
            if (text && text.trim()) out.push(text.trim());
        }
        return out;
    }

    /** Generic “dismiss banner if visible” helper (e.g., cookie consent). */
    async dismissIfVisible(locator: Locator, timeout = 2000): Promise<boolean> {
        return this.clickIfVisible(locator, timeout);
    }

    /** Convenience assertions you often repeat. */
    async expectVisible(locator: Locator, message?: string, timeout = 5000): Promise<void> {
        await locator.first().waitFor({ state: 'visible', timeout });
        await expect(locator.first(), message).toBeVisible();
    }

    async expectUrl(regex: RegExp): Promise<void> {
        await expect(this.page).toHaveURL(regex);
    }

    /** Get text content from element with wait and trim */
    async getTextContent(locator: Locator, timeout = 5000): Promise<string> {
        await locator.first().waitFor({ state: 'visible', timeout });
        return (await locator.first().textContent())?.trim() || '';
    }

    /** Check if element has non-empty text content */
    async hasTextContent(locator: Locator, timeout = 5000): Promise<boolean> {
        try {
            await locator.first().waitFor({ state: 'visible', timeout });
            const text = await locator.first().textContent();
            return text !== null && text.trim().length > 0;
        } catch {
            return false;
        }
    }

    /** Try multiple locators with fallback - returns true if any succeeds */
    async existsWithFallback(locators: Locator[], timeout = 5000): Promise<boolean> {
        for (const locator of locators) {
            if (await this.exists(locator, timeout)) {
                return true;
            }
        }
        return false;
    }

    /** Wait for any of multiple elements to be visible */
    async waitForAnyElement(locators: Locator[], timeout = 10000): Promise<void> {
        const promises = locators.map(locator =>
            locator.first().waitFor({ state: 'visible', timeout }).catch(() => null)
        );
        
        const results = await Promise.allSettled(promises);
        const hasSuccess = results.some(result => result.status === 'fulfilled');
        
        if (!hasSuccess) {
            throw new Error(`None of the ${locators.length} elements became visible within ${timeout}ms`);
        }
    }

    /**
     * Unified logging method with different types
     * @param type - Type of log: 'action', 'step', 'section'
     * @param message - Main message to log
     * @param details - Optional additional details
     */
    log(type: 'action' | 'step' | 'section', message: string, details?: string | number): void {
        switch (type) {
            case 'action':
                const actionMessage = details ? `${message}: ${details}` : message;
                console.log(actionMessage);
                break;
            case 'step':
                console.log(`Step ${details}: ${message}`);
                break;
            case 'section':
                console.log(`\n=== ${message} ===`);
                console.log('='.repeat(50));
                break;
        }
    }

    /** Legacy methods for backward compatibility - will be removed in future */
    logAction(action: string, details?: string): void {
        this.log('action', action, details);
    }

    logStep(stepNumber: number, description: string): void {
        this.log('step', description, stepNumber);
    }

    logSection(title: string): void {
        this.log('section', title);
    }
}
