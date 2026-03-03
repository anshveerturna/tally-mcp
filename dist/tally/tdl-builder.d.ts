export interface CollectionConfig {
    name: string;
    type: string;
    nativeMethods?: string[];
    filters?: string[];
    filterFormulae?: Array<{
        name: string;
        formula: string;
    }>;
    computeFields?: Array<{
        name: string;
        formula: string;
    }>;
    sortBy?: string;
    childOf?: string;
    voucherType?: string;
    fetchObjects?: string[];
    belongsTo?: string;
}
export interface FunctionConfig {
    name: string;
    returns: string;
    params?: string[];
    formula: string;
}
export declare class TDLBuilder {
    /**
     * Build a COLLECTION TDL snippet in XML format
     */
    static buildCollection(config: CollectionConfig): string;
    /**
     * Build a FUNCTION TDL snippet in XML format
     */
    static buildFunction(config: FunctionConfig): string;
    /**
     * Build complete inline TDL XML envelope for a Collection query
     */
    static buildCollectionRequest(config: CollectionConfig, staticVars?: Record<string, string>): string;
    /**
     * Build complete inline TDL XML envelope for Function evaluation
     */
    static buildFunctionRequest(config: FunctionConfig, params?: string[]): string;
    /**
     * Build a ledger list query with optional filters
     */
    static buildLedgerListQuery(options?: {
        parentGroup?: string;
        minBalance?: number;
        maxBalance?: number;
        hasGstin?: boolean;
        fields?: string[];
    }): CollectionConfig;
    /**
     * Build a voucher query with filters
     */
    static buildVoucherQuery(options?: {
        voucherType?: string;
        partyLedger?: string;
        minAmount?: number;
        maxAmount?: number;
        fields?: string[];
    }): CollectionConfig;
    /**
     * Build a stock item query
     */
    static buildStockItemQuery(options?: {
        parentGroup?: string;
        belowReorder?: boolean;
        hasBatches?: boolean;
        fields?: string[];
    }): CollectionConfig;
    /**
     * Build an ageing analysis collection
     */
    static buildAgeingAnalysis(type: 'Debtors' | 'Creditors', buckets?: number[]): CollectionConfig;
    /**
     * Build overdue ledgers collection
     */
    static buildOverdueQuery(type: 'Debtors' | 'Creditors', overdueDays?: number): CollectionConfig;
    /**
     * Build a generic custom collection from raw parameters.
     * Accepts both canonical (object_type/fields) and alias (collectionType/fetchFields) forms.
     */
    static buildCustomCollection(params: {
        object_type?: string;
        collectionType?: string;
        fields?: string[];
        fetchFields?: string[];
        filter_expression?: string;
        filters?: Record<string, string>;
        compute_fields?: Array<{
            name: string;
            formula: string;
        }>;
        sort_by?: string;
        child_of?: string;
    }): CollectionConfig;
}
//# sourceMappingURL=tdl-builder.d.ts.map