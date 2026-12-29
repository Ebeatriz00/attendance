# Marca · Control de asistencia con geolocalización

Los colaboradores marcan entrada y salida desde el celular. La API valida la precisión del GPS y la distancia a su sede, calcula tardanzas en hora de Lima y envía a revisión las marcas fuera de zona. Los supervisores ven el tablero del día y aprueban o rechazan esas marcas.

> Demo de portafolio con datos ficticios, construida desde cero. Para probarla desde cualquier lugar, la pantalla de marcación permite simular dónde estás.

**Demo:** https://attendance.erika-fasanando.com · **API:** https://api-attendance.erika-fasanando.com

| Usuario | Rol | Puede |
|---|---|---|
| `user@demo.com` | Colaborador | Marcar entrada/salida y ver su historial |
| `approver@demo.com` | Supervisor | Ver el tablero del día y revisar marcas fuera de zona |
| `admin@demo.com` | Administrador | Igual que supervisor |

Contraseña: `Demo123!`

## Experiencia

![Jornada del equipo en vivo, por sede](docs/screenshots/team.png)

- **Radar de la sede:** el colaborador ve su posición frente a la zona permitida y sabe si su marca irá a revisión antes de hacerla. En la demo se arrastra el punto, o se usa la ubicación real.
- **Jornada en vivo:** una línea de tiempo por persona con la hora de entrada, la tolerancia, la tardanza y las marcas fuera de zona. Se actualiza cada minuto.
- **Revisión con contexto:** cada marca pendiente muestra a qué distancia se hizo frente al radio de la sede.
- **Mis jornadas:** el historial del colaborador en la misma línea de tiempo.
- **Buscador global** con `Ctrl K`.

<img src="docs/screenshots/mark-mobile.png" alt="Marcación en el celular con el radar de la sede" width="280">

## Qué muestra

- **Backend en Node.js + TypeScript** (Express 5, Drizzle ORM, Zod, `jose`), con la misma separación por capas que los demos en .NET.
- **Reglas en funciones puras** (`src/domain`): distancia haversine, precisión mínima de GPS, tolerancia de tardanza y fecha laboral en `America/Lima`.
- **Integridad en la base:** índice único `(usuario, fecha)` contra dobles marcas simultáneas y `UPDATE … WHERE check_out_at IS NULL` para cerrar la jornada una sola vez.
- **Errores en formato `ProblemDetails`**, igual que las APIs .NET, para que el mismo cliente HTTP del frontend sirva en todos los demos.
- **Datos de ejemplo siempre al día:** al iniciar sesión se completan las marcas de los últimos 14 días, sin tareas programadas que mantengan activa la base.
- **Contraseñas con `scrypt`** de Node, sin dependencias.
- **Frontend mobile-first** con un solo botón que cambia según el estado del día.

## Endpoints

| Método | Ruta | Rol |
|---|---|---|
| POST | `/api/auth/login` | público |
| GET | `/api/users/me` | autenticado |
| GET | `/api/sites` | autenticado |
| POST | `/api/attendance/mark` | colaborador |
| GET | `/api/attendance/me` | autenticado |
| GET | `/api/attendance/today?siteId=` | supervisor, admin |
| GET | `/api/attendance/reviews` | supervisor, admin |
| POST | `/api/attendance/reviews/:id` | supervisor, admin |

## Arquitectura

```mermaid
flowchart LR
    Web[React SPA mobile-first] -->|JWT| Http
    subgraph Backend [Node.js + TypeScript]
        Http[http<br/>rutas, validación, errores] --> Application[application<br/>casos de uso]
        Application --> Domain[domain<br/>reglas puras]
        Application --> Infrastructure[infrastructure<br/>Drizzle, JWT, scrypt]
    end
    Infrastructure --> DB[(PostgreSQL)]
```

```
backend/src
  domain/          attendance.ts, geo.ts, localTime.ts, errors.ts
  application/     users.ts, attendance.ts, supervision.ts, sites.ts
  infrastructure/  db (schema, migraciones, seed), auth (tokens, password)
  http/            app.ts, routes, middleware (auth, cors, errores), validation.ts
backend/drizzle    migraciones SQL versionadas
```

Decisiones en [`docs/adr`](docs/adr).

## Ejecutar en local

```bash
docker compose up -d db
cd backend && cp .env.example .env && pnpm install && pnpm dev
cd frontend && cp .env.example .env && pnpm install && pnpm dev
```

## Pruebas

```bash
cd backend && pnpm test
cd frontend && pnpm test
```

- `test/domain`: distancia, tardanza con tolerancia, fecha de Lima cerca de medianoche UTC, GPS impreciso, dobles marcas, revisión.
- `test/api`: flujo completo con Supertest contra PostgreSQL real, en una base temporal (`TEST_DATABASE_URL`).
