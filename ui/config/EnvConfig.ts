import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Environment Configuration
 *
 * For Junior Developers:
 * - This file centralizes all environment-specific settings
 * - Uses .env file for configuration (never commit sensitive data to .env)
 * - Provides fallback values for when environment variables aren't set
 * - All configuration should go through this file to avoid duplication
 */

/**
 * Get the base URL for the application
 * @returns The base URL from environment variable or default TMDB URL
 */
export function getBaseUrl(): string {
    return process.env.BASE_URL || 'https://www.themoviedb.org';
}

/**
 * Get test timeout values
 * @returns Timeout configuration object
 */
export function getTimeouts() {
    return {
        // Default timeout for element waits (in milliseconds)
        default: parseInt(process.env.DEFAULT_TIMEOUT || '30000'),
        // Short timeout for quick checks
        short: parseInt(process.env.SHORT_TIMEOUT || '5000'),
        // Long timeout for slow operations
        long: parseInt(process.env.LONG_TIMEOUT || '60000'),
    };
}

/**
 * Get test environment settings
 * @returns Environment settings object
 */
export function getEnvironmentSettings() {
    return {
        // Whether to run tests in headless mode
        headless: process.env.HEADLESS !== 'false',
        // Browser to use for testing
        browser: process.env.BROWSER || 'chromium',
        // Whether to enable debug logging
        debug: process.env.DEBUG === 'true',
    };
}
