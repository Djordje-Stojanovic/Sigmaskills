# Trading Skills pack setup

Source: [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) (`skills/`), pinned to one commit. 74 skills: market breadth and regime, screeners, earnings, options, backtests, position sizing, trade plans, a trade journal. License: MIT; each skill folder gets `LICENSE`.

- **Use free sources where a skill asks for a paid key.** The skills name `FMP_API_KEY` (Financial Modeling Prep), `FINVIZ_API_KEY` (FINVIZ Elite) and `ALPACA_API_KEY` (a broker account). The source calls all three optional. When a key is not set, do not stop and do not ask the owner to buy one: get the same numbers from a free source (company filings on SEC EDGAR, rates and macro series on FRED, public price history, the skill's own public CSV files, web search), name the source and its date beside each number, and say which number you could not get.
- The source's own start without keys: `market-breadth-analyzer` and `uptrend-analyzer` read public CSV files and need no key. `trading-skills-navigator` says which skill fits a goal.
- A key the owner already has goes into the environment, never into the repo.
- Python: many skills carry scripts and a `requirements.txt`. Install what one skill needs in a virtual environment when that skill first runs.
- `portfolio-manager` reads holdings through an Alpaca MCP server. Without it, ask the owner for the positions as a list or a CSV file.
- The skills analyse and plan; none places an order by itself. The owner decides every trade.
