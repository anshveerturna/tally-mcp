import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import express from 'express';
import { TallyClient } from './tally/client.js';
import { TallyState } from './tally/state.js';
export declare function createMcpServer(client: TallyClient, state: TallyState): McpServer;
export declare function createHealthApp(client: TallyClient, state: TallyState): express.Application;
//# sourceMappingURL=server.d.ts.map