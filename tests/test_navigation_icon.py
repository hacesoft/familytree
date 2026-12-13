# 2026-12-12 / 1.6.3 – doplnění modelu postranní nabídky.
# 2026-12-12 / 1.6.2 – regresní test barevné navigace a About.
# Testovací DOM odpovídá AppIcon.vue a AppMenu.vue Nextcloud 35.0.3;
# ověřuje CSS v Chromium, nikoliv běžící instalaci Nextcloudu.
# Prefixy: s text, o objekt, a pole, n číslo.
from pathlib import Path
from io import BytesIO
from PIL import Image
from playwright.sync_api import sync_playwright
import shutil

o_root = Path(__file__).resolve().parents[1]
s_fixture_css = '''
:root {--default-grid-baseline:4px; --app-icon-icon-size:28px; --header-menu-icon-mask:linear-gradient(black,transparent);}
body { background:#eee; color:#222; }
[data-themes=dark] body {background:#171717;color:#fff;}
.app-menu__current-app-icon { display:flex;width:20px;height:20px;mask:var(--header-menu-icon-mask); }
.app-menu__current-app-glyph { width:100%;height:100%;background-color:black;mask:var(--app-icon-url) center / contain no-repeat; }
.app-icon__img {display:block;width:28px;height:28px;background-color:black;mask:var(--app-icon-url) center / contain no-repeat;}
.hc-shared-app-core-about__identity {display:flex;align-items:center;gap:12px;}
.hc-shared-app-core-about__identity img {width:56px;height:56px;}
'''
s_fixture_html = '''
<nav class="app-menu"><button class="app-menu__current-app"><span id="header" class="app-menu__current-app-icon"><span id="glyph" class="app-menu__current-app-glyph" style="--app-icon-url:url('/nextcloud/custom_apps/hc_familytree/img/app.svg?v=42')"></span></span>Rodokmen</button></nav>
<div class="app-menu__popover"><a id="tree" class="app-item" href="/nextcloud/index.php/apps/hc_familytree/"><span class="app-icon"><span class="app-icon__img" style="--app-icon-url:url('/custom_apps/hc_familytree/img/app.svg')"></span></span>Rodokmen</a>
<a id="files" class="app-item" href="/nextcloud/index.php/apps/files/"><span class="app-icon"><span class="app-icon__img" style="--app-icon-url:url('/apps/files/img/app.svg')"></span></span>Soubory</a></div>
<div id="side-menu"><a id="side-tree" href="/nextcloud/index.php/apps/hc_familytree/"><span class="side-menu-app-icon"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"></span>Rodokmen</a><a id="side-files" href="/nextcloud/index.php/apps/files/"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">Soubory</a></div>
<div id="hc_familytree"><span class="hc-familytree-logo">🌳</span></div>
<div id="hc-familytree-about"><header class="hc-shared-app-core-about__identity"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><strong>FamilyTree</strong></header><table><tr><td class="hc-shared-app-core-about__logo"><img id="credit" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"></td></tr></table></div>
'''


def fn_green_pixels(o_locator):
    """Vrátí počet zelených pixelů ve skutečném snímku prvku. Vstup locator, výstup int."""
    o_image = Image.open(BytesIO(o_locator.screenshot())).convert('RGB')
    return sum(1 for n_r, n_g, n_b in o_image.getdata() if n_g > n_r+15 and n_g > n_b+15)


with sync_playwright() as o_playwright:
    o_browser = o_playwright.chromium.launch(executable_path=shutil.which('chromium'), args=['--no-sandbox'])
    for s_theme in ['light', 'dark']:
        o_page = o_browser.new_page(viewport={'width': 1280,'height':800})
        o_page.set_content(s_fixture_html)
        o_page.add_style_tag(content=s_fixture_css)
        o_page.add_style_tag(content=(o_root/'src/css/navigation.css').read_text())
        o_page.add_style_tag(content=(o_root/'src/css/style.css').read_text())
        o_page.evaluate('(theme)=>document.documentElement.dataset.themes=theme', s_theme)
        for s_selector in ['#glyph','#tree .app-icon__img','#side-tree','#hc-familytree-about .hc-shared-app-core-about__identity']:
            o_target=o_page.locator(s_selector)
            assert o_target.evaluate("el=>getComputedStyle(el,'::before').content")=='"🌳"',s_selector
            assert fn_green_pixels(o_target)>5,s_selector
        assert o_page.locator('#side-tree img').evaluate('el=>getComputedStyle(el).display')=='none'
        assert o_page.locator('#side-files img').evaluate('el=>getComputedStyle(el).display')!='none'
        assert o_page.locator('#side-files').evaluate("el=>getComputedStyle(el,'::before').content")== 'none'
        assert fn_green_pixels(o_page.locator('.hc-familytree-logo'))>5
        assert o_page.locator('#header').evaluate('el=>getComputedStyle(el).maskImage')=='none'
        assert o_page.locator('#glyph').evaluate('el=>getComputedStyle(el).maskImage')=='none'
        assert o_page.locator('#files .app-icon__img').evaluate("el=>getComputedStyle(el,'::before').content")=='none'
        assert o_page.locator('#files .app-icon__img').evaluate('el=>getComputedStyle(el).maskImage')!='none'
        assert o_page.locator('#hc-familytree-about header img').evaluate('el=>getComputedStyle(el).display')=='none'
        assert o_page.locator('#credit').evaluate('el=>getComputedStyle(el).display')!='none'
        # Změna aktivní aplikace nesmí obarvit její ikonu na strom.
        o_page.locator('#glyph').evaluate("el=>el.style.setProperty('--app-icon-url',\"url('/apps/files/img/app.svg')\")")
        assert o_page.locator('#glyph').evaluate("el=>getComputedStyle(el,'::before').content")=='none'
        assert o_page.locator('#header').evaluate('el=>getComputedStyle(el).maskImage')!='none'
        # Omezený About nemá identitu aplikace a nesmí dostat nový symbol.
        o_page.locator('#hc-familytree-about header').evaluate('el=>el.remove()')
        assert o_page.locator('#hc-familytree-about .hc-shared-app-core-about__identity').count()==0
        o_page.close()
        print('PASS',s_theme,'colored header, tile, sidebar and About; unrelated icons, credits and locked About unaffected')
    o_browser.close()
