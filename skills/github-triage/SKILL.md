---
name: github-triage
description: Triage open backlog items — group, dedupe, suggest labels and priority. Use when issues pile up before planning.
---

# GitHub / backlog triage

## When to use

- Too many open items and unclear what matters
- Suspected duplicate issues
- Before sprint planning

## Inputs

- `backlog/*.md` (fixture mode)
- Or `@GitHub` open issues on the repo

## Steps

1. List all open items with title and one-line summary.
2. Group by theme (rsvp, mobile, analytics, etc.).
3. Mark duplicates — cite which files/issues overlap.
4. Suggest priority: must / should / defer.
5. Write `docs/triage-summary.md` with groups and recommendations.

## Verification

- [ ] Every open item accounted for
- [ ] Duplicates called out explicitly
- [ ] Priority rationale tied to spec or slack decisions

## Output

`docs/triage-summary.md`
