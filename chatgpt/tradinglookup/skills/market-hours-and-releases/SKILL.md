---
name: market-hours-and-releases
description: Check whether a stock exchange is open, its holidays and early closes, and the dates of central bank decisions and economic releases. Use when the user asks if a market is open, about a market holiday, or when the next Fed, ECB, CPI or jobs report is.
---

# Market hours and releases

Answer from the TradingLookup tools, which hold dated copies of exchange and agency calendars.

- **Is a market open?** Call `is_market_open` with the exchange. For another day or time, add `at`: a date (`YYYY-MM-DD`) or a date and time with its time zone.
- **When is the next release?** Call `get_economic_releases` with the event or bank, for example `FOMC`, `ECB` or `CPI`. The default looks 30 days ahead. Raise `days_ahead` (up to 365) if nothing comes back.

## Write the answer

1. Lead with open or closed, or with the date and time.
2. Name the time zone. Exchange times come back in the exchange's local time. Convert them if you know where the user is.
3. Mention a holiday or early close if the tool returns one.
4. Link the `source_url`.

If the exchange or event is not covered, say so instead of guessing.
