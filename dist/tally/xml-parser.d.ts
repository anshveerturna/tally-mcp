export interface TallyParseResult {
    success: boolean;
    data: any;
    errors: string[];
    rawXml?: string;
}
export declare class XmlParser {
    /**
     * Parse a Tally XML response and detect errors
     */
    static parse(xmlString: string): TallyParseResult;
    /**
     * Detect all error indicators in a Tally XML response.
     * Per official Tally docs, errors can appear as:
     * - <EXCEPTION> wrapper (critical server errors)
     * - <LINEERROR> tags (TDL parse/processing errors)
     * - <STATUS>0</STATUS> in HEADER (request failure)
     * - <RESPONSE><ERRORS>N</ERRORS></RESPONSE> for imports
     * - <IMPORTRESULT> with zero created/altered/deleted
     * - <ERROR> tags (generic errors)
     */
    static detectErrors(parsed: any, rawXml: string): string[];
    /**
     * Extract the import result (created/altered counts).
     * Handles both IMPORTRESULT and RESPONSE formats per official docs.
     */
    static extractImportResult(parsed: any): {
        created: number;
        altered: number;
        deleted: number;
        errors: number;
        lastvchid?: string;
        lastaction?: string;
    };
    /**
     * Extract collection data from parsed envelope
     */
    static extractCollectionData(parsed: any): any[];
    /**
     * Extract object data from parsed envelope
     */
    static extractObjectData(parsed: any): any;
    /**
     * Extract list of names from a simple collection export
     */
    static extractNameList(parsed: any, entityTag: string): string[];
}
export declare class TallyValueParser {
    /**
     * Clean a Tally string value — unescape HTML entities and trim.
     */
    static cleanString(val: string): string;
    /**
     * Parse a Tally amount string to a number.
     * Tally formats: "12345.67", "-12345.67", "(12345.67)" for negative,
     * sometimes with commas: "1,23,456.78" (Indian numbering).
     */
    static parseAmount(val: string | number | undefined | null): number;
    /**
     * Parse a Tally date string.
     * Tally primary format: "YYYYMMDD" (e.g., "20240315")
     * Alt formats: "d-MMM-yyyy" (e.g., "15-Mar-2024"), "d-MMM-yy"
     */
    static parseDate(val: string | undefined | null): string | null;
    /**
     * Parse a Tally quantity string.
     * Tally format: "123.45 pcs", "10 Nos", "5.5 Kgs", etc.
     */
    static parseQuantity(val: string | number | undefined | null): {
        qty: number;
        unit: string;
    };
    /**
     * Parse a Tally boolean value.
     * Tally uses: "Yes"/"No", "1"/"0", "True"/"False"
     */
    static parseBool(val: string | boolean | undefined | null): boolean;
    /**
     * Parse a Tally rate string.
     * Tally format: "100/pcs", "50.5/Nos"
     */
    static parseRate(val: string | number | undefined | null): {
        rate: number;
        unit: string;
    };
}
//# sourceMappingURL=xml-parser.d.ts.map