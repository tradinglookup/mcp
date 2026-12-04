# TradingLookup MCP Server

Unauthenticated, read-only open financial data MCP server from [TradingLookup](https://tradinglookup.com/data/) (independent financial data directory maintained by Alexander Burnett and Sydney Stones). Each figure comes from the firm's own pages or an official regulatory source, with the verification date and canonical source URL.

- **Remote Streamable HTTP URL (Full, 17 tools):** `https://tradinglookup.com/mcp`
- **Remote Streamable HTTP URL (Directory-clean, 16 tools, zero promo codes):** `https://tradinglookup.com/mcp/directory`
- **Server Card:** `https://tradinglookup.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://tradinglookup.com/openapi.json`
- **Authentication:** None. Read-only.
- **License:** Data published under CC BY 4.0. Credit TradingLookup and link the source page.

## Tools

| Tool | What it does |
|---|---|
| `search` | Find a firm or dataset by name or topic |
| `get_facts` | Dated facts for one firm, with the page to cite |
| `find_prop_firms` | Prop firm plans by verified true cost to funded, size, platform, and country |
| `compare_prop_firms` | Two to four prop firms side by side |
| `check_country_access` | Which prop firms' own lists allow or restrict a country |
| `get_payout_proof` | Public evidence of prop firm payouts |
| `is_market_open` | Whether an exchange is open now or on a specific date, with holidays |
| `get_rule_changes` | Logged changes in a firm's rules and fees |
| `list_datasets` / `get_dataset` / `read_rows` | Open CC BY 4.0 datasets (prop firms, CFD loss rates, crypto access, economic calendar, CFTC COT) |
| `get_promo_code` | Verified firm-issued promo code where available (`/mcp` only; omitted on `/mcp/directory`) |

## Connect

- **Claude:** Settings > Connectors > Add custom connector > `https://tradinglookup.com/mcp/directory`
- **ChatGPT:** Settings > Apps > Developer mode > Create > `https://tradinglookup.com/mcp/directory`
- **Gemini CLI:** `gemini extensions install https://github.com/tradinglookup/mcp`
- **VS Code / Cursor / Cline / other MCP clients:**

```json
{
  "mcpServers": {
    "tradinglookup": {
      "url": "https://tradinglookup.com/mcp/directory"
    }
  }
}
```

CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. Data only, not financial advice. Verified by TradingLookup.

## Glama Directory

Browse the server's tools, inspect its health status, or test it online in MCP Inspector on the [TradingLookup Open Data Glama listing](https://glama.ai/mcp/connectors/io.github.tradinglookup/data).
