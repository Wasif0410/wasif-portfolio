---
title: "Where AI Agents Break"
date: 2026-07-28
excerpt: "An independent study testing a frontier agent (Gemini 3.5 Flash) on five realistic SaaS revenue-ops tasks — where it passed just 2 of 15 trials, nailing ~95% of each job before breaking on the final 5% that actually matters."
tags:
  - AI Agents
  - Agent Benchmarking
  - RevOps
status: published
tone: sun
card: /writing/cards/where-ai-agents-break.jpg
cardAlt: "A confused emoji tapping the side of its head"
featured: true
medium: https://medium.com/@wasifsaeed0410/where-ai-agents-break-0337a7507a7e
github: https://github.com/Wasif0410/Where-AI-Agents-Break
---

I wanted to see how a frontier agent handles realistic SaaS revenue operations work: rebuilding MRR from billing exports, repairing a commission workbook, chasing down a customer's billing dispute.

So I built five tasks and ran Gemini 3.5 Flash, through the `terminus-2` agent harness, on each of them three times.

## What I tested

Each task is a self-contained environment in the Harbor format. The agent gets an instruction, some input files and a container, and it has to leave the right output behind.

| Task | What the agent has to do |
| --- | --- |
| `structured-mrr-rebuild` | Rebuild SaaS MRR from raw billing exports |
| `pricing-migration-rule-engine-audit` | Repair a plan-migration rule engine |
| `quota-commission-reconciliation-audit` | Repair a Q1 commission workbook in place |
| `revenue-retention-leakage-audit` | Audit a churn pipeline for temporal leakage |
| `usage-billing-dispute-audit` | Investigate a customer billing dispute |

The MRR rebuild is the baseline, a structured ETL job. The other four each isolate something harder: repairing code across several modules, editing a workbook in place without breaking its Excel semantics, removing leakage from source code, and parsing several kinds of input to reconcile currencies.

## How it was scored

I didn't want one model grading another, so every task is checked by a deterministic pytest verifier against the final state of the container: output files, schemas, numbers, workbook artifacts and patched source code.

Two guardrails keep the verifiers honest:

- a reference (oracle) solution has to score **1.0**
- an agent that does nothing has to score **0.0**

Every expected value traces back to something the agent could see, whether that's the data, a policy PDF, a workbook formula or the source code. So when a run fails, I can point to the place in the recorded trajectory where it went wrong.

## What happened

Out of 15 trials, 2 passed.

| Task | Passed | pass@1 | pass@3 |
| --- | --- | --- | --- |
| `structured-mrr-rebuild` | 2 / 3 | 0.667 | 1.000 |
| `pricing-migration-rule-engine-audit` | 0 / 3 | 0.000 | 0.000 |
| `quota-commission-reconciliation-audit` | 0 / 3 | 0.000 | 0.000 |
| `revenue-retention-leakage-audit` | 0 / 3 | 0.000 | 0.000 |
| `usage-billing-dispute-audit` | 0 / 3 | 0.000 | 0.000 |
| **All five** | **2 / 15** | **13.3%** | **20.0%** |

Both passes came from the baseline. The agent didn't pass a single trial on the four audit tasks.

## The full study

The complete write-up goes through each task's failures one by one, and covers how I calibrated difficulty, how the verifiers work, and a plan to grow the set from 5 tasks to 1,000. It's on Medium.

The five tasks are on GitHub, each with its instruction, environment, oracle solution, verifier and the recorded agent trials, so you can dig into the runs yourself.
