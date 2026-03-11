---
id: gap-analysis
title: The Capital–Operations Gap
sidebar_label: Gap Analysis
sidebar_position: 3
---

# The Capital–Operations Gap

<div className="callout callout--warning">
  <strong>The structural problem</strong>
  Work execution data generated daily by M&O has no consistent path back into ICAMP's facility condition scoring. Capital decisions are made with incomplete information. This is the gap this initiative closes.
</div>

## How the gap formed

UCSF's capital planning and M&O operations evolved on separate tracks — different budgets, different systems, different reporting lines. Each layer does its job reasonably well in isolation. The problem is at the seams.

**ICAMP** conducts Facility Condition Assessments on a multi-year cycle. Those assessments drive the DM backlog score ($7.5B+ system-wide) and UCOP's capital allocation model. But FCA assessors aren't in buildings every day — building engineers and trades staff are.

**M&O** generates condition data continuously: failed preventive maintenance, corrective repair patterns, building controls alarms, work order histories. That data lives in Maximo. It doesn't flow to Tririga or ICAMP.

**FIN** was designed to bridge the gap between M&O's operating budget and long-term capital needs. In practice it functions reactively — capturing urgent requests rather than systematically routing documented M&O trends into capital planning.

The result is a feedback loop that doesn't close.

---

## What's missing at each layer

### Layer 1 — ICAMP / Deferred Maintenance

- FCA scores reflect point-in-time assessments, not continuous operational data
- No standard mechanism for M&O-observed conditions to update asset records between formal FCA cycles
- DM backlog quantification ($7.5B+) may understate actual condition where M&O data would show accelerated degradation

### Layer 2 — Facilities Projects / Capital Outlay

- FIN intake relies on submitted requests, not systematic analysis of Maximo work order patterns
- Renewal scope is informed by FCA and known cycle timelines, but not by real-time operational performance data
- No unified view across Renewal, FIN, and TI of the full capital demand picture for a given building or system

### Layer 3 — M&O Operations

- No governing standard for how different M&O groups define asset condition or criticality — each group risks developing its own conventions
- Work order data in Maximo is not structured or tagged to support upstream ICAMP reporting
- Building engineers and trades have no formal channel to surface condition observations that could influence capital decisions

---

## What closing the gap requires

This isn't a technology problem alone — it's a governance and standards problem that technology can then support.

**Step 1: Governing standard**
Adopt ICAMP's existing condition and criticality framework as the universal standard across all M&O groups. No reinventing — extend what UCOP already requires.

**Step 2: Data structure in Maximo**
Work orders, asset records, and PM tasks in Maximo MAS 9 are structured to support upstream reporting. Asset IDs align with ICAMP asset records. Condition observations are captured in a consistent, queryable format.

**Step 3: Governance structure**
The Monthly Working Party creates a regular review cycle where M&O leads and Capital Planning reps look at Maximo data together and identify what should surface into ICAMP or FIN.

**Step 4: FIN as a strategic tool**
FIN submissions shift from reactive urgent requests to pattern-based capital escalations — informed by Maximo trend data, not just field complaints.

**Step 5: ICAMP data pipeline**
MAS 9 + MREF integration enables operational data to flow into ICAMP asset records between formal FCA cycles. Phase 2 introduces retro-commissioning as a structured spot-check mechanism to validate and update FCA scores.

---

## Timeline

| Milestone | Target |
|---|---|
| Governing standard adopted across M&O groups | Q3 2026 |
| Maximo asset records aligned with ICAMP | Q3 2026 |
| Monthly Working Party operational | Q3 2026 |
| Quarterly Steering Committee established | Q2 2026 |
| First FIN cycle informed by Maximo trend data | Q4 2026 / FY2027 intake |
| Live ICAMP data pipeline via MAS 9 / MREF | FY2027 |
| Retro-commissioning program (Phase 2) | FY2027–2028 |
