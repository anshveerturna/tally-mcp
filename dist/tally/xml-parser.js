// src/tally/xml-parser.ts
// XML parser + LINEERROR detection for TallyPrime responses
import { XMLParser } from 'fast-xml-parser';
const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    textNodeName: '#text',
    parseAttributeValue: true,
    trimValues: true,
    isArray: (name) => {
        // Force certain Tally elements to always be arrays
        const arrayTags = [
            'LEDGER', 'STOCKITEM', 'GROUP', 'VOUCHER', 'EMPLOYEE',
            'GODOWN', 'COSTCENTRE', 'COSTCATEGORY', 'UNIT', 'VOUCHERTYPE',
            'CURRENCY', 'BUDGET', 'STOCKGROUP', 'STOCKCATEGORY', 'PRICELEVEL',
            'ALLLEDGERENTRIES.LIST', 'ALLINVENTORYENTRIES.LIST',
            'BILLALLOCATIONS.LIST', 'COSTCENTREALLOCATIONS.LIST',
            'BATCHALLOCATIONS.LIST', 'LEDGERGSTREGISTRATIONDETAILS.LIST',
            'GSTDETAILS.LIST', 'PAYROLLLEDGERENTRIES.LIST',
            'ATTENDANCEENTRIES.LIST', 'BOMDETAILS.LIST',
            'COLLECTION', 'OBJECT',
        ];
        return arrayTags.includes(name);
    },
});
export class XmlParser {
    /**
     * Parse a Tally XML response and detect errors
     */
    static parse(xmlString) {
        if (!xmlString || xmlString.trim().length === 0) {
            return {
                success: false,
                data: null,
                errors: ['Empty response from TallyPrime'],
                rawXml: xmlString,
            };
        }
        try {
            const parsed = parser.parse(xmlString);
            const errors = this.detectErrors(parsed, xmlString);
            return {
                success: errors.length === 0,
                data: parsed,
                errors,
                rawXml: xmlString,
            };
        }
        catch (err) {
            return {
                success: false,
                data: null,
                errors: [`XML parse error: ${String(err)}`],
                rawXml: xmlString,
            };
        }
    }
    /**
     * Detect LINEERROR and other error indicators in Tally response
     */
    static detectErrors(parsed, rawXml) {
        const errors = [];
        // Check for LINEERROR in raw XML
        const lineErrorMatch = rawXml.match(/<LINEERROR>(.*?)<\/LINEERROR>/gi);
        if (lineErrorMatch) {
            for (const match of lineErrorMatch) {
                const msg = match.replace(/<\/?LINEERROR>/gi, '').trim();
                if (msg)
                    errors.push(`LINEERROR: ${msg}`);
            }
        }
        // Check for error in IMPORTRESULT
        if (parsed?.ENVELOPE?.BODY?.DATA?.IMPORTRESULT) {
            const result = parsed.ENVELOPE.BODY.DATA.IMPORTRESULT;
            if (result.CREATED === 0 && result.ALTERED === 0 && result.DELETED === 0) {
                // Check for LASTACTION errors
                if (result.LASTVCHACTION && result.LASTVCHACTION !== '') {
                    errors.push(`Import failed: ${result.LASTVCHACTION}`);
                }
            }
        }
        // Check for generic error responses
        if (rawXml.includes('<ERROR>')) {
            const errorMatch = rawXml.match(/<ERROR>(.*?)<\/ERROR>/gi);
            if (errorMatch) {
                for (const match of errorMatch) {
                    const msg = match.replace(/<\/?ERROR>/gi, '').trim();
                    if (msg)
                        errors.push(`ERROR: ${msg}`);
                }
            }
        }
        return errors;
    }
    /**
     * Extract the import result (created/altered counts)
     */
    static extractImportResult(parsed) {
        const result = parsed?.ENVELOPE?.BODY?.DATA?.IMPORTRESULT
            || parsed?.IMPORTRESULT;
        if (!result) {
            return { created: 0, altered: 0, deleted: 0 };
        }
        return {
            created: Number(result.CREATED || 0),
            altered: Number(result.ALTERED || 0),
            deleted: Number(result.DELETED || 0),
            lastvchid: result.LASTVCHID,
            lastaction: result.LASTVCHACTION,
        };
    }
    /**
     * Extract collection data from parsed envelope
     */
    static extractCollectionData(parsed) {
        const envelope = parsed?.ENVELOPE || parsed;
        const body = envelope?.BODY;
        const data = body?.DATA;
        if (!data)
            return [];
        // Data could be the collection directly or nested
        const collection = data?.COLLECTION || data;
        if (Array.isArray(collection))
            return collection;
        if (typeof collection === 'object' && collection !== null) {
            // Look for the first array property
            for (const key of Object.keys(collection)) {
                if (Array.isArray(collection[key])) {
                    return collection[key];
                }
            }
            return [collection];
        }
        return [];
    }
    /**
     * Extract object data from parsed envelope
     */
    static extractObjectData(parsed) {
        const envelope = parsed?.ENVELOPE || parsed;
        return envelope?.BODY?.DATA || envelope?.DATA || parsed;
    }
    /**
     * Extract list of names from a simple collection export
     */
    static extractNameList(parsed, entityTag) {
        const data = this.extractCollectionData(parsed);
        if (Array.isArray(data)) {
            return data
                .map((item) => item?.NAME || item?.['@_NAME'] || item?.['#text'] || '')
                .filter((n) => n.length > 0);
        }
        return [];
    }
}
//# sourceMappingURL=xml-parser.js.map