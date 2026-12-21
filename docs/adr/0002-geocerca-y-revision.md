# 0002 · Geocerca con revisión en lugar de rechazo

**Estado:** aceptada

## Contexto
El GPS del celular falla en interiores y el personal a veces trabaja fuera de su sede.

## Decisión
- Se rechaza solo la lectura con precisión peor a 100 m.
- Una marca fuera del radio de la sede se registra igual, pero queda **pendiente de revisión** por un supervisor.
- La tardanza se calcula en `America/Lima`, con la tolerancia propia de cada sede.

## Consecuencias
- Nadie pierde su marca por un GPS impreciso y el supervisor mantiene el control.
- La revisión es de una sola vía: aprobada o rechazada no vuelve a pendiente.
