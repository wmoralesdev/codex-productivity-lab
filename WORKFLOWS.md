# Workflows — Codex Productivity Lab

Four chains for the Codex Meetup #01 deck. Each maps to slides in the presentation.

---

## Workflow A — Sprint planning (hero)

**Slides:** agent-loop, live-demo, close exercise  
**Output:** `docs/sprint-1-plan.md`  
**No code** until the human approves the plan.

### Prompt (golden)

```
Estoy arrancando Sprint 1 en codex-productivity-lab.

Objetivo: un plan priorizado en docs/sprint-1-plan.md listo para ejecutar esta semana.

Contexto:
- Spec: docs/spec-draft.md (o @Notion si conectado)
- Backlog: backlog/*.md (o @GitHub issues abiertos)
- Decisiones: docs/slack-decisions.md
- Convenciones: AGENTS.md

Restricciones:
- Máximo 3 items "must ship"
- Fusioná duplicados explícitamente (001 y 003 son el mismo)
- Marcá analytics (#004) como defer
- No implementes código todavía

Prueba:
- Plan con secciones Must ship / Defer / Questions / Merged duplicates
- Cada must-ship item con criterio de done verificable
```

---

## Workflow B — Backlog triage

**Slides:** skills-plugins  
**Output:** `docs/triage-summary.md`

### Prompt

```
Hacé triage del backlog de codex-productivity-lab.

Leé backlog/*.md (o @GitHub issues abiertos), agrupá por tema, marcá duplicados
(001 vs 003) y sugerí prioridad must/should/defer según docs/slack-decisions.md.

Escribí docs/triage-summary.md. No toques código.
```

---

## Workflow C — Prompt anatomy (planning)

**Slides:** prompt-anatomy  
**Purpose:** show objective / context / constraints / proof on a planning task.

Use the golden prompt from Workflow A. Annotate each block when teaching:

| Block | Golden prompt line |
|-------|-------------------|
| Objetivo | "un plan priorizado en docs/sprint-1-plan.md..." |
| Contexto | spec, backlog, slack, AGENTS.md |
| Restricciones | max 3, merge dupes, no code yet |
| Prueba | section structure + done criteria |

---

## Workflow D — One item from the plan (coding last mile)

**Slides:** what-is-codex, live-demo (optional)  
**Prerequisite:** approved `docs/sprint-1-plan.md`

### Prompt

```
Implementá solo el item #1 de docs/sprint-1-plan.md (must ship).

Seguí AGENTS.md: patrones existentes, scope chico, copy en español.

Archivos probables: src/components/event-landing.tsx, src/lib/validate-rsvp.ts

Prueba:
- pnpm test
- pnpm typecheck
- @Browser: submit vacío e email inválido en localhost:5173
```

---

## Plugin checklist (before Workflow A)

- [ ] GitHub — optional; `backlog/` works offline
- [ ] Notion — optional; use `docs/spec-draft.md`
- [ ] Slack — optional; use `docs/slack-decisions.md`
- [ ] Linear — optional; plan stays in markdown

Install: Codex app → Plugins, or `/plugins` in CLI, or `@` in prompt.
