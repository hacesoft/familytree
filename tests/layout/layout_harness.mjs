// Runs graphLayout() from src/js/app.js on a synthetic tree outside the browser and
// prints layout metrics as JSON.
// History: 2026-12-14 – first version (PR by pagingred).
// Prefixes: s string, n number, b boolean, a array, o object, fn function.
//
// Usage: node layout_harness.mjs <tree.json> <classic|couples>
// Measures graphLayout + alignNearbyRows only (the algorithm), not DOM rendering,
// card measurement or painting. Uses the nominal card width (210 px).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const sDir = path.dirname(fileURLToPath(import.meta.url));
const [sTreeFile, sMode] = process.argv.slice(2);
const oTree = JSON.parse(fs.readFileSync(sTreeFile, 'utf8'));
const aRelationships = [
    ...oTree.parent.map(([nId, nP, nC]) => ({ id: nId, type: 'parent', person1_id: nP, person2_id: nC })),
    ...oTree.partner.map(([nId, nA, nB]) => ({ id: nId, type: 'partner', person1_id: nA, person2_id: nB })),
].sort((oA, oB) => oA.id - oB.id);

/**
 * Extract couplesLayout() .. graphLayout() .. alignNearbyRows() from app.js.
 * @param {string} sFile Path of app.js.
 * @returns {Object} {graphLayout, alignNearbyRows}
 */
function loadLayout(sFile) {
    const aLines = fs.readFileSync(sFile, 'utf8').split('\n');
    const nStart = aLines.findIndex(s => s.startsWith('function couplesLayout('));
    const nEnd = aLines.findIndex(s => s.startsWith('function spaceCards('));
    globalThis.couplesLayoutEnabled = () => sMode === 'couples';
    return new Function('fnTr', aLines.slice(nStart, nEnd).join('\n') + '\nreturn {graphLayout, alignNearbyRows};')(s => s);
}

const oLayout = loadLayout(path.join(sDir, '../../src/js/app.js'));
const aPeople = [...oTree.order].sort((nA, nB) => nA - nB).map(nId => ({ id: nId, birth_date: '', layout_x: null, layout_y: null }));
const nT0 = performance.now();
let oResult = oLayout.graphLayout(aPeople, aRelationships, 1, 1920);
if (oLayout.alignNearbyRows(aPeople, aRelationships, oResult.nodes))
    oResult = oLayout.graphLayout(aPeople, aRelationships, 1, 1920);
const nMs = performance.now() - nT0;

const oPos = new Map(oResult.nodes.map(o => [o.person.id, o]));
const aErrors = [];
if (oResult.nodes.length !== aPeople.length)
    aErrors.push(`missing ${aPeople.length - oResult.nodes.length}`);
for (const o of oResult.nodes)
    if (!Number.isFinite(o.x) || !Number.isFinite(o.y))
        aErrors.push(`non-finite position ${o.person.id}`);
// overlapping cards in a row (centre distance below card width + minimum gap)
const oRows = new Map();
for (const o of oResult.nodes)
    (oRows.get(o.y) ?? oRows.set(o.y, []).get(o.y)).push(o.x);
let nOverlap = 0;
for (const aXs of oRows.values()) {
    aXs.sort((nA, nB) => nA - nB);
    for (let i = 1; i < aXs.length; i++)
        if (aXs[i] - aXs[i - 1] < 228)
            nOverlap++;
}
// couples: split = same row but not neighbours (more than one card apart)
const oDegree = new Map();
for (const [, nA, nB] of oTree.partner) {
    oDegree.set(nA, (oDegree.get(nA) ?? 0) + 1);
    oDegree.set(nB, (oDegree.get(nB) ?? 0) + 1);
}
let nSplit = 0, nSimple = 0, nSimpleSplit = 0;
for (const [, nA, nB] of oTree.partner) {
    const bSplit = oPos.get(nA).y !== oPos.get(nB).y || Math.abs(oPos.get(nA).x - oPos.get(nB).x) > 290;
    nSplit += bSplit;
    if (oDegree.get(nA) === 1 && oDegree.get(nB) === 1 && oPos.get(nA).y === oPos.get(nB).y) {
        nSimple++;
        nSimpleSplit += bSplit;
    }
}
// families: distance between the parents' centre and the middle of their children
const oFamilies = new Map();
for (const [, , nC] of oTree.parent) {
    const sKey = oTree.parent.filter(a => a[2] === nC).map(a => a[1]).sort((nA, nB) => nA - nB).join('+');
    (oFamilies.get(sKey) ?? oFamilies.set(sKey, new Set()).get(sKey)).add(nC);
}
const aOff = [];
for (const [sKey, oKids] of oFamilies) {
    const aParents = sKey.split('+').map(Number);
    const nParentX = aParents.reduce((n, nP) => n + oPos.get(nP).x, 0) / aParents.length;
    const aKidX = [...oKids].map(nK => oPos.get(nK).x);
    aOff.push(Math.abs(nParentX - (Math.min(...aKidX) + Math.max(...aKidX)) / 2));
}
aOff.sort((nA, nB) => nA - nB);
console.log(JSON.stringify({
    mode: sMode, people: aPeople.length, ms: Math.round(nMs), errors: aErrors.slice(0, 5), overlaps: nOverlap,
    couples: oTree.partner.length, couplesSplit: nSplit, oneToOneCouples: nSimple, oneToOneSplit: nSimpleSplit,
    families: aOff.length, offCentreOver60: aOff.filter(n => n > 60).length,
    offCentreMedian: Math.round(aOff[Math.floor(aOff.length / 2)] ?? 0), offCentreP90: Math.round(aOff[Math.floor(aOff.length * 0.9)] ?? 0),
}));
