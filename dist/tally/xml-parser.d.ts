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
     * Detect LINEERROR and other error indicators in Tally response
     */
    static detectErrors(parsed: any, rawXml: string): string[];
    /**
     * Extract the import result (created/altered counts)
     */
    static extractImportResult(parsed: any): {
        created: number;
        altered: number;
        deleted: number;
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
//# sourceMappingURL=xml-parser.d.ts.map