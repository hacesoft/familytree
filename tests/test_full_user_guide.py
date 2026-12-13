# 2026-12-13 / 1.6.11 – samostatný plný dialog příručky, hledání, nastavení a ochrana rozepsaného formuláře.
# Test vyžaduje skutečný archiv Core jako HC_CORE_ZIP; nepoužívá živý Nextcloud.
import json
import os
import shutil
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
palette = source.split('// RELATIONSHIP_COLORS_START\n', 1)[1].split('// RELATIONSHIP_COLORS_END', 1)[0]
modals = source[source.index('let oDialogController=null,'):source.index('function closeModal()')]
modals += source[source.index('function closeModal()'):source.index('\n', source.index('function closeModal()'))]
core_archive = Path(os.environ['HC_CORE_ZIP'])
with ZipFile(core_archive) as z:
    core = z.read(next(n for n in z.namelist() if n.endswith('/src/js/hc_shared_app_core.js'))).decode()
    core_css = z.read(next(n for n in z.namelist() if n.endswith('/src/css/workspace.css') and '/examples/' not in n)).decode()
cs = json.loads((root / 'src/l10n/cs.json').read_text())['translations']
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 390, 'height': 800}, has_touch=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content('<html lang="cs"><body><div id="hc_familytree"><div data-ft-legend-mode></div><button id="global">Global guide</button></div></body></html>')
    # about:blank has no secure-context UUID helper; emulate only that browser API.
    page.evaluate("if(!crypto.randomUUID)crypto.randomUUID=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')")
    page.add_style_tag(content=':root{--color-main-text:#eee;--color-main-background:#171717;--color-border:#555;--color-background-dark:#252525;--color-text-maxcontrast:#aaa;}body{background:#242424;color:#eee;font:14px sans-serif}button{color:inherit;background:#25323d}input{color:inherit;background:#222}')
    page.add_style_tag(content=core_css)
    page.add_style_tag(content=(root / 'src/css/style.css').read_text())
    page.add_script_tag(content=core)
    page.add_script_tag(content='''const oCore=HcSharedAppCoreBundle,oRoot=document.getElementById('hc_familytree'),fnEsc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');let oTreePrefs={relationshipColors:{branch:'#123456'},verificationColors:{testimony:'#345678'},relationshipCrossing:'arc'},nCleanup=0,bFail=false,sToast='';const oCatalog='''+json.dumps(cs,ensure_ascii=False)+''',fnTr=s=>oCatalog[s]||s,fnToast=(s,t)=>sToast=t;
    async function fnApi(sPath,oRequest){if(bFail)throw Error('offline');return JSON.parse(oRequest.body)};'''+palette+modals+'''
    document.getElementById('global').onclick=openUserGuide;
    function makeForm(){openModal('Edit person','<form><input id="draft" value="Draft"><input id="guide-setting" type="checkbox" checked><details class="hc-ft-context-help"><summary>Help</summary>Context</details></form>');fnModalCleanup=()=>nCleanup++;document.getElementById('guide-setting').onchange=e=>saveGuideShortcuts(e.target)};
    makeForm();refreshRelationshipLegend();''')
    base = page.locator('.hc-shared-app-core-dialog').first
    page.locator('#draft').fill('Neuložený rodinný údaj')
    base.locator('[data-ft-guide-shortcut]').click()
    assert page.locator('.hc-shared-app-core-dialog').count()==2
    assert base.evaluate('h=>h.inert')
    guide = page.locator('.hc-ft-guide-body')
    assert guide.locator('.hc-ft-user-guide>section').count()==11
    assert guide.locator('[data-ft-crossing-choice]').count()==4
    assert guide.locator('[data-ft-crossing-choice=arc]').get_attribute('aria-current')=='true'
    assert guide.locator('[data-ft-crossing-choice=dot] circle').count()==1
    assert guide.locator('[data-ft-crossing-choice=classic] circle').count()==0
    assert guide.locator('[data-ft-crossing-choice=arc] svg').evaluate('h=>getComputedStyle(h).color')=='rgb(18, 52, 86)'
    assert guide.locator('.hc-familytree-evidence-badge.testimony').evaluate('h=>getComputedStyle(h).color')=='rgb(52, 86, 120)'
    assert guide.locator('.hc-ft-evidence-legend circle').count()==0
    for w,h in [(320,568),(390,844),(844,390),(1200,900)]:
        page.set_viewport_size({'width':w,'height':h})
        assert guide.evaluate('h=>h.scrollWidth<=h.clientWidth+1')
        assert page.locator('.hc-shared-app-core-dialog').last.evaluate('h=>{const r=h.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1}')
    search = guide.locator('[data-ft-guide-search]')
    search.fill('zzzznonexistent')
    assert guide.locator('[data-ft-guide-empty]').is_visible()
    search.fill('rodný list')
    assert guide.locator('[data-ft-guide-chapter]:visible').count() > 0
    assert guide.locator('[data-ft-guide-chapter]:visible').count() < 11
    search.fill('')
    assert guide.locator('[data-ft-guide-chapter]:visible').count()==11
    guide.locator('[data-ft-guide-target="7"]').click()
    page.keyboard.press('Escape')
    page.wait_for_function('oGuideController===null')
    assert not base.evaluate('h=>h.inert')
    assert page.locator('#draft').input_value()=='Neuložený rodinný údaj'
    assert page.evaluate('nCleanup')==0
    print('PASS real Core stacked guide: four crossing modes, dynamic colors, search, responsive size, Escape and unsaved form')
    page.locator('#guide-setting').uncheck()
    page.wait_for_function('oTreePrefs.showGuideShortcuts===false')
    assert base.locator('[data-ft-guide-shortcut]').is_hidden()
    assert base.locator('.hc-ft-context-help').is_hidden()
    page.locator('#guide-setting').check()
    page.wait_for_function('oTreePrefs.showGuideShortcuts===true')
    assert base.locator('[data-ft-guide-shortcut]').is_visible()
    page.evaluate('bFail=true')
    page.locator('#guide-setting').click()
    page.wait_for_function("sToast==='error' && !document.getElementById('guide-setting').disabled")
    assert page.locator('#guide-setting').is_checked()
    assert base.locator('[data-ft-guide-shortcut]').is_visible()
    page.evaluate('bFail=false')
    page.locator('#guide-setting').uncheck()
    page.wait_for_function('oTreePrefs.showGuideShortcuts===false')
    page.evaluate('closeModal()')
    page.context.set_offline(True)
    page.locator('#global').click()
    assert page.locator('.hc-ft-guide-body [data-ft-guide-chapter]').count()==11
    assert page.locator('.hc-shared-app-core-dialog [data-ft-guide-shortcut]').count()==0
    page.keyboard.press('Escape')
    page.wait_for_function('oGuideController===null')
    page.evaluate("oTreePrefs.showGuideShortcuts=true;makeForm();oTreePrefs.relationshipCrossing='dot';refreshRelationshipLegend()")
    assert page.locator('#hc_familytree [data-ft-crossing-choice=dot]').get_attribute('aria-current')=='true'
    page.locator('.hc-shared-app-core-dialog [data-ft-guide-shortcut]').click()
    page.evaluate("openModal('Replace','<input id=next>')")
    page.wait_for_function('oGuideController===null')
    assert page.locator('.hc-shared-app-core-dialog').count()==1
    assert page.locator('#next').count()==1
    assert not errors,errors
    print('PASS visibility toggle, failure rollback, global guide remains offline, mode refresh, programmatic replacement')
    browser.close()
