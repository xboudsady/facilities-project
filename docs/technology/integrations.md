---
id: integrations
title: Data Pipeline & Integrations
sidebar_label: Data Pipeline & Integrations
sidebar_position: 5
---

# Data Pipeline & Integrations

This page describes the target state data flow between Maximo, Tririga/ICAMP, and the governance process — and the work required to get there.

---

## Target data pipeline

```
Daily M&O Work
      ↓
Maximo MAS 9
(work orders, PMs, condition observations,
 asset records — structured to ICAMP standard)
      ↓
MREF Integration
(live connection — operational data syncs to Tririga asset records)
      ↓
Tririga (UCOP)
(asset registry updated between FCA cycles)
      ↓
ICAMP Tableau
(capital planners see operational condition data, not just FCA snapshots)
      ↓
Monthly Working Party review
(M&O leads + Capital Planning review data together; escalate to ICAMP/FIN)
      ↓
Quarterly Steering Committee
(director-level visibility; funding alignment decisions)
```

---

## Phase 1 — Foundation (FY2026)

| Work item | Owner | Target |
|---|---|---|
| Maximo asset record audit and cleanup | Maximo System Lead | Pre-MAS 9 go-live |
| ICAMP asset ID alignment | Maximo System Lead + Dan Rorvik | Pre-MAS 9 go-live |
| MREF configuration and testing | Maximo System Lead | MAS 9 go-live |
| Governing standard adopted — M&O condition definitions | Charles Conway + M&O leads | Q3 2026 |
| Working Party Maximo reporting templates | Maximo System Lead | Q3 2026 |
| First Working Party data review | Dan Rorvik | Q3 2026 |

## Phase 2 — Optimization (FY2027+)

| Work item | Description |
|---|---|
| Live ICAMP data pipeline | Operational data surfacing in ICAMP Tableau via Tririga/MREF |
| FIN trend-based intake | FIN submissions driven by Maximo pattern analysis |
| Retro-commissioning program | Spot-check buildings against original operating specs; trigger FCA updates |
| Expanded Tableau reporting | UCSF-specific dashboards combining Maximo and ICAMP data |

---

## Retro-commissioning (Phase 2)

Retro-commissioning is a structured process of verifying that building systems are performing to their original design specifications. It's distinct from a full FCA but serves as a targeted condition check — particularly valuable for buildings where operational data suggests degradation but a formal FCA isn't scheduled soon.

When retro-Cx findings indicate significant condition changes, they become a trigger for ICAMP record updates and, where warranted, FCA cycle advancement. This is scoped to Phase 2 after the Phase 1 data foundation is stable.
