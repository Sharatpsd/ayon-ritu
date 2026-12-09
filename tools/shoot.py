"""Dev helper: screenshots of the local site via Chrome DevTools Protocol.
Needs `websocket-client`. Usage: python shoot.py OUTDIR WxH MOBILE(0|1) y1,y2,... [url]"""
import sys,json,time,base64,subprocess,urllib.request,os,websocket
out,size,mob,ys=sys.argv[1:5];url=sys.argv[5] if len(sys.argv)>5 else 'http://localhost:8765/'
W,H=map(int,size.split('x'));os.makedirs(out,exist_ok=True)
ch=subprocess.Popen(['google-chrome','--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9333','--remote-allow-origins=*',f'--user-data-dir=/tmp/shoot{int(time.time())}','about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(2)
tab=[t for t in json.load(urllib.request.urlopen('http://localhost:9333/json')) if t['type']=='page'][0]
ws=websocket.create_connection(tab['webSocketDebuggerUrl']);n=0;errs=[]
def send(m,p=None):
    global n;n+=1;ws.send(json.dumps({'id':n,'method':m,'params':p or {}}))
    while True:
        r=json.loads(ws.recv())
        if r.get('method')=='Runtime.exceptionThrown':errs.append(str(r['params']['exceptionDetails'])[:300])
        if r.get('id')==n:return r.get('result')
send('Runtime.enable');send('Page.enable')
send('Emulation.setDeviceMetricsOverride',{'width':W,'height':H,'deviceScaleFactor':2 if mob=='1' else 1,'mobile':mob=='1'})
send('Page.navigate',{'url':url});time.sleep(3)
print('scrollHeight,scrollWidth',send('Runtime.evaluate',{'expression':'document.documentElement.scrollHeight+","+document.documentElement.scrollWidth','returnByValue':True})['result']['value'])
def resolve(t):
    # "sel" -> element top ; "sel@0.5" -> top + 0.5*(height-viewport) ; plain number -> px
    if t.startswith('js:'):
        send('Runtime.evaluate',{'expression':t[3:]});time.sleep(.8);return str(int(send('Runtime.evaluate',{'expression':'scrollY','returnByValue':True})['result']['value']))
    if t.replace('.','').isdigit():return t
    sel,_,f=t.partition('@');f=f or '0'
    js=f"(()=>{{const e=document.querySelector('{sel}'),r=e.getBoundingClientRect();return Math.round(r.top+scrollY+{f}*Math.max(0,r.height-innerHeight))}})()"
    return str(send('Runtime.evaluate',{'expression':js,'returnByValue':True})['result']['value'])
for t in ys.split(','):
    y=resolve(t);t=t.replace(':','').replace('(','').replace(')','').replace(';','')[:12].replace('.','_').replace('#','').replace('@','_')
    send('Runtime.evaluate',{'expression':f"window.scrollTo(0,{y});window.dispatchEvent(new Event('scroll'))"});time.sleep(1.6)
    open(f'{out}/{t}.jpg','wb').write(base64.b64decode(send('Page.captureScreenshot',{'format':'jpeg','quality':70})['data']))
print('errors:',errs or 'none');ch.kill()
