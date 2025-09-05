/**
 * Centralized timeout configuration for consistent wait strategies
 */
export class TimeoutConfig {
    // Base timeout values (in milliseconds)
    static readonly QUICK_ACTION = 2000;      // Quick interactions like clicks, dismissals
    static readonly ELEMENT_WAIT = 5000;      // Standard element visibility/existence
    static readonly PAGE_LOAD = 10000;        // Page navigation and loading
    static readonly SEARCH_RESULTS = 8000;    // Search-specific operations
    static readonly NETWORK_WAIT = 15000;     // Network-dependent operations
    static readonly PROFILE_LOAD = 12000;     // Actor profile page loading
    
    // Environment-specific multipliers
    private static readonly ENV_MULTIPLIERS = {
        'local': 1,
        'ci': 1.5,
        'staging': 2,
        'production': 1.2
    };
    
    /**
     * Get timeout adjusted for current environment
     */
    static getTimeout(baseTimeout: number, environment: string = process.env.NODE_ENV || 'local'): number {
        const multiplier = this.ENV_MULTIPLIERS[environment as keyof typeof this.ENV_MULTIPLIERS] || 1;
        return Math.round(baseTimeout * multiplier);
    }
    
    /**
     * Predefined timeout methods for common operations
     */
    static quickAction(env?: string): number {
        return this.getTimeout(this.QUICK_ACTION, env);
    }
    
    static elementWait(env?: string): number {
        return this.getTimeout(this.ELEMENT_WAIT, env);
    }
    
    static pageLoad(env?: string): number {
        return this.getTimeout(this.PAGE_LOAD, env);
    }
    
    static searchResults(env?: string): number {
        return this.getTimeout(this.SEARCH_RESULTS, env);
    }
    
    static networkWait(env?: string): number {
        return this.getTimeout(this.NETWORK_WAIT, env);
    }
    
    static profileLoad(env?: string): number {
        return this.getTimeout(this.PROFILE_LOAD, env);
    }
}

/**
 * Timeout constants for specific operations
 */
export const TIMEOUTS = {
    // Navigation timeouts
    COOKIE_DISMISSAL: TimeoutConfig.quickAction(),
    HOMEPAGE_LOAD: TimeoutConfig.pageLoad(),
    PROFILE_PAGE_LOAD: TimeoutConfig.profileLoad(),
    
    // Search timeouts
    SEARCH_RESULTS_LOAD: TimeoutConfig.searchResults(),
    PERSON_EXISTENCE_CHECK: TimeoutConfig.elementWait(),
    
    // Element visibility timeouts
    ACTOR_NAME_VISIBLE: TimeoutConfig.elementWait(),
    ACTOR_IMAGE_VISIBLE: TimeoutConfig.elementWait(),
    BIOGRAPHY_VISIBLE: TimeoutConfig.elementWait(),
    KNOWN_FOR_VISIBLE: TimeoutConfig.elementWait(),
    
    // URL pattern matching
    URL_PATTERN_MATCH: TimeoutConfig.pageLoad(),
    
    // Generic visibility check
    DEFAULT_VISIBILITY: TimeoutConfig.elementWait()
} as const;