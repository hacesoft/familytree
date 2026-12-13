# 2026-12-12 / 1.6.5 – skutečné SVG režimy spojnic a jejich vektorový tisk.
from pathlib import Path
import shutil, tempfile, subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = (root / 'src/js/app.js').read_text()
palette = source.split('// RELATIONSHIP_COLORS_START\n',1)[1].split('// RELATIONSHIP_COLORS_END',1)[0]
geometry = source[source.index('function connectionPath('):source.index('let nConnectionFrame=0;')]
marks=source[source.index('function parentVerificationMarks('):source.index('// Partner groups share a generation.')]
printing = source.split('// PRINT_REPORTS_START\n',1)[1].split('// PRINT_REPORTS_END',1)[0]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1200,'height':900})
    page.set_content('<div id="hc_familytree"><div id="hc-familytree-canvas" style="position:relative;width:600px;height:370px"><svg class="hc-familytree-connections" width="600" height="370"></svg></div></div>')
    page.add_style_tag(content=(root/'src/css/style.css').read_text())
    page.add_script_tag(content='''const oRoot=document.getElementById('hc_familytree'),fnValue=s=>document.getElementById(s),fnTr=s=>s,fnEsc=s=>s,years=o=>'1900';let bRadialView=false,nRadialGenerations=4,nTreeZoom=1,sAppLanguage='en';
    const oTreePrefs={relationshipColors:{branch:'#123456'},relationshipMono:{parent:'dashdotdot',branch:'dashdot',siblings:'dot',partner:'dash',challenged:'dot'}};
    const aBoxes=[[120,20],[320,20],[20,260],[220,260],[420,260],[0,140],[450,140]];
    const oState={people:aBoxes.map((o,n)=>({id:n+1,given_name:'Person',surname:String(n+1),gender:'male'})),tree:{root_person_id:1,name:'Tree'},relationships:[]};
    const byId=n=>oState.people.find(o=>o.id===n),fnHtml=(a,...v)=>a.reduce((s,t,n)=>s+t+(v[n]??''),'');
    for(let nChild=3;nChild<=5;nChild++)for(const nParent of [1,2])oState.relationships.push({person1_id:nParent,person2_id:nChild,type:'parent'});
    oState.relationships.push({person1_id:6,person2_id:7,type:'partner'});
    const aPoints=new Map(aBoxes.map(([x,y],n)=>[String(n+1),{left:x,top:y,right:x+100,bottom:y+40,cx:x+50,cy:y+20}]));
    for(const [sId,oBox] of aPoints){const h=document.createElement('button');h.className='hc-familytree-person';h.dataset.person=sId;h.style.cssText=`position:absolute;left:${oBox.left}px;top:${oBox.top}px;width:100px;height:40px;min-width:0;min-height:0`;h.innerHTML='<span class="hc-familytree-avatar">👤</span><strong>Person '+sId+'</strong>';fnValue('hc-familytree-canvas').append(h);}
    const parentVerificationKind=n=>n===101?'official':n===102?'testimony':n===103?'official':'',verificationKindLabel=s=>s;
    oState.relationships[oState.relationships.length-1].id=103;oState.relationships[0].id=101;oState.relationships[1].id=102;oState.research=[{entity_type:'parent_verification',native_id:101},{entity_type:'parent_verification',native_id:102},{entity_type:'partner_verification',native_id:103}];
    function drawConnections(){fnValue('hc-familytree-canvas').querySelector('svg').innerHTML=familyConnections(aPoints)+parentVerificationMarks(aPoints);}
    '''+palette+geometry+marks+printing+'''
    function makeSheet(sMode,bMono){oTreePrefs.relationshipCrossing=sMode;applyRelationshipColors(oTreePrefs.relationshipColors);drawConnections();const oSnapshot=capturePrintChart();oSnapshot.sTitle='Tree';const oPage=createPrintPage(oSnapshot,{sPaper:'A4',sOrientation:'landscape',bMono});document.getElementById('test-sheet')?.remove();const h=document.createElement('div');h.id='test-sheet';h.append(oPage.hPage);document.body.append(h);return oPage.hPage.outerHTML;}
    ''')
    for mode in ('classic','gap','arc','dot'):
        for mono in (False,True):
            page.evaluate('([s,b])=>makeSheet(s,b)',[mode,mono])
            live=page.locator('#hc-familytree-canvas .hc-familytree-link.partner .hc-familytree-link-line').get_attribute('d')
            printed=page.locator('#test-sheet [data-print-link-kind=partner]')
            assert printed.get_attribute('d')==live
            assert printed.get_attribute('stroke')==('#333' if mono else '#37a574')
            if mode=='arc':assert ' A ' in live
            if mode=='gap':assert live.count('M ')==2
            nodes=page.locator('#test-sheet [data-print-link-node]')
            assert nodes.count()==(2 if mode=='dot' else 0)
            if mode=='dot':assert nodes.first.get_attribute('fill')==('#333' if mono else '#123456')
            assert page.locator('#hc-familytree-canvas [data-ft-verification-id]').count()==3
            assert page.locator('#test-sheet [data-print-link-verification=official]').count()==2
            assert page.locator('#test-sheet [data-print-link-verification=official]').first.get_attribute('fill')==('#111' if mono else '#207247')
            assert page.locator('#test-sheet [data-print-link-verification=testimony]').get_attribute('fill')==('#111' if mono else '#2563b8')
            assert page.locator('#test-sheet [data-print-verification-legend]').count()==(0 if mono else 3)
            assert page.locator('#test-sheet [data-print-evidence-legend]').count()==(5 if mono else 7)
            if mono:
                assert printed.get_attribute('stroke-dasharray')=='10 5'
                assert page.locator('#test-sheet [data-print-legend-kind=partner]').get_attribute('stroke-dasharray')=='10 5'
            else:assert printed.get_attribute('stroke-dasharray') is None
            print(f'PASS {mode}, mono={mono}, identical live/print geometry, palette and legend')
    # Skutečný vektorový PDF výstup v režimu uzlů; náhled zůstává jediným zdrojem grafiky.
    html=page.evaluate("makeSheet('dot',true)")
    pdf=browser.new_page();pdf.set_content('<style>@page{size:A4 landscape;margin:0}body{margin:0}svg{display:block;width:297mm;height:209mm}</style>'+html)
    with tempfile.TemporaryDirectory() as work:
        file=str(Path(work)/'tree.pdf');pdf.pdf(path=file,prefer_css_page_size=True,print_background=True)
        info=subprocess.check_output(['pdfinfo',file],text=True)
        assert 'Pages:           1' in info
    browser.close();print('PASS vector PDF with junction dots and monochrome styles')
