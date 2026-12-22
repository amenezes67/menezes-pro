# Evaluación DCMA de 14 puntos

Se aplica a tareas incompletas; se excluyen resúmenes, hitos y nivel de esfuerzo salvo que se indique. Los umbrales son referencias, no una norma: cada desviación se analiza.

| # | Control | Qué se mide | Umbral |
|---|---|---|---|
| 1 | Lógica | Tareas sin predecesora o sin sucesora | ≤ 5 % |
| 2 | Adelantos | Relaciones con desfase negativo | 0 % |
| 3 | Desfases | Relaciones con desfase positivo | ≤ 5 % |
| 4 | Tipos de relación | Relaciones fin a comienzo (FS) | ≥ 90 % |
| 5 | Restricciones rígidas | Tareas con restricción rígida de fecha | ≤ 5 % |
| 6 | Holgura alta | Holgura total > 44 días laborables | ≤ 5 % |
| 7 | Holgura negativa | Holgura total < 0 | 0 % |
| 8 | Duración alta | Duración de línea base > 44 días laborables | ≤ 5 % |
| 9 | Fechas inválidas | Previstas antes del corte o reales después | 0 % |
| 10 | Recursos | Tareas de un día o más sin recurso ni costo | 0 % |
| 11 | Tareas incumplidas | Debían terminar al corte y no lo hicieron, o terminaron tarde | ≤ 5 % |
| 12 | Prueba de la ruta crítica | Un atraso grande introducido se traslada al fin | Pasa / no pasa |
| 13 | CPLI | (ruta crítica restante + holgura total) ÷ ruta crítica restante | ≥ 0,95 |
| 14 | BEI | Tareas terminadas ÷ tareas que debían estar terminadas | ≥ 0,95 |

## Cómo trabajar
1. Pedir una exportación con: ID, nombre, tipo, duración original y restante, fechas previstas, reales y de línea base, holgura total, restricciones, recursos o costo, y la tabla de relaciones con tipo y desfase. Pedir también la fecha de corte.
2. Calcular con código solo los controles para los que haya datos. Los demás se informan como **No evaluado**, con el dato que falta. Nunca suponer que pasan.
3. Los controles 1 a 4 necesitan la tabla de relaciones. El 12 exige recalcular el cronograma en P6 o MS Project.
4. Convertir horas a días con la jornada del calendario (44 días × 8 h = 352 h).
5. Entregar: número, control, resultado, umbral, estado y las tareas afectadas. Después, las tres correcciones que más mejoran el cronograma.

Cumplir los 14 puntos no garantiza que el plan sea realista ni que el proyecto tenga éxito.

Explicación completa: https://menezes.pro/es/servicios/gestion-de-proyectos/cronograma-dcma-14/
