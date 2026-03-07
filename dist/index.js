// src/index.ts
// Entry point for TallyPrime MCP Server
// Supports both Stdio (for Claude Desktop) and StreamableHTTP transport modes.
import 'dotenv/config';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { TallyClient } from './tally/client.js';
import { TallyState } from './tally/state.js';
import { createMcpServer } from './server.js';
import logger from './utils/logger.js';
async function main() {
    // 1. Load configuration
    const tallyHost = process.env.TALLY_HOST || 'localhost';
    const tallyPort = parseInt(process.env.TALLY_PORT || '9000');
    const tallyTimeout = parseInt(process.env.TALLY_TIMEOUT_MS || '30000');
    const tallyCompany = process.env.TALLY_COMPANY || undefined;
    const mcpPort = parseInt(process.env.MCP_SERVER_PORT || '4000');
    const cacheTtl = parseInt(process.env.MASTER_CACHE_TTL_MS || '300000');
    // Transport mode: "stdio" for Claude Desktop / CLI, "http" for remote
    const transportMode = process.env.MCP_TRANSPORT === 'stdio' || process.argv.includes('--stdio')
        ? 'stdio'
        : 'http';
    if (transportMode !== 'stdio') {
        logger.info('Starting TallyPrime MCP Server...', {
            tally: `${tallyHost}:${tallyPort}`,
            mcpPort,
            transport: transportMode,
            company: tallyCompany || '(auto)',
        });
    }
    // 2. Init TallyClient
    const client = new TallyClient(tallyHost, tallyPort, tallyTimeout);
    // 3. Init TallyState
    const state = new TallyState(client, cacheTtl, tallyCompany);
    // 4. Init McpServer
    const mcpServer = createMcpServer(client, state);
    if (transportMode === 'stdio') {
        // ── Stdio transport (for Claude Desktop / CLI) ────────────
        const transport = new StdioServerTransport();
        await mcpServer.connect(transport);
        // Attempt Tally connection + cache in background (don't block stdio)
        setImmediate(async () => {
            try {
                const connected = await client.testConnection();
                if (connected) {
                    await state.refresh();
                }
            }
            catch {
                // Silently ignore — tools will report connection errors individually
            }
        });
    }
    else {
        // ── HTTP transport (StreamableHTTP + Express) ─────────────
        // Dynamic import to avoid loading express in stdio mode
        const [{ default: express }, { StreamableHTTPServerTransport }] = await Promise.all([
            import('express'),
            import('@modelcontextprotocol/sdk/server/streamableHttp.js'),
        ]);
        const app = express();
        // Health endpoint
        app.get('/health', async (_req, res) => {
            const connected = await client.testConnection();
            res.json({
                ok: true,
                service: 'tally-mcp',
                version: '3.0.0',
                timestamp: new Date().toISOString(),
                tally_connected: connected,
                active_company: state.activeCompany,
                cache_stats: state.getCacheStats(),
                last_cache_refresh: state.lastRefreshed?.toISOString() || null,
            });
        });
        // Body parsers
        app.use(express.json());
        app.use(express.text({ type: 'application/xml' }));
        // Streamable HTTP transport
        const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
        app.post('/mcp', async (req, res) => {
            try {
                await transport.handleRequest(req, res, req.body);
            }
            catch (err) {
                logger.error('MCP transport error', { error: String(err) });
                if (!res.headersSent)
                    res.status(500).json({ error: 'Internal server error' });
            }
        });
        app.get('/mcp', async (req, res) => {
            try {
                await transport.handleRequest(req, res);
            }
            catch (err) {
                logger.error('MCP SSE error', { error: String(err) });
                if (!res.headersSent)
                    res.status(500).json({ error: 'Internal server error' });
            }
        });
        app.delete('/mcp', async (req, res) => {
            try {
                await transport.handleRequest(req, res);
            }
            catch (err) {
                logger.error('MCP delete error', { error: String(err) });
                if (!res.headersSent)
                    res.status(500).json({ error: 'Internal server error' });
            }
        });
        await mcpServer.connect(transport);
        app.listen(mcpPort, () => {
            logger.info(`TallyPrime MCP Server listening on port ${mcpPort}`);
            logger.info(`Health check: http://localhost:${mcpPort}/health`);
            logger.info(`MCP endpoint: http://localhost:${mcpPort}/mcp`);
        });
        // Test Tally connection + load caches
        const connected = await client.testConnection();
        if (connected) {
            logger.info('Successfully connected to TallyPrime');
            await state.refresh();
            logger.info('Master caches loaded');
        }
        else {
            logger.warn(`Cannot reach TallyPrime at ${tallyHost}:${tallyPort}. ` +
                'Server will start anyway — tools will return connection errors until Tally is available.');
        }
        logger.info('TallyPrime MCP Server ready.');
    }
}
main().catch((err) => {
    // In stdio mode, avoid writing to stdout (reserved for MCP protocol)
    if (process.env.MCP_TRANSPORT === 'stdio' || process.argv.includes('--stdio')) {
        process.stderr.write(`Fatal startup error: ${String(err)}\n`);
    }
    else {
        logger.error('Fatal startup error', { error: String(err) });
    }
    process.exit(1);
});
//# sourceMappingURL=index.js.map