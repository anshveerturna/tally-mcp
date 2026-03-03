// src/tally/client.ts
// HTTP client for all TallyPrime communication methods
import axios, { AxiosError } from 'axios';
import { XmlParser } from './xml-parser.js';
import { XmlBuilder } from './xml-builder.js';
import { TDLBuilder } from './tdl-builder.js';
import logger from '../utils/logger.js';
export class TallyConnectionError extends Error {
    constructor(message) {
        super(message);
        this.name = 'TallyConnectionError';
    }
}
export class TallyResponseError extends Error {
    rawXml;
    constructor(message, rawXml) {
        super(message);
        this.name = 'TallyResponseError';
        this.rawXml = rawXml;
    }
}
export class TallyClient {
    httpClient;
    baseUrl;
    constructor(host, port, timeoutMs = 30000) {
        this.baseUrl = `http://${host}:${port}`;
        this.httpClient = axios.create({
            baseURL: this.baseUrl,
            timeout: timeoutMs,
            headers: {
                'Content-Type': 'application/xml',
            },
            responseType: 'text',
        });
    }
    // ── Core: POST XML to Tally ───────────────────────────────────
    async postXml(xmlBody) {
        try {
            logger.debug('Sending XML to Tally', { url: this.baseUrl, bodyLength: xmlBody.length });
            const response = await this.httpClient.post('/', xmlBody);
            const data = response.data;
            if (!data || data.trim().length === 0) {
                throw new TallyResponseError('Empty response from TallyPrime', '');
            }
            // Check for LINEERROR
            this.checkForErrors(data);
            return data;
        }
        catch (err) {
            if (err instanceof TallyResponseError)
                throw err;
            if (err instanceof AxiosError) {
                if (err.code === 'ECONNREFUSED' || err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT') {
                    throw new TallyConnectionError(`Cannot connect to TallyPrime at ${this.baseUrl}. ` +
                        `Ensure TallyPrime is running with XML server enabled on port ${this.baseUrl.split(':').pop()}.`);
                }
                if (err.response) {
                    throw new TallyResponseError(`TallyPrime returned HTTP ${err.response.status}`, String(err.response.data || ''));
                }
            }
            throw new TallyConnectionError(`Tally communication error: ${String(err)}`);
        }
    }
    // ── Check for errors in response ──────────────────────────────
    checkForErrors(rawXml) {
        if (rawXml.includes('<LINEERROR>')) {
            const match = rawXml.match(/<LINEERROR>(.*?)<\/LINEERROR>/i);
            const errorMsg = match ? match[1] : 'Unknown LINEERROR';
            logger.warn('Tally LINEERROR detected', { error: errorMsg });
            // Don't throw — let the caller decide based on parsed result
        }
    }
    // ── Parse XML response ────────────────────────────────────────
    parseResponse(xml) {
        return XmlParser.parse(xml);
    }
    // ── Test connection ───────────────────────────────────────────
    async testConnection() {
        try {
            // Simple request to check if Tally is responding
            const xml = XmlBuilder.buildCollectionExportRequest('List of Companies');
            await this.postXml(xml);
            return true;
        }
        catch (err) {
            logger.warn('Tally connection test failed', { error: String(err) });
            return false;
        }
    }
    // ── Export a named report ─────────────────────────────────────
    async exportReport(reportName, staticVars = {}) {
        const xml = XmlBuilder.buildExportRequest(reportName, staticVars);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Export a named collection ─────────────────────────────────
    async exportCollection(collectionName, staticVars = {}) {
        const xml = XmlBuilder.buildCollectionExportRequest(collectionName, staticVars);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Inline TDL collection query ───────────────────────────────
    async queryCollection(config, staticVars = {}) {
        const xml = TDLBuilder.buildCollectionRequest(config, staticVars);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Raw inline TDL collection query ───────────────────────────
    async queryRawTdlCollection(collectionName, tdlCode, staticVars = {}) {
        const xml = XmlBuilder.buildInlineTdlCollectionRequest(collectionName, tdlCode, staticVars);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Export single object ──────────────────────────────────────
    async exportObject(subtype, id, fetchFields = [], staticVars = {}) {
        const xml = XmlBuilder.buildObjectExportRequest(subtype, id, fetchFields, staticVars);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Evaluate TDL function ─────────────────────────────────────
    async evaluateFunction(config, params = []) {
        const xml = TDLBuilder.buildFunctionRequest(config, params);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Import masters ────────────────────────────────────────────
    async importMasters(masterXml, company) {
        const xml = XmlBuilder.buildMasterImportRequest(masterXml, company);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Import vouchers ───────────────────────────────────────────
    async importVouchers(voucherXml, company) {
        const xml = XmlBuilder.buildVoucherImportRequest(voucherXml, company);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Execute TDL action ────────────────────────────────────────
    async executeAction(actionId) {
        const xml = XmlBuilder.buildActionRequest(actionId);
        const response = await this.postXml(xml);
        return this.parseResponse(response);
    }
    // ── Get company list ──────────────────────────────────────────
    async getCompanyList() {
        const result = await this.exportCollection('List of Companies');
        if (result.success && result.data) {
            return XmlParser.extractNameList(result.data, 'COMPANY');
        }
        return [];
    }
}
//# sourceMappingURL=client.js.map