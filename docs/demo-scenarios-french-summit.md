# Demo scenarios: Power Platform French Summit, 9 Dec 2026

Same acts as [demo-script.md](demo-script.md). **D** to test now, **E** for the live session, **F** as the backup.
Each uses its own customer and its own new-customer email, so no reset is needed between runs.

The demo date is set to **today, 9 Dec 2026** (`DEMO_AS_OF=2026-12-09`), so the agent, the app and the *Overdue
invoices* sub-grid all agree. The numbers below are live from the tenant as of today.

**Before testing D:** send yourself the three emails at the end (from another mailbox if you can).

**Same in every scenario:**
- Act 0 · Microsoft 365 Copilot, agent **Collections**: *"Analyze this customer's payment behavior and tell me what to chase today."* → it asks which customer.
- Act 1 · App: **Customers** → *Customers with balance* → the scenario's customer. The pane opens on Collections.
- Act 2 · **Analyze payment behavior** → widget → **Open … critical invoices** (where the scenario has critical invoices).
- Act 3 · **Build aging dashboard** → **Confirm** → **€175,617.31**, Fabrikam first. In the app click **90+** → **€119,086.94**,
  **v2 (app)** → **Ask Copilot**. (The same for every scenario, as long as no invoices change.)
- Act 4 · **Research online** → **Insert into record** → **Insert research**.
- New customers get the next free number: DEMO-C-1030, then 1031, then 1032.

---

## D · Northwind Traders (Porto): the late payer who didn't change. *Test now*

**Story:** two weeks ago Ana lowered Northwind's limit and blocked new invoices. They're still paying late, and two
invoices now need a call. Time to escalate.

| | Live value (9 Dec) |
|---|---|
| Customer | Northwind Traders, **DEMO-C-1002**, Porto, credit limit **€30,000**, Blocked **Invoice** |
| Overdue | **€29,702.73** on 4 invoices |
| Behaviour | **45.1 days late** on average, trend **stable**, risk **61** |
| Chase today | **103317**, €8,030.38, 98 days (90+), *Call today*; **103318**, €6,657.95, 61 days, *Call today*; 103319 and 103320, *Send reminder* |
| Act 2 side panes | **Open 2 critical invoices** → 103317, 103318 |

**Act 5 prompt:**
> Northwind still owes two invoices over 60 days: lower the credit limit to 25,000 and block everything.

Expect €30,000 → **€25,000**, Blocked → **All**. **Apply to the form** → **Save**.

**Act 6 prompt:**
> Set up Lumière Bistro as a new customer from Claire Martin's email.

---

## E · Coho Winery (Faro): the small account that just hit 90 days. *Live session*

**Story:** a small winery, normally fine, but one invoice has just reached 90 days. The agent says to call today, and Ana
protects the account before it grows.

| | Live value (9 Dec) |
|---|---|
| Customer | Coho Winery, **DEMO-C-1010**, Faro, credit limit **€11,000**, not blocked |
| Overdue | **€3,701.19** on 2 invoices |
| Behaviour | **19.6 days late** on average, trend **stable**, risk **45** |
| Chase today | **103413**, €2,198.36, 90 days, *Call today*; 103416, €1,502.83, 11 days, *Monitor* |
| Act 2 side panes | **Open 1 critical invoice** → 103413 |

**Act 5 prompt:**
> Coho Winery has an invoice at 90 days: lower the credit limit to 8,000 and block shipments until it's paid.

Expect €11,000 → **€8,000**, Blocked → **Ship**.

**Act 6 prompt:**
> Set up Cave des Chartrons as a new customer from Julien Dubois's email.

(A Bordeaux wine shop as the new customer of a winery: it fits the story.)

---

## F · Wide World Importers (Barcelona): the good payer that wants to grow. *Backup*

**Story:** the opposite case. Wide World pays almost on time and has a big order coming. The agent recommends reminders,
not calls, and Ana *raises* the limit. It shows that the agent supports good customers too.

| | Live value (9 Dec) |
|---|---|
| Customer | Wide World Importers, **DEMO-C-1011**, Barcelona, credit limit **€53,000**, not blocked |
| Overdue | **€19,049.66** on 2 invoices |
| Behaviour | **3.6 days late** on average, trend **stable**, risk **24**, 33 % on time |
| Chase today | 103427, €12,531.62, 30 days, *Send reminder*; 103428, €6,518.04, 3 days, *Monitor* |
| Act 2 side panes | **None**: no critical invoices, so the widget has no side-pane button. Skip that step and point at the chase-today list instead: "nothing to call about today". |

**Act 5 prompt:**
> Wide World Importers pays almost on time and wants to grow: raise the credit limit to 70,000.

Expect €53,000 → **€70,000**, Blocked unchanged.

**Act 6 prompt:**
> Set up Atelier Saint-Germain as a new customer from Sophie Bernard's email.

**Emergency fallback:** scenario B (Fabrikam) in [demo-scenarios.md](demo-scenarios.md) is still untouched (credit limit
€60,000, not blocked). As of today: €73,588.52 overdue, 43.7 days late, worsening, risk 90, 103304 at 112 days.

---

## Extra · Ask Copilot from a view (optional, 1 min)

It shows that `Xrm.Copilot` works from a view, not only from a form.

1. Sitemap **Overdue invoices**, then switch the view (title drop-down) to **Overdue invoices**: the sitemap opens
   *All Sales Invoices*, which also lists CRONUS ES's own invoices.
2. With **nothing selected**, command bar → **Ask Copilot about this view**.
3. The pane opens with *"Use the Collections tools to prioritize the invoices in my Overdue invoices view and tell me
   which to chase first, and how."* The agent ranks all overdue invoices: Fabrikam and Northwind first.
   (In any other view the prompt lists the visible invoices instead, so it always matches the screen.)

**Say:** "Same API, different page: the view's button reads what I'm looking at and hands it to the agent."

Known limit: the button hides when rows are selected (a modern-command visibility behaviour on this table; a
classic ribbon rule would fix it). The script handles a selection too, for when that's fixed.

Under the hood: a command-bar button (web resource `ppn_askcopilotselected.js`, built by app-builder) →
`Xrm.Copilot.isM365CopilotEnabled()` → `updateContext({ entity, filterXML: the view's FetchXML, view })` (the
documented way to share a view; our agent doesn't read it yet) → `openM365CopilotPanel()` →
`sendPromptToM365Copilot` naming the view. Nothing is written.

## The three emails to send yourself

**D · Objet : Ouverture de compte – Lumière Bistro SARL**
> Bonjour, nous souhaitons ouvrir un compte client chez Contoso. Nos coordonnées :
> Lumière Bistro SARL · 14 Rue Mercière, 69002 Lyon, France · TVA FR40512345678
> Tél. +33 4 72 00 11 22 · claire.martin@lumierebistro.example · www.lumierebistro.example
> Cordialement, Claire Martin, Comptabilité

**E · Objet : Ouverture de compte – Cave des Chartrons SAS**
> Bonjour, nous aimerions commander vos vins et ouvrir un compte. Voici nos informations :
> Cave des Chartrons SAS · 27 Quai des Chartrons, 33000 Bordeaux, France · TVA FR83523456789
> Tél. +33 5 56 00 33 44 · julien.dubois@cavedeschartrons.example · www.cavedeschartrons.example
> Bien à vous, Julien Dubois, Directeur administratif

**F · Objet : Demande d'ouverture de compte – Atelier Saint-Germain SAS**
> Bonjour, suite à notre échange, voici nos informations pour l'ouverture du compte :
> Atelier Saint-Germain SAS · 8 Rue de Buci, 75006 Paris, France · TVA FR61534567890
> Tél. +33 1 43 00 55 66 · sophie.bernard@ateliersaintgermain.example · www.ateliersaintgermain.example
> Cordialement, Sophie Bernard, Finance

If the agent can't find an email on stage, paste its text into the pane instead: the result is the same.

## After the session

Set `DEMO_AS_OF=` (empty) in `deploy/tenant.env`, then rerun `bash deploy/azure.sh` and `node deploy/bind-pcf.mjs`.
