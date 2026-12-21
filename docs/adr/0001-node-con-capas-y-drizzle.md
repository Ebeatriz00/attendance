# 0001 · Node.js por capas con Drizzle

**Estado:** aceptada

## Contexto
Este demo muestra el mismo criterio de arquitectura que los demos .NET, pero en el ecosistema Node.

## Decisión
- Capas `domain` → `application` → `infrastructure` / `http`; el dominio son funciones puras sin dependencias.
- Los casos de uso reciben sus dependencias (`db`, `tokens`, `now`) como argumento: sin contenedor de inyección ni clases de servicio.
- Drizzle ORM para un SQL explícito y tipado, con migraciones generadas y versionadas en `drizzle/`.
- Zod valida en el borde HTTP y en la configuración del entorno.

## Consecuencias
- Probar es simple: el reloj se inyecta y las reglas se prueban sin base de datos.
- Los casos de uso conocen Drizzle; es el mismo compromiso que `IAppDbContext` en los demos .NET.
