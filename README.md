# TradingLookup MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-tradinglookup-mcp-b3fc433f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-tradinglookup-mcp-b3fc433f)

Unauthenticated, read-only open financial data MCP server (`io.github.tradinglookup/data`, v2.3.0) from [TradingLookup](https://tradinglookup.com/data/) (independent financial data directory maintained by Alexander Burnett and Sydney Stones). Each figure comes from the firm's own pages or an official regulatory source, with the verification date and canonical source URL.

- **Official MCP Registry ID:** `io.github.tradinglookup/data` (`v2.3.0`, schema `2025-12-11`, GitHub repo ID `1483395069`)
- **Remote Streamable HTTP URL (Full, 23 tools — 22 read-only + double-opt-in alerts):** `https://tradinglookup.com/mcp`
- **Remote Streamable HTTP URL (Directory-clean, 20 strictly read-only tools, zero promo codes):** `https://tradinglookup.com/mcp/directory`
- **Remote Streamable HTTP URL (Strict ad-free neutral alias, 20 strictly read-only tools):** `https://tradinglookup.com/mcp-neutral`
- **Server Card:** `https://tradinglookup.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://tradinglookup.com/openapi.json`
- **Protocol Versions:** `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05`
- **Claude Opus 5.6 strict schemas:** Every tool input schema follows the strict JSON Schema rules Anthropic publishes for Claude Opus 5.6 (closed objects, supported keywords only, valid tool names). An automated test checks every tool against those rules, read December 22, 2026.
- **Authentication:** None.
- **License:** Data published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit TradingLookup and link the source page.

## Repository Manifests & Publishing

- `server.json` — Official MCP Registry manifest (`2025-12-11` schema, v2.3.0, `io.github.tradinglookup/data`, `repository.id = 1483395069`).
- `glama.json` — Glama server ownership file listing maintainers `10aburnett` and `sydstones`.
- `manifest.json` — Machine-readable catalog of all 23 tools, safety annotations, endpoints, and portable MCP Apps UI resources.
- `scripts/stamp-repo-id.mjs` — Validates `server.json` constraints and verifies or stamps the numeric GitHub `repository.id`.
- `.github/workflows/publish-mcp-registry.yml` — Manual `workflow_dispatch` GitHub Actions OIDC workflow for publishing `server.json` to the Official MCP Registry without long-lived secrets.

## Portable MCP Apps Inline UI Resources

- `ui://tradinglookup/firms-1` (`text/html;profile=mcp-app`) — Linked from `compare_prop_firms` and `compare_firms`.
- `ui://tradinglookup/payout-proof-1` (`text/html;profile=mcp-app`) — Linked from `get_payout_proof`.
- `ui://tradinglookup/code-1` (`text/html;profile=mcp-app`) — Linked from `get_promo_code` and `get_verified_code`.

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
| `compare_firms` | Two prop firms side by side on true cost, drawdown, and payout rules, with `#fact-` source links | `firm_a` (required), `firm_b` (required), `account_size` |
| `simulate_pass_cost` | Pass and payout rates the firm has published itself, and our simulated cost to a first payout. It lists every rule we had to assume | `firm` (required), `profile` (`conservative_45`, `balanced_50`, `aggressive_55`, `no_edge_40`) |
| `check_consistency_denial` | Pass or fail on a consistency rule, with the extra profit in USD needed to clear the cap | `best_day_usd`, `total_profit_usd` (both required), `firm`, `plan`, `max_day_pct` |
| `get_agent_summary` | Short Markdown summary of one hub, dataset, firm, broker, or tool page | `slug` (required) |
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
| `get_verified_code` | Code the firm issued to TradingLookup, marked (Ad), with the date it was last checked at checkout (`/mcp` only; omitted on `/mcp/directory` and `/mcp-neutral`) | `firm` (required) |
| `subscribe_price_alerts` | Record an explicit double-opt-in email alert request for price drops or rule changes (`/mcp` only; omitted on `/mcp/directory` and `/mcp-neutral`) | `email`, `topics`, `explicit_consent` |

## Connect

- **Claude:** Settings > Connectors > Add custom connector > `https://tradinglookup.com/mcp/directory`
- **Claude Code plugin:** `/plugin install tradinglookup --marketplace tradinglookup/mcp`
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

## Canonical Study & Research Hubs

| Study / Hub | Canonical URL | Scope |
| --- | --- | --- |
| Pass Probability Study | https://tradinglookup.com/prop-firms/pass-probability-study/ | Our simulated pass odds and costs for 154 prop firms (61.6M simulated paths) |
| Retail CFD Loss Rates | https://tradinglookup.com/brokers/cfd-loss-rates/ | UK FCA and EU ESMA retail CFD account loss-rate disclosures (2018-2026) |
| State of Retail CFD Losses | https://tradinglookup.com/data/state-of-retail-cfd-losses/ | Longitudinal analysis of retail CFD investor loss persistence |
| Prop Firm Fine Print Index | https://tradinglookup.com/prop-firms/fine-print-index/ | Mechanical 16-term disclosure score and contract-clause audit |
| Prop Firm Payout Proof | https://tradinglookup.com/prop-firms/payout-proof/ | Public payout evidence tiers, printed totals, and on-chain tracking |
| Prop Firm Payout Rules | https://tradinglookup.com/prop-firms/payout-rules/ | Profit splits, withdrawal minimums, schedules, and consistency caps |
| Pass and Payout Rates | https://tradinglookup.com/prop-firms/pass-and-payout-rates/ | Firm-disclosed evaluation pass rates and funded-to-payout ratios |
| Prop Firm Closures Register | https://tradinglookup.com/prop-firms/closures-register/ | Documented prop firm closures, suspensions, and counterparty risk history |
| Prop Firm Rule & Fee Changes | https://tradinglookup.com/prop-firms/changes/ | Dated changelog of observed fee, drawdown, and payout updates |
| US Futures, Forex & Crypto Prop Firms | https://tradinglookup.com/prop-firms/us-futures/ | [US Futures](https://tradinglookup.com/prop-firms/us-futures/), [Forex](https://tradinglookup.com/prop-firms/forex/), and [Crypto](https://tradinglookup.com/prop-firms/crypto/) prop firm ledgers |
| State of Prop Firms & Price Index | https://tradinglookup.com/data/state-of-prop-firms/ | [State of Prop Firms](https://tradinglookup.com/data/state-of-prop-firms/) and [Price Index (2026-12)](https://tradinglookup.com/data/prop-firm-price-index/2026-12/) |
| UK FCA Crypto License Tracker | https://tradinglookup.com/crypto-exchanges/uk-licence-tracker/ | FCA register status, [availability](https://tradinglookup.com/crypto-exchanges/availability/), [spot fees](https://tradinglookup.com/crypto-exchanges/fees/), and [perps](https://tradinglookup.com/crypto-exchanges/perps/) |
| Economic Calendar & Market Hours | https://tradinglookup.com/economic-calendar/ | [Macro calendar](https://tradinglookup.com/economic-calendar/), [global market hours](https://tradinglookup.com/market-hours/), and [exchange holidays](https://tradinglookup.com/market-hours/holidays/) |
| Interactive Calculators & Journals | https://tradinglookup.com/prop-firms/tools/true-cost-calculator/ | [True Cost](https://tradinglookup.com/prop-firms/tools/true-cost-calculator/), [Drawdown](https://tradinglookup.com/prop-firms/tools/drawdown-calculator/), [Consistency Rule](https://tradinglookup.com/prop-firms/tools/consistency-rule-calculator/), [Fee Curve](https://tradinglookup.com/trading-tools/fee-curve-calculator/), and [Trading Journals](https://tradinglookup.com/trading-tools/trading-journals/) |
| Open Data Catalog | https://tradinglookup.com/data/ | CC BY 4.0 CSV, JSON, and Frictionless datasets with source receipts |

## Glama Directory

Browse the server's tools, inspect its health status, or test it online in MCP Inspector on the [TradingLookup Open Data Glama listing](https://glama.ai/mcp/connectors/io.github.tradinglookup/data).
