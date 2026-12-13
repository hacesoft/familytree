# 2026-12-13 / 1.6.10 – příručka bez sítě, osobní barvy a kompaktní mobilní nabídka.
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
palette = source.split('// RELATIONSHIP_COLORS_START\n',1)[1].split('// RELATIONSHIP_COLORS_END',1)[0]
tools = source[source.index('function closeMobileToolPanel('):source.index("hMobileTreeTab.addEventListener('click'")]
css = (root / 'src/css/style.css').read_text()
fixture = '''const oRoot=document.getElementById('hc_familytree'),fnValue=s=>document.getElementById(s),fnEsc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');let oCatalog={},oTreePrefs={verificationColors:{testimony:'#123456'}},nCurrent=1,oState={canEdit:false},aTrees=[{id:1,isOwner:false}],nAction=0;const fnTr=s=>oCatalog[s]||s;
const hMobileToolsTab=fnValue('hc-familytree-mobile-tools'),hMobileToolPanel=fnValue('hc-familytree-mobile-tool-panel'),hMobileToolContents=fnValue('hc-familytree-mobile-tool-contents');
const oCore={dialogs:{open:o=>{const h=document.getElementById('guide');h.replaceChildren(o.content);h.dataset.title=o.title;let fnClose;const closed=new Promise(fn=>fnClose=fn);return {element:h,closed,close:()=>{h.replaceChildren();fnClose();}};}}};
const fnToolbarActions=()=>Array.from({length:10},(_,i)=>({label:'Action '+i,icon:'◎',hidden:i===9,onClick:()=>nAction++}));
const currentTreeName=()=> 'Testovací rodokmen s velmi dlouhým názvem',treeActionMenu=()=>'<button data-tree-tool="print">Print reports</button>',runTreeAction=()=>nAction++;
const openSettingsDialog=()=>nAction++,openOwnedStatistics=()=>{},showImportChoice=()=>{},showExportChoice=()=>{},deleteAllTrees=()=>{};'''

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':360,'height':640},has_touch=True)
    page.set_content('''<style>html,body{margin:0} :root{--color-main-text:#eee;--color-main-background:#171717;--color-background-dark:#252525;--color-border:#555;--color-text-maxcontrast:#aaa} button span{display:block;width:100%} </style><div id="hc_familytree" class="hc-familytree-app hc-familytree-touch-layout" style="position:relative;width:100%;height:100vh"><input id="hc-familytree-search"><button id="hc-familytree-mobile-tools">⋯</button><section id="hc-familytree-mobile-tool-panel"><div class="hc-familytree-mobile-tool-header"><strong>Tools</strong><button>×</button></div><div id="hc-familytree-mobile-tool-contents"></div></section></div><div id="guide"></div>''')
    page.add_style_tag(content=css)
    page.add_script_tag(content=fixture+palette+tools)
    # No server or external network is needed for localized content.
    page.context.set_offline(True)
    for file in sorted((root/'src/l10n').glob('*.json')):
        catalog=json.loads(file.read_text())['translations']
        page.evaluate('async(o)=>{oGuideController?.close();await Promise.resolve();oCatalog=o;openUserGuide()}',catalog)
        assert page.locator('#guide').get_attribute('data-title')==catalog['User guide']
        assert page.locator('#guide .hc-ft-user-guide>section').count()==11
        assert page.locator('#guide .hc-ft-user-guide>section>p').count()==21
        assert page.locator('#guide .hc-ft-evidence-legend .hc-familytree-evidence-badge').all_text_contents()==['★','★','★','◇','?','!','·']
        assert page.locator('#guide .hc-ft-evidence-legend .testimony').evaluate('h=>getComputedStyle(h).color')=='rgb(18, 52, 86)'
    assert page.locator('#guide [data-ft-crossing-choice]').count()==4
    print('PASS 12 localized guides offline, all verification marks and custom colors')
    page.evaluate("async()=>{oGuideController.close();await Promise.resolve();populateMobileTools()}")
    for width,height in [(320,568),(360,640),(390,844),(844,390),(768,1024),(1180,800)]:
        page.set_viewport_size({'width':width,'height':height})
        panel=page.locator('#hc-familytree-mobile-tool-panel')
        groups=panel.locator('details')
        assert groups.count()==3
        assert groups.first.get_attribute('open') is not None
        assert groups.nth(1).get_attribute('open') is None
        assert groups.nth(2).get_attribute('open') is None
        assert panel.locator('.hc-ft-mobile-tool-grid button').count()==15
        assert panel.evaluate('h=>{const r=h.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.bottom<=innerHeight+1}')
        assert panel.locator('#hc-familytree-mobile-tool-contents').evaluate('h=>h.scrollWidth<=h.clientWidth+1')
        groups.nth(2).locator('summary').click()
        assert groups.nth(2).locator('button').first.is_visible()
        groups.nth(2).locator('summary').click()
        print(f'PASS mobile tools {width}x{height}, all actions accessible')
    page.locator('#hc-familytree-mobile-tool-panel details').nth(2).locator('summary').click()
    page.locator('#hc-familytree-mobile-tool-panel details').nth(2).locator('button').first.click()
    assert page.locator('#hc-familytree-mobile-tool-panel').is_hidden()
    assert page.locator('#guide .hc-ft-user-guide').count()==1
    print('PASS opening guide from mobile menu closes panel')
    page.evaluate("document.getElementById('guide').innerHTML='<button><span class=hc-ft-verified-status><span class=hc-ft-verified-mark>★</span><span>Verified testimony</span></span></button>'")
    star=page.locator('.hc-ft-verified-mark').bounding_box();label=page.locator('.hc-ft-verified-status>span:last-child').bounding_box()
    assert star['width']==18 and label['x']>=star['x']+star['width'] and abs((star['y']+star['height']/2)-(label['y']+label['height']/2))<2
    print('PASS verification star inline beside label')
    browser.close()
