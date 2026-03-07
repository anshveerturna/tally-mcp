# TallyPrime MCP Server

A production-grade **Model Context Protocol (MCP)** server that gives AI models complete, native-level control over **TallyPrime ERP** — covering every functional module across 169 tools.

## Architecture

```
AI Model ──► MCP Server (port 4000) ──► TallyPrime XML Server (port 9000)
              │                            │
              ├─ StreamableHTTPTransport    ├─ Standard XML Export (Method A)
              ├─ 16 Tool Modules           ├─ Inline TDL Queries (Method B)
              ├─ Master Cache + TTL        ├─ XML Import (Method C)
              └─ TDL Intelligence Layer    ├─ TDL Actions (Method D)
                                           ├─ JSON Integration (Method E)
                                           └─ Object Export (Method F)
```

### Three-Layer System

| Layer | Purpose | Example |
|-------|---------|---------|
| **Standard XML API** | CRUD operations, report exports | Create ledger, fetch Trial Balance |
| **Inline TDL Queries** | Complex filtered queries built programmatically | "All debtors with balance > ₹1L in Maharashtra" |
| **Persistent TDL File** | Pre-built collections loaded on Tally startup | `MCP_Ledgers`, `MCP_StockItems`, `MCP_FinancialSnapshot` |

## Quick Start

### Prerequisites
- **TallyPrime** running with XML Server enabled (port 9000)
- **Node.js** 20+

### Setup

```bash
# Clone & install
cd tally-mcp-server
npm install

# Configure
cp .env.example .env
# Edit .env with your Tally settings

# Run in development
npm run dev

# Build & run production
npm run build
npm start
```

### Docker

```bash
docker compose up -d
```

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `TALLY_HOST` | `localhost` | TallyPrime hostname |
| `TALLY_PORT` | `9000` | TallyPrime XML server port |
| `MCP_PORT` | `4000` | MCP server port |
| `LOG_LEVEL` | `info` | Winston log level |
| `CACHE_TTL_MS` | `300000` | Master cache TTL (5 min) |

## Tool Modules (169 tools)

| # | Module | Tools | Description |
|---|--------|-------|-------------|
| 1 | **Masters** | 28 | Ledgers, groups, stock items, units, godowns, cost centres, currencies |
| 2 | **Vouchers** | 16 | Sales, purchases, receipts, payments, journals, contra, credit/debit notes |
| 3 | **Orders** | 10 | Sales/purchase orders, delivery/receipt notes, rejections |
| 4 | **Financial Reports** | 15 | Trial balance, P&L, balance sheet, cash flow, daybook, ratio analysis |
| 5 | **Inventory Reports** | 10 | Stock summary, movement, batch, expiry, reorder, valuation |
| 6 | **Outstanding** | 8 | Receivables, payables, ageing analysis, bill-wise, overdue |
| 7 | **GST** | 18 | GSTR-1/2A/2B/3B, HSN, e-Invoice, e-Way Bill, ITC, reconciliation |
| 8 | **TDS/TCS** | 12 | Computation, forms 26Q/27Q/16, challans, PAN verification |
| 9 | **Payroll** | 20 | Employees, pay heads, salary structures, payslips, PF/ESI/gratuity |
| 10 | **Manufacturing** | 14 | BOM, production, consumption, job costing, yield analysis |
| 11 | **Banking** | 10 | Bank reconciliation, cheque register, PDC, cash position |
| 12 | **Budgets** | 8 | Budget CRUD, variance, utilization, scenario reports |
| 13 | **Security** | 8 | Users, audit trail, altered/deleted voucher logs, exceptions |
| 14 | **Company** | 8 | Company info, connection test, cache refresh, feature status |
| 15 | **Bulk Operations** | 12 | Batch create/update/delete masters & vouchers |
| 16 | **TDL Query Engine** | 12 | Custom queries, inline TDL, functions, raw XML, search, reference |

## Persistent TDL File

Install `tdl/tally-mcp.tdl` in your TallyPrime TDL folder for optimized pre-built collections:

| Collection | Contents |
|-----------|----------|
| `MCP_Ledgers` | All ledgers with key financial fields |
| `MCP_StockItems` | All stock items with inventory fields |
| `MCP_Groups` | All account groups |
| `MCP_Vouchers` | All vouchers (date-filtered via SV) |
| `MCP_Debtors` | Sundry Debtors with balances |
| `MCP_Creditors` | Sundry Creditors with balances |
| `MCP_BankAccounts` | Bank accounts with balances |
| `MCP_CostCentres` | Cost centres |
| `MCP_Employees` | All employees with details |
| `MCP_CashBankSummary` | Cash + bank position |
| `MCP_FinancialSnapshot` | Quick financial summary function |

## MCP Client Configuration

Add to your MCP client config:

```json
{
  "mcpServers": {
    "tally": {
      "url": "http://localhost:4000/mcp",
      "transport": "streamable-http"
    }
  }
}
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/mcp` | POST | MCP StreamableHTTP transport |
| `/mcp` | GET | SSE stream (session-based) |
| `/mcp` | DELETE | Close session |
| `/health` | GET | Health check |

**Important:** The MCP endpoint requires clients to accept both JSON and SSE responses. When testing with `curl`, include the Accept header:

```bash
curl -X POST http://localhost:4000/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","method":"tools/list","id":1}'
```

## Project Structure

```
tally-mcp-server/
├── src/
│   ├── index.ts              # Entry point & startup
│   ├── server.ts             # MCP server factory
│   ├── tally/
│   │   ├── client.ts         # HTTP client for TallyPrime
│   │   ├── xml-builder.ts    # XML request builders
│   │   ├── xml-parser.ts     # XML response parser
│   │   ├── tdl-builder.ts    # Inline TDL builder
│   │   └── state.ts          # Master cache with TTL
│   ├── tools/
│   │   ├── masters.ts        # Module 1: 28 tools
│   │   ├── vouchers.ts       # Module 2: 16 tools
│   │   ├── orders.ts         # Module 3: 10 tools
│   │   ├── reports-financial.ts  # Module 4: 15 tools
│   │   ├── reports-inventory.ts  # Module 5: 10 tools
│   │   ├── reports-outstanding.ts # Module 6: 8 tools
│   │   ├── gst.ts            # Module 7: 18 tools
│   │   ├── tds-tcs.ts        # Module 8: 12 tools
│   │   ├── payroll.ts        # Module 9: 20 tools
│   │   ├── manufacturing.ts  # Module 10: 14 tools
│   │   ├── banking.ts        # Module 11: 10 tools
│   │   ├── budgets.ts        # Module 12: 8 tools
│   │   ├── security.ts       # Module 13: 8 tools
│   │   ├── company.ts        # Module 14: 8 tools
│   │   ├── bulk.ts           # Module 15: 12 tools
│   │   └── tdl-query.ts      # Module 16: 12 tools
│   └── utils/
│       ├── logger.ts         # Winston logger
│       ├── validators.ts     # Input validators
│       ├── date-utils.ts     # Date utilities
│       └── helpers.ts        # Shared helpers
├── tdl/
│   └── tally-mcp.tdl        # Persistent TDL file
├── Dockerfile
├── docker-compose.yml
├── package.json
└── tsconfig.json
```

## License

MIT
