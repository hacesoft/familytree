# 2026-12-14 – setting "Automatic layout" (classic / couples) in Chromium with a simulated API.
# Contribution (PR by pagingred). Python PEP 8; embedded test JS: a array, o object, n number,
# s string, h DOM, fn function, b bool.
# The test does not access a live Nextcloud; it uses the real JS block and CSS of the app.
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
block = source.split('// RELATIONSHIP_COLORS_START\n', 1)[1].split('// RELATIONSHIP_COLORS_END', 1)[0]
assert 'function bindLayoutMode(' in block
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 375, 'height': 850})
    page.set_content('<div id="hc_familytree"></div><div class="hc-familytree-settings-dialog" id="settings"></div>')
    page.add_style_tag(content=(root / 'src/css/style.css').read_text())
    page.add_script_tag(content='''const oRoot=document.getElementById('hc_familytree');
    let oTreePrefs={},bFail=false,nCalls=0,sToast='',oLastRequest=null,nRenders=0;
    const fnEsc=s=>s,fnTr=s=>s,fnToast=(s,t)=>sToast=t;
    /** Simulated API: records the request and echoes the body. @param {string} sPath Path. @param {object} oRequest Request. @returns {Promise<object>} Body. */
    async function fnApi(sPath,oRequest){nCalls++;oLastRequest={sPath,oRequest};if(bFail)throw Error('offline');return JSON.parse(oRequest.body)}
    /** Measured card widths and re-layout counter of the couple-aware layout. */
    const oCpCardW=new Map([[1,250]]);let nCpRelayouts=2;
    /** Simulated tree render. @returns {void} Counts calls. */
    function render(){nRenders++}
    ''' + block + '''
    /** Opens the settings card. @returns {void} */
    function openLayout(){document.getElementById('settings').innerHTML=layoutModePanel();bindLayoutMode(document.getElementById('hc-ft-layout-mode'));}
    openLayout();''')
    select = page.locator('[data-ft-layout-mode]')
    assert select.locator('option').count() == 2
    assert select.input_value() == 'classic'
    assert page.evaluate('couplesLayoutEnabled()') is False
    print('PASS default is classic, two options')

    select.select_option('couples')
    page.wait_for_function("nCalls===1 && sToast==='success'")
    assert page.evaluate('oLastRequest.sPath') == '/api/preferences'
    assert page.evaluate('oLastRequest.oRequest.method') == 'PUT'
    assert page.evaluate('JSON.parse(oLastRequest.oRequest.body)') == {'layoutMode': 'couples'}
    assert page.evaluate('oTreePrefs.layoutMode') == 'couples'
    assert page.evaluate('couplesLayoutEnabled()') is True
    assert page.evaluate('nRenders') == 1
    assert page.evaluate('oCpCardW.size') == 0 and page.evaluate('nCpRelayouts') == 0
    page.evaluate('openLayout()')
    assert select.input_value() == 'couples'
    assert page.locator('#settings').evaluate('h=>h.scrollWidth<=h.clientWidth+1')
    print('PASS save couples, PUT body, re-render, reopen keeps value, mobile width')

    page.evaluate('bFail=true')
    select.select_option('classic')
    page.wait_for_function("nCalls===2 && sToast==='error'")
    assert page.evaluate('oTreePrefs.layoutMode') == 'couples'
    assert select.input_value() == 'couples'
    assert page.evaluate('nRenders') == 1
    print('PASS failed save keeps the previous mode and does not re-render')

    assert page.evaluate("normalizeLayoutMode('bad')") == 'classic'
    assert page.evaluate("normalizeLayoutMode(undefined)") == 'classic'
    assert page.evaluate("normalizeLayoutMode('couples')") == 'couples'
    print('PASS invalid values fall back to classic')
    browser.close()
