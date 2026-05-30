# AGENTS.md — convenciones para Codex

## Proyecto

Landing de evento **Codex Lab · San Salvador**. Vite + React + TypeScript + Tailwind 4.

## Idioma

- UI y copy de usuario: **español** (voseo ok: "Reservá", "Confirmá")
- Código: inglés (nombres de variables, funciones, tests)

## Scope

- Cambios chicos por PR
- No agregar dependencias sin pedir
- No refactors fuera del item acordado en `docs/sprint-1-plan.md`

## Archivos clave

| Ruta | Qué es |
|------|--------|
| `docs/spec-draft.md` | PRD borrador (fixture Notion) |
| `docs/slack-decisions.md` | Decisiones del equipo (fixture Slack) |
| `docs/sprint-1-plan.md` | Plan de sprint — completar antes de codear |
| `backlog/*.md` | Issues en markdown (fixture GitHub) |
| `src/components/event-landing.tsx` | Landing + formulario RSVP |

## Verificación

```bash
pnpm test
pnpm typecheck
pnpm build
```

Browser: `pnpm dev` → http://localhost:5173

## Plugins (si conectados)

| Plugin | Uso en este repo |
|--------|------------------|
| GitHub | Issues/PRs reales post-publicación |
| Notion | Reemplaza `docs/spec-draft.md` |
| Linear | Crear issues desde el plan |
| Slack | Reemplaza `docs/slack-decisions.md` |

Sin plugins: usá los archivos en `docs/` y `backlog/`.

## Evidencia esperada

Toda respuesta de Codex debe decir:

1. Qué archivos tocó
2. Qué comandos corrió
3. Qué falló o quedó sin probar
