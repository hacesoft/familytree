# 2026-12-12 / 1.6.1 – osobní barvy, uložení a reset v Chromium se simulovaným API.
# Test nepřistupuje k živému Nextcloudu; používá skutečný JS a CSS.
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
block = source.split('// RELATIONSHIP_COLORS_START\n',1)[1].split('// RELATIONSHIP_COLORS_END',1)[0]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 375, 'height': 850})
    page.set_content('<div id="hc_familytree"><svg width="200" height="110">'+''.join(f'<g class="hc-familytree-link {kind}"><path class="hc-familytree-link-line" d="M 1 {i*20+5} H 150"/></g>' for i,kind in enumerate(['parent','branch','siblings','partner','challenged parent']))+'</svg><div>'+''.join(f'<span class="hc-familytree-legend-line {kind}"></span>' for kind in ['parent','branch','siblings','partner','challenged'])+'</div></div><div class="hc-familytree-settings-dialog" id="settings"></div>')
    page.add_style_tag(content=(root/'src/css/style.css').read_text())
    page.add_script_tag(content='''const oRoot=document.getElementById('hc_familytree');let oTreePrefs={},bFail=false,nCalls=0,sToast='';
    const fnEsc=s=>s,fnTr=s=>s,fnToast=(s,t)=>sToast=t;
    async function fnApi(sPath,oRequest){nCalls++;if(bFail)throw Error('offline');return JSON.parse(oRequest.body)}
    '''+block+'''
    function openPalette(){document.getElementById('settings').innerHTML=relationshipColorsPanel(oTreePrefs.relationshipColors);bindRelationshipColors(document.getElementById('hc-ft-relationship-colors'));}openPalette();''')
    assert page.locator('input[type=color]').count()==5
    assert page.locator('[data-ft-relationship-color=parent]').input_value()=='#537bc9'
    a_colors={'parent':'#112233','branch':'#223344','siblings':'#334455','partner':'#445566','challenged':'#556677'}
    for key,color in a_colors.items():
        page.locator(f'[data-ft-relationship-color={key}]').fill(color)
    page.locator('[data-ft-relationship-mono=parent]').select_option('dashdotdot')
    page.locator('[data-ft-relationship-crossing]').select_option('arc')
    assert page.locator('[data-ft-mono-sample=parent]').get_attribute('stroke-dasharray')=='12 4 2 4 2 4'
    assert ' A ' in page.locator('[data-ft-crossing-sample] path').get_attribute('d')
    page.locator('[data-ft-color-save]').click()
    page.wait_for_function("nCalls===1 && sToast==='success'")
    for key,color in a_colors.items():
        rgb='rgb('+', '.join(str(int(color[i:i+2],16)) for i in [1,3,5])+')'
        selector=f'.hc-familytree-link.{key} .hc-familytree-link-line' if key!='parent' else '.hc-familytree-link.parent:not(.challenged) .hc-familytree-link-line'
        assert page.locator(selector).evaluate('h=>getComputedStyle(h).stroke')==rgb
        assert page.locator(f'.hc-familytree-legend-line.{key}').evaluate('h=>getComputedStyle(h).borderTopColor')==rgb
    assert page.locator('.hc-familytree-link.challenged path').evaluate('h=>getComputedStyle(h).strokeDasharray')=='7px, 6px'
    page.evaluate('openPalette()')
    assert page.locator('[data-ft-relationship-color=parent]').input_value()=='#112233'
    assert page.locator('[data-ft-relationship-mono=parent]').input_value()=='dashdotdot'
    assert page.locator('[data-ft-relationship-crossing]').input_value()=='arc'
    assert page.locator('#settings').evaluate('h=>h.scrollWidth<=h.clientWidth+1')
    print('PASS custom palette, all five lines and legend, dashed link, reopen, mobile layout')
    page.evaluate('bFail=true')
    page.locator('[data-ft-relationship-color=parent]').fill('#ffffff')
    page.locator('[data-ft-color-save]').click()
    page.wait_for_function("nCalls===2 && sToast==='error'")
    assert page.evaluate('oTreePrefs.relationshipColors.parent')=='#112233'
    assert page.locator('[data-ft-relationship-color=parent]').input_value()=='#ffffff'
    print('PASS error preserves current palette and allows retry')
    page.evaluate('bFail=false')
    page.locator('[data-ft-color-reset]').click()
    page.wait_for_function("nCalls===3 && sToast==='success'")
    assert page.locator('[data-ft-relationship-color=parent]').input_value()=='#537bc9'
    assert page.locator('.hc-familytree-legend-line.siblings').evaluate('h=>getComputedStyle(h).borderTopColor')=='rgb(193, 128, 43)'
    assert page.locator('[data-ft-relationship-mono=parent]').input_value()=='solid'
    assert page.locator('[data-ft-relationship-crossing]').input_value()=='classic'
    assert page.evaluate("normalizeRelationshipColors({parent:'url(bad)'}).parent")=='#537bc9'
    print('PASS restore defaults, invalid value fallback')
    page.evaluate("document.getElementById('settings').innerHTML=verificationColorsPanel();bindVerificationColors(document.getElementById('hc-ft-verification-colors'));document.getElementById('hc_familytree').insertAdjacentHTML('beforeend','<span class=\"hc-ft-verified-mark testimony\">★</span>')")
    page.evaluate("oRoot.insertAdjacentHTML('beforeend',verificationLegendMarkup())")
    assert page.locator('.hc-ft-evidence-legend .hc-familytree-evidence-badge').all_text_contents()==['★','★','★','◇','?','!','·']
    assert page.locator('.hc-ft-evidence-legend circle').count()==0
    page.evaluate("oRoot.insertAdjacentHTML('beforeend',crossingLegendMarkup('dot'))")
    assert page.locator('.hc-ft-crossing-legend [data-ft-crossing-choice]').count()==4
    assert page.locator('.hc-ft-crossing-legend circle').count()==1
    assert page.locator('[data-ft-verification-color=official]').input_value()=='#207247'
    page.locator('[data-ft-verification-color=testimony]').fill('#123456');page.locator('[data-ft-verification-save]').click();page.wait_for_function("nCalls===4 && sToast==='success'")
    assert page.locator('.hc-ft-verified-mark.testimony').evaluate('h=>getComputedStyle(h).color')=='rgb(18, 52, 86)'
    assert page.locator('.hc-ft-evidence-legend .testimony').evaluate('h=>getComputedStyle(h).color')=='rgb(18, 52, 86)'
    page.locator('[data-ft-verification-reset]').click();page.wait_for_function("nCalls===5 && sToast==='success'")
    assert page.locator('[data-ft-verification-color=testimony]').input_value()=='#2563b8'
    assert page.locator('.hc-ft-evidence-legend .testimony').evaluate('h=>getComputedStyle(h).color')=='rgb(37, 99, 184)'
    print('PASS personal verification colors, complete live legend and reset')
    browser.close()
