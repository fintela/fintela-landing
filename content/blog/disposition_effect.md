---
title: Why investors sell winners too soon and hold losers too long
author: Myrna Ortiz
date: 2026-12-01
excerpt: The disposition effect is one of the best documented habits in retail trading. Here is the curve behind it, the ratio that measures it, and how it leaks into prices.
subtitle: The value function behind the disposition effect, and what it does to returns
tags: Research
published: true
---

![Prospect theory value function, concave and shallow for gains, convex and about twice as steep for losses, meeting at a reference point.](https://i.ibb.co/NgkmdGHW/disposition-effect-prospect-theory.png)

Ask a trader whether they would rather lock in a gain or avoid booking a loss and most will say they treat both the same. Their account history usually says otherwise. Across decades of brokerage data, investors realize winning positions at a noticeably higher rate than losing ones, which is the opposite of what a tax-aware or return-maximizing investor would do. Shefrin and Statman named this the disposition effect in 1985, and it has been replicated in so many markets since that the more interesting question is no longer whether it exists but what it costs.

## The curve that explains it

The standard explanation comes from prospect theory, Kahneman and Tversky's 1979 account of how people evaluate risky outcomes. Their central claim is that people do not weigh final wealth. They weigh gains and losses measured from a reference point, and for an investor that reference point is very often the purchase price. In the 1992 cumulative version of the theory the value function takes a simple form:

```
v(x) =  x^α            if x ≥ 0
v(x) = −λ · (−x)^β     if x < 0
```

with estimated parameters of roughly α = β = 0.88 and λ = 2.25. Two features of that curve do all the work. The exponent below one makes it concave over gains and convex over losses, so the first dollar of profit feels larger than the hundredth, and the first dollar of loss hurts more than the hundredth. The loss aversion coefficient λ makes the loss side steeper than the gain side. With those parameters a gain of 50 is worth about 31 in perceived value, while a loss of 50 is worth about −70.

Concavity over gains makes a sure profit look better than a gamble with the same expected value, so the holder of a winner takes the sure thing and sells. Convexity over losses flips the preference, so the holder of a loser would rather gamble on a recovery than make the loss real, and holds. Neither choice is irrational given the curve. It is the curve itself that disagrees with the arithmetic.

## Measuring it

Odean's 1998 paper gave the field its standard measurement. For each day an investor sells something, count the positions held at a gain and at a loss, split by whether they were sold or left in the account. Then compute two proportions:

```
PGR = realized gains  / (realized gains  + paper gains)
PLR = realized losses / (realized losses + paper losses)

disposition effect = PGR − PLR
```

Normalizing by the opportunities each side actually had matters, because an investor who simply owns more winners than losers would otherwise look like a seller of winners. Odean found PGR near 0.148 against PLR near 0.098 in the ten thousand discount-brokerage accounts he studied, so winners were being realized about fifty percent more often than losers. The sold winners also went on to outperform the held losers over the following year, by a margin he put at several percentage points, which turns the effect from a curiosity into a measurable drag.

## A caution about the explanation

It is tempting to treat the value function as the whole story, and the literature is more careful than that. Barberis and Xiong showed in 2009 that when prospect theory is applied to realized gains and losses in a standard trading model, the disposition effect does not reliably appear, and under some parameter choices the model predicts the reverse. Other candidate drivers, such as mistaken beliefs in mean reversion or simple regret avoidance, can produce similar behavior. The empirical pattern is solid, the single mechanism behind it is not, and a post that implied otherwise would be overselling.

## Where it meets prices

The effect matters beyond individual accounts because it can move the market. Grinblatt and Han argued in 2005 that if many holders refuse to sell losers, their reluctance suppresses selling pressure after bad news, and if many holders hurry to sell winners, they cap the rise after good news. Prices then adjust more slowly than information arrives, which is exactly the underreaction story that can generate momentum. That connects this post to the earlier one on momentum: two of the most studied patterns in finance may be partly the same behavior seen from the investor's side and from the price's side.

For anyone building rules-based strategies, the practical reading is modest but useful. A systematic rule has no purchase price to anchor on, so it is immune to this particular bias by construction. The risk returns when a human overrides it, closing a profitable position early because the gain feels fragile, or sitting on a losing one because exiting would make it final. Logging those overrides and comparing them with what the rule would have done is one of the cheaper ways to find out whether the curve above describes a research paper or your own account.

Sources: Kahneman, D. and Tversky, A. (1979), Prospect Theory: An Analysis of Decision under Risk, Econometrica. Tversky, A. and Kahneman, D. (1992), Advances in Prospect Theory: Cumulative Representation of Uncertainty, Journal of Risk and Uncertainty. Shefrin, H. and Statman, M. (1985), The Disposition to Sell Winners Too Early and Ride Losers Too Long, Journal of Finance. Odean, T. (1998), Are Investors Reluctant to Realize Their Losses?, Journal of Finance. Barberis, N. and Xiong, W. (2009), What Drives the Disposition Effect?, Journal of Finance. Grinblatt, M. and Han, B. (2005), Prospect Theory, Mental Accounting, and Momentum, Journal of Financial Economics.
