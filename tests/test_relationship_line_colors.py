# 2026-12-12 / 1.6.0 – kontrola skutečného SVG spojnic a stylu legendy.
# Python PEP 8; vložený test JS: a pole, o objekt, n číslo, s text, h DOM, fn funkce, b bool.
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
connections = source[source.index('function connectionPath('):source.index('let nConnectionFrame=0;')]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'), args=['--no-sandbox'])
    page = browser.new_page()
    page.set_content('<svg class="hc-familytree-connections" width="800" height="500"></svg><span class="hc-familytree-legend-line siblings"></span>')
    page.add_style_tag(content=(root / 'src/css/style.css').read_text())
    page.add_script_tag(content='''
    let oTreePrefs={relationshipCrossing:'classic'};const oState={relationships:[{person1_id:1,person2_id:2,type:'parent',research_status:'challenged'},{person1_id:1,person2_id:3,type:'parent'},{person1_id:4,person2_id:5,type:'partner'}]};
    /** Testovací překladač. @param {string} s Text. @returns {string} Text bez překladu. */
    const fnTr=s=>s,fnEsc=s=>s;
    /** Testovací HTML šablona. @param {Array} a Části. @param {...string} aV Hodnoty. @returns {string} HTML. */
    const fnHtml=(a,...aV)=>a.reduce((s,sPart,n)=>s+sPart+(aV[n]??''),'');
    /** Testovací jméno. @param {number} n ID. @returns {object} Osoba. */
    const byId=n=>({given_name:'Person',surname:String(n)});
    ''' + connections + '''
    /** Vykreslí spoje pro test. @param {boolean} bOffset Rozdílná výška dětí. @param {boolean} bSingle Jen jedno dítě. @returns {void} Změní testovací SVG. */
    function renderFixture(bOffset,bSingle){
      /** Vytvoří rozměry karty. @param {number} nX Levá strana. @param {number} nY Horní strana. @returns {object} Rozměry. */
      const fnPoint=(nX,nY)=>({left:nX,right:nX+100,top:nY,bottom:nY+40,cx:nX+50,cy:nY+20});
      const oPoints=new Map([['1',fnPoint(120,20)],['2',fnPoint(10,220)],['3',fnPoint(220,bOffset?280:220)],['4',fnPoint(500,20)],['5',fnPoint(650,20)]]);
      if(bSingle)oPoints.delete('3');
      document.querySelector('svg').innerHTML=familyConnections(oPoints);
    }
    ''')
    page.evaluate('renderFixture(false,false)')
    sibling=page.locator('.hc-familytree-link.siblings .hc-familytree-link-line')
    # The two children share only a challenged parent link, so no confirmed sibling line.
    assert sibling.count()==0
    page.evaluate("oState.relationships[0].research_status='verified';renderFixture(false,false)")
    assert sibling.count()==1 and sibling.get_attribute('d')=='M 110 240 H 220'
    assert sibling.evaluate('h=>getComputedStyle(h).stroke')=='rgb(193, 128, 43)'
    assert page.locator('.hc-familytree-legend-line.siblings').evaluate('h=>getComputedStyle(h).borderTopColor')=='rgb(193, 128, 43)'
    assert page.locator('.hc-familytree-link.branch .hc-familytree-link-line').count()==4
    assert page.locator('.hc-familytree-link.branch .hc-familytree-link-line[d="M 60 192 V 220"]').count()==1
    assert page.locator('.hc-familytree-link.branch .hc-familytree-link-line[d="M 270 192 V 220"]').count()==1
    assert page.locator('.hc-familytree-link.branch .hc-familytree-link-line').first.evaluate('h=>getComputedStyle(h).stroke')=='rgb(83, 123, 201)'
    assert page.locator('.hc-familytree-link.partner .hc-familytree-link-line').evaluate('h=>getComputedStyle(h).stroke')=='rgb(55, 165, 116)'
    page.evaluate("oState.relationships[0].research_status='challenged';renderFixture(false,false)")
    assert page.locator('.hc-familytree-link.challenged .hc-familytree-link-line').evaluate('h=>getComputedStyle(h).strokeDasharray')=='7px, 6px'
    print('PASS aligned siblings, parent stem, partnership, challenge and legend')
    page.evaluate("oState.relationships[0].research_status='verified';renderFixture(true,false)")
    assert sibling.count()==0 and page.locator('.hc-familytree-link.branch .hc-familytree-link-line').count()==4
    print('PASS staggered children use blue parent rail')
    page.evaluate('renderFixture(false,true)')
    assert sibling.count()==0 and page.locator('.hc-familytree-link.branch .hc-familytree-link-line').count()==2
    print('PASS single child never gets an orange sibling line')
    browser.close()
