# 2026-12-12 / 1.5.9 – skutečný multipart HTTP upload přes PHP; izolované dvojníky DB a AppData.
import base64, json, socket, subprocess, time, urllib.request, urllib.error
from pathlib import Path
root=Path(__file__).resolve().parents[1]
with socket.socket() as sock:
    sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
url=f'http://127.0.0.1:{port}/'
proc=subprocess.Popen(['php','-d','upload_max_filesize=50M','-d','post_max_size=52M','-S',f'127.0.0.1:{port}',str(root/'tests/document_upload_http_fixture.php')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try:
            with socket.create_connection(('127.0.0.1',port),timeout=.1):break
        except OSError:time.sleep(.05)
    def request(meta, data=b'%PDF-1.4\n test', suffix='',name='birth.pdf'):
        boundary='ft159-boundary';body=f'--{boundary}\r\nContent-Disposition: form-data; name="document_data"\r\n\r\n{json.dumps(meta)}\r\n'.encode()
        if data is not None:body+=f'--{boundary}\r\nContent-Disposition: form-data; name="attachment"; filename="{name}"\r\nContent-Type: image/png\r\n\r\n'.encode()+data+b'\r\n'
        body+=f'--{boundary}--\r\n'.encode()
        req=urllib.request.Request(url+suffix,data=body,headers={'Content-Type':'multipart/form-data; boundary='+boundary})
        try:r=urllib.request.urlopen(req,timeout=10)
        except urllib.error.HTTPError as e:r=e
        return r.status,json.loads(r.read())
    meta={'title':'Rodny list','document_type':'Rodný list','links':[{'type':'person','id':1}]}
    status,result=request(meta);assert status==201,(status,result);doc=result['documents'][0];assert doc['mime_type']=='application/pdf';assert doc['file_path'].endswith('/birth.pdf');assert list(result['files'].values())==[base64.b64encode(b'%PDF-1.4\n test').decode()];assert result['links'][0]['target_id']==1;print('PASS real multipart, MIME detected server-side, original bytes and document links')
    for label,params,kwargs,expected in [('foreign target',dict(meta,links=[{'type':'person','id':2}]),{},400),('foreign tree',meta,{'suffix':'?tree=2'},403),('missing upload',meta,{'data':None},400),('reserved type',dict(meta,document_type='journal_attachment'),{},400),('no links',dict(meta,links=[]),{},400),('database failure',meta,{'suffix':'?fail=1'},500)]:
        status,result=request(params,**kwargs);assert status==expected,(label,status,result);assert not result['documents'] and not result['links'] and not result['files'],(label,result);print('PASS '+label+' (no remaining file or DB rows)')
finally:proc.terminate();proc.wait(timeout=5)
