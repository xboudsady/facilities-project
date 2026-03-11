---
id: tririga-mref
title: Tririga & MREF
sidebar_label: Tririga & MREF
sidebar_position: 3
---

# Tririga & MREF

**MREF** (Maximo Real Estate) is the integration layer between Maximo MAS 9 and Tririga — UCOP's asset management and space management platform.

---

## What Tririga does

Tririga is the UCOP-managed system of record for UCSF's real property — building registries, space inventories, lease records, and the asset data that feeds into ICAMP. It's not a Facilities Services-managed system; UCOP manages it at the system level, and UCSF has a campus instance.

ICAMP's facility condition data lives in Tririga (and surfaces through ICAMP Tableau). The FCA process populates Tririga asset records with condition ratings that drive DM backlog calculations.

---

## What MREF enables

MREF creates a live connection between Maximo's operational records and Tririga's asset registry. In practice this means:

- Work orders in Maximo can be associated with Tririga asset IDs
- Condition observations recorded in Maximo can propagate to Tririga asset records
- Tririga asset status reflects operational data between FCA cycles, not just at assessment time

This is the technical foundation for closing the capital-to-operations gap. MREF is not a magic button — it requires clean, aligned asset records on both sides. That alignment work is a pre-go-live requirement.

---

## Data mapping

Asset IDs must align between Maximo and Tririga before MREF integration produces reliable data. The alignment project is underway and is a MAS 9 pre-go-live dependency.

See [Technology — Integrations](/technology/integrations) for the full data pipeline plan.
