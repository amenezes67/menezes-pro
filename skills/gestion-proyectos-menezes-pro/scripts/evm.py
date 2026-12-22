#!/usr/bin/env python3
"""Valor ganado (EVM). Solo biblioteca estándar; sin red ni escritura de archivos.

Uso: python evm.py --bac 1000000 --pv 500000 --ev 420000 --ac 480000 [--json]
     python evm.py --bac 1000000 --pv 500000 --avance 42 --ac 480000
"""
import argparse
import json
import math


def dividir(a, b):
    return a / b if b else None


def calcular(bac, pv, ev, ac):
    if not all(math.isfinite(x) for x in (bac, pv, ev, ac)):
        raise ValueError("Todos los valores deben ser números finitos.")
    if bac <= 0:
        raise ValueError("El BAC debe ser mayor que cero.")
    if min(pv, ev, ac) < 0:
        raise ValueError("PV, EV y AC no pueden ser negativos.")
    if ev > bac or pv > bac:
        raise ValueError("EV y PV no pueden superar el BAC: revise que tengan el mismo alcance.")
    cpi, spi = dividir(ev, ac), dividir(ev, pv)
    resto = bac - ev
    eac = dividir(bac, cpi)
    return {
        "BAC": bac, "PV": pv, "EV": ev, "AC": ac,
        "CV": ev - ac, "SV": ev - pv, "CPI": cpi, "SPI": spi,
        "EAC_tipica": eac,
        "EAC_atipica": ac + resto,
        "EAC_combinada": ac + resto / (cpi * spi) if cpi and spi else None,
        "ETC": eac - ac if eac is not None else None,
        "VAC": bac - eac if eac is not None else None,
        "TCPI": resto / (bac - ac) if bac > ac else None,
        "avance_pct": 100 * ev / bac,
    }


def avisos(r):
    lista = []
    if r["avance_pct"] < 20:
        lista.append("Avance menor a 20 %: los índices aún son inestables; presente la EAC como rango.")
    if r["AC"] >= r["BAC"] and r["EV"] < r["BAC"]:
        lista.append("El costo real ya alcanzó el BAC y queda trabajo: el TCPI no aplica.")
    if r["avance_pct"] > 90:
        lista.append("Cerca del final, SV y SPI pierden sensibilidad: confirme el plazo con la ruta crítica.")
    return lista


def main():
    p = argparse.ArgumentParser(description="Indicadores de valor ganado")
    p.add_argument("--bac", type=float, required=True)
    p.add_argument("--pv", type=float, required=True)
    p.add_argument("--ac", type=float, required=True)
    g = p.add_mutually_exclusive_group(required=True)
    g.add_argument("--ev", type=float)
    g.add_argument("--avance", type=float, help="porcentaje completado, de 0 a 100")
    p.add_argument("--json", action="store_true")
    a = p.parse_args()
    ev = a.ev if a.ev is not None else a.bac * a.avance / 100
    try:
        r = calcular(a.bac, a.pv, ev, a.ac)
    except ValueError as e:
        p.error(str(e))
    if a.json:
        print(json.dumps({**r, "avisos": avisos(r)}, ensure_ascii=False, indent=2))
        return
    for k, v in r.items():
        print(f"{k:14} {'no aplica' if v is None else format(v, ',.3f' if k in ('CPI', 'SPI', 'TCPI') else ',.2f')}")
    for t in avisos(r):
        print("Aviso:", t)


if __name__ == "__main__":
    main()
