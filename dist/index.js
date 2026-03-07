// src/index.ts
// Entry point for TallyPrime MCP Server
import 'dotenv/config';
import express from 'express';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { TallyClient } from './tally/client.js';
import { TallyState } from './tally/state.js';
import { createMcpServer, createHealthApp } from './server.js';
import logger from './utils/logger.js';
async function main() {
    // 1. Load configuration
    const tallyHost = process.env.TALLY_HOST || 'localhost';
    const tallyPort = parseInt(process.env.TALLY_PORT || '9000');
    const tallyTimeout = parseInt(process.env.TALLY_TIMEOUT_MS || '30000');
    const tallyCompany = process.env.TALLY_COMPANY || undefined;
    const mcpPort = parseInt(process.env.MCP_SERVER_PORT || '4000');
    const cacheTtl = parseInt(process.env.MASTER_CACHE_TTL_MS || '300000');
    const tdlFilePath = process.env.TDL_FILE_PATH || './tdl/tally-mcp.tdl';
    logger.info('Starting TallyPrime MCP Server...', {
        tally: `${tallyHost}:${tallyPort}`,
        mcpPort,
        company: tallyCompany || '(auto)',
    });
    // 2. Init TallyClient
    const client = new TallyClient(tallyHost, tallyPort, tallyTimeout);
    // 3. Init TallyState
    const state = new TallyState(client, cacheTtl, tallyCompany);
    // 4. Init McpServer
    const mcpServer = createMcpServer(client, state);
    // 5. Create Express app for health + MCP transport
    const app = createHealthApp(client, state);
    // 6. Set up body parsers BEFORE routes
    app.use(express.json());
    app.use(express.text({ type: 'application/xml' }));
    // 7. Set up StreamableHTTPServerTransport
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    // Mount the MCP transport on the Express app
    app.post('/mcp', async (req, res) => {
        try {
            await transport.handleRequest(req, res, req.body);
        }
        catch (err) {
            logger.error('MCP transport error', { error: String(err) });
            if (!res.headersSent) {
                res.status(500).json({ error: 'Internal server error' });
            }
        }
    });
    app.get('/mcp', async (req, res) => {
        try {
            await transport.handleRequest(req, res);
        }
        catch (err) {
            logger.error('MCP SSE error', { error: String(err) });
            if (!res.headersSent) {
                res.status(500).json({ error: 'Internal server error' });
            }
        }
    });
    app.delete('/mcp', async (req, res) => {
        try {
            await transport.handleRequest(req, res);
        }
        catch (err) {
            logger.error('MCP delete error', { error: String(err) });
            if (!res.headersSent) {
                res.status(500).json({ error: 'Internal server error' });
            }
        }
    });
    // 8. Connect transport to MCP server
    await mcpServer.connect(transport);
    // 9. Start Express server
    app.listen(mcpPort, () => {
        logger.info(`TallyPrime MCP Server listening on port ${mcpPort}`);
        logger.info(`Health check: http://localhost:${mcpPort}/health`);
        logger.info(`MCP endpoint: http://localhost:${mcpPort}/mcp`);
    });
    // 10. Test Tally connection
    const connected = await client.testConnection();
    if (connected) {
        logger.info('Successfully connected to TallyPrime');
        // 11. Refresh master caches
        await state.refresh();
        logger.info('Master caches loaded');
    }
    else {
        logger.warn(`Cannot reach TallyPrime at ${tallyHost}:${tallyPort}. ` +
            'Server will start anyway — tools will return connection errors until Tally is available.');
    }
    // 12. Log TDL instructions
    logger.info(`TDL file path: ${tdlFilePath}`);
    logger.info('To enable persistent TDL collections, load the TDL file in TallyPrime:');
    logger.info('  Gateway of Tally → F12 → Configure → TDL & Add-On → Local TDLs');
    logger.info('TallyPrime MCP Server ready.');
}
main().catch((err) => {
    logger.error('Fatal startup error', { error: String(err) });
    process.exit(1);
});
//# sourceMappingURL=index.js.map