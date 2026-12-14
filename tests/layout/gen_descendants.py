#!/usr/bin/env python3
# Synthetic descendant tree generator for the couple-aware layout benchmarks.
# History: 2026-12-14 – first version (PR by pagingred).
# Prefixes: n number, a list, o dict, s string, fn function.
"""Write a synthetic descendant tree as JSON {order, parent, partner}.

Usage: gen_descendants.py <people> <seed> <out.json>

Every couple has 1-5 children; 75 % of children marry; a quarter of the spouses
bring their own parents (two families joined by a marriage). Deterministic for a
given seed. Contains no real data.
"""
import json, random, sys


def generate_tree(nTarget, nSeed):
    """Return the tree dict. Side effects: none (uses its own random generator)."""
    oRand = random.Random(nSeed)
    aOrder = [1, 2]
    aParent = []
    aPartner = [[1, 1, 2]]
    nRel, nNext = 2, 3
    aGeneration = [(1, 2)]
    while nNext < nTarget and aGeneration:
        aNext = []
        for nA, nB in aGeneration:
            for _ in range(oRand.choice([1, 2, 2, 3, 3, 4, 5])):
                nChild = nNext; nNext += 1; aOrder.append(nChild)
                for nP in (nA, nB):
                    aParent.append([nRel, nP, nChild]); nRel += 1
                if oRand.random() < 0.75:
                    nSpouse = nNext; nNext += 1; aOrder.append(nSpouse)
                    aPartner.append([nRel, nChild, nSpouse]); nRel += 1
                    if oRand.random() < 0.25:
                        nPa, nPb = nNext, nNext + 1; nNext += 2; aOrder += [nPa, nPb]
                        aPartner.append([nRel, nPa, nPb]); nRel += 1
                        aParent.append([nRel, nPa, nSpouse]); nRel += 1
                        aParent.append([nRel, nPb, nSpouse]); nRel += 1
                    aNext.append((nChild, nSpouse))
                if nNext >= nTarget:
                    break
            if nNext >= nTarget:
                break
        aGeneration = aNext
    return {'order': aOrder, 'parent': aParent, 'partner': aPartner}


if __name__ == '__main__':
    with open(sys.argv[3], 'w') as oFile:
        json.dump(generate_tree(int(sys.argv[1]), int(sys.argv[2])), oFile)
