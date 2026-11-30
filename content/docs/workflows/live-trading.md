---
title: Live trading
section: Workflows
sectionOrder: 5
order: 3
published: true
updated: 2026-11-30
summary: Connect a brokerage account, set how it's split across your portfolio groups by share of its total value, and monitor and manage the operations that result.
keywords: live trading, paper trading, broker, Broker, connect broker, allocation, deploy, operation, orders, reconciliation, monitoring, end of day
---

Live trading is the last stretch of the workflow: you link your brokerage account to Fintela, then set, in one place per account, what share of the account's **total value** each of your [portfolio groups](/docs/portfolio-groups) should hold. Fintela sends your account the orders that reach those shares and keep each group on its daily target weights. Each group running on a connection is an **operation**: it has its own status and its own rebalance clock, and its size is its share of the account, not a fixed dollar figure you set per group. Everything on this page moves money, or decides whether money moves, so read the prerequisites before you connect anything.

> [!CAUTION] This places real orders
> An operation submits orders to your brokerage account through your own credentials. Fintela does not guarantee any trading outcome, and a backtest is not a forecast. Validate on a paper connection first: the workflow is identical to live.

## Before you connect anything

Four things have to be true before an operation can launch. Each one is checked automatically, so skipping a step gets you a clear refusal rather than a bad trade.

| Prerequisite | Where to get it |
|---|---|
| At least one **promoted portfolio** | Promote a trial from the [Portfolios dashboard](/docs/portfolios-dashboard): see [promoted portfolios](/docs/promoted-portfolios) |
| A **portfolio group** holding those portfolios | Build one in the [Portfolio Groups](/docs/portfolio-groups) registry |
| **Daily update** switched on for the group, with every member actually scheduled and current | Set this on the group's structure page. A group with stale or unscheduled members can't launch |
| **Live trading included on your plan**, plus a role that trades (below) | See [tokens and billing](/docs/tokens-and-billing). If it isn't part of your plan, you'll see a message naming the locked feature |

A brokerage connection belongs to your organization: it has at most one per broker for paper trading and one for real money, and your role in the organization decides what you can do with it:

| Role | Connect and manage the connection | Trade on paper | Trade with real money |
|---|---|---|---|
| **Owner** | yes | yes | yes |
| **Admin**, **Manager** | no | yes | no |
| **Analyst** | no (sees it) | no | no |

"Manage" covers connecting, replacing credentials, removing the connection, its per account limits and halting it. "Trade" is every action that sends orders, or can lead to them: deploying, launching, pausing, resuming, stopping, rebalancing, setting a loss limit and acknowledging drift. Editing a portfolio group that's already trading counts as trading on the accounts it trades on.

> [!NOTE] Members must be built directly in Fintela
> Every member of a group you want to trade live has to support Fintela's daily automatic updates, and for live trading, that means it has to be built with Fintela's own strategy editor. A portfolio built on an [external strategy](/docs/external-strategies) is rejected everywhere in this flow. External **risk managers** are different: they're consulted as part of the daily update inside a live operation, even though the editor doesn't currently let you save one; see [execution modes](/docs/execution-modes).

## Connect a brokerage account

Broker connections live on the **Integrations** page (left sidebar → **Integrations**), in the section titled **Broker connections**. Connecting your brokerage account lets Fintela transmit your live operations' orders to it, at your direction. Your credentials are envelope encrypted with AWS KMS.

Connecting asks for [two-step login](/docs/account-setup#two-step-login) first, like every other action that can move money: rotating a connection's credentials or changing its per account limits; **Deploy live**, and creating, launching, resuming or rebalancing an operation, or changing its execution settings; changing how a portfolio group that's already trading is set up; acknowledging position drift, or a **Broker records don't match** or **Rebalance held for a price check** alert, since either lets the operation trade again; and resuming trading after a halt. Getting out never asks for it: **Pause**, **Stop**, **Force stop** and **Stop all trading** stay available even if you've lost the phone with your authenticator app.

### The connect dialog

Click **Connect a broker** to open the **Connect a broker** dialog. It has one shared header and two mutually exclusive ways to link your account.

| Field | Label | Notes |
|---|---|---|
| Name | **Connection name** | Required. Helper text: *"Used to identify this connection across operations."* Both connect buttons stay disabled until it's filled in, and leaving it empty is refused with a message asking for a name |
| Mode | **Trading mode** | **Paper trading** (*"Simulated money at the broker — no real money"*). **Real trading** (*"Real money on your live brokerage account"*) appears only once real-money trading is open to you |
| Broker | **Broker** | The broker the connection is for |

Then pick a path:

| Path | Control | What happens |
|---|---|---|
| Connect with Broker (recommended) | *"Link your existing brokerage account securely — no API keys to copy or store."* | You're redirected to Broker's own login page, where you review the access Fintela asks for (transmitting to your account the orders you start in Fintela) and approve it; you're brought straight back once you do. Your Broker username and password are never seen by Fintela |
| Connect with API key instead (advanced) | Reveals **API Key ID** and **API Secret** fields, then **Connect with API key** | You paste in an API key pair generated from your own Broker account settings |

Either way, your credentials are checked directly against Broker **before** anything is saved. If Broker rejects them, you'll see a message telling you the credentials weren't accepted: double check what you copied, or that the key is still active on Broker's side. A successful API key connection toasts **Brokerage connection added and verified**; a successful Broker login returns you to the Integrations page with **Brokerage account connected and verified.**

The dialog also shows Broker's required authorization disclosure and links to Fintela's Terms of Use and Privacy Policy. Fintela only ever asks for trading access on the connection: never for your market data subscriptions, since the research and analysis you do in Fintela already runs on Fintela's own market data.

> [!WARNING] One connection per environment
> You can have only one active connection per broker per environment: one paper connection, and one live connection once real-money trading is open to you. Trying to add a second while one is already active is stopped before you even reach Broker's side, with a message telling you to disconnect the existing one first. A connection you've previously disconnected is the one exception: reconnecting the same account restores it in place and keeps its full history, rather than starting over.

### How your credentials are protected

However you connect, your broker credentials are encrypted before they're stored, and Fintela never shows them back to you (or to anyone else) once you've entered them. Not in the connections list, not to Fintela support. What you see for a connection is limited to things like its name, provider, environment, status, and when it was last verified; there's no screen anywhere that reveals the underlying key or token again.

If a key needs to change (say, because you regenerated it on Broker's side) rotating your credentials swaps in the new ones right away, without pausing or interrupting anything the connection is actively trading.

### The connections table

Each connection you've added is one row.

| Column | What it shows |
|---|---|
| **Name** | The name you gave the connection. If the last check failed, the reason appears underneath |
| **Provider** | The broker: currently always Broker |
| **Environment** | A chip reading **paper** or **live** (live is shown in orange) |
| **Auth** | Whether you connected with an API key or through Broker's own login |
| **Status** | A chip reading **active** (green), **revoked** (red), or **error** (amber) |
| **Last verified** | When Fintela last successfully checked the credentials, or a dash if never |

The empty state reads **No broker connections yet. Click Connect broker to add one.** A load failure reads **Failed to load connections. Try refreshing.**

When any connection is **revoked**, a banner appears above the table: **1 connection has been revoked.** (or **{{count}} connections have been revoked.**) with the detail **Operations using revoked connections are paused automatically until you reconnect. To remove an operation on a revoked connection, open the portfolio group and use Force stop (positions are not liquidated automatically).**

### Re verify, rotate, disconnect, delete

Four actions on each row, in increasing order of consequence.

| Action | What it does |
|---|---|
| **Re verify** | Re checks the credentials with Broker and updates status and last verified time. Success toasts **Connection re verified** |
| **Rotate credentials** | Replaces the stored key or secret with a new one, in place. The new credentials are checked with Broker first, and success clears any prior revoked or error status |
| **Disconnect** | Marks the connection revoked but keeps its full history, so you can connect a different account into the same slot later |
| **Delete** | Permanently removes the connection, along with any of its already stopped operations |

Rotation is the right move for a key that's leaked or about to expire: running operations keep trading right through it and simply pick up the new credentials automatically. It's deliberately allowed even while operations are live. Connections made through Broker's own login can't be rotated this way; the dialog says so directly: *"This connection uses "Connect with Broker" (OAuth). To refresh it, reconnect through your brokerage. API key rotation does not apply."*

> [!CAUTION] Delete is destructive and irreversible
> The confirmation states exactly what goes: *Delete connection "{{name}}"? This permanently removes its stopped operation records, EOD reconciliation history, risk limits and kill switch state. Your portfolio groups and their trade history are kept. Live portfolio groups (running or paused) must be stopped first. To just swap accounts, use Disconnect instead.*

Both **Disconnect** and **Delete** are blocked while any operation on the connection is still running or paused: you'll see a message asking you to stop those operations first. That ordering matters: stopping the operation while the credentials still work is what lets your Stop send the sell orders that close its positions cleanly. Removing the connection first would leave those positions open at your broker, with nothing tracking them.

## Paper and live

Paper versus live is a property of the **connection**, decided when you connect the account: there's no separate paper/live switch anywhere in the deploy flow, and none on the operation itself. Every operation on a paper connection is paper; to go live, you connect the live account as a separate connection and create a new operation against it. The workflow looks identical either way.

Paper trading runs the entire pipeline (the same weights, the same order planning, the same reconciliation, the same reports) against your broker's paper account and its simulated capital, so it's a faithful rehearsal of live trading, not a simplified preview of it.

> [!WARNING] Real money opens gradually
> Until real-money trading is open to you, **Trading mode** offers **Paper trading** only, and any attempt to force a live connection or a live operation through is refused the same way. Paper trading is fully available and uses the exact workflow live trading uses.

A connection is unique per environment, and an operation is unique per group and connection pair: so once real-money trading is open to you, the same portfolio group can run paper and live side by side, each on its own connection.

## Set your account's allocation

A brokerage account on this engine **takes a share of its total value, not a dollar amount**: rather than give each portfolio group its own capital, you set, in one place per account, what percentage of the account each group should hold. Fintela sizes and sends the orders that reach those shares, and keeps each group on its daily target weights until you change the allocation again.

### The account's allocation

Every portfolio group you put on an account appears in that account's **allocation**, each with its **share of the account's total value**, what it holds today, what the share works out to, and whether reaching it buys or sells. You open the allocation from any of these:

| Entry point | Where | What it does |
|---|---|---|
| **Deploy live** | A row action on the Portfolio Groups registry, or the bulk action with several groups selected | Adds the group (or groups) to an account's allocation and asks you to set its share. Disabled if a group has no members: *"This group has no portfolios to allocate."* |
| **Trade with your brokerage** | The group's own **Operations** tab | The same, for the account you pick |
| **Deploy live** on a single portfolio | Its row in the Portfolios dashboard and in Portfolio Manager | *"Fintela gives {{name}} a group of its own, so you can set its share in the account's allocation."* |
| **Change allocation** | On a group's operation card | Reopens the allocation on that account and group, to change its share |

You can still set a per-operation **execution override** (order type, time in force, and a limit offset for limit orders) where you give a group its share. Applying an allocation sends the orders on the next cycle; a group's card then shows its share of the account and **Change allocation**, and keeps **Pause**, **Resume** and **Stop**. If you haven't connected an account yet, the flow asks you to add one on **Integrations** → **Broker connections** first.

Three things follow from sizing by total value:

- **The total value is your whole account.** It's the account's equity — cash plus the value of every position, including what you hold on your own — read from your broker at the moment you apply a change, not polled through the day.
- **Shares need not add up to 100%.** Leave part of the account uninvested and it stays as cash.
- **Between changes, each group compounds on its own.** Fintela follows its members' daily moves and doesn't pull a group back to its share until you change the allocation, add or remove a group, or rebalance.

### What the allocation does with your money

| You do this | What Fintela does |
|---|---|
| **Change a share, add or remove a group, or rebalance** | The next cycle buys and sells to reach the shares you set |
| **Pause or stop a group** | What it held is sold to cash and stays there; it is not spread across the other groups |
| **Sell one of a group's holdings yourself** | It is bought back at the next adjustment, so the group stays on its weights — unless the account's repurchase setting is off |
| **Deposit money at your broker** | It stays as cash until you invest it; Fintela doesn't read deposits or put them to work on its own |
| **Take money out** | Lower a share or reduce a group first, then withdraw the cash: Fintela never sells on its own to cover a withdrawal |

> [!CAUTION] The first allocation sells what the account held
> Applying an allocation to an account for the **first time** sells what it was already holding, so your groups start clean and the account's whole value is put to work as you set it. Confirming asks you to tick that you understand what will be sold, and for [two-step login](/docs/account-setup#two-step-login). It leaves alone only what Fintela can't trade for you: options, non-tradable assets, crypto while that's switched off, quarantined symbols, and shares already committed to your own open orders.

> [!NOTE] Applying an allocation is a standing instruction
> When you apply an allocation you give a **standing instruction** in advance: on each market day Fintela sends the orders that keep the account on the shares you set — buying back into a group what you sold out of it, and selling to raise the cash a group's share needs — without asking again each day. You tick that you understand these orders move real money on their own, and the tick is recorded with the allocation it came with. You can change or remove the allocation whenever you like; Fintela never raises a share, nor sells to cover money you take out, on its own.

More detail on portfolio groups and their settings is on the [Portfolio Groups](/docs/portfolio-groups) page.

### Deploy one portfolio

A portfolio has a **Deploy live** action of its own, on its row in the Portfolios dashboard and in Portfolio Manager. It gives that one portfolio a group of its own and adds it to the brokerage account's allocation, where you set its share: *"Fintela gives {{name}} a group of its own, so you can set its share in the account's allocation."* A portfolio that isn't on your watchlist yet starts after that night's daily update.

> [!NOTE] Loss limits aren't on these accounts yet
> A per-operation **loss limit** (an automatic exit at a drawdown you set) isn't available yet on an account that takes a share of its total value, so the field is left empty. The manual exits always work: **Pause** and **Stop** on the operation, and **Stop all trading** on all your accounts at once.

### What the launch preflight checks

Creating an operation runs a light check; **launching** runs the full one; and **resuming** reruns the safety critical part of it. If a check fails, you'll see a message naming exactly what to fix: nothing is created or started partially.

| Check | Fails when | Create | Launch | Resume |
|---|---|---|---|---|
| Connection | The connection isn't active, or isn't yours | yes | N/A | N/A |
| Capital | The capital amount isn't greater than zero | yes | N/A | N/A |
| Capital limit | The capital amount exceeds this connection's trading limit | N/A | yes | N/A |
| Duplicate | The group already has an operation on this connection | yes | N/A | N/A |
| Membership | The group has no active members | yes | yes | N/A |
| Execution mode | A member's strategy runs outside Fintela's daily automatic updates | yes | yes | N/A |
| Daily update | Daily update is switched off on the group | yes | yes | yes |
| Daily schedule | A member isn't scheduled for daily updates | N/A | yes | yes |
| Freshness | A member's data is out of date | N/A | yes | yes |
| Meta portfolios | A portfolio built from other portfolios hasn't yet been flattened into individual holdings | N/A | yes | yes |
| Shorts | A member holds a short crypto position, or a short equity position on an account not enabled for short selling | N/A | yes | yes |
| Endpoint security | A member's external risk manager can only be reached over an unencrypted connection | N/A | yes | yes |
| Execution config | The order type or time in force you've chosen isn't supported for rebalancing | yes, for a per operation override | yes, for the effective setting | N/A |

The split matters: a group can be edited between create and launch, so daily update being on when you created the operation is no guarantee it's still on by the time you launch. Freshness and scheduling only matter at the moment capital actually goes out, which is why they're checked at launch. Resume shares the same safety checks, so a member that drifted into an unusable or stale state while the operation was paused can't be silently reactivated.

Three things deserve a closer look:

- **Roles.** Launching, pausing, resuming, stopping, force stopping, rebalancing or acknowledging drift on an operation takes a role that trades on its account: on a paper account the Owner, an Admin or a Manager; on a real money account the Owner alone. Being able to see a portfolio group or an operation is not the same as being able to trade it.
- **Shorting.** Fintela periodically checks whether your brokerage account is approved for short selling. If that's confirmed disabled, launching a group that holds short equity is blocked. If it hasn't been checked yet, the launch isn't blocked on this basis alone: but an order that would open a disallowed short is still rejected the moment it's actually placed, so you're protected either way.
- **Unencrypted risk manager endpoints.** If a member's external risk manager can only be reached over an unencrypted connection, the launch attempt itself surfaces a dialog titled **This endpoint is unencrypted**, with a checkbox reading **I understand, and I accept the risk for this operation** and an action labeled **Trade anyway**. You have to accept this every single time (it's never remembered) so an insecure setup can never quietly launch trades without your active consent.

## What an operation is

An operation is the pairing of one portfolio group with one broker connection: think of it as "this group, trading through this account." A group can have at most one operation per connection.

For each operation, Fintela tracks things like its name, its share of the account, its current status and the status you've asked for, when it last rebalanced, when it's next due, and any execution settings you've overridden specifically for it.

| Status | Meaning |
|---|---|
| **Draft** | Created, never launched. No capital at work |
| **Active** | Trading: rebalances and daily syncs run |
| **Paused** | Positions held, automatic rebalancing stopped |
| **Stopped** | Liquidated and finished. History is kept |

### Lifecycle

Fintela tracks two things for every operation: what you've asked for, and what's currently true. Most of the time these match instantly, but right after you take an action there's a brief window (one trading cycle) before it takes effect. During that window the operation's row shows an extra chip reading **→ {{status}}**, so you can see a change is in progress.

```text
   ┌──────────────────── Re-initiate ─────────────────┐
   │                                                  │
   ▼           Launch                     Stop        │
 DRAFT ────────────────────► ACTIVE ────────────────► STOPPED
                              │  ▲                     ▲
                        Pause │  │ Resume       Stop   │
                              ▼  │                     │
                             PAUSED ───────────────────┘
```

Trying an action that doesn't make sense for an operation's current state is refused with a clear explanation of why. The only way from Draft to Active is through Launch itself: there's no shortcut.

| Action | Effect on positions |
|---|---|
| **Launch** | Sends the initial buy you authorize to your broker |
| **Pause** | Keeps every position; stops automatic rebalancing |
| **Resume** | Rebalances back into the market |
| **Stop** | Liquidates the positions this operation opened, then seals it |
| **Force stop** | Marks the operation Stopped locally. **Positions are not sold** |
| **Re initiate** | Returns a stopped operation to Draft so it can be launched again; history is kept |
| **Rebalance** | Requests an immediate recompute; carried out on the next check in |

> [!CAUTION] Stop liquidates; Force stop does not
> **Stop** sells what this operation bought and is final. **Force stop** exists only for when the connection is revoked or erroring, so your Stop's sell orders genuinely can't reach your broker: it clears the operation locally and leaves your broker positions exactly as they are. Its own warning is explicit: *"Your broker positions are **NOT** sold. Close any open positions manually in your brokerage."* If the connection is healthy, Force stop is blocked: you'll be told to use Stop instead, since Stop is what actually gets you out of the positions.

> [!NOTE] The exit is never locked by your plan
> Only actions that add exposure require the live trading feature on your plan: connecting a brokerage account, creating an operation, launching, and resuming to Active. Pausing, stopping, force stopping, and returning to Draft stay available on every plan, so you can always get out.

Manual rebalance carries two limits, both designed to keep the platform stable when you're active:

| Limit | Rule | What you'll see |
|---|---|---|
| Cooldown | At most one manual rebalance request every 60 seconds | A message asking you to wait a bit before trying again |
| Order backlog | At most 50 unsettled orders on an operation at once | A message asking you to try again shortly, once earlier orders clear |

## How orders reach the broker

Your operation's orders are sent automatically, on the schedule you set and when you act on it (the protective exits you configured included, resting at your broker until they fire). Only one process ever sends them at a time. That's a deliberate safety guarantee: your account can never receive conflicting orders from two processes at once, even during a routine update on Fintela's side.

### How often Fintela checks in

Fintela runs a few independent check ins at different paces. The cadences below are defaults and can be tuned for the platform as a whole.

| Pass | Roughly how often | What it does for you |
|---|---|---|
| Rebalance & status check | About every 30 seconds | Carries out any pending launch, pause, stop or rebalance, and runs daily syncs |
| Live order updates | About every minute | Keeps order statuses (submitted → filled) current in near real time for every active operation |
| Connection health check | At most every 5 minutes per connection | Re checks your broker credentials and updates when they were last verified |
| End of day reconciliation | Once per trading day per connection, after markets close | Cross checks the full day against your broker's own record of activity |

Every check in also clears out stale orders and tidies up ones that failed for good. Buy orders that are waiting on funds are released quickly too: usually within seconds of the matching sell filling, with the regular check in as a backup in case that doesn't happen on its own.

### One trading cycle, step by step

A cycle runs when you launch an operation, when a scheduled rebalance comes due, when you request a manual rebalance, or as a **daily sync**: a lighter pass that follows each member's own day to day moves without recomputing the group's target weights from scratch. Every cycle works through the same sequence:

1. If there's unresolved position drift on the operation, nothing is planned until you acknowledge it.
2. If the previous cycle is still settling, this one is skipped and retried on the next check in.
3. Target weights are updated: a full rebalance re derives every member's weight from scratch, while a daily sync reuses the last computed weights.
4. If any member's data is stale, or isn't scheduled for daily updates, the cycle is blocked.
5. Fintela fetches your live positions from the broker, compares them against its own records, and automatically reconciles anything the broker's own data explains.
6. Target dollar amounts are calculated per holding, net of what you already hold; changes smaller than $1 are skipped as not worth trading.
7. Any resting protective stop on a symbol about to be traded is cancelled first, so it can't conflict with the new order.
8. Equity orders wait for the market to be open: crypto trades continuously, so this doesn't apply to it.
9. Account level restrictions are respected: a frozen account is skipped entirely, and pattern day trading limits cause new opening trades to be dropped rather than risk a violation.
10. Any order that would trade against another one of your own operations on the same account is dropped, so you're never on both sides of your own trade.
11. Sell orders (and buy orders that close a short position) are sent to the broker immediately. Buy orders that would add new exposure are logged as reserved, not yet sent.
12. Those reserved buys are released and actually submitted as that same cycle's sell proceeds come in.

Two things about this sequence are worth remembering, because they explain most of what you'll see in the Orders tab.

**Sells first, buys held.** When a rebalance sells some things and buys others, the sells (and any buy that closes a short position) go out right away. The new buys, though, are logged with a status of **Awaiting funds**, reserved, not yet sent. They're released and submitted as that same cycle's sell proceeds settle, plus whatever capital in the operation hasn't been put to work yet. This keeps every operation's spending strictly within its own assigned capital, even when several of your operations share the same brokerage account: one operation can never spend another's cash. A buy still waiting for funds after about 5 minutes is cancelled rather than left to draw on the account's shared buying power.

**Your order type setting is a ceiling, not a script.** Orders that must fill (a sell to free up cash, closing a short position, or any crypto order) are always sent as market orders. A regular long buy, on the other hand, is always sent as a limit order priced with a small buffer above the current reference price, so it's very likely to fill immediately while capping the worst price you could actually pay. If you configured Market for the operation, that buffer defaults to 1%; if you set a specific limit offset instead, that's the buffer used.

Only **Market** and **Limit** are available for rebalancing: Stop, Stop limit and Trailing stop aren't accepted here, since those order types are reserved for the protective exits configured separately on the portfolio group. On time in force, only **Day** and **Good till cancelled** are honored on a buy order; any other choice is treated as Day at the moment the order is sent. Crypto buy orders are always Good till cancelled, since crypto markets trade continuously and have no single trading day to expire against.

### Order log statuses

Every order your operation plans is one row, visible in the operation's **Orders** tab: including ones a safety limit stopped before they ever reached the broker.

| Status | What it means | Shown as |
|---|---|---|
| Pending | Logged, not yet sent to the broker | **Pending** |
| Held | A buy order reserved against this cycle's incoming cash, waiting to be funded | **Awaiting funds** |
| Submitting | Briefly shown while a held buy is being released and sent | **Submitting** |
| Submitted | Accepted by the broker | **Submitted** |
| Working | Resting open at the broker: a limit order, a good till cancelled order, or a protective stop. Fintela accounts for these automatically and never mistakes them for drift | **Working** |
| Partially filled | Part of the order has executed | **Partially filled** |
| Filled | Fully executed | **Filled** |
| Cancelled | Cancelled, by you, by Fintela, or by the broker | **Cancelled** |
| Failed | Rejected by the broker, or stopped by one of Fintela's safety limits before it was ever sent | **Failed** |

Each order also shows when it was logged, the member portfolio and ticker it's for, the broker's own order id, its asset class (equity or crypto), whether it's a buy or sell, whether it's on the long or short side, the quantity, order type, limit price and fill price. When your broker rejects one, hovering its status explains why in plain words (see [failure modes](#failure-modes)), never in the broker's raw text. Every order carries a unique identifier, so even if something is retried, the same order never goes out twice.

### Safety limits

These are platform level safety limits, shown for reference in the **Trading Limits** card under Broker connections. They're set by your Fintela administrator, and a change may take a short while to take effect across the platform.

| Limit | Default | What happens if you exceed it |
|---|---|---|
| **Max per order** | $50,000 | The order is logged as **Failed** and never reaches the broker; other orders in the same batch still go through. This only applies to orders that add exposure: an order that closes a position is sized by the position itself and is never capped |
| **Max per batch** | $250,000 | Orders that add exposure are trimmed to whatever headroom remains, and the rest carry over to the next rebalance, so a large move into new positions phases in over a few cycles rather than all at once. This limit is shared across every operation on the same connection. Orders that close a position are never capped |
| **Drift tolerance** | 1% | The share count difference above which rebalancing pauses until you acknowledge the drift |
| **Buying power check** | Off | Fintela automatically limits each operation to spending only what it's actually been allocated (and what your broker account can genuinely support), so operations sharing one brokerage account can never spend each other's cash. Sell orders are never affected |
| **Kill switch** | Off | When on, no new orders go out from any rebalance on this connection. Orders from a Stop (liquidation) still go through |

The card's own description is the rule: *"Platform wide defaults applied to every order an account places. These defaults are set by your Fintela administrator and can't be changed from this page; a connection can override them under Per account overrides below, and an override replaces the default shown here for that connection."*

**Per account overrides** let you set **Max per order ($)** and **Max per batch ($)** for a single connection: tighter or looser than the platform default. Leave a field blank to use the default; entering zero or a negative amount isn't allowed. This interacts with launch: an operation whose capital exceeds the connection's effective limit is refused at launch, with a message naming both figures and telling you to lower the capital or raise the connection's limit.

> [!NOTE] Emergency exits are never capped
> A Stop liquidation ignores the kill switch and the per batch cap, and the per order cap doesn't touch it either. Every order in a Stop is closing an existing position, sized exactly to what it's closing: capping it could leave you stuck holding (or short) a position you were trying to exit, and an open short position that can't be closed carries unlimited risk.

## Monitoring an operation

The Operations tab lists every operation on the group. Each row shows its name or connection, the connection and its share of the account, **Last rebalanced:** with a date, and a **Next:** date once one is known. The next due date stays blank until the operation has actually rebalanced once, if the group doesn't rebalance on a schedule, or if the next scheduled date isn't a known trading day yet.

Expanding a row reveals five read only tabs.

| Tab | What it shows you |
|---|---|
| **Allocations** | A snapshot of each member's target weight at every rebalance, and what triggered it |
| **Orders** | Every order this operation has planned or sent, with the broker's own reference, its status, fills and, for a rejected one, why |
| **Activity** | A timestamped log of every state change on the operation: what happened, and what triggered it |
| **Reconciliation** | One row per trading day, from the end of day check of this operation's orders against your broker's records |
| **Positions** | What your orders for this portfolio group bought, valued at Fintela's closing prices: never the rest of your brokerage account |

Two of these are worth a closer look.

**Activity is recorded at the same instant as the change it describes.** Launching an operation logs who started it in the very same step as flipping it live: if that record can't be written, the action doesn't happen either. That's what makes the Activity log a trustworthy account of everything that happened.

**Positions shows this portfolio group only.** It comes from Fintela's own record of what this operation's orders bought, not from your brokerage account, so it still loads when the connection is revoked or your broker is unreachable. Its caption says so: *"Only the shares your orders for this portfolio group bought, valued at Fintela's closing prices. Shares you hold in the same account outside this group are not shown — unless you acknowledged a position drift, which adds the account's quantity to this group."* The columns are **Symbol**, **Side**, **Qty**, **Last close**, **Value** and **Weight**, under **Long** and **Net** totals (plus **Short**, when the group holds a short). Anything else in the account, like a sibling operation's holdings or shares you bought directly at your broker, isn't shown here unless a drift you acknowledged brought it in: check your brokerage account for those. Before the group holds anything, the tab reads **This portfolio group doesn't hold anything yet.**

Full column lists for each tab are on the [Portfolio Groups](/docs/portfolio-groups) page.

### Position drift

Drift is a mismatch in **share count** between your broker's reported position and Fintela's own records, beyond the drift tolerance. Price movement alone never causes it: only actual share count differences do. Drift is checked on every rebalance, and again at the end of the day.

Fintela first tries to explain any mismatch using evidence from the broker itself (a late fill you placed outside Fintela, or a known corporate action like a split) and only flags what's genuinely unexplained. When it does, the operation shows a warning banner: **Position drift detected — rebalancing is blocked until acknowledged.** Under it, each affected symbol is listed with the quantity Fintela's records expect (columns **Symbol** and **Expected**) and a note reading **Unexplained — check broker account** or **Possible corporate action ({{types}}) — review**. The quantity your account actually holds isn't shown: compare against your brokerage account yourself. Quantities show up to six decimal places.

> [!CAUTION] Acknowledging drift is a real money action
> **Acknowledge** opens a confirmation titled **Acknowledge position drift**: *"This reconciles Fintela's ledger to the broker's reported positions and resumes trading. The next rebalance then re-establishes the portfolio group from the broker's actual holdings — a real-money, irreversible action."* Its warning adds: *"Only acknowledge after you have reviewed the drift above and trust the broker's current positions."* Confirming with **Acknowledge & reconcile** asks for [two-step login](/docs/account-setup#two-step-login). Check your broker account before you click it.

## End of day reconciliation

Once every closed trading day, for every connection, Fintela pulls your broker's own record of account activity and cross checks it against its own records. This is the most thorough check of the day, and it catches things the constant real time checks can miss: like a fill Fintela never logged, or an operation that's been sitting Active with no scheduled rebalance and so hasn't had its positions checked in a while.

This check runs efficiently in the background without slowing anything else down. If it's been missed for a stretch (say, during an outage) Fintela catches up gradually, checking roughly a week of backlog at a time per connection, rather than trying to reconcile everything at once. A day that can't be fully verified is never marked clean; Fintela simply retries it on the next pass.

Results land in the **Reconciliation** tab: one row per trading day, newest first, for this operation only.

| Column | Contents |
|---|---|
| **Day** | The trading day reconciled |
| **Outcome** | **clean** when nothing diverged, **discrepancies** otherwise |
| **Fills matched** | How many broker fills were matched to this operation's own orders |
| **Discrepancies** | A count of fill and position findings, with the detail on hover |
| **Ran at** | When the check ran |

A fill only counts toward an operation when it matches one of that operation's own orders. Anything else on the account (a sibling operation's fill, or a trade you made yourself directly with your broker) is never attributed to this operation or flagged as a problem with it. The report shows this operation's own findings and nothing else from your account: not its other activity (dividends, fees, transfers), and not how many shares the account holds. A position mismatch that survives this automatic matching blocks the next rebalance, the same way intraday drift does.

The empty state reads **No reconciliation yet (runs end of day).**

### P&L digests

On the same daily cadence, and checked separately so a reconciliation issue never suppresses them, Fintela sends gain/loss notifications per live operation:

| Family | When it fires |
|---|---|
| Daily, weekly, monthly | On the day, and when a new week or calendar month opens |
| Inception milestones | At one, two, three and four weeks old, then every month from month two onward. Only the highest milestone reached is sent, so an operation that's already months old on its first pass gets one notification, not the whole sequence |

Notifications go to the person who **connected the brokerage account**, not to whoever created the group, since a group is visible to your whole organization.

> [!NOTE] The digest number is a modeled figure
> The percentage is calculated from your operation's total value at the start and end of each period, using only days where every member has a value, so each member is weighted by whatever starting capital its source trial happened to have. The dollar figure is that percentage applied to the operation's value. That's not the same basis as the group's allocation- and rebalance aware performance chart in [Portfolio Manager](/docs/portfolio-manager), and the two figures can disagree. Neither one is your brokerage account statement: for the actual realized figures, read the **Orders** and **Reconciliation** tabs.

## Emergency controls

Two controls sit above everything else and are always available.

**Stop all trading** sits at the top of the **Broker connections** section on the Integrations page. It halts every one of your active accounts at once, and the confirmation, titled **Stop all trading?**, states exactly what it does and doesn't do: *"This halts NEW order placement on all your active broker accounts within about a minute. Liquidations and Stops still run. Resuming asks for two-step login, and a live account resumes only while real-money trading is open to you."* While a halt is engaged, a banner reads **Trading is halted on {{count}} accounts. New orders are blocked; liquidations still run.** with a **Resume trading** action. Each account resumes on its own: if one can't, you're told which accounts resumed, which stay halted, and why.

**Pause** and **Stop** on the operation itself remain available on every plan, and are never locked by an entitlement or by two-step login.

> [!NOTE] The full platform wide halt is Fintela operated
> The complete platform wide trading halt can only be triggered by Fintela's own operations team, not from your account: an attempt to trigger it yourself is refused. The **Stop all trading** button gives you the equivalent control over every one of your own connected accounts, which covers everything you'd actually need in an emergency.

## Failure modes

Fintela never shows you a broker's raw error text: that can be cryptic and sometimes carries account specific details that aren't meaningful to display. Instead, every broker rejection is translated into one of these plain messages.

| Situation | What you see |
|---|---|
| Credentials rejected | **Fintela can no longer authenticate with your broker. Reconnect the account to restore access.** |
| Insufficient buying power | **Your broker rejected this order for insufficient buying power. Add funds or reduce the order size.** |
| Market closed | **Your broker rejected this order because the market was closed at the time.** |
| Rate limited | **Your broker is rate limiting Fintela right now. This clears on its own: no action needed.** |
| Account restricted or pattern day trader limit | **Your broker account has a restriction that blocked this order. Check your account status with the broker.** |
| Asset not tradable or not shortable | **Your broker won't trade this asset on your account. Remove it, or check with the broker whether it can be enabled.** |
| Broker unreachable | **Fintela couldn't reach your broker. This is usually temporary: it retries automatically.** |
| Anything unrecognized | **Your broker reported a problem with this request. Check your account with the broker, and contact support if it persists.** |

Beyond individual order rejections, four things change how a whole operation behaves.

**A revoked connection auto pauses its operations.** If your broker credentials fail validation twice in a row, Fintela automatically revokes the connection and pauses every operation running on it, a single one off failure, like a brief network hiccup, won't trigger this on its own, but a credential that's genuinely stopped working will. If an authentication failure happens during an actual trading action (a rebalance, releasing a held buy, or end of day reconciliation) the connection is revoked immediately rather than waiting for a second failure, since the request that needed your credentials is the one that just failed. The moment a connection is revoked, every operation on it is set to pause, so a revoked connection can never be seen still actively trading.

**Reconnecting does not auto resume.** Reconnecting a revoked connection restores it in place, so any operations that were automatically paused survive: but they stay paused until you deliberately resume them. That's the safe default, not an oversight.

**A cycle that can't safely make progress skips itself rather than half trading.** If the previous cycle is still settling, the equity market is closed, the account is frozen, a protective order can't be resolved, a stop cancellation hasn't been confirmed on a symbol about to trade, or an order would conflict with another one of your own live operations, Fintela simply skips that check in and retries later: rather than executing a partial or risky trade.

**None of this can be triggered through the Developer API.** Every endpoint in the [Developer API](/docs/api-baskets) is read only. There's no way to connect a broker, or create, launch, pause, stop or rebalance an operation with a personal access key, and there are no webhooks: the read endpoints exist so you can pull your results into your own tools and dashboards, and you poll them on your own schedule. Fintelligent, Fintela's AI assistant, is likewise given no access to your broker connections at all, see [Fintelligent capabilities](/docs/fintelligent-capabilities).

## What live trading does not guarantee

Every number you used to choose a strategy came from a backtest. Live execution differs from it in ways no simulation removes.

| Risk | Why it matters |
|---|---|
| Slippage | A limit order fills at a real spread, not a modeled close. Illiquid names can move meaningfully between when a trade is planned and when it fills |
| Timing | Orders are planned using the most recent complete trading day's data and sent to your broker at the next regular check in during market hours: not the instant a signal appears |
| Price basis | Backtests are built on adjusted closes; live fills happen at real trade prices |
| Partial deployment | A batch that exceeds your per order or per batch limit phases in over several cycles rather than deploying all at once |
| Account state | A frozen account, pattern day trader limits, missing margin permissions, and non shortable assets all bound what can actually be traded |

> [!CAUTION]
> Backtested performance does not guarantee future results. Size positions conservatively, run on paper until the behavior is boring, and watch the Orders and Reconciliation tabs closely in the first days of any deployment.
