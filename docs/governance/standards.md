---
id: standards
title: Asset Management Standards
sidebar_label: Standards
sidebar_position: 5
---

# Asset Management Standards

<div className="callout">
  <strong>The governing standard is ICAMP.</strong>
  No new framework is being invented. UCSF already operates under UCOP's ICAMP condition and criticality definitions. This initiative extends those definitions into M&O work practices so that Maximo data and ICAMP data speak the same language.
</div>

---

## Why a single standard matters

Without a governing standard, each M&O group defines condition and criticality on its own terms. A "critical" asset to Building Engineers may mean something different than "critical" to Skilled Trades or BMS. That inconsistency means:

- Work order data can't be aggregated across groups
- Maximo reports don't connect meaningfully to ICAMP scores
- FIN and capital decisions are made without a consistent factual basis

One standard eliminates that inconsistency. It doesn't change how M&O groups do their work — it changes how they describe and record what they observe.

---

## ICAMP condition definitions

| Rating | Definition | ICAMP equivalent |
|---|---|---|
| **Good** | Asset performing within expected parameters; no intervention needed within planning horizon | Green |
| **Fair** | Showing signs of wear or performance degradation; monitoring warranted; intervention likely within 5 years | Yellow |
| **Poor** | Significant degradation; performance impairment; intervention needed within 1–2 years | Yellow-Red |
| **Critical** | Failure imminent or occurred; immediate intervention required | Red |

*These map to ICAMP's Red/Yellow/Green risk framework. The full ICAMP definition document is the authoritative source — this table is a working summary.*

---

## Asset criticality

ICAMP's criticality framework accounts for:
- **Consequence of failure** — safety, regulatory, mission-critical operations, patient care
- **Redundancy** — is there a backup system, or is this the only one?
- **Recovery complexity** — how long and costly is restoration if this fails?

M&O groups apply these factors when tagging assets in Maximo. High-criticality assets warrant more frequent PM cycles, more detailed condition tracking, and faster escalation to FIN or capital when condition degrades.

---

## Implementation

Adoption of the governing standard follows the Annual Agenda process — each M&O group lead agrees to objectives and a timeline for aligning their Maximo practices to ICAMP definitions. The Maximo System Lead provides configuration support, training, and reporting templates. The Working Party monitors adoption and surfaces data quality issues for remediation.

*Detailed Maximo configuration guide: see [Technology — Maximo MAS 9](/technology/maximo-mas9).*
