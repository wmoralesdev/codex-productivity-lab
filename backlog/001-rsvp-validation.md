# 001 — Validación del formulario RSVP

**Estado:** open  
**Prioridad:** alta  
**Labels:** rsvp, bug

## Descripción

El formulario acepta submit con campos vacíos y emails inválidos (`foo`, `asdf@asdf`).

## Criterio de done

- Nombre requerido
- Email con formato válido
- Errores visibles bajo cada campo (no solo console.log)

## Archivos probables

- `src/components/event-landing.tsx`
- `src/lib/validate-rsvp.ts` (crear si hace falta)

## Notas

Diego lo reportó después del último meetup de prueba.
