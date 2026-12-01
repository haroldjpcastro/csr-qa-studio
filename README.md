# CSR QA Studio

A lightweight, **local-first** Customer Support QA Scorecard & Calibration Studio built as a single-file HTML web app (and ready for Google Apps Script or Chrome Side-Panel deployment).

## Key Features
- **Client-Side PII Scrubber**: Masks emails (`[EMAIL_n]`), phone numbers (`[PHONE_n]`), card digits (`[CARD_n]`), and street addresses (`[ADDR_n]`) locally in the browser before any AI prompt is copied or sent.
- **Root-Cause Split (`Agent Skill` vs. `System / KB / Bot Fix`)**: Deductions marked as `System / KB / Bot Fix` are automatically excluded from the agent's denominator and routed to an **Ops / KB Backlog**, while `Agent Skill` gaps populate the **1-on-1 Coaching Plan**.
- **Core 8-Item Mode (Default) & Full 16-Item Audit**: Switch between a focused 8-item rubric and a full 16-item audit in one click.
- **Multi-Tenant Rubric Presets**: Switch between `DTC Ecommerce`, `B2B SaaS`, and `Multi-Client Agency`.
- **Blind Calibration & Override Memory**: Persist evaluations in `localStorage`, export/import JSON, compare two reviewers side-by-side on divergent items only, and capture human overrides as few-shot calibration examples.
- **380px Chrome Side-Panel Mode & Mobile Safe-Area Support**: Built with `viewport-fit=cover`, `env(safe-area-inset-*)`, `100dvh`, and a System/Dark/Light 3-way theme toggle.
- **Optional Google Drive / Apps Script Sync Plumbing**: Local-first by default (`localStorage`), with `QASyncAdapter` + `Code.gs` (`doPost` / `syncEvaluationToDrive`) ready to wire to a Google Apps Script Web App URL.
