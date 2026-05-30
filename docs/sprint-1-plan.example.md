# Sprint 1 plan (example output)

> Referencia para presentadores. Los asistentes empiezan con el template vacío en `docs/sprint-1-plan.md`.

## Must ship (máx. 3)

1. **Validación RSVP** — Nombre requerido, email válido, errores visibles bajo cada campo. Archivos: `event-landing.tsx`, `validate-rsvp.ts`. Done: tests + submit vacío/inválido falla en UI.

2. **Layout mobile 375px** — Sin scroll horizontal en iPhone SE. Archivos: `event-landing.tsx`, `index.css`. Done: @Browser en 375px sin overflow.

## Defer

- **Analytics dashboard (#004)** — Fuera de sprint 1. María y spec-draft lo confirman. Carlos puede retomarlo post-meetup.

## Merged duplicates

- **001 + 003** — Mismo trabajo (validación email). Trabajar solo 001.

## Questions

- ¿Agregar campo "rol" (builder/estudiante) al RSVP? Spec lo menciona; slack no lo cerró. **Default: no, esta semana.**

## Notas

- Orden sugerido: validación primero (desbloquea demo), mobile después (mismo componente).
- No tocar Mailchimp, login ni pagos.
