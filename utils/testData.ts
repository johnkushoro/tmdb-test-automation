/**
 * Test Data for TMDB Tests
 * Contains all test data used across different test cases
 *
 * For Junior Developers:
 * - This file centralizes all test data to avoid duplication
 * - Use the interfaces to ensure type safety
 * - Add new test cases to the arrays below
 */

// ========== TYPE DEFINITIONS ==========

export interface SearchTestData {
    searchKeyword: string;
    expectedPerson: string;
}

export interface ActorTestData {
    name: string;
    expectedInfo: {
        hasName: boolean;
        hasImage: boolean;
        hasBiography: boolean;
        hasKnownFor: boolean;
    };
}

// ========== ACTOR CONSTANTS ==========
// Centralized actor names to avoid typos and inconsistencies

export const ACTORS = {
    KEANU_REEVES: "Keanu Reeves",
    TJ_NEWTON: "T.J. Newton",
    LEONARDO_DICAPRIO: "Leonardo DiCaprio",
    JIM_CARREY: "Jim Carrey",
} as const;

// ========== SEARCH TEST DATA ==========
// Data-driven test cases for search functionality

export const searchTestData: SearchTestData[] = [
    {
        searchKeyword: "T Newton",
        expectedPerson: ACTORS.TJ_NEWTON
    },
    {
        searchKeyword: "Reeves",
        expectedPerson: ACTORS.KEANU_REEVES
    }
];

// ========== HELPER FUNCTIONS ==========
// Utility functions for working with test data

/**
 * Get search keyword for a specific actor
 * @param actorName - The actor's full name
 * @returns The search keyword that should find this actor
 */
export function getSearchKeywordForActor(actorName: string): string {
    const searchMap: Record<string, string> = {
        [ACTORS.TJ_NEWTON]: "T Newton",
        [ACTORS.KEANU_REEVES]: "Reeves",
    };
    
    return searchMap[actorName] || actorName;
}

/**
 * Create a new search test case
 * @param keyword - Search keyword to use
 * @param expectedPerson - Expected person name in results
 * @returns SearchTestData object
 */
export function createSearchTestCase(keyword: string, expectedPerson: string): SearchTestData {
    return {
        searchKeyword: keyword,
        expectedPerson: expectedPerson
    };
}
