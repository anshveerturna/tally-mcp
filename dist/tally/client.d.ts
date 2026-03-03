import { TallyParseResult } from './xml-parser.js';
import { CollectionConfig, FunctionConfig } from './tdl-builder.js';
export declare class TallyConnectionError extends Error {
    constructor(message: string);
}
export declare class TallyResponseError extends Error {
    rawXml: string;
    constructor(message: string, rawXml: string);
}
export declare class TallyClient {
    private httpClient;
    private baseUrl;
    constructor(host: string, port: number, timeoutMs?: number);
    postXml(xmlBody: string): Promise<string>;
    private checkForErrors;
    parseResponse(xml: string): TallyParseResult;
    testConnection(): Promise<boolean>;
    exportReport(reportName: string, staticVars?: Record<string, string>): Promise<TallyParseResult>;
    exportCollection(collectionName: string, staticVars?: Record<string, string>): Promise<TallyParseResult>;
    queryCollection(config: CollectionConfig, staticVars?: Record<string, string>): Promise<TallyParseResult>;
    queryRawTdlCollection(collectionName: string, tdlCode: string, staticVars?: Record<string, string>): Promise<TallyParseResult>;
    exportObject(subtype: string, id: string, fetchFields?: string[], staticVars?: Record<string, string>): Promise<TallyParseResult>;
    evaluateFunction(config: FunctionConfig, params?: string[]): Promise<TallyParseResult>;
    importMasters(masterXml: string, company?: string): Promise<TallyParseResult>;
    importVouchers(voucherXml: string, company?: string): Promise<TallyParseResult>;
    executeAction(actionId: string): Promise<TallyParseResult>;
    getCompanyList(): Promise<string[]>;
}
//# sourceMappingURL=client.d.ts.map