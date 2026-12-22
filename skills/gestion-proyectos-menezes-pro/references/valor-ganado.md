# Valor ganado (EVM)

Datos: BAC (presupuesto total), PV (planificado a la fecha), EV (ganado), AC (costo real) y la fecha de corte. EV = % completado × BAC. Todos deben tener el mismo alcance, moneda y corte.

    python scripts/evm.py --bac 1000000 --pv 500000 --ev 420000 --ac 480000

| Métrica | Fórmula | Lectura |
|---|---|---|
| CV | EV − AC | < 0: sobrecosto |
| SV | EV − PV | < 0: menos trabajo que el planificado |
| CPI | EV ÷ AC | < 1: cada unidad gastada rinde menos que una unidad de valor |
| SPI | EV ÷ PV | < 1: avance por debajo del plan |
| EAC típica | BAC ÷ CPI | el rendimiento de costo actual continúa |
| EAC atípica | AC + (BAC − EV) | el resto se ejecuta según presupuesto |
| EAC combinada | AC + (BAC − EV) ÷ (CPI × SPI) | costo y plazo presionan el resto |
| ETC | EAC − AC | falta por gastar |
| VAC | BAC − EAC | < 0: déficit previsto |
| TCPI | (BAC − EV) ÷ (BAC − AC) | eficiencia necesaria para terminar en el BAC |

## Advertencias
- SV y SPI están en dinero, no en días, y al final del proyecto tienden a 0 y a 1 aunque termine tarde. Confirmar el plazo con la ruta crítica.
- Un SPI favorable puede ocultar atraso en la ruta crítica.
- Con poco avance (por debajo de 20 %, como referencia), los índices son inestables: presentar la EAC como rango.
- Preguntar cómo se midió el % completado. Una estimación subjetiva distorsiona todo.
- Si AC ≥ BAC y queda trabajo, el BAC ya no es alcanzable y el TCPI no aplica.
- Elegir una EAC y justificarla según la causa de la desviación.
