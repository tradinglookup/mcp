# TradingLookup MCP Server

Unauthenticated, read-only open financial data MCP server from [TradingLookup](https://tradinglookup.com/data/) (independent financial data directory maintained by Alexander Burnett and Sydney Stones). Each figure comes from the firm's own pages or an official regulatory source, with the verification date and canonical source URL.

- **Remote Streamable HTTP URL (Full, 23 tools):** `https://tradinglookup.com/mcp`
- **Remote Streamable HTTP URL (Directory-clean, 20 tools, zero promo codes):** `https://tradinglookup.com/mcp/directory`
- **Remote Streamable HTTP URL (Strict ad-free neutral alias, 20 tools):** `https://tradinglookup.com/mcp-neutral`
- **Server Card:** `https://tradinglookup.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://tradinglookup.com/openapi.json`
- **Authentication:** None. Read-only.
- **License:** Data published under CC BY 4.0. Credit TradingLookup and link the source page.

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
