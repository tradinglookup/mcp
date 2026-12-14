# TradingLookup MCP Server

Unauthenticated, read-only open financial data MCP server (`io.github.tradinglookup/data`, v2.1.0) from [TradingLookup](https://tradinglookup.com/data/) (independent financial data directory maintained by Alexander Burnett and Sydney Stones). Each figure comes from the firm's own pages or an official regulatory source, with the verification date and canonical source URL.

- **Official MCP Registry ID:** `io.github.tradinglookup/data` (`v2.1.0`, schema `2025-12-11`, GitHub repo ID `1483395069`)
- **Remote Streamable HTTP URL (Full, 20 tools — 19 read-only + double-opt-in alerts):** `https://tradinglookup.com/mcp`
- **Remote Streamable HTTP URL (Directory-clean, 18 strictly read-only tools, zero promo codes):** `https://tradinglookup.com/mcp/directory`
- **Remote Streamable HTTP URL (Strict ad-free neutral alias, 18 strictly read-only tools):** `https://tradinglookup.com/mcp-neutral`
- **Server Card:** `https://tradinglookup.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://tradinglookup.com/openapi.json`
- **Protocol Versions:** `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05`
- **Authentication:** None.
- **License:** Data published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit TradingLookup and link the source page.

## Repository Manifests & Publishing

- `server.json` — Official MCP Registry manifest (`2025-12-11` schema, v2.1.0, `io.github.tradinglookup/data`, `repository.id = 1483395069`).
- `glama.json` — Glama server ownership file listing maintainers `10aburnett` and `sydstones`.
- `manifest.json` — Machine-readable catalog of all 20 tools, safety annotations, endpoints, and portable MCP Apps UI resources.
- `scripts/stamp-repo-id.mjs` — Validates `server.json` constraints and verifies or stamps the numeric GitHub `repository.id`.
- `.github/workflows/publish-mcp-registry.yml` — Manual `workflow_dispatch` GitHub Actions OIDC workflow for publishing `server.json` to the Official MCP Registry without long-lived secrets.

## Portable MCP Apps Inline UI Resources

- `ui://prop-compare-card` (`text/html;profile=mcp-app`) — Linked from `compare_prop_firms` and `compare_firms`.
- `ui://payout-check-card` (`text/html;profile=mcp-app`) — Linked from `get_payout_proof`.

## Tools

| Tool | What it does | Key parameters |
|---|---|---|
| `search` | Find prop firms, brokers, crypto exchanges, and open datasets by name or topic | `query` (required), `limit` |
| `get_facts` | Dated facts for one prop firm, broker, or crypto exchange, with the source page to cite | `name` (required) |
| `list_datasets` | List every open CC BY 4.0 dataset with id, name, canonical page, and data date | None |
| `get_dataset` | Describe one dataset in full: files, columns, row counts, download URLs, and citation | `id` (required) |
| `read_rows` | Read up to 50 rows from a dataset CSV with optional column filtering | `id` (required), `file`, `where`, `columns`, `limit`, `offset` |
| `find_prop_firms` | Find prop firm plans by verified cost to funded, market, size, country, drawdown, rails, and rules | `market`, `account_size`, `country`, `news_trading`, `platform`, `max_cost_usd`, `drawdown_type`, `max_steps`, `no_consistency_rule`, `no_time_limit`, `max_activation_fee_usd`, `has_onchain_payout_proof`, `payout_rail`, `checkout_rail`, `limit` |
| `compare_prop_firms` | Compare two to four prop firms side by side on verified cost, profit split, drawdown, platforms, and news rules | `firms` (required, 2-4 names), `account_size`, `country` |
| `compare_firms` | Head-to-head comparison of two prop firms on verified cost, rules, and 44.4M-path Monte Carlo survival and expected cost | `firm_a` (required), `firm_b` (required), `account_size` |
| `simulate_pass_cost` | Read the 44.4M-path Monte Carlo study for evaluation pass rate, funded-to-payout rate, and expected total cost to first payout | `firm` (required), `profile` (`conservative_45`, `balanced_50`, `aggressive_55`) |
| `check_country_access` | Check which futures or forex prop firms' restricted-country lists name a country, with payout and checkout rails | `country` (required), `firm`, `market` |
| `get_payout_proof` | Public evidence that a prop firm pays (published totals, payout rates, third-party trackers, on-chain stablecoin payouts) | `firm` |
| `get_rule_changes` | Logged rule and price changes at one prop firm between weekly reads, with source URLs and archive links | `firm` (required), `since`, `limit` |
| `calculate_prop_risk` | Deterministic prop firm drawdown and risk math (risk per trade, full-stop losses to breach, daily-loss guardrail, recovery gain) | `account_size`, `max_drawdown_usd`, `risk_per_trade_pct` (all required), `drawdown_type` |
| `get_cfd_loss_rate` | Retail CFD account loss rates published on UK and EU providers' own pages, with mandatory FCA COBS 22.5 risk warning | `broker`, `sort`, `limit` |
| `check_crypto_access` | Check whether a crypto exchange serves a US state or its UK FCA cryptoasset register FRN and Warning List status | `region` (required), `exchange` |
| `get_economic_releases` | Scheduled official dates and times for central bank decisions (FOMC, BoE, ECB, RBA, SARB, RBI) and macro releases (CPI, NFP, GDP, PCE, PPI) | `event_or_bank`, `days_ahead`, `limit` |
| `is_market_open` | Check whether a global stock exchange is open now or on a specific date, with local sessions, holidays, and early closes | `exchange`, `at` |
| `calculate_india_brokerage` | Deterministic brokerage and statutory charges (STT, NSE transaction charge, SEBI fee, stamp duty, DP, GST) for Indian stockbrokers | `broker`, `segment`, `buy_price`, `sell_price`, `quantity` (all required) |
| `get_promo_code` | Verified firm-issued promo code where available (`/mcp` only; omitted on `/mcp/directory` and `/mcp-neutral`) | `firm` |
| `subscribe_price_alerts` | Record an explicit double-opt-in email alert request for price drops or rule changes (`/mcp` only; omitted on `/mcp/directory` and `/mcp-neutral`) | `email`, `topics`, `explicit_consent` |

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

> CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.

Data only, not financial or trading advice. Verified by TradingLookup.

## Canonical Deep Links

| Surface | Canonical URL |
|---|---|
| Open Data Catalog | https://tradinglookup.com/data/ |
| Retail CFD Loss-Rate Panel | https://tradinglookup.com/brokers/cfd-loss-rates/ |
| Prop Pass-Probability Study | https://tradinglookup.com/prop-firms/pass-probability-study/ |
| Firm-Published Pass & Payout Rates | https://tradinglookup.com/prop-firms/pass-and-payout-rates/ |
| Official Economic Calendar | https://tradinglookup.com/economic-calendar/ |
| Global Market Hours | https://tradinglookup.com/market-hours/ |
| Agent & OpenAPI Documentation | https://tradinglookup.com/for-ai-agents/ |

## Glama Directory

Browse the server's tools, inspect its health status, or test it online in MCP Inspector on the [TradingLookup Open Data Glama listing](https://glama.ai/mcp/connectors/io.github.tradinglookup/data).
