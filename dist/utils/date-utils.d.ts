/**
 * Convert a Date object or ISO string to Tally YYYYMMDD format
 */
export declare function toTallyDate(date: Date | string): string;
/**
 * Convert Tally YYYYMMDD to a readable format
 */
export declare function fromTallyDate(tallyDate: string): string;
/**
 * Get current date in Tally format
 */
export declare function todayTally(): string;
/**
 * Get current financial year dates (April to March for India)
 */
export declare function getCurrentFinancialYear(): {
    from: string;
    to: string;
};
/**
 * Get month range in Tally format
 */
export declare function getMonthRange(month: number, year: number): {
    from: string;
    to: string;
};
/**
 * Get quarter range
 */
export declare function getQuarterRange(quarter: number, financialYear: number): {
    from: string;
    to: string;
};
//# sourceMappingURL=date-utils.d.ts.map