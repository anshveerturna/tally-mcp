import { TallyClient } from './client.js';
export declare class TallyState {
    ledgerNames: Set<string>;
    stockItemNames: Set<string>;
    voucherTypes: Set<string>;
    groupNames: Set<string>;
    godownNames: Set<string>;
    costCentreNames: Set<string>;
    unitNames: Set<string>;
    employeeNames: Set<string>;
    batchNames: Map<string, Set<string>>;
    activeCompany: string | null;
    lastRefreshed: Date | null;
    private client;
    private cacheTtlMs;
    private company?;
    constructor(client: TallyClient, cacheTtlMs?: number, company?: string);
    getStaticVars(): Record<string, string>;
    refresh(): Promise<void>;
    refreshLedgers(): Promise<void>;
    refreshStockItems(): Promise<void>;
    refreshGroups(): Promise<void>;
    refreshVoucherTypes(): Promise<void>;
    refreshGodowns(): Promise<void>;
    refreshCostCentres(): Promise<void>;
    refreshUnits(): Promise<void>;
    refreshEmployees(): Promise<void>;
    refreshActiveCompany(): Promise<void>;
    refreshAfterMasterChange(entityType: string): Promise<void>;
    ledgerExists(name: string): boolean;
    stockItemExists(name: string): boolean;
    godownExists(name: string): boolean;
    employeeExists(name: string): boolean;
    ensureFresh(): Promise<void>;
    getCacheStats(): Record<string, number>;
}
//# sourceMappingURL=state.d.ts.map