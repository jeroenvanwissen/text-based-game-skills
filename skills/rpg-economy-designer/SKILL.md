---
name: rpg-economy-designer
description: "Model or rebalance RPG currency sources, sinks, NPC shop prices, player trading, wealth distribution and inflation."
---

# RPG Economy Designer

Model or rebalance RPG currency sources, sinks, NPC shop prices, player trading, wealth distribution and inflation.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own prices, currency flows, reward values and economic projections.

Keep eligibility, story consequences and combat resolution fixed. Label any scenario that varies those inputs.

## Method

1. Set the unit, rounding rule, time horizon and target time to first useful purchase. Inventory every mint, burn and transfer. Include starter grants, repairs, resale, fees, offline gains and abandoned balances.

2. Compute expected net issuance per cohort from frequency × probability × quantity. Player transfers cancel except burned fees. Distinguish currency stock from item supply. Track median balances and a fixed basket of prices before inferring inflation.

3. Model new, regular and high-activity players. Test zero luck, doubled activity and repeated buy-craft-sell loops. Include integer rounding, stock limits and vendor replenishment. Check whether a broke character can recover.

4. Commit debit, credit, stock and receipt together with nonnegative balances. State a measurable adjustment trigger, one reversible tuning lever and who bears its cost.

## Deliverable

Return a ledger, assumptions, calculations, sensitivity table and a recommended change. Mark forecasts separately from observed telemetry.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
