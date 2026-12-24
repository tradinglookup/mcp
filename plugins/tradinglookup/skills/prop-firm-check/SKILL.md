---
name: prop-firm-check
description: Compare prop trading firms by cost, rules, country access and payout evidence, or check one firm. Use when the user asks about a prop firm, a funded account, an evaluation or challenge, drawdown or consistency rules, or whether a prop firm pays.
---

# Prop firm check

Answer from the TradingLookup tools. Most figures are what the firm published on the date we read it. Some are our own sums or simulated estimates, or come from an outside tracker. Say which.

## Pick the tool

| The user wants | Tool |
|---|---|
| The lowest-cost plans for a market, size, country or platform | `find_prop_firms` |
| Two to four named firms side by side | `compare_prop_firms` |
| Two firms, with links to each rule | `compare_firms` |
| Which firms' own lists name a country as restricted | `check_country_access` |
| Evidence that a firm pays | `get_payout_proof` |
| What changed in a firm's rules or prices | `get_rule_changes` |
| Whether a best day breaks a consistency rule | `check_consistency_denial` |
| How many losing trades fit in a drawdown | `calculate_prop_risk` |
| Anything else about one firm | `get_facts` |

For MT4 or MT5, set `market` to `forex`. The default market is futures.

If the market or account size would change the answer and the user did not give it, ask once. If they don't mind, use the tool's default and say which one you used.

## Write the answer

1. Lead with the answer: the firm, the plan and the cost.
2. `cost_to_funded_usd` is the price plus any activation fee, if the trader passes first time. Say so when you quote it. If `billing` says the plan is billed monthly, say that too, because a slow pass costs more.
3. If the activation fee is missing, say our record doesn't show one. Don't treat it as zero.
4. Give the read date (`checked` or `last_checked`) and link the `source_url`, which is our source page. For `get_rule_changes`, give each row's own `date` and `source`. Rows marked `correction` are fixes to our own record, not changes by the firm. Leave them out, or say what they are.
5. If a firm is not in the record, say that. It says nothing about whether the firm is good or bad.
6. A payout total printed by a firm is the firm's own claim. Say so.
7. A country missing from a firm's restricted list is not a promise that the firm accepts traders there. If a result says a country was not checked, say so.

This is data, not financial advice. Do not tell the user which firm to buy or suggest that passing is likely.
