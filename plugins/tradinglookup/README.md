# TradingLookup for Claude

Ask Claude about prop firms, brokers and market hours, and get figures with a link to our source page and the date we read them.

## What it adds

- **A connector** to TradingLookup's read-only data server, `https://tradinglookup.com/mcp/directory`. No account or API key.
- **`prop-firm-check`**: compares prop firms by cost, rules, country access and payout evidence.
- **`market-hours-and-releases`**: checks exchange hours, holidays and economic release dates.

## Install in Claude Code

```
/plugin install tradinglookup --marketplace tradinglookup/mcp
```

## Try it

- "Which futures prop firms cost least to get funded at $50K?"
- "What changed in Topstep's rules lately?"
- "Which forex prop firms on MT5 don't list the UK as restricted?"
- "Is the NYSE open on December 24?"
- "When is the next Fed decision?"

## Where the data comes from

We read each firm's own pages, or an official source, and record the date. Figures can change after that date, so check the firm's page before you pay. Some payout evidence comes from outside trackers or public blockchains, and some totals are our own sums. The data is open under CC BY 4.0: credit TradingLookup and link the source page.

This plugin returns no promo codes and no partner links. Some pages on tradinglookup.com do carry links that may earn us a commission.

Data only, not financial advice. CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.

## Privacy

The server counts which tool was used, the name of the app, the firm or exchange asked about, and whether it worked. We keep technical logs, such as IP address, for up to 7 days. See the [privacy page](https://tradinglookup.com/privacy/).

## Help

If a tool does not answer, try again in a few minutes. For anything else, email hello@tradinglookup.com or use the [contact page](https://tradinglookup.com/contact/).
