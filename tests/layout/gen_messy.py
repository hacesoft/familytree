#!/usr/bin/env python3
# Synthetic "messy" family generator for robustness tests of the couple-aware layout.
# History: 2026-12-14 – first version (PR by pagingred).
# Prefixes: n number, a list, o dict, s string, fn function.
"""Write a synthetic family with incomplete and complex records as JSON.

Usage: gen_messy.py <seed> <people> <out.json>

Includes: 0-3 partners per person with children by each (half-siblings), children
with only one recorded parent, spouses with their own parents and siblings,
marriages between relatives of the same generation, occasional partners from
another generation and unconnected people. Deterministic per seed; no real data.
"""
import json, random, sys


def generate_messy(nSeed, nTarget):
    """Return the tree dict. Side effects: none."""
    oRand = random.Random(nSeed)
    aOrder, aParent, aPartner = [], [], []
    aRel = [1]
    oGeneration = {}

    def fnNew():
        aOrder.append(len(aOrder) + 1)
        return aOrder[-1]

    def fnRel(aList, nA, nB):
        aList.append([aRel[0], nA, nB]); aRel[0] += 1

    aCouples = []
    for _ in range(oRand.randint(1, 3)):
        nA, nB = fnNew(), fnNew()
        oGeneration[nA] = oGeneration[nB] = 0
        fnRel(aPartner, nA, nB); aCouples.append((nA, nB))
    while len(aOrder) < nTarget and aCouples:
        nA, nB = aCouples.pop(0)
        for _ in range(oRand.choice([0, 1, 1, 2, 2, 3, 4, 6])):
            if len(aOrder) >= nTarget:
                break
            nChild = fnNew(); oGeneration[nChild] = oGeneration[nA] + 1
            nR = oRand.random()
            if nR < 0.08:
                fnRel(aParent, nA, nChild)            # only one parent recorded
            elif nR < 0.12:
                fnRel(aParent, nB, nChild)
            else:
                fnRel(aParent, nA, nChild); fnRel(aParent, nB, nChild)
            for _ in range(oRand.choice([0, 1, 1, 1, 2, 3])):
                if oRand.random() < 0.06:             # marriage between relatives
                    aSame = [n for n, g in oGeneration.items() if g == oGeneration[nChild] and n != nChild]
                    if aSame:
                        nSpouse = oRand.choice(aSame)
                        fnRel(aPartner, nChild, nSpouse); aCouples.append((nChild, nSpouse))
                        continue
                nSpouse = fnNew()
                oGeneration[nSpouse] = oGeneration[nChild] + (1 if oRand.random() < 0.05 else 0)
                fnRel(aPartner, nChild, nSpouse)
                if oRand.random() < 0.2:              # spouse with own parents
                    nPa, nPb = fnNew(), fnNew()
                    oGeneration[nPa] = oGeneration[nPb] = oGeneration[nSpouse] - 1
                    fnRel(aPartner, nPa, nPb); fnRel(aParent, nPa, nSpouse); fnRel(aParent, nPb, nSpouse)
                    if oRand.random() < 0.5:
                        nSibling = fnNew(); oGeneration[nSibling] = oGeneration[nSpouse]
                        fnRel(aParent, nPa, nSibling); fnRel(aParent, nPb, nSibling)
                aCouples.append((nChild, nSpouse))
        if oRand.random() < 0.05:
            fnNew()                                   # unconnected person
    return {'order': aOrder, 'parent': aParent, 'partner': aPartner}


if __name__ == '__main__':
    with open(sys.argv[3], 'w') as oFile:
        json.dump(generate_messy(int(sys.argv[1]), int(sys.argv[2])), oFile)
