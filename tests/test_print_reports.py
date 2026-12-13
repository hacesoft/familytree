from pathlib import Path
from playwright.sync_api import sync_playwright
import json,subprocess,re,tempfile,os,shutil,base64,io
from PIL import Image
# 2026-12-12 / 1.6.1: osobní paleta ve vektorovém náhledu a tisku.
# 2026-12-12 / 1.6.0: ověření barev sourozenců v náhledu a jejich převodu na černobílý tisk.
# 2026-12-04 / 1.5.3: kontrola životního cyklu tiskové karty po události afterprint; testovací PDF má tuto událost potlačenou.
# 2026-12-04 / 1.5.0: regresní test tiskového modulu, s testovacími daty, Chromium a pdfinfo.
# Vyžaduje Python Playwright, Chromium a Poppler; není provozním testem Nextcloudu.
root=Path(__file__).resolve().parents[1]
s=(root/'src/js/app.js').read_text(); block=s.split('// PRINT_REPORTS_START\n',1)[1].split('// PRINT_REPORTS_END',1)[0]
cs=json.loads((root/'src/l10n/cs.json').read_text())['translations']
fixture='''<div id="hc-familytree-canvas" style="width:600px;height:400px;position:relative;transform:scale(.75);transform-origin:top left"><svg class="hc-familytree-connections" style="position:absolute;width:600px;height:400px"><g class="hc-familytree-link parent"><path class="hc-familytree-link-line" d="M 110 100 V 180 H 320 V 250"/></g><g class="hc-familytree-link siblings"><path class="hc-familytree-link-line" d="M 110 190 H 320"/></g><g class="hc-familytree-link partner"><path class="hc-familytree-link-line" d="M 110 200 H 320"/></g><g class="hc-familytree-link challenged parent"><path class="hc-familytree-link-line" d="M 110 210 H 320"/></g></svg><button class="hc-familytree-person selected" data-person="1" style="position:absolute;left:10px;top:20px;width:200px;height:80px"><img alt="" src="PHOTO"><span class="hc-familytree-person-info"><span class="hc-familytree-person-title"><strong>First</strong><span class="hc-familytree-evidence-badge verified">★</span></span><small>1901</small></span></button><button class="hc-familytree-person dimmed" data-person="2" style="position:absolute;left:220px;top:250px;width:200px;height:80px"><span class="hc-familytree-avatar">👩</span><span class="hc-familytree-person-info"><span class="hc-familytree-person-title"><strong>Anna</strong><span class="hc-familytree-evidence-badge cited">◇</span></span><small>1931</small></span></button><div class="hc-familytree-graph-label" style="left:0;top:0">Generation 1</div></div><div id="modal" style="position:relative;z-index:5"></div>'''
buf=io.BytesIO();Image.new("RGB",(80,40),(20,120,190)).save(buf,format="PNG");fixture=fixture.replace("PHOTO","data:image/png;base64,"+base64.b64encode(buf.getvalue()).decode())
pre='''let bRadialView=false,nRadialGenerations=6,nTreeZoom=.75,sAppLanguage='cs';const oState={people:[{id:1,given_name:'<img onerror=alert(1)>',surname:'Dlouhé jméno & příjmení',birth_date:'1901'},{id:2,given_name:'Anna',surname:'Nováková',birth_date:'1931'}],tree:{root_person_id:1,name:'Rodokmen <script>alert(1)</script>'}};const fnValue=s=>document.getElementById(s),fnTr=s=>(TRANSLATIONS)[s]||s,fnEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),years=o=>o.birth_date,currentTreeName=()=>oState.tree.name,drawConnections=()=>{},fnToast=(s,t)=>window.lastToast=s,openModal=(s,m)=>{const h=document.getElementById('modal');h.innerHTML=m;return h},closeModal=()=>document.getElementById('modal').replaceChildren();\n'''.replace('TRANSLATIONS',json.dumps(cs,ensure_ascii=False))
radial='''<svg class="hc-ft-radial-svg" data-colors="custom" viewBox="0 0 400 400" width="400" height="400"><defs><path id="hc-ft-radial-arc-1-0" d="M100,100 A100,100 0 0 1 300,100"/></defs><g class="hc-ft-radial-sector has-person" style="--hc-radial-fill:#f0aaaa;--hc-radial-text:#333333"><path d="M100 100 H300 V300 H100 Z"/><text font-size="13"><textPath href="#hc-ft-radial-arc-1-0">Anna</textPath></text></g><g class="hc-ft-radial-center" style="--hc-radial-fill:#345678;--hc-radial-text:#ffffff"><circle cx="200" cy="200" r="60"/><text x="200" y="200">Petr</text><text class="hc-ft-radial-years" x="200" y="220">1900</text></g></svg>'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN',shutil.which('chromium')),args=['--no-sandbox']);page=browser.new_page(viewport={'width':1200,'height':900});page.on('pageerror',lambda err: print('PAGE ERROR',err));page.set_content(fixture);page.add_style_tag(content=(root/'src/css/style.css').read_text());page.add_script_tag(content=pre+'let oTreePrefs={};'+s.split('// RELATIONSHIP_COLORS_START\n',1)[1].split('// RELATIONSHIP_COLORS_END',1)[0]+block)
 page.locator('.hc-familytree-person img').evaluate('el=>el.decode()');page.evaluate('openPrintReports()');assert page.locator('[data-print-preview] svg').count()==2
 for sPath,sColor in [('M 110 100 V 180 H 320 V 250','#537bc9'),('M 110 190 H 320','#c1802b'),('M 110 200 H 320','#37a574'),('M 110 210 H 320','#537bc9')]:
  assert page.locator(f'[data-print-preview] path[d="{sPath}"]').get_attribute('stroke')==sColor
 page.evaluate("oTreePrefs.relationshipMono={parent:'dashdotdot',branch:'solid',siblings:'dashdot',partner:'dot',challenged:'dash'};oTreePrefs.relationshipColors={parent:'#112233',branch:'#223344',siblings:'#334455',partner:'#445566',challenged:'#556677'};closeModal();openPrintReports()")
 for sPath,sColor in [('M 110 100 V 180 H 320 V 250','#112233'),('M 110 190 H 320','#334455'),('M 110 200 H 320','#445566'),('M 110 210 H 320','#556677')]:
  assert page.locator(f'[data-print-preview] path[d="{sPath}"]').get_attribute('stroke')==sColor
 print('PASS custom print colors')
 page.check('[data-print-color]')
 assert page.locator('[data-print-preview] path[d="M 110 190 H 320"]').get_attribute('stroke')=='#333'
 assert page.locator('[data-print-preview] path[d="M 110 210 H 320"]').get_attribute('stroke-dasharray')=='10 5'
 assert page.locator('[data-print-preview] [data-print-link-kind=parent]').get_attribute('stroke-dasharray')=='12 4 2 4 2 4'
 assert page.locator('[data-print-preview] [data-print-legend-kind=parent]').get_attribute('stroke-dasharray')=='12 4 2 4 2 4'
 page.uncheck('[data-print-legend]');assert page.locator('[data-print-relationship-legend]').count()==0
 page.check('[data-print-legend]');page.uncheck('[data-print-color]');assert page.locator('[data-print-preview] [data-print-link-kind=challenged]').get_attribute('stroke-dasharray')=='7 6'
 print('PASS print colors, custom monochrome styles, legend and reset to color')
 assert not page.locator('[data-print-crop]').is_checked()
 assert 'procenta dostupné plochy' in page.locator('[data-print-scale]').locator('..').inner_text()
 assert page.locator('[data-print-preview] [data-print-card]').count()==2
 assert page.locator('[data-print-preview] image').count()==1
 assert page.locator('[data-print-preview] image').get_attribute('preserveAspectRatio')=='xMidYMid meet'
 assert page.locator('[data-print-preview] [data-print-badge]').count()==2
 assert 'Generation 1' in page.locator('[data-print-preview] text').all_text_contents()
 page.uncheck('[data-print-photos]');assert page.locator('[data-print-preview] [data-print-avatar]').count()==0
 page.uncheck('[data-print-badges]');assert page.locator('[data-print-preview] [data-print-badge]').count()==0
 page.uncheck('[data-print-generations]');assert page.locator('[data-print-preview] [data-print-labels]').count()==0
 page.check('[data-print-crop]');page.click('[data-print-reset]');assert not page.locator('[data-print-crop]').is_checked();assert page.locator('[data-print-photos]').is_checked()
 page.select_option('[data-print-style]','simple');page.uncheck('[data-print-generations]');assert page.locator('[data-print-photos]').is_disabled()
 print('PASS classic appearance, embedded photo, labels, badges, switches, crop default, reset')
 assert page.locator('[data-print-preview] text').all_text_contents()[2].startswith('<img onerror=alert(1)>')
 assert page.locator('[data-print-preview] img, [data-print-preview] script').count()==0
 assert page.locator('[data-print-preview] path').count()==4
 assert page.locator('[data-print-preview] rect').count()==3
 assert page.locator('[data-print-preview]>svg').get_attribute('width')=='297mm'
 page.select_option('[data-print-paper]','A0');page.select_option('[data-print-orientation]','portrait');page.check('[data-print-color]')
 assert page.locator('[data-print-preview]>svg').get_attribute('width')=='841mm';assert page.locator('[data-print-preview]>svg').get_attribute('height')=='1189mm'
 assert page.locator('[data-print-preview] path').evaluate_all("a=>a.every(h=>h.getAttribute('stroke')==='#333')")
 # exercise browser print output using same generated sheet and actual stylesheet from popup.
 page.evaluate("window.originalOpen=window.open; window.open=function(...a){const w=originalOpen.apply(window,a);if(w){w.print=()=>{w.hcTestPrintCalls=(w.hcTestPrintCalls||0)+1};w.addEventListener('afterprint',ev=>{if(!w.hcTestAllowAfterprint)ev.stopImmediatePropagation()},true)}return w}")
 page.select_option('[data-print-style]','original');page.uncheck('[data-print-color]')
 with tempfile.TemporaryDirectory() as work:
  with page.expect_popup() as pop: page.click('[data-print-submit]')
  popup=pop.value;popup.wait_for_selector('.hc-ft-print-sheet image');out=str(Path(work)/'original.pdf');popup.pdf(path=out,prefer_css_page_size=True,print_background=True)
  assert 'Nováková' in subprocess.check_output(['pdftotext',out,'-'],text=True)
  assert re.search(r'\bimage\b',subprocess.check_output(['pdfimages','-list',out],text=True));popup.close();print('PASS original PDF contains portrait and text')
 page.select_option('[data-print-style]','simple');page.check('[data-print-color]')
 with tempfile.TemporaryDirectory() as work:
  formats={'A4':(210,297),'A3':(297,420),'A2':(420,594),'A1':(594,841),'A0':(841,1189)}
  for paper,(w,h) in formats.items():
   for orientation in ['portrait','landscape']:
    page.select_option('[data-print-paper]',paper);page.select_option('[data-print-orientation]',orientation)
    with page.expect_popup() as pop: page.click('[data-print-submit]')
    popup=pop.value;popup.wait_for_selector('.hc-ft-print-sheet svg');out=str(Path(work)/'sheet.pdf');popup.pdf(path=out,prefer_css_page_size=True,print_background=True)
    info=subprocess.check_output(['pdfinfo',out],text=True);assert re.search(r'Pages:\s+1\b',info),info
    sizes=re.search(r'Page size:\s+([0-9.]+) x ([0-9.]+)',info);assert sizes
    ew,eh=(w,h) if orientation=='portrait' else (h,w)
    assert abs(float(sizes.group(1))-ew*72/25.4)<2 and abs(float(sizes.group(2))-eh*72/25.4)<2,info
    assert 'Nováková' in subprocess.check_output(['pdftotext',out,'-'],text=True),paper
    popup.close();print('PASS PDF',paper,orientation)
 page.click('[data-print-close]');assert page.locator('[data-print-preview]').count()==0
 # zoom/pan independent geometry
 a=page.evaluate('capturePrintChart().hChart.getAttribute("viewBox")');page.evaluate("nTreeZoom=1.5;fnValue('hc-familytree-canvas').style.transform='translate(100px,50px) scale(1.5)'");b=page.evaluate('capturePrintChart().hChart.getAttribute("viewBox")');assert a==b,(a,b)
 # circle: references are unique, colors preserved, text remains, mobile no horizontal overflow
 page.evaluate('(s)=>{bRadialView=true;fnValue("hc-familytree-canvas").innerHTML=s}',radial);page.evaluate('openPrintReports()');assert page.locator('[data-print-preview] textPath').get_attribute('href')=='#hc-ft-print-hc-ft-radial-arc-1-0';assert page.locator('[data-print-preview] [id="hc-ft-print-hc-ft-radial-arc-1-0"]').count()==1
 assert page.locator('[data-print-preview] circle').get_attribute('fill')=='#345678';page.check('[data-print-color]');assert page.locator('[data-print-preview] circle').get_attribute('fill')=='#fff'
 # Ověřit i výstup kruhového grafu a obloukové popisky v reálném PDF.
 page.uncheck('[data-print-color]');page.select_option('[data-print-paper]','A3')
 with tempfile.TemporaryDirectory() as work:
  with page.expect_popup() as pop: page.click('[data-print-submit]')
  popup=pop.value;popup.wait_for_selector('.hc-ft-print-sheet svg');out=str(Path(work)/'radial.pdf');popup.pdf(path=out,prefer_css_page_size=True,print_background=True)
  assert re.search(r'Pages:\s+1\b',subprocess.check_output(['pdfinfo',out],text=True))
  assert 'Petr' in subprocess.check_output(['pdftotext',out,'-'],text=True)
  popup.close();print('PASS PDF circular A3 landscape')
 # Ověřit stav malého písma pro velký graf.
 assert page.evaluate("createPrintPage({...capturePrintChart(),sTitle:'Test',nWidth:100000,nHeight:100000},{sPaper:'A4',sOrientation:'landscape',bMono:false}).nFontPt<7")
 # 2026-12-04 / 1.5.1 – ořez skutečného obsahu (bez neviditelných defs), okraje a ruční měřítko.
 page.check('[data-print-crop]');page.locator('[data-print-margin]').fill('10');page.locator('[data-print-scale]').fill('100')
 cropped=page.locator('[data-print-preview]>svg>svg');box_on=list(map(float,cropped.get_attribute('viewBox').split()));assert box_on[2]<400 and box_on[3]<400,box_on
 width_on=float(cropped.get_attribute('width'));height_on=float(cropped.get_attribute('height'))
 page.uncheck('[data-print-crop]');assert cropped.get_attribute('viewBox')=='0 0 400 400';assert cropped.get_attribute('viewBox')!=' '.join(map(str,box_on))
 page.check('[data-print-crop]');page.locator('[data-print-scale]').fill('50');assert abs(float(cropped.get_attribute('width'))-width_on/2)<.01;assert abs(float(cropped.get_attribute('height'))-height_on/2)<.01
 page.locator('[data-print-scale]').fill('100');page.locator('[data-print-margin]').fill('30');assert float(cropped.get_attribute('width'))<width_on
 page.locator('[data-print-margin]').fill('999');page.locator('[data-print-margin]').blur();assert page.locator('[data-print-margin]').input_value()=='40'
 page.locator('[data-print-scale]').fill('0');page.locator('[data-print-scale]').blur();assert page.locator('[data-print-scale]').input_value()=='25'
 page.locator('[data-print-scale]').fill('100');page.locator('[data-print-margin]').fill('10')
 # Ověřit asymetrický graf s velkým prázdným viewBoxem a vzdálenou nepoužitou cestou.
 page.click('[data-print-close]');page.evaluate("""()=>{const h=fnValue('hc-familytree-canvas').querySelector('svg');h.setAttribute('viewBox','0 0 2000 2000');h.querySelector('defs').insertAdjacentHTML('beforeend','<path d="M 1800 1800 L 1900 1900"/>');openPrintReports()}""")
 assert not page.locator('[data-print-crop]').is_checked();page.check('[data-print-crop]');cropped=page.locator('[data-print-preview]>svg>svg');a_box=list(map(float,cropped.get_attribute('viewBox').split()));assert a_box[2]<400 and a_box[3]<400,a_box
 assert a_box[0]<100 and a_box[1]<100 and a_box[0]+a_box[2]>300 and a_box[1]+a_box[3]>300,a_box
 assert page.locator('[data-print-preview] textPath').all_text_contents()==['Anna'];assert 'Petr' in page.locator('[data-print-preview] text').all_text_contents()
 # Výstup používá přesně stejný viewBox, pozici a měřítko jako náhled.
 with tempfile.TemporaryDirectory() as work:
  a_attrs=['viewBox','x','y','width','height'];a_preview=[cropped.get_attribute(k) for k in a_attrs]
  with page.expect_popup() as pop: page.click('[data-print-submit]')
  popup=pop.value;popup.wait_for_selector('.hc-ft-print-sheet svg');assert [popup.locator('.hc-ft-print-sheet>svg>svg').get_attribute(k) for k in a_attrs]==a_preview
  out=str(Path(work)/'crop.pdf');popup.pdf(path=out,prefer_css_page_size=True,print_background=True)
  assert re.search(r'Pages:\s+1\b',subprocess.check_output(['pdfinfo',out],text=True));assert 'Petr' in subprocess.check_output(['pdftotext',out,'-'],text=True);popup.close()
 print('PASS crop toggle, margin, scale, invalid input, asymmetric bounds, unused defs and PDF parity')
 # actual page preview on small screen (fixture modal constrained, live graph irrelevant)
 page.set_viewport_size({'width':375,'height':700});page.locator('#modal').evaluate("el=>{el.style.width='340px';el.style.position='absolute';el.style.top='0';el.style.left='0'}")
 assert page.locator('.hc-ft-print-dialog').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
 # Simulace ukončení systémového dialogu: karta se zavře až na afterprint, nikoli při samotném požadavku tisku.
 with page.expect_popup() as pop: page.click('[data-print-submit]')
 popup=pop.value;popup.wait_for_function('window.hcTestPrintCalls===1');assert not popup.is_closed();assert not page.is_closed()
 with popup.expect_event('close'):
  popup.evaluate("()=>{window.hcTestAllowAfterprint=true;setTimeout(()=>window.dispatchEvent(new Event('afterprint')),0)}")
 assert popup.is_closed() and not page.is_closed();assert page.locator('[data-print-preview]>svg').count()==1
 print('PASS afterprint closes only temporary window; main preview survives')
 page.evaluate("window.open=()=>null");page.click('[data-print-submit]');assert 'okna' in page.evaluate('window.lastToast')
 page.evaluate('oState.people=[];openPrintReports()');assert 'osoby' in page.evaluate('window.lastToast')
 browser.close();print('PASS: classic, zoom/pan, safe text, formats, monochrome, popup, actual one-page PDF, circular references/colors, mobile, blocked popup, empty tree')
