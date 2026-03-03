import { TallyState } from '../tally/state.js';
export declare function validateDate(date: string): {
    valid: boolean;
    error?: string;
};
export declare function validateLedgersExist(names: string[], state: TallyState): string[];
export declare function validateStockItemsExist(names: string[], state: TallyState): string[];
export interface JournalEntry {
    ledger_name: string;
    amount: number;
    is_debit: boolean;
}
export declare function validateJournalBalance(entries: JournalEntry[]): {
    balanced: boolean;
    dr: number;
    cr: number;
};
export declare function validateGSTIN(gstin: string): {
    valid: boolean;
    error?: string;
};
export declare function validatePAN(pan: string): {
    valid: boolean;
    error?: string;
};
export declare function sanitizeAmount(amount: any): number;
//# sourceMappingURL=validators.d.ts.map