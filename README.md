# codex-productivity-lab

Repo de práctica para **Codex Meetup #01** (Ai /abs · El Salvador).

Aprendé a usar Codex para **ordenar backlog y conectar plugins** antes de tocar código. El artefacto principal es `docs/sprint-1-plan.md`, no un diff gigante.

## Quick start

```bash
git clone https://github.com/wmoralesdev/codex-productivity-lab.git
cd codex-productivity-lab
pnpm install
pnpm dev          # http://localhost:5173
pnpm test
pnpm typecheck
```

## Golden path (~20 min)

1. Conectá plugins si los tenés (ver abajo). Si no, usá los fixtures en `docs/` y `backlog/`.
2. Pegá el [golden prompt](#golden-prompt) en Codex.
3. Revisá el plan antes de aprobar cualquier cambio de código.
4. (Opcional) Implementá un solo item del plan — ver [WORKFLOWS.md](./WORKFLOWS.md) Workflow D.

## Golden prompt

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

## Plugin checklist

| Plugin | Sin plugin | Con plugin |
|--------|------------|------------|
| Notion | `docs/spec-draft.md` | `@Notion` page link |
| GitHub | `backlog/*.md` | `@GitHub` open issues |
| Slack | `docs/slack-decisions.md` | `@Slack` channel/thread |
| Linear | plan en markdown | create issues from plan |

## Workflows

Ver [WORKFLOWS.md](./WORKFLOWS.md) — cuatro cadenas que mapean al deck del meetup.

## Skills incluidos

- `skills/weekly-sprint-planning/` — producir sprint plan
- `skills/github-triage/` — triage de backlog

## Estructura

```
docs/           spec, slack, sprint plan
backlog/        issues en markdown (fixture GitHub)
src/            landing mínima (RSVP placeholder)
skills/         skills reutilizables
AGENTS.md       convenciones para Codex
```

## Compartí resultados

Después del meetup, mandá tu `docs/sprint-1-plan.md` (o screenshot) al WhatsApp de Ai /abs.
