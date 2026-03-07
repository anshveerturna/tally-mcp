export declare class XmlBuilder {
    static buildExportRequest(reportName: string, staticVars?: Record<string, string>): string;
    static buildCollectionExportRequest(collectionName: string, staticVars?: Record<string, string>): string;
    static buildInlineTdlCollectionRequest(collectionName: string, tdlMessage: string, staticVars?: Record<string, string>): string;
    static buildObjectExportRequest(subtype: string, id: string, fetchFields?: string[], staticVars?: Record<string, string>): string;
    static buildFunctionRequest(functionId: string, tdlMessage: string, params?: string[]): string;
    static buildMasterImportRequest(masterXml: string, company?: string): string;
    static buildVoucherImportRequest(voucherXml: string, company?: string): string;
    static buildActionRequest(actionId: string): string;
    static buildStaticVars(vars: Record<string, string>): string;
    static esc(s: string): string;
    static buildLedgerXml(params: {
        name: string;
        parent?: string;
        action?: string;
        opening_balance?: string | number;
        gstin?: string;
        gst_registration_type?: string;
        address?: string;
        state?: string;
        pincode?: string;
        mobile?: string;
        email?: string;
        pan?: string;
        is_bill_by_bill?: boolean;
        credit_limit?: number;
        credit_days?: number;
        credit_period?: number;
        new_name?: string;
    }): string;
    static buildDeleteMasterXml(type: string, name: string): string;
    static buildGroupXml(params: {
        name: string;
        parent: string;
        action?: string;
        new_name?: string;
        is_subledger?: boolean;
        affects_gross_profit?: boolean;
    }): string;
    static buildStockItemXml(params: {
        name: string;
        unit: string;
        action?: string;
        under?: string;
        parent?: string;
        category?: string;
        new_name?: string;
        gst_rate?: number;
        hsn_code?: string;
        opening_qty?: number;
        opening_rate?: number;
        opening_value?: number;
        opening_godown?: string;
        mrp?: number;
        is_batch_wise?: boolean;
        is_expiry_applicable?: boolean;
    }): string;
    static buildUnitXml(params: {
        name: string;
        symbol?: string;
        formal_name?: string;
        is_simple?: boolean;
        decimal_places?: number;
    }): string;
    static buildCompoundUnitXml(params: {
        name: string;
        first_unit: string;
        conversion: number;
        second_unit: string;
    }): string;
    static buildGodownXml(params: {
        name: string;
        under?: string;
        address?: string;
        allow_storage?: boolean;
    }): string;
    static buildCostCentreXml(params: {
        name: string;
        under?: string;
    }): string;
    static buildCostCategoryXml(params: {
        name: string;
        allocate_revenue?: boolean;
        allocate_non_revenue?: boolean;
    }): string;
    static buildVoucherTypeXml(params: {
        name: string;
        base_type: string;
        is_active?: boolean;
        default_narration?: string;
    }): string;
    static buildCurrencyXml(params: {
        name: string;
        symbol: string;
        formal_name?: string;
        standard_rate?: number;
    }): string;
    static buildStockGroupXml(params: {
        name: string;
        under?: string;
        should_quantities_add?: boolean;
    }): string;
    static buildStockCategoryXml(params: {
        name: string;
        under?: string;
    }): string;
    static buildPriceLevelXml(name: string): string;
    static buildEmployeeXml(params: {
        name: string;
        action?: string;
        employee_group?: string;
        date_of_joining?: string;
        designation?: string;
        department?: string;
        function?: string;
        location?: string;
        pan?: string;
        aadhaar?: string;
        aadhar?: string;
        bank_account?: string;
        bank_ifsc?: string;
        ifsc?: string;
        pf_number?: string;
        uan?: string;
        esi_number?: string;
        new_name?: string;
        gender?: string;
        date_of_birth?: string;
        blood_group?: string;
        father_name?: string;
        date_of_leaving?: string;
        salary_details?: Array<{
            pay_head: string;
            amount?: number;
            percentage?: number;
            effective_from?: string;
        }>;
    }): string;
    static buildVoucherXml(params: {
        voucher_type: string;
        date: string;
        action?: string;
        voucher_number?: string;
        narration?: string;
        party_ledger?: string;
        is_invoice?: boolean;
        is_inventory_on?: boolean;
        place_of_supply?: string;
        ref_number?: string;
        cost_centre?: string;
        order_number?: string;
        due_date?: string;
        original_invoice_no?: string;
        cheque_number?: string;
        cheque_date?: string;
        reversal_date?: string;
        bank_date?: string;
        ledger_entries?: Array<{
            ledger_name: string;
            is_deemed_positive?: boolean;
            amount: number;
            bill_allocations?: Array<{
                name: string;
                type: string;
                amount: number;
            }>;
            cost_centre_allocations?: Array<{
                name: string;
                amount: number;
            }>;
        }>;
        inventory_entries?: Array<{
            stock_item_name: string;
            is_deemed_positive?: boolean;
            rate: number;
            unit: string;
            qty: number;
            amount: number;
            discount?: number;
            godown?: string;
            batch_name?: string;
            expiry_date?: string;
            accounting_ledger?: string;
        }>;
        payroll_entries?: Array<{
            employee_name: string;
            pay_head_name?: string;
            is_deemed_positive?: boolean;
            amount?: number;
        }>;
        attendance_entries?: Array<{
            attendance_type: string;
            units?: number;
            employee_name?: string;
            value?: number;
        }>;
    }): string;
    static buildBomXml(params: {
        finished_item?: string;
        stock_item_name?: string;
        components: Array<{
            item_name: string;
            qty: number;
            unit: string;
            godown?: string;
        }>;
        yield_qty?: number;
        output_qty?: number;
        output_unit?: string;
        action?: string;
        by_products?: Array<{
            item_name: string;
            qty: number;
            unit: string;
        }>;
    }): string;
    static buildBudgetXml(params: {
        name: string;
        from_date?: string;
        to_date?: string;
        under?: string;
        budget_for?: string;
        action?: string;
        allocations?: Array<{
            name: string;
            amount: number;
            period_from?: string;
            period_to?: string;
        }>;
    }): string;
    static buildPayHeadXml(params: {
        name: string;
        type?: string;
        pay_type?: string;
        calculation_type?: string;
        base_pay_head?: string;
        rate?: number;
        income_type?: string;
        computation_formula?: string;
        under?: string;
        affect_net_salary?: boolean;
    }): string;
    static buildEmployeeGroupXml(params: {
        name: string;
        under?: string;
    }): string;
    static buildUserXml(params: {
        name: string;
        password?: string;
        security_level?: string;
        action?: string;
        new_name?: string;
        allow_remote_access?: boolean;
    }): string;
    static buildCompanyXml(params: {
        name: string;
        financial_year_from?: string;
        books_beginning_from?: string;
        currency?: string;
        country?: string;
        gstin?: string;
        action?: string;
        address?: string;
        state_name?: string;
        pincode?: string;
        phone?: string;
        email?: string;
        website?: string;
        pan?: string;
        enable_gst?: boolean;
        enable_tds?: boolean;
        enable_payroll?: boolean;
        enable_inventory?: boolean;
    }): string;
}
//# sourceMappingURL=xml-builder.d.ts.map