---
name: weekly-sprint-planning
description: Produce a prioritized sprint plan from spec, backlog, and team decisions. Use at the start of a week or before a focused work session.
---

# Weekly sprint planning

## When to use

- Monday kickoff or before a meetup exercise
- Backlog feels messy: duplicates, scope creep, unclear priorities
- You want a written plan **before** any code changes

## Inputs to collect

1. Spec: `docs/spec-draft.md` or `@Notion` page
2. Backlog: `backlog/*.md` or `@GitHub` open issues
3. Decisions: `docs/slack-decisions.md` or `@Slack` thread
4. Conventions: `AGENTS.md`

## Steps

1. Read all inputs. Do not edit code yet.
2. List duplicate or overlapping items — propose merges.
3. Separate must-ship (max 3) from defer.
4. Flag open questions that block implementation.
5. Write `docs/sprint-1-plan.md` using the template sections.
6. Wait for human approval before Workflow D (implementation).

## Verification

- [ ] Plan has ≤3 must-ship items
- [ ] Each item has a verifiable done criteria
- [ ] Duplicates explicitly merged
- [ ] Out-of-scope items in Defer with reason
- [ ] No code files modified in this workflow

## Output

`docs/sprint-1-plan.md` — ready for human review.
