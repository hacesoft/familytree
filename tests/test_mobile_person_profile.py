# 2026-12-13 / 1.6.9 – regresní test kompaktního profilu na telefonu a tabletu.
# Python PEP 8; JS: n číslo, s text, a pole, o objekt, h DOM, fn funkce.
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
render = source[source.index('function renderRadialDetails('):source.index('function syncToolbarModeButtons(')]
css = (root / 'src/css/style.css').read_text()


def test_profile():
    """Ověří skutečnou šablonu profilu, rozměry, přetékání a navigaci."""
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=shutil.which('chromium'), args=['--no-sandbox'])
        for width, height, touch in [(320, 650, True), (360, 740, True), (390, 844, True), (844, 390, True), (768, 1024, True), (1024, 768, True), (1180, 820, True), (800, 700, False), (1440, 900, False)]:
            page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=touch)
            touch_class = ' hc-familytree-touch-layout' if touch else ''
            page.set_content(f'''<style>html,body{{margin:0}} :root{{--color-main-background:#171717;--color-main-text:#eee;--color-border:#555;--color-primary-element:#8fc8e3;--color-text-maxcontrast:#aaa}} dl dt,dl dd{{text-align:center; min-height:50px;padding:24px;}} button{{font:inherit}}</style><div id="hc_familytree" class="hc-familytree-app hc-ft-person-screen{touch_class}" style="height:100vh"><div class="hc-familytree-stage" style="height:100%;width:100%"><aside id="hc-familytree-radial-detail" class="hc-familytree-radial-detail"></aside><button class="hc-familytree-navigator-ear" id="hc-familytree-navigator-ear">🌳</button><div id="hc-familytree-mobile-shell"><button id="hc-familytree-mobile-trees">❯</button><button id="hc-familytree-mobile-tools">⋯</button></div></div></div>''')
            page.add_style_tag(content=css)
            page.add_script_tag(content='''
            const fnValue=s=>document.getElementById(s),fnEsc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),fnTr=s=>s;
            const aPeople=[{id:1,given_name:'Alexandra',surname:'Dlouhé příjmení bez zkrácení',birth_place:'Město s mimořádně dlouhým názvem'},{id:2,given_name:'Parent',surname:'Verylongunbrokenfamilynamewithmanycharacters'},{id:3,given_name:'Sibling',surname:'Example'},{id:4,given_name:'Child',surname:'Example'},{id:5,given_name:'Partner',surname:'Example'}];
            const oState={relationships:[{type:'parent',person1_id:2,person2_id:1},{type:'parent',person1_id:1,person2_id:4},{type:'partner',person1_id:1,person2_id:5}]};
            const byId=n=>aPeople.find(o=>o.id===Number(n)),siblingsOf=n=>[aPeople[2]];
            let bPhoto=true,nSelected=0; const personPhotoSource=o=>bPhoto?'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22600%22%3E%3Crect width=%22600%22 height=%22600%22 fill=%22green%22/%3E%3C/svg%3E':'';
            const oTreePrefs={},openUserGuide=()=>{};const personDetail=n=>{nSelected=n},openPersonScreen=n=>{nSelected=n},setRadialView=()=>{},openResearchJournal=()=>{},homeTreeView=()=>{};
            ''' + render + '\nrenderRadialDetails(aPeople[0]);')
            page.locator('.hc-ft-radial-portrait').evaluate('h=>h.decode()')
            panel = page.locator('.hc-familytree-radial-detail')
            profile = page.locator('.hc-ft-person-profile')
            portrait = page.locator('.hc-ft-radial-portrait')
            heading = page.locator('.hc-ft-person-heading')
            if width <= 960 or touch:
                assert profile.bounding_box()['width'] >= width - 14, (width, profile.bounding_box())
                assert portrait.bounding_box()['width'] <= 112
                assert abs(portrait.bounding_box()['y'] - heading.bounding_box()['y']) < 60
                assert heading.bounding_box()['x'] >= portrait.bounding_box()['x'] + portrait.bounding_box()['width']
                for dt, dd in zip(page.locator('dl dt').all(), page.locator('dl dd').all()):
                    assert abs(dt.bounding_box()['y'] - dd.bounding_box()['y']) < 1
                    assert dd.bounding_box()['x'] > dt.bounding_box()['x']
                assert panel.evaluate('h=>h.scrollWidth <= h.clientWidth+1')
                assert profile.evaluate('h=>h.scrollWidth <= h.clientWidth+1')
                ear = page.locator('.hc-familytree-navigator-ear')
                for left in [False, True]:
                    page.locator('#hc_familytree').evaluate('(h,b)=>h.classList.toggle("hc-ft-ear-left",b)', left)
                    assert ear.bounding_box()['y'] + ear.bounding_box()['height'] <= profile.bounding_box()['y']
                    if touch:
                        other = page.locator('#hc-familytree-mobile-trees' if left else '#hc-familytree-mobile-tools').bounding_box()
                        assert ear.bounding_box()['x'] >= other['x'] + other['width'] if left else ear.bounding_box()['x'] + ear.bounding_box()['width'] <= other['x']
                page.evaluate('bPhoto=false;renderRadialDetails(aPeople[0])')
                assert heading.bounding_box()['width'] >= profile.bounding_box()['width'] - 24
                assert profile.evaluate('h=>h.scrollWidth <= h.clientWidth+1')
            else:
                assert profile.bounding_box()['width'] == 880
                assert portrait.evaluate('h=>getComputedStyle(h).float') == 'left'
                assert panel.evaluate('h=>getComputedStyle(h).paddingLeft') == '60px'
            page.locator('[data-ft-relative="2"]').click()
            assert page.evaluate('nSelected') == 2
            page.locator('#hc-familytree-radial-open-person').click()
            assert page.evaluate('nSelected') == 1
            print(f'PASS {width}x{height}, touch={touch}')
            page.close()
        browser.close()


if __name__ == '__main__':
    test_profile()
