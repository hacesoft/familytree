#!/bin/sh
# Benchmarks and robustness checks for the couple-aware layout (synthetic data only).
# History: 2026-12-14 – first version (PR by pagingred).
# Usage: sh tests/layout/run_benchmarks.sh   (needs node >= 18 and python3)
# Side effects: writes generated trees to a temporary directory, removed at the end.
set -eu
sDir=$(cd "$(dirname "$0")" && pwd)
sTmp=$(mktemp -d)
trap 'rm -rf "$sTmp"' EXIT
echo "== Descendant trees (gen_descendants.py, seed 1)"
for nPeople in 300 1000 2500 5000 10000; do
    python3 "$sDir/gen_descendants.py" "$nPeople" 1 "$sTmp/d$nPeople.json"
    for sMode in classic couples; do
        node "$sDir/layout_harness.mjs" "$sTmp/d$nPeople.json" "$sMode"
    done
done
echo "== Messy families (gen_messy.py, seeds 1-60, 60-360 people), couples mode"
nFail=0
for nSeed in $(seq 1 60); do
    nPeople=$(( (nSeed % 6 + 1) * 60 ))
    python3 "$sDir/gen_messy.py" "$nSeed" "$nPeople" "$sTmp/m.json"
    sOut=$(node "$sDir/layout_harness.mjs" "$sTmp/m.json" couples)
    echo "$sOut"
    case "$sOut" in
        *'"errors":[],"overlaps":0'*) ;;
        *) nFail=$((nFail + 1)) ;;
    esac
done
echo "messy runs with errors or overlaps: $nFail of 60"
[ "$nFail" -eq 0 ]
