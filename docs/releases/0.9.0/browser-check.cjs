// Isolated Chrome headless profile and test origin; never uses a user's browser data.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),{spawn}=require('node:child_process');
const root=path.resolve(__dirname,'../../../nextstep-web/dist'),results=[],errors=[];
const server=http.createServer((req,res)=>{const file=path.join(root,new URL(req.url,'http://localhost').pathname==='/'?'index.html':new URL(req.url,'http://localhost').pathname);fs.readFile(file,(e,data)=>{if(e){res.writeHead(404);res.end();return}res.setHeader('Content-Type',file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':'text/html');res.end(data)})});
let browser,ws;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 await new Promise(r=>server.listen(4203,'127.0.0.1',r));
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'nextstep-buttons-'));
 browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND','--no-first-run','--disable-sync','--remote-debugging-port=9396','--user-data-dir='+profile,'http://127.0.0.1:4203/'],{windowsHide:true,stdio:'ignore'});
 const getTabs=()=>new Promise((resolve,reject)=>{http.get('http://127.0.0.1:9396/json',r=>{let data='';r.on('data',d=>data+=d);r.on('end',()=>{try{resolve(JSON.parse(data))}catch(e){reject(e)}})}).on('error',reject).setTimeout(1000,function(){this.destroy(Error('timeout'))})});let tabs;for(let i=0;i<80;i++){try{tabs=await getTabs();if(tabs.some(t=>t.url==='http://127.0.0.1:4203/'))break}catch{}await pause(100)}
 ws=new WebSocket(tabs.find(t=>t.url==='http://127.0.0.1:4203/').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);if(m.id){const p=pending.get(m.id);if(!p)return;pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}};
 const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;setTimeout(()=>{if(pending.has(n)){pending.delete(n);reject(Error('CDP timeout '+method))}},15000);pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async expression=>{if(expression.includes('await '))expression='(async()=>{'+expression+'})()';const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value};
 const check=async(name,expression)=>{const value=await ev(expression);results.push({name,passed:value===true,value});if(value!==true)throw Error(name+': '+JSON.stringify(value))};
 const screenshot=async name=>{const r=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});fs.writeFileSync(path.join(__dirname,name+'.png'),Buffer.from(r.data,'base64'))};
 const fit=`document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)`;
 await call('Runtime.enable');for(let i=0;i<80;i++){if(await ev("typeof render==='function'"))break;await pause(100)}await ev('localStorage.clear()');await call('Page.reload');await pause(400);await ev("document.getElementById('workout-dialog').close();reminderDismissed=true;render('today')");
﻿﻿﻿ const click=async sel=>ev("document.querySelector("+JSON.stringify(sel)+").click()");
﻿ for(const width of [320,390,1280]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:width<700});
  await ev("records=Array.from({length:16},(_,i)=>({id:i,date:localDate(new Date(2000,0,i+1)),minutes:10,sets:0,volume:0,mode:'sport'}));draft=null;profile.buddyGear='auto';navigate('today')");
  for(const id of ['grove','brook','hill','ruins','snow','summit']){
   await ev("selectAdventure('"+id+"');closeCurrentDialog()");await pause(170);
   await check('map '+id+' '+width,fit+"&&document.querySelector('[data-camp-world]').dataset.region==='"+id+"'");
   if(width===390)await screenshot(id);
   const target=await ev("activeTerrain().places[0]");
   const pos=await ev("(()=>{const r=document.querySelector('[data-camp-world]').getBoundingClientRect();return {x:r.x+("+target.x+"+.5)*r.width/20,y:r.y+("+target.y+"-1.5)*r.height/14}})()");
   await call('Input.dispatchMouseEvent',{type:'mousePressed',...pos,button:'left',clickCount:1});
   await call('Input.dispatchMouseEvent',{type:'mouseReleased',...pos,button:'left',clickCount:1});
   await pause(1000);
   await check('arrival '+id+' '+width,"campNearby()?.id==='training'&&document.querySelector('[data-action=camp-interact]').textContent.includes('训练道场')");
   await click('[data-action=camp-interact]');await check('prepare '+id+' '+width,fit+"&&!draft&&!!document.querySelector('.training-shop')");
   await click('.dialog-header [data-action=close]');
  }
  await ev("records=Array.from({length:6},(_,i)=>({id:i,regionId:'grove',date:localDate(new Date(2000,0,i+1)),minutes:10,sets:0,volume:0,mode:'sport'}));profile.adventureRegion='grove';campPosition={x:9,y:8};render('today')");
  await click('.camp-character');await check('locked '+width,fit+"&&document.querySelectorAll('.region-closet button:disabled').length===3");
  await click('.dialog-header [data-action=close]');
  await ev("startFreeWorkout({exercise:'俯卧撑',type:'bodyweight',sets:1,reps:10})");
  await ev("document.getElementById('current-reps').value=8;document.getElementById('current-set-form').requestSubmit()");
  await check('turn '+width,fit+"&&battleState().done===1&&territoryState('grove').claimed===30");
  await click('[data-action=skip-set-feedback]');await click('[data-action=save-workout]');
  await check('award '+width,fit+"&&document.querySelector('.region-gear-reward').textContent.includes('嫩芽发夹')");
  if(width===390)await screenshot('award');
  await click('[data-action=region-closet]');await check('unlocked '+width,fit+"&&document.querySelectorAll('.region-closet button:disabled').length===2");
  await click('[data-gear=grove-25]');await check('equip '+width,fit+"&&document.activeElement.dataset.gear==='grove-25'&&buddyState().gear.id==='grove-25'");
  await ev("document.querySelector('.region-closet').scrollIntoView({block:'center'})");
  if(width===390)await screenshot('closet');
  await ev("const field=document.querySelector('#closet-region');field.value='brook';field.dispatchEvent(new Event('change',{bubbles:true}))");
  await check('browse '+width,fit+"&&document.activeElement.id==='closet-region'&&!!document.querySelector('[data-gear=brook-25]')");
  await click('.dialog-header [data-action=close]');await call('Page.reload');await pause(350);
  await check('persist '+width,fit+"&&buddyState().gear.id==='grove-25'&&territoryState('grove').claimed===35");
  await ev("records=[];saveLocal('nextstep.records',records);navigate('training');changeJournalView('progress')");
  await check('scroll '+width,fit+"&&scrollY===0");
 }
 if(errors.length)throw Error(JSON.stringify(errors));
 console.log(JSON.stringify({checks:results,errors},null,2));
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{ws?.close();browser?.kill();server.close();process.exit(process.exitCode||0)})
