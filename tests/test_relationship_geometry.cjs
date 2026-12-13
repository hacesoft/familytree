/* 2026-12-12 / 1.6.5 – geometrie spojnic bez změny pozic; o objekt, a pole, n číslo, s text, b bool, fn funkce. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const sSource=fs.readFileSync(path.join(__dirname,'../src/js/app.js'),'utf8');
const sCode=sSource.slice(sSource.indexOf('function connectionPath('),sSource.indexOf('let nConnectionFrame=0;'));
const oState={relationships:[]},oTreePrefs={relationshipCrossing:'classic'};
/** Vrátí testovací jméno. @param {number} nId ID. @returns {object} Osoba. */
const byId=nId=>({given_name:'Person',surname:String(nId)});
/** Překlad testu. @param {string} s Text. @returns {string} Text. */
const fnTr=s=>s,fnEsc=s=>s;
/** Sestaví HTML. @param {Array} aParts Části. @param {...string} aValues Hodnoty. @returns {string} HTML. */
const fnHtml=(aParts,...aValues)=>aParts.reduce((sResult,sPart,nI)=>sResult+sPart+(aValues[nI]??''),'');
const {familyConnections,relationshipCrossPaths}=eval('(function(){'+sCode+';return {familyConnections,relationshipCrossPaths};})()');
/** Vytvoří rozměry karty. @param {number} nX X. @param {number} nY Y. @returns {object} Karta. */
const fnPoint=(nX,nY)=>({left:nX,right:nX+100,top:nY,bottom:nY+40,cx:nX+50,cy:nY+20});
/** Vytvoří vazbu. @param {number} nA Rodič. @param {number} nB Dítě. @param {string} sStatus Stav. @returns {object} Vazba. */
const fnParent=(nA,nB,sStatus='verified')=>({person1_id:nA,person2_id:nB,type:'parent',research_status:sStatus});
/** Zjistí počet výskytů. @param {string} sMarkup SVG. @param {RegExp} oRegex Výraz. @returns {number} Počet. */
const fnCount=(sMarkup,oRegex)=>[...sMarkup.matchAll(oRegex)].length;
const aPoints=new Map([['1',fnPoint(70,20)],['2',fnPoint(250,20)],['3',fnPoint(0,220)],['4',fnPoint(160,220)],['5',fnPoint(320,220)]]);
oState.relationships=[fnParent(1,3),fnParent(2,3),fnParent(1,4),fnParent(2,4),fnParent(1,5),fnParent(2,5)];
const sBefore=JSON.stringify([...aPoints]);
for(const sMode of ['classic','gap','arc','dot']){
 oTreePrefs.relationshipCrossing=sMode;const sSvg=familyConnections(aPoints);
 for(const nX of [50,210,370])assert(sSvg.includes(`d="M ${nX} 192 V 220"`));
 assert.equal(fnCount(sSvg,/class="hc-familytree-link siblings /g),2);
 assert.equal(fnCount(sSvg,/class="hc-familytree-link-node"/g),sMode==='dot'?2:0);
 assert.equal(JSON.stringify([...aPoints]),sBefore);
}
console.log('PASS three individual child branches, true junctions, all modes and unchanged positions');
// Unrelated intervening card, half siblings, single known parent and disputed links.
oState.relationships=[fnParent(1,3),fnParent(1,5),fnParent(2,5)];
let sSvg=familyConnections(aPoints);assert.equal(fnCount(sSvg,/class="hc-familytree-link siblings /g),0);
aPoints.delete('4');sSvg=familyConnections(aPoints);assert.equal(fnCount(sSvg,/class="hc-familytree-link siblings /g),1);
oState.relationships=[fnParent(1,3,'challenged'),fnParent(1,5),fnParent(2,5)];sSvg=familyConnections(aPoints);assert.equal(fnCount(sSvg,/class="hc-familytree-link siblings /g),0);assert.equal(fnCount(sSvg,/class="hc-familytree-link parent challenged"/g),1);
console.log('PASS half siblings, unrelated intervening person, unknown parent and challenged relation');
// Actual crossing vs same-group join, both directions, junction protection.
const aLinks=[{sPath:'M 10 50 H 90',sGroup:'one'},{sPath:'M 50 10 V 90',sGroup:'two'}];
assert.deepEqual(relationshipCrossPaths(aLinks,'classic'),aLinks.map(o=>o.sPath));
assert.deepEqual(relationshipCrossPaths(aLinks,'dot'),aLinks.map(o=>o.sPath));
assert.deepEqual(relationshipCrossPaths(aLinks,'gap'),['M 10 50 L 44 50 M 56 50 L 90 50','M 50 10 V 90']);
assert(relationshipCrossPaths(aLinks,'arc')[0].includes('A 6 6 0 0 1 56 50'));
assert(relationshipCrossPaths(aLinks,'arc')[1].includes('M 50 46.4'));
assert(relationshipCrossPaths([{sPath:'M 90 50 H 10',sGroup:'one'},aLinks[1]],'arc')[0].includes('A 6 6 0 0 0 44 50'));
assert.deepEqual(relationshipCrossPaths([{...aLinks[0],sGroup:'two'},aLinks[1]],'gap'),aLinks.map(o=>o.sPath));
const aProtected=relationshipCrossPaths(aLinks,'gap',[{nX:50,nY:50,sGroup:'one'}]);assert.equal(aProtected[0],aLinks[0].sPath);assert(aProtected[1].includes('M 50 56'));
console.log('PASS crossing gap, bridges, reverse directions, same-family join and junction protection');
// 1000 distinct five-person families in a 10 by 100 grid, 5000 cards, 6000 parent relations.
const aLarge=new Map();oState.relationships=[];
for(let nF=0;nF<1000;nF++){
 const nBase=nF*5+1,nX=(nF%10)*520,nY=Math.floor(nF/10)*400;
 for(const [nI,nDX,nDY] of [[0,70,20],[1,250,20],[2,0,220],[3,160,220],[4,320,220]])aLarge.set(String(nBase+nI),fnPoint(nX+nDX,nY+nDY));
 for(let nChild=nBase+2;nChild<nBase+5;nChild++)oState.relationships.push(fnParent(nBase,nChild),fnParent(nBase+1,nChild));
}
for(const sMode of ['classic','gap','arc','dot']){
 oTreePrefs.relationshipCrossing=sMode;const nStart=performance.now(),sLarge=familyConnections(aLarge),nMs=Math.round(performance.now()-nStart);
 assert.equal(fnCount(sLarge,/class="hc-familytree-link siblings /g),2000);assert.equal(fnCount(sLarge,/class="hc-familytree-link-node"/g),sMode==='dot'?2000:0);assert(!sLarge.includes('NaN'));console.log(`PASS synthetic 5000 people, ${sMode}: ${nMs} ms (geometry only)`);
}
