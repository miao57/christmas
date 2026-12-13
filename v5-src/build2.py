import os,re,base64,json,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
subprocess.run(['python3','-I','build.py'],check=True)
ROOT='..'
_v4p=ROOT+'/赛博浪漫-圣诞通用版-v4.html'
if not __import__('os').path.exists(_v4p): _v4p=ROOT+'/设计稿/赛博浪漫-圣诞通用版-v4.html'   # the frozen v4 may sit in the design folder
v4=open(_v4p,encoding='utf-8').read().split('\n')
def lines(a,b): return '\n'.join(v4[a-1:b])
def b64(path,mime):
    return 'data:%s;base64,%s'%(mime,base64.b64encode(open(path,'rb').read()).decode())
AS=ROOT+'/assets/'
A={'coverRed':b64(AS+'cover-red.webp','image/webp'),'openRed':b64(AS+'open-red.webp','image/webp'),'letterCard':b64(AS+'lettercard.webp','image/webp'),
   'form':b64(AS+'form.webp','image/webp'),'sky':[b64(AS+'sky-%s.webp'%n,'image/webp') for n in ['dusk','violet','night','stars','aurora']],'figHer':b64(AS+'fig_her.png','image/png'),'photos':[b64(AS+'photo%d.webp'%i,'image/webp') for i in range(1,6)]}
paper=b64(AS+'paper-fine.webp','image/webp')
css=lines(16,413).replace('url(assets/paper.webp)','url('+paper+')')
css+='\n'+open('v5css.css',encoding='utf-8').read()
head=lines(1,14).replace('<title>给你的圣诞小路</title>','<title>给你的圣诞小路</title>\n<meta name="claude:search" content="A walkable papercraft Christmas card: press and hold the wax seal on a red envelope, step into a pop-up paper town at dusk, walk a snowy lane to read five letters standing by the road, and watch the sky change from dusk to aurora. Pinch or scroll to zoom out; a personalised version can be made in the page. Also called a paper diorama or interactive Christmas card.">')
head=head.replace(', viewport-fit=cover','')
body=lines(417,546)
# --- surgery on the v4 body
body=body.replace('<canvas id="gl"></canvas>','')
import re as _re
body,_n=_re.subn(r'<div class="card-note" id="cardNote">.*?</div>','',body); assert _n==1
a=body.index('<div id="hud">'); b=body.index('<!-- Stage 1')
body=body[:a]+'<div id="hud"><div class="hud-card" id="dots" aria-label="progress"></div><button id="muteBtn" aria-label="mute">🔊</button></div>\n  <div id="hint" style="display:none"></div>\n  <div id="toast"></div>\n\n  '+body[b:]
a=body.index('<!-- Stage 1'); b=body.index('<!-- Stage 2')
body=body[:a]+'''<!-- Stage 1: the red envelope; its own gold seal is the button -->
  <div class="veil" id="sealVeil">
    <div id="sealSky" aria-hidden="true"></div>
    <div id="sealOrbit" aria-hidden="true"><b>✦</b></div>
    <div id="sealBar" aria-hidden="true"><div class="trk"><i></i></div><span>0%</span></div>
    <div id="sealPic"></div><div id="sealPic2"></div>
    <div class="dark-note" id="darkNote">✦ 有一张卡，为你而来 ✦</div>
    <button id="sealHot" aria-label="seal" disabled></button>
    <div class="dark-note" id="sealNote"></div>
    <button id="makeFab" hidden>✎ 制作我的圣诞卡</button>
  </div>

  '''+body[b:]
body+='\n<div id="v5tip"></div>'
# the body ends with the closing </div> of #stage inside lines; ensure stage closed
# --- scripts
def js(path): return open(path,encoding='utf-8').read().replace('</script','<\\/script')
egg=js(ROOT+'/设计稿/纸艺版/彩蛋/egg-module.js')
assert "'彩蛋 ' + S.found.size" in egg
egg=egg.replace("'彩蛋 ' + S.found.size","(window.__eggWord||'彩蛋') + ' ' + S.found.size")
egg=egg.replace(".egg-card .egg-cap{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;color:#4a3424;font:600 12px/1.15 'Ma Shan Zheng','ZCOOL XiaoWei',serif;overflow:hidden}",".egg-card .egg-cap{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;color:#2e1e10;font:600 13.5px/1.3 'LXGW WenKai TC','Klee One','Nunito',sans-serif;overflow:visible;left:50% !important;width:max-content !important;max-width:min(88vw,340px) !important;transform:translateX(-50%);white-space:normal;top:100% !important;margin-top:8px;height:auto !important;min-height:34px;box-sizing:border-box;padding:6px 10px;background:#fbf1d6;border:1.5px dashed #8a6a3a;border-radius:6px;box-shadow:0 3px 8px rgba(10,8,30,.4)}")
assert 'min-height:34px' in egg
eggs=js(AS+'eggs.data.js')
layout=js(AS+'lettercard.layout.js')
MK=lines(2983,3045)
assert 'id="mkPreview">' in MK and '<button class="btn gold" id="mkCopy">' in MK
MKN="'<p class=\"small\" style=\"text-align:center\" id=\"mkNote\">'+T('mkNote')+'</p>'+"
assert MKN in MK
MK=MK.replace(MKN, MKN+"'<p style=\"text-align:center;margin:0 0 4px\"><button type=\"button\" class=\"nfLink\" onclick=\"window.V5&&V5.openNotify()\">'+T('nfLink')+'</button></p>'+")
def mrep(old,new):
    global MK
    assert MK.count(old)==1,(old,MK.count(old)); MK=MK.replace(old,new)
mrep("<button class=\"tpl\" data-k=\"friend\">'+T('tplFriend')+'</button></div>'+","<button class=\"tpl\" data-k=\"friend\">'+T('tplFriend')+'</button></div>'+\n    '<div class=\"tpl-row\" id=\"mkNRow\"><span class=\"n-l\">'+T('mkN')+'</span><button class=\"tpl\" data-n=\"3\">'+T('mkN3')+'</button><button class=\"tpl\" data-n=\"5\">'+T('mkN5')+'</button></div>'+")
mrep("var list=document.getElementById('mkStList'), cur=null;","var list=document.getElementById('mkStList'), cur=null, curN=5;\n  function applyN(){ document.querySelectorAll('#mkNRow .tpl').forEach(function(b){ b.classList.toggle('on', +b.dataset.n===curN); }); var kids=list.children; for(var i=0;i<5;i++){ var vis=i<curN; if(kids[i*2]) kids[i*2].style.display=vis?'':'none'; if(kids[i*2+1]) kids[i*2+1].style.display=vis?'':'none'; } }")
mrep("    cur=c.k||'love';","    cur=c.k||'love'; curN=(c.n===3||(c.st&&c.st.length===3))?3:5;")
mrep("document.getElementById('mkLetter').value=c.letter||''; document.getElementById('mkClosing').value=c.closing||'';","document.getElementById('mkLetter').value=c.letter||''; document.getElementById('mkClosing').value=c.closing||''; applyN();")
mrep("    for(var i=0;i<5;i++) st.push(","    for(var i=0;i<curN;i++) st.push(")
mrep("document.getElementById('mkPreview').addEventListener('click', function(){ location.replace(BASE_URL+'#c='+b64e(read())+'&p=1'); location.reload(); });","function goHash(h){ location.replace(BASE_URL+h); var t=0; (function w(){ if(location.hash===h||++t>30) location.reload(); else setTimeout(w,30); })(); }\n  window.__goHash=goHash;\n  document.getElementById('mkPreview').addEventListener('click', function(){ var h; try{ h='#c='+b64e(read())+'&p=1'; }catch(e){ window.__v5err='preview: '+e; document.getElementById('mkNote').textContent='预览出错：'+e; return; } goHash(h); });")
mrep("var L3=[['zh','中文'],['ja','日本語'],['en','English']];","var L3=[['ja','日本語'],['en','English'],['zh','中文']];")
mrep("location.replace(BASE_URL+'#make&lang='+b.dataset.lg); location.reload();","try{ localStorage.setItem('v5lang', b.dataset.lg); }catch(e){} window.__goHash('#make&lang='+b.dataset.lg);")
mrep("'<label>'+T('mkClosing')+'<input id=\"mkClosing\" maxlength=\"80\"></label>'+","'<label>'+T('mkClosing')+'<input id=\"mkClosing\" maxlength=\"80\"></label>'+\n    '<label>'+T('mkSeal')+'<input id=\"mkSeal\" maxlength=\"4\" placeholder=\"'+T('mkSealPh')+'\"></label>'+")
mrep("document.getElementById('mkClosing').value=c.closing||''; applyN();","document.getElementById('mkClosing').value=c.closing||''; document.getElementById('mkSeal').value=c.sl||''; applyN();")
mrep("closing:document.getElementById('mkClosing').value.trim() };","closing:document.getElementById('mkClosing').value.trim(), sl:(Array.from(document.getElementById('mkSeal').value.trim())[0]||'') };")
mrep("return { lg:LANG, k:cur,","return { lg:LANG, n:curN, k:cur,")
mrep("document.querySelectorAll('.tpl[data-k]').forEach(function(b){ b.addEventListener('click', function(){ fill(cfgFromTemplate(b.dataset.k)); }); });","document.querySelectorAll('.tpl[data-k]').forEach(function(b){ b.addEventListener('click', function(){ var c=cfgFromTemplate(b.dataset.k); if(curN===3){ c.st=window.V5T3(c.k); c.n=3; } fill(c); }); });")
mrep("var kids=list.children;","var sm=document.querySelector('#mkStations summary'); if(sm) sm.textContent=T('mkSt').replace(/5|五つ/, curN+(LANG==='ja'?'つ':'')); var kids=list.children;")
mrep("  function open(){","  document.querySelectorAll('#mkNRow .tpl').forEach(function(b){ b.addEventListener('click', function(){ curN=+b.dataset.n; applyN(); }); });\n  function open(){")
mrep("curN=+b.dataset.n; applyN(); });","var nx=+b.dataset.n; if(nx!==curN){ var def=(curN===3? window.V5T3(cur) : cfgFromTemplate(cur).st), same=true, rows=list.querySelectorAll('.st-row'); for(var i=0;i<def.length;i++){ if(rows[i].querySelector('.d').value!==def[i][0]||rows[i].querySelector('.t').value!==def[i][1]||rows[i].querySelector('.l').value!==def[i][2]) same=false; } curN=nx; if(same){ var nw=(curN===3? window.V5T3(cur) : cfgFromTemplate(cur).st); for(var j=0;j<5;j++){ var a=nw[j]||['','','']; rows[j].querySelector('.d').value=a[0]; rows[j].querySelector('.t').value=a[1]; rows[j].querySelector('.l').value=a[2]; } } } applyN(); });")
mrep("document.getElementById('mkCopy').addEventListener('click', function(){\n    var url=BASE_URL+'#c='","document.getElementById('mkCopy').addEventListener('click', function(){\n    try{ window.__mkHash='#c='+b64e(read()); }catch(e){ return; } if(window.V5&&window.V5.linkModal){ window.V5.linkModal(); return; }\n    var url=BASE_URL+'#c='")
MK=MK.replace('<button class="btn" id="mkPreview">','<button class="btn gold" id="mkPreview">').replace('<button class="btn gold" id="mkCopy">','<button class="btn" id="mkCopy">')
flow=lines(618,836)+'\n'+lines(2236,2370)+'\n'+open('flow-glue.js',encoding='utf-8').read()+'\n'+MK+"\n$('makeVeil').style.setProperty('--bg','url('+((window.V5ASSETS||{}).form||'')+')'); $('makeVeil').classList.add('bg');\n"
flow='(function(){\nvar $=function(id){return document.getElementById(id);};\n'+flow+'\n})();'
AUDX = '''    bang:function(){ if(!ctx) return; var now=ctx.currentTime; if(now-(window.__lb||0)<0.1) return; window.__lb=now; var t=now+0.02; noise(t,0.7,'lowpass',1600,80,0.36,L.sfx,0.8); osc('sine',130,t,0.45,L.sfx,0.4,0.004); noise(t,0.12,'highpass',3000,2000,0.25,L.sfx,0.8); for(var i=0;i<12;i++) noise(t+0.1+Math.random()*0.9,0.025,'highpass',5500,4200,0.1+Math.random()*0.08,L.sfx,1); },
    toggleMute:function(){'''
assert flow.count("    toggleMute:function(){")==1
flow=flow.replace("    toggleMute:function(){",AUDX,1).replace("wg.gain.value=0.05;","wg.gain.value=0.085;")

def rep(old,new):
    global flow
    assert flow.count(old)==1,(old,flow.count(old)); flow=flow.replace(old,new)
rep("  if(h) return h[1];\n  var n=(navigator.languages","  if(h) return h[1];\n  try{ var sv=localStorage.getItem('v5lang'); if(/^(zh|ja|en)$/.test(sv)) return sv; }catch(e){}\n  var n=(navigator.languages")
rep("document.documentElement.lang = {zh:'zh-CN', ja:'ja', en:'en'}[LANG];","document.documentElement.lang = {zh:'zh-CN', ja:'ja', en:'en'}[LANG];")
rep("return /^ja/i.test(n)? 'ja' : (/^zh/i.test(n)? 'zh' : 'en');","return 'ja';")
rep("function b64e(o){ return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,''); }",
"""function b64e1(o){ var f=[o.lg||'',o.k||'',o.n||'',o.to||'',o.from||'',o.closing||'',o.letter||'',o.sl||'',String(o.ts||'')], st=o.st||[]; for(var i=0;i<st.length;i++){ f.push(st[i][0]||'',st[i][1]||'',st[i][2]||''); }
  var str=f.map(function(x){ return String(x).replace(/\\u0001/g,''); }).join('\\u0001'), by=[]; for(var j=0;j<str.length;j++){ var c=str.charCodeAt(j); by.push(String.fromCharCode(c&255,c>>8)); }
  return btoa(by.join('')).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,''); }
function unpackD1(t){ t=t.replace(/-/g,'+').replace(/_/g,'/'); while(t.length%4) t+='='; var b=atob(t), s='', i; for(i=0;i+1<b.length;i+=2) s+=String.fromCharCode(b.charCodeAt(i)|(b.charCodeAt(i+1)<<8)); var p=s.split('\\u0001'), st=[]; var rr=(p.length-7)%3, nw=rr!==0, i0=rr===2?9:(rr===1?8:7); for(i=i0;i+2<p.length;i+=3) st.push([p[i],p[i+1],p[i+2]]); var o={ lg:p[0], k:p[1], to:p[3], from:p[4], closing:p[5], letter:p[6], st:st }; if(nw&&p[7]) o.sl=p[7]; if(rr===2&&p[8]) o.ts=parseInt(p[8],36); if(+p[2]) o.n=+p[2]; return o; }
function bpEnc(str){ var out=[], acc=0, nb=0; function put(v,n){ for(var i=n-1;i>=0;i--){ acc=(acc<<1)|((v>>i)&1); if(++nb===8){ out.push(acc); acc=0; nb=0; } } }
  for(var i=0;i<str.length;i++){ var c=str.charCodeAt(i); if(c<128){ put(0,1); put(c,7); } else if(c>=0x3000&&c<=0x30FF){ put(2,2); put(c&255,8); } else { put(3,2); put(c,16); } }
  if(nb) put(0,8-nb); var s=''; for(i=0;i<out.length;i++) s+=String.fromCharCode(out[i]); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function bpDec(t){ t=t.replace(/-/g,'+').replace(/_/g,'/'); while(t.length%4) t+='='; var b=atob(t), pos=0, tot=b.length*8, s='';
  function get(n){ var v=0; for(var i=0;i<n;i++){ v=(v<<1)|((b.charCodeAt(pos>>3)>>(7-(pos&7)))&1); pos++; } return v; }
  while(tot-pos>=8){ if(!get(1)){ s+=String.fromCharCode(get(7)); } else if(!get(1)){ s+=String.fromCharCode(0x3000+get(8)); } else { s+=String.fromCharCode(get(16)); } } return s; }
function b64e(o){ o.ts=Math.floor(Date.now()/3600000).toString(36); var f=[o.lg||'',o.k||'',o.n||'',o.to||'',o.from||'',o.closing||'',o.letter||'',o.sl||'',String(o.ts||'')], st=o.st||[], i; for(i=0;i<st.length;i++){ f.push(st[i][0]||'',st[i][1]||'',st[i][2]||''); }
  var str=f.map(function(x){ return String(x).split(String.fromCharCode(1)).join(''); }).join(String.fromCharCode(1)), a=b64e1(o), p=bpEnc(str); return p.length+1<a.length ? '~'+p : a; }
function fieldsToCfg(s){ var p=s.split(String.fromCharCode(1)), st=[], i, rr=(p.length-7)%3; for(i=(rr===2?9:8);i+2<p.length;i+=3) st.push([p[i],p[i+1],p[i+2]]); var o={ lg:p[0], k:p[1], to:p[3], from:p[4], closing:p[5], letter:p[6], st:st }; if(p[7]) o.sl=p[7]; if(rr===2&&p[8]) o.ts=parseInt(p[8],36); if(+p[2]) o.n=+p[2]; return o; }
function unpackD(t){ return t.charAt(0)==='~' ? fieldsToCfg(bpDec(t.slice(1))) : unpackD1(t); }""")
rep("if(cm0) RAWCFG=b64d(cm0[1]);","var cmD=location.hash.match(/[#&]d=([A-Za-z0-9_~-]+)/); if(cmD) RAWCFG=unpackD(cmD[1]); else if(cm0) RAWCFG=b64d(cm0[1]);")
flow=flow.replace("'#c='+b64e(","'#d='+b64e(")
SHORT_API=open('short-api.txt',encoding='utf-8').read().strip() if __import__('os').path.exists('short-api.txt') else ''   # Cloudflare Worker URL (empty: long links only, nothing is ever uploaded)
flow=flow.replace("'@@SHORT_API@@'",json.dumps(SHORT_API))
assert flow.count('window.__SHORT_API = window.__SHORT_API')==1
import time as _t, calendar as _c
_cut=int(_t.time()//3600); _exp=_c.timegm((2027,1,6,15,0,0))//3600   # 2027-01-07 00:00 JST
_lg=lambda p: __import__('json').dumps(open(p,encoding='utf-8').read().strip())
flow=flow.replace('window.__SHORT_API = window.__SHORT_API',"window.__BUILD='b42-logo3'; window.__V5_CUT=%d; window.__V5_EXP=%d; window.__LOGO_LINE=%s; window.__LOGO_FLAT=%s; window.__SHORT_API = window.__SHORT_API"%(_cut,_exp,_lg('logo-full-line.svg'),_lg('logo-full-flat.svg')))
if SHORT_API:
    flow=flow.replace("カードの内容は共有リンクの中にだけ存在し、サーバーにはアップロードされません。当方は内容を保存しません。","カードの内容は、あなたのブラウザで暗号化されてから保存されます。サーバーには読めない暗号文だけが1月7日0時まで保管され、その後自動で削除されます。復号の鍵はリンクの # より後ろにだけあり、サーバーには送られません。リンク全体を知っている人は内容を見られます。短いリンクが使えないときは、内容を長いリンクの中に入れます。")
    flow=flow.replace("贺卡的内容只存在分享链接里，不会上传到服务器，我们也不保存你的内容。","贺卡内容在你的浏览器里加密后才生成短链接：服务器只保存无法读取的密文，到 1 月 7 日 0 点前保留，之后自动删除；解密密钥只在链接里（# 之后），不会发给服务器；拿到完整链接的人可以看到内容。短链接不可用时，内容会直接放在长链接里。")
    flow=flow.replace("Your card lives only inside the share link. It is never uploaded to a server and we do not keep it.","Your card is encrypted in your browser before a short link is made. The server keeps only unreadable ciphertext until Jan 7, 12:00 AM (JST), then deletes it. The key lives only in the link, after the #, and is never sent to the server. Anyone with the full link can read the card. If the short link is unavailable, the content goes inside a long link instead.")
    assert 'never sent to the server' in flow and '暗号化されてから' in flow and '加密后才生成' in flow
assert flow.count("var url=BASE_URL+'#d='+b64e(read())")==1
flow=flow.replace("var url=BASE_URL+'#d='+b64e(read())","var url=(window.__LURL?window.__LURL(LANG)+(/^https?:$/.test(location.protocol)?'?v=2':''):BASE_URL)+'#d='+b64e(read())")
assert flow.count("  if(h) return h[1];\n  try{ var sv")==1
flow=flow.replace("  if(h) return h[1];\n  try{ var sv","  if(h) return h[1];\n  var pm=location.pathname.match(/\\/(zh|ja|en)\\/?$/); if(pm) return pm[1];\n  try{ var sv")
rep("m.title=cut(a[1],24)||base.st[i][1];","m.title=cut(a[1],24)||(Array.isArray(CFG.st)&&CFG.st[i]?'':base.st[i][1]);")
rep("LETTER.body=body.length? body : base.letter.split('\\n');","LETTER.body=body.length? body : (IS_GIFT? ['\\u00a0'] : base.letter.split('\\n'));")
rep("setT('endLine', LETTER.closing || T('endLine'));","setT('endLine', LETTER.closing || (IS_GIFT? '' : T('endLine')));")
rep("    crack:function(k){","    egg:function(n){ if(!ctx) return; var t=ctx.currentTime, sc=[84,88,91,96,79,86,93,98], m=sc[n%8]; bell(hz(m), t, 1.3, L.sfx, 0.12); bell(hz(m+7), t+0.11, 1.1, L.sfx, 0.09); bell(hz(m+12), t+0.22, 0.9, L.sfx, 0.06); },\n    crack:function(k){")
rep("  function open(){ fill(CFG); mv.classList.remove('hidden'); }","  function open(){ if(window.__gc) window.__gc('create-start'); fill(CFG); mv.classList.remove('hidden'); }")
rep("visibility:function(hidden){ if(!ctx) return; if(hidden){ if(ctx.suspend) ctx.suspend(); } else { if(ctx.resume) ctx.resume(); } }",
    "visibility:function(hidden){ if(!ctx) return; if(hidden){ try{ if(ctx.suspend) ctx.suspend(); }catch(e){} } else { this.recover(); } },\n    recover:function(){ try{ if(!ctx||document.hidden) return; if(ctx.state!=='running'&&ctx.resume){ var rp=ctx.resume(); if(rp&&rp.catch) rp.catch(function(){}); } }catch(e){} }")
rep("var a=document.getElementById('shopLink'); a.href=SHOP_URL || BASE_URL;\n  if(!SHOP_URL) a.removeAttribute('target');","var a=document.getElementById('shopLink'); a.href=SHOP_URL || ((window.__LURL?window.__LURL(LANG):BASE_URL)+'#make&lang='+LANG); a.target='_blank'; a.rel='noopener';")
rep("start:function(){ if(!ensure()) return; if(ctx.resume) ctx.resume(); if(!sched) startSong(); },",
    "start:function(){ try{ if(!ensure()) return; if(ctx.state!=='running' && ctx.resume){ var rp=ctx.resume(); if(rp&&rp.catch) rp.catch(function(e){ window.__audErr='resume: '+e; }); } if(!sched) startSong(); }catch(e){ window.__audErr='start: '+(e&&e.message||e); } },\n    diag:function(){ return ctx? ctx.state+' sched='+(!!sched)+' step='+step+' t='+ctx.currentTime.toFixed(1)+' master='+master.gain.value.toFixed(2)+' muted='+muted+' stage='+stage+(window.__audErr?' ERR '+window.__audErr:'') : 'no ctx yet (tap the page)'; },\n    beep:function(){ try{ if(!ensure()) return; if(ctx.resume) ctx.resume(); var t=ctx.currentTime; osc('triangle',880,t,0.18,master,0.3,0.005); osc('triangle',1320,t+0.12,0.22,master,0.25,0.005); }catch(e){ window.__audErr='beep: '+e; } },")
rep("    beep:function(){","    rawBeep:function(){ try{ if(!ensure()) return; if(ctx.resume) ctx.resume(); var o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine'; o.frequency.value=440; var t=ctx.currentTime; g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.2,t+0.02); g.gain.setValueAtTime(0.2,t+0.26); g.gain.linearRampToValueAtTime(0.0001,t+0.32); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+0.35); }catch(e){ window.__audErr='raw: '+e; } },\n    nodes:function(){ if(!ctx) return 'no ctx'; var r=[]; ['box','pad','bass','bells','choir','sfx','amb'].forEach(function(k){ r.push(k+'='+L[k].gain.value.toFixed(2)); }); return r.join(' ')+' comp='+Math.round(typeof comp.reduction==='number'?comp.reduction:comp.reduction.value); },\n    beep:function(){")
rep("sched=setInterval(tick, 60);","sched=setInterval(function(){ try{ tick(); }catch(e){ window.__audErr='tick: '+(e&&e.message||e); } }, 60);")
rep("bell(hz(ev.m+12), t, 1.8, L.box, 0.22);","bell(hz(ev.m+12), t, 1.8, L.box, 0.36);")
rep("function startSong(){ songStart=ctx.currentTime+0.15; step=0; nextT=songStart; tick();","function startSong(){ songStart=ctx.currentTime+0.15; step=0; nextT=songStart; try{ tick(); }catch(e){ window.__audErr='tick0: '+(e&&e.message||e); }")
flow=flow.replace('</script','<\\/script')
TINY=open('tiny.b64').read()
html=head+'\n<style>html,body{background:#1a0a10}#sealPic{background-image:url(data:image/webp;base64,'+TINY+')!important;background-size:cover;background-position:center}</style>\n<style>\n'+css+'\n</style>\n</head>\n'+body+'''
<script>window.V5ASSETS='''+json.dumps(A)+''';</script>
<script>'''+layout+'''</script>
<script>'''+egg+'''</script>
<script>'''+eggs+'''</script>
<script>
'''+flow+'''
</script>
<script type="text/plain" id="v5bundle">
'''+open('bundle.js',encoding='utf-8').read().replace('</script','<\\/script')+'''
</script>
<script>
(function(){function go(){var s=document.createElement('script');s.textContent=document.getElementById('v5bundle').textContent;document.body.appendChild(s);}
var done=false;function once(){if(done)return;done=true;if(window.V5&&V5.prog)V5.prog(.25);requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(go,30);});});}
function tryGo(){var mv=document.getElementById('makeVeil'); if(mv&&!mv.classList.contains('hidden')){setTimeout(tryGo,300);return;} once();}
requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(tryGo,120);});});
})();
</script>
</body>
</html>
'''
assert 'Klee+One:wght@600' in html
html=html.replace('Klee+One:wght@600','Klee+One:wght@400;600&family=LXGW+WenKai+TC:wght@400;700&family=Nunito:wght@500;700&family=Lora:wght@400;500;600;700&family=Playfair+Display:wght@600;700')
for _a,_b in [("mkH:'光るクリスマスカードをつくろう'","mkH:'言葉を、小さな町に届けよう'"),("mkH:'做一张会发光的圣诞卡'","mkH:'把想说的话，送到小小的小镇'"),("<h1>做一张会发光的圣诞卡</h1>","<h1>把想说的话，送到小小的小镇</h1>"),("mkH:'Make a card that glows'","mkH:'Send your words to a tiny town'"),('免费版：文字定制 · 照片定制版即将上线','文字定制 · 新主题计划中'),('無料版：文字のカスタマイズ · 写真入りプランは近日公開','文字のカスタマイズ · 新テーマは計画中')]:
    html=html.replace(_a,_b)
import re as _re
html=_re.sub(r"Free: personalised text · Photo edition[^']*","Personalised text · New themes are planned",html)
_hm='<link rel="icon" href="data:," />'
assert html.count(_hm)==1
html=html.replace(_hm,_hm+'<script>'+open('short-head.js',encoding='utf-8').read().replace('@@SHORT_API@@',json.dumps(SHORT_API))+'</script>')
for _o,_n in [("shareText:'有一张圣诞卡，为你而来 ✦'","shareText:'献给特别的你，我用心做了这个 ✦'"),("shareText:'あなたに、一枚のカードが届きました ✦'","shareText:'特別なあなたへ、心を込めて作りました ✦'"),("shareText:'A card has arrived for you ✦'","shareText:'Made with all my heart, for someone special ✦'")]:
    assert html.count(_o)==1,_o; html=html.replace(_o,_n)
open(ROOT+'/赛博浪漫-圣诞通用版-v5.html','w',encoding='utf-8').write(html)
# ---- release build: recompressed images + minified JS -> 赛博浪漫-圣诞通用版-v5.min.html (the full-size file above stays readable for debugging)
import subprocess, base64 as _b64, io as _io
def _release(h):
    from PIL import Image
    ESB='/opt/cowork-node-tools/node_modules/.bin/esbuild'
    def img(m):
        raw=_b64.b64decode(m.group(1))
        try:
            im=Image.open(_io.BytesIO(raw))
            if im.size[0]>=800: return m.group(0)           # the fine paper texture keeps its grain
            o=_io.BytesIO(); im.save(o,'WEBP',quality=82,method=6); n=o.getvalue()
            if len(n)<len(raw)*0.92: return 'data:image/webp;base64,'+_b64.b64encode(n).decode()
        except Exception as e: print('img skip',e)
        return m.group(0)
    h=re.sub(r'data:image/webp;base64,([A-Za-z0-9+/=]+)',img,h)
    def js(m):
        attrs,body=m.group(1),m.group(2)
        if not body.strip(): return m.group(0)
        p=subprocess.run([ESB,'--minify','--target=es2019','--charset=utf8','--loader=js'],input=body.encode('utf-8'),capture_output=True)
        if p.returncode!=0: print('minify skipped:',p.stderr.decode()[:200]); return m.group(0)
        out=p.stdout.decode('utf-8').replace('</script','<\\/script')
        return '<script'+attrs+'>'+out+'</script>'
    return re.sub(r'<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>',js,h,flags=re.S)
import re
if os.environ.get('MIN','1')=='1':
    _m=_release(html); open(ROOT+'/赛博浪漫-圣诞通用版-v5.min.html','w',encoding='utf-8').write(_m); print('release',len(_m)//1024,'KB (full',len(html)//1024,'KB)')

print(len(html)//1024,'KB')
