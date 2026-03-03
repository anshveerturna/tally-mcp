// src/server.ts
// MCP Server setup and Express health endpoint

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import express from 'express';
import { TallyClient } from './tally/client.js';
import { TallyState } from './tally/state.js';
import logger from './utils/logger.js';

// Tool registration imports
import { registerMasterTools } from './tools/masters.js';
import { registerVoucherTools } from './tools/vouchers.js';
import { registerOrderTools } from './tools/orders.js';
import { registerFinancialReportTools } from './tools/reports-financial.js';
import { registerInventoryReportTools } from './tools/reports-inventory.js';
import { registerOutstandingReportTools } from './tools/reports-outstanding.js';
import { registerGstTools } from './tools/gst.js';
import { registerTdsTcsTools } from './tools/tds-tcs.js';
import { registerPayrollTools } from './tools/payroll.js';
import { registerManufacturingTools } from './tools/manufacturing.js';
import { registerBankingTools } from './tools/banking.js';
import { registerBudgetTools } from './tools/budgets.js';
import { registerSecurityTools } from './tools/security.js';
import { registerCompanyTools } from './tools/company.js';
import { registerBulkTools } from './tools/bulk.js';
import { registerTdlQueryTools } from './tools/tdl-query.js';

export function createMcpServer(client: TallyClient, state: TallyState): McpServer {
  const server = new McpServer({
    name: process.env.MCP_SERVER_NAME || 'tally-mcp-server',
    version: process.env.MCP_SERVER_VERSION || '3.0.0',
  });

  // Register all 16 tool modules
  let toolCount = 0;

  toolCount += registerMasterTools(server, client, state);
  toolCount += registerVoucherTools(server, client, state);
  toolCount += registerOrderTools(server, client, state);
  toolCount += registerFinancialReportTools(server, client, state);
  toolCount += registerInventoryReportTools(server, client, state);
  toolCount += registerOutstandingReportTools(server, client, state);
  toolCount += registerGstTools(server, client, state);
  toolCount += registerTdsTcsTools(server, client, state);
  toolCount += registerPayrollTools(server, client, state);
  toolCount += registerManufacturingTools(server, client, state);
  toolCount += registerBankingTools(server, client, state);
  toolCount += registerBudgetTools(server, client, state);
  toolCount += registerSecurityTools(server, client, state);
  toolCount += registerCompanyTools(server, client, state);
  toolCount += registerBulkTools(server, client, state);
  toolCount += registerTdlQueryTools(server, client, state);

  logger.info(`Registered ${toolCount} tools across 16 modules`);

  return server;
}

export function createHealthApp(client: TallyClient, state: TallyState): express.Application {
  const app = express();

  app.get('/health', async (_req, res) => {
    const connected = await client.testConnection();
    res.json({
      ok: true,
      service: 'tally-mcp',
      timestamp: new Date().toISOString(),
      tally_connected: connected,
      active_company: state.activeCompany,
      cache_stats: state.getCacheStats(),
      last_cache_refresh: state.lastRefreshed?.toISOString() || null,
    });
  });

  return app;
}
