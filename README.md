# Auction Link Calculator

A calculator for Vista Auction and MacBid buyers. Type a bid and see your real all-in total, or type a budget and see the most you can bid.

**Live website:** https://yaoda0522.github.io/auction-link-calculator/

On iPhone, open it in Safari → Share → **Add to Home Screen** to install it like an app. It keeps working without internet after the first visit.

## Features

- **Calculator:** bid → total, or budget → max bid, with a slider and a cost breakdown bar.
- **Bid ladder:** totals for bids just below and above yours. Tap a row to use it. In budget mode, green means the bid fits and red means it's over.
- **Watchlist:** save items with the most you'd pay all-in, and see the max bid for each. Tap **I won it** to move one into your log.
- **Spending log:** your saved wins, with totals for this week, this month and all time, plus the tax you paid. Use **Export CSV** to get a spreadsheet for your taxes.
- **History:** your last 20 calculations. Tap one to open it again.
- **Share:** turns the breakdown into a picture you can text or post.

## Working on it locally

Double-click `index.html` to open it in your browser. No install is needed. Publishing is just saving a new version and sending it to GitHub; the website updates in about a minute.

## Fees and locations

| Auction | Lot fee (fixed) | Pickup locations and sales tax |
|---|---|---|
| Vista Auction | $2.00 | Charlotte NC 8.25%, Monroe NC 6.75% |
| MacBid | $3.00 | Gastonia NC 7.00%, Rock Hill SC 7.00%, Greenville SC 6.00%, Spartanburg SC 7.00%, Anderson SC 7.00% |

Both auctions charge a 15% buyer premium. Tax rates come from the official NC and SC Department of Revenue rate charts, and Charlotte's 8.25% matches a real Vista invoice to the cent. Charlotte went from 7.25% to 8.25% on July 1, 2026.

## What it remembers

Everything stays on your own device and is never sent anywhere: your auction and pickup location, History, Watchlist and Spending log. Clearing your browser's website data deletes them, so export your log first if you want to keep it.

## How the math works

### Mode 1: Bid → Total

| Line | Formula | Example ($190 bid, $2 lot fee, 7.25% tax) |
|---|---|---|
| Buyer premium | bid × 15% | 190 × 0.15 = **28.50** |
| Subtotal | bid + premium + lot fee | 190 + 28.50 + 2 = **220.50** |
| Sales tax | subtotal × tax rate | 220.50 × 0.0725 = 15.986 → **15.99** |
| Total | subtotal + tax | **236.49** |

Each line is rounded to the cent, half up (0.5¢ or more rounds up).

### Mode 2: Budget → Max bid

Mode 1 run backwards:

```
max bid = (budget ÷ (1 + tax rate) − lot fee) ÷ 1.15
```

Example: a $500 budget with a $2 lot fee and 7.25% tax:

1. 500 ÷ 1.0725 = 466.20 (the budget with tax taken out)
2. 466.20 − 2.00 = 464.20 (minus the lot fee)
3. 464.20 ÷ 1.15 = **403.65**, the exact max bid (rounded **down**, so it never goes over)
4. Safe whole-dollar bid: **$403**, which costs $499.20 all-in
5. One dollar more ($404) would cost $500.43, which is over budget

**Then the app double-checks with the real invoice math.** The formula skips the invoice's rounding to the cent, so now and then it comes out 1¢ off. The app nudges the answer up or down a cent at a time until it's the highest bid whose actual invoice total fits your budget.

Real example: a $95.53 budget at Charlotte (8.25%). The formula alone says $74.99, which would make the safe bid $74. But a $75 bid costs exactly $95.53 on a real Vista invoice, so the app shows **$75**.

### Why the code counts in cents

Computers are slightly off with decimals (in JavaScript, 0.1 + 0.2 = 0.30000000000000004), which can make a tax round the wrong way. So the app stores $190.00 as `19000` cents and 7.25% as `7250`, and only does math with whole numbers. Whole-number math is always exact.

## Changing the settings

All the numbers live near the bottom of `index.html` under **A. SETTINGS**:

- Lot fees and locations: `AUCTIONS`. Lot fees are in cents (`200` = $2.00), and tax rates are in thousandths of a percent (`7250` = 7.25%).
- Buyer premium: `PREMIUM_PERCENT`

To add a location, copy one line in its auction's `locations` list and change the id, name and rate. The dropdown updates itself.

*Estimated total only. Confirm the final total on the official auction invoice.*
