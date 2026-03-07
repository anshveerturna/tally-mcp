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
    private host;
    private port;
    private timeoutMs;
    private baseUrl;
    private requestQueue;
    constructor(host: string, port: number, timeoutMs?: number);
    /**
     * Enqueue a request to ensure sequential execution.
     * Tally's XML server is single-threaded — concurrent requests
     * can cause UI freezes, incorrect responses, or crashes.
     */
    private enqueue;
    postXml(xmlBody: string): Promise<string>;
    /**
     * Direct HTTP POST using Node's http module with UTF-16LE encoding.
     * Tally's XML server expects UTF-16LE requests and returns UTF-16LE responses.
     * Always called through enqueue() to ensure serial execution.
     */
    private postXmlDirect;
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