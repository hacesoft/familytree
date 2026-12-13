# 2026-12-12 / 1.5.6 – test skutečného dialogu importu, simulované API a syntetické soubory.
from pathlib import Path
import json, shutil
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
source = (root/'src/js/app.js').read_text()
block = source[source.index('async function importResearchJournalFile(){'):source.index('\n//*****************************************************************************',source.index('async function importResearchJournalFile(){'))]
cs = json.loads((root/'src/l10n/cs.json').read_text())['translations']
fixture = '''let nCurrent=7,oState={canEdit:true,documents:[],documentLinks:[]};let aCalls=[],sTab='',sFailure='',bExisting=false;
const fnTr=s=>(TRANSLATIONS)[s]||s,fnEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fnHtml=(p,...v)=>p.map((s,i)=>s+(v[i]??'')).join(''),currentTreeName=()=> 'Test',fnToast=()=>{};
function openModal(t,m){const h=document.createElement('div');h.id='hc-familytree-modal-body';h.className='hc-familytree-core-dialog-body';h.innerHTML=m;document.getElementById('host').replaceChildren(h);return h;}
function closeModal(){document.getElementById('host').replaceChildren()}
async function openResearchJournal(t){sTab=t;closeModal()}
async function fnApi(path,opts){if(path.endsWith('/attachments')){const f=opts.body.get('attachment');aCalls.push({path,name:f.name,bytes:Array.from(new Uint8Array(await f.arrayBuffer())),target:opts.body.get('target')});if(f.name===sFailure)throw Error('test failure');return {id:123};}
if(path.endsWith('/preview')){aCalls.push({path,body:JSON.parse(opts.body)});return {sha256:'testsha',source:'<img onerror=alert(1)>',total_new:bExisting?0:1,total_existing:bExisting?1:0,counts:{tasks:{new:1,existing:0},searches:{new:0,existing:0},evidence:{new:0,existing:0}},warning:''};}
if(path.endsWith('/apply')){aCalls.push({path,body:JSON.parse(opts.body)});return {total_new:1};}aCalls.push({path});return {documents:[{id:123}],documentLinks:[]};}
'''.replace('TRANSLATIONS',json.dumps(cs,ensure_ascii=False))
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':960,'height':700})
    errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content('<div class="hc-shared-app-core-dialog" id="host"></div>');page.add_style_tag(content=(root/'src/css/style.css').read_text());page.add_script_tag(content=fixture+block)
    mode=page.locator('#hc-familytree-journal-import-mode'); inp=page.locator('#hc-familytree-journal-import-file'); apply=page.locator('#hc-familytree-journal-import-apply'); preview=page.locator('#hc-familytree-journal-import-preview');status=page.locator('#hc-familytree-journal-import-status')
    page.evaluate('importResearchJournalFile()');expect(mode).to_have_value('files');assert inp.get_attribute('accept') is None;assert inp.get_attribute('multiple') is not None;expect(preview).to_be_hidden();expect(apply).to_be_disabled()
    inp.set_input_files([{'name':'scan.jpg','mimeType':'image/jpeg','buffer':b'\xff\xd8\xff'},{'name':'document.pdf','mimeType':'application/pdf','buffer':b'%PDF-test'},{'name':'ordinary.json','mimeType':'application/json','buffer':b'{}'}]);expect(apply).to_be_enabled();expect(status).to_contain_text('scan.jpg');assert page.evaluate('aCalls.length')==0
    apply.click();page.wait_for_function("sTab==='attachments'");calls=page.evaluate('aCalls');assert [x['name'] for x in calls[:3]]==['scan.jpg','document.pdf','ordinary.json'];assert calls[0]['bytes']==[255,216,255] and calls[1]['bytes']==list(b'%PDF-test');assert all(x['target']=='' for x in calls[:3]);assert all(x['path']=='/api/trees/7/journal/attachments' for x in calls[:3]);assert page.evaluate('oState.documents[0].id')==123
    print('PASS default arbitrary files, multiple, original bytes, no JSON parsing, refresh')
    page.evaluate("aCalls=[];sTab='';sFailure='bad.pdf';importResearchJournalFile()")
    inp.set_input_files([{'name':'good.jpg','mimeType':'image/jpeg','buffer':b'good'},{'name':'bad.pdf','mimeType':'application/pdf','buffer':b'bad'}]);apply.click();expect(status).to_contain_text('bad.pdf: test failure');expect(status).to_contain_text('1 / 2');expect(apply).to_be_disabled();assert page.evaluate('aCalls.length')==3
    print('PASS partial failure, saved count, no automatic retry')
    page.evaluate("aCalls=[];sFailure='';importResearchJournalFile()")
    inp.set_input_files({'name':'test.jpg','mimeType':'image/jpeg','buffer':b'x'});mode.select_option('json');assert inp.get_attribute('accept')=='.json,application/json';assert inp.get_attribute('multiple') is None;expect(apply).to_be_disabled();expect(preview).to_be_visible()
    inp.set_input_files({'name':'test.json','mimeType':'application/json','buffer':b'{"format":"test"}'});expect(apply).to_be_disabled();preview.click();expect(apply).to_be_enabled();assert status.locator('img').count()==0;apply.click();page.wait_for_function("sTab==='tasks'");calls=page.evaluate('aCalls');assert calls[0]['path'].endswith('/preview') and calls[1]['path'].endswith('/apply');assert calls[1]['body']['preview_sha256']=='testsha'
    print('PASS JSON mode, server preview, hash binding, escaped content, original endpoint')
    page.evaluate("aCalls=[];bExisting=true;importResearchJournalFile()")
    mode.select_option('json');inp.set_input_files({'name':'existing.json','mimeType':'application/json','buffer':b'{}'});preview.click();expect(status).to_contain_text('Již');expect(apply).to_be_disabled();assert page.evaluate('aCalls.length')==1
    inp.set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':b'not-json'});preview.click();expect(apply).to_be_disabled();assert page.evaluate('aCalls.length')==1
    print('PASS duplicate JSON and invalid JSON cannot apply')
    page.evaluate("aCalls=[];importResearchJournalFile();const d=new DataTransfer();d.items.add(new File([new Uint8Array(48*1048576+1)],'large.bin'));const i=document.querySelector('#hc-familytree-journal-import-file');i.files=d.files;i.dispatchEvent(new Event('change'))")
    expect(apply).to_be_disabled();expect(status).to_contain_text('48 MiB');assert page.evaluate('aCalls.length')==0
    page.evaluate('closeModal();oState.canEdit=false;importResearchJournalFile()');expect(mode).to_have_count(0)
    print('PASS size limit and read-only guard')
    assert not errors,errors
    browser.close()
