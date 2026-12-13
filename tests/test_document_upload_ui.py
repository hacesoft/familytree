# 2026-12-12 / 1.5.9 – skutečný dialog dokumentu, simulované API a původní bajty souboru.
from pathlib import Path
import json, shutil
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
sSource=(root/'src/js/app.js').read_text()
sBlock=sSource[sSource.index('function docForm('):sSource.index('function treeEdit()',sSource.index('function docForm('))]
sFixture='''let nCurrent=7,oState={people:[{id:1,given_name:'Jan',surname:'Test'}],events:[],relationships:[],canEdit:true},aCalls=[],aToast=[],nReturn=0,bFail=false;
const fnTr=s=>(CAT)[s]||s,fnEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fnHtml=(p,...v)=>p.map((s,i)=>s+(v[i]??'')).join(''),fnLoc=s=>s,fnValue=s=>document.getElementById(s),fnFormData=f=>Object.fromEntries(new FormData(f).entries()),fnToast=s=>aToast.push(s),docLinks=()=>[{link_type:'person',target_id:1}],OC={dialogs:{filepicker:(s,cb)=>cb('/Rodokmen/test.pdf')}};
function openModal(t,m){document.getElementById('host').innerHTML=m;}
async function selectTree(n){}function personDetail(n){nReturn=n;}
async function fnApi(path,opts){if(opts.body instanceof FormData){const f=opts.body.get('attachment');aCalls.push({path,method:opts.method,metadata:JSON.parse(opts.body.get('document_data')),name:f.name,bytes:Array.from(new Uint8Array(await f.arrayBuffer()))});}else aCalls.push({path,method:opts.method,metadata:JSON.parse(opts.body)});if(bFail)throw Error('test failure');return {document:{id:99}};}
'''.replace('CAT',json.dumps(json.loads((root/'src/l10n/cs.json').read_text())['translations'],ensure_ascii=False))
with sync_playwright() as oP:
 oB=oP.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);oPage=oB.new_page(viewport={'width':960,'height':750});aErrors=[];oPage.on('pageerror',lambda e:aErrors.append(str(e)))
 oPage.set_content('<div id="host"></div>');oPage.add_style_tag(content=(root/'src/css/style.css').read_text());oPage.add_script_tag(content=sFixture+sBlock)
 oPage.evaluate('docForm(oState.people[0])');hForm=oPage.locator('#hc-familytree-doc-form');hSource=oPage.locator('#hc-familytree-doc-source');hUpload=oPage.locator('#hc-familytree-doc-upload');hPath=oPage.locator('#hc-familytree-file-path');hSave=hForm.locator('button.primary');expect(hSource).to_have_value('computer');expect(hPath).to_be_hidden();expect(hUpload).to_be_visible()
 hUpload.set_input_files({'name':'Rodny list.jpg','mimeType':'image/jpeg','buffer':b'\xff\xd8\xfftest'});expect(hForm.locator('[name=title]')).to_have_value('Rodny list.jpg');hSave.click();oPage.wait_for_function('nReturn===1');oCall=oPage.evaluate('aCalls[0]');assert oCall['bytes']==list(b'\xff\xd8\xfftest') and oCall['metadata']['links']==[{'type':'person','id':1}] and 'file_path' not in oCall['metadata'];print('PASS local upload, metadata, original bytes, default person')
 oPage.evaluate('nReturn=0;docForm(oState.people[0])');hSource.select_option('nextcloud');expect(hUpload).to_be_hidden();expect(hPath).to_be_visible();hForm.locator('[name=title]').fill('Document');oPage.locator('#hc-familytree-pick-file').click();expect(hPath).to_have_value('/Rodokmen/test.pdf');hSave.click();oPage.wait_for_function('nReturn===1');assert oPage.evaluate('aCalls[1].metadata.file_path')=='/Rodokmen/test.pdf';print('PASS existing Nextcloud picker and JSON request')
 oPage.evaluate("docForm(oState.people[0],{id:4,title:'Saved',file_path:'Rodokmen/test.pdf',mime_type:'application/pdf'})");expect(hSource).to_have_count(0);expect(hPath).to_have_value('Rodokmen/test.pdf');hSave.click();oPage.wait_for_function('aCalls.length===3');assert oPage.evaluate('aCalls[2].method')=='PUT';print('PASS edit existing document')
 oPage.evaluate('docForm(oState.people[0]);bFail=true');hUpload.set_input_files({'name':'test.pdf','mimeType':'application/pdf','buffer':b'%PDF-test'});hSave.click();oPage.wait_for_function('aToast.includes("test failure")');expect(hSave).to_be_enabled();print('PASS failed upload allows retry')
 oPage.evaluate('docForm(oState.people[0]);const d=new DataTransfer();d.items.add(new File([new Uint8Array(48*1048576+1)],"large.bin"));const i=document.querySelector("#hc-familytree-doc-upload");i.files=d.files;i.dispatchEvent(new Event("change"))');assert oPage.evaluate('document.querySelector("#hc-familytree-doc-upload").files.length')==0;print('PASS oversize rejected')
 assert not aErrors,aErrors;oB.close()
