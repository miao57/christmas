(function(){ try{
  var m=location.pathname.match(/^(.*\/)(zh|ja|en)\/c\/([A-Za-z0-9]{10})\/?$/); if(!m) return;
  var kk=location.hash.match(/^#k=([A-Za-z0-9_-]{22})$/), API=window.__SHORT_API||@@SHORT_API@@;
  var S=window.__SHORT={lang:m[2],id:m[3],failed:false}, de=document.documentElement;
  history.replaceState(null,'',m[1]+m[2]+'/');   // clean address: the page below this point sees a normal /ja/ page, the key leaves the address bar
  de.className+=' v5short'; de.setAttribute('data-st',{ja:'封を開けています…',zh:'正在拆开这封信…',en:'Opening your letter…'}[m[2]]);
  var st=document.createElement('style'); st.textContent='html.v5short{background:#1d2340}html.v5short body{visibility:hidden}html.v5short::after{content:attr(data-st);position:fixed;left:0;right:0;top:45%;text-align:center;color:#f2dca8;font:600 18px/1.6 serif}'; document.head.appendChild(st);
  function fail(){ if(S.failed) return; S.failed=true; de.className=de.className.replace(' v5short',''); try{ window.dispatchEvent(new Event('v5short-fail')); }catch(e){} }
  function bytes(t){ t=t.replace(/-/g,'+').replace(/_/g,'/'); while(t.length%4) t+='='; var s=atob(t),a=new Uint8Array(s.length); for(var i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a; }
  function dec(t){ var all=bytes(t.trim()); return crypto.subtle.importKey('raw',bytes(kk[1]),'AES-GCM',false,['decrypt']).then(function(k){ return crypto.subtle.decrypt({name:'AES-GCM',iv:all.slice(0,12)},k,all.slice(12)); }).then(function(pt){
    var d=new TextDecoder().decode(pt); if(!/^[A-Za-z0-9_~-]+$/.test(d)) throw 0;
    history.replaceState(null,'',m[1]+m[2]+'/#d='+d); location.reload(); }); }
  if(!kk||!API||!window.crypto||!crypto.subtle||!window.fetch) return fail();
  var tries=0; function again(){ if(++tries<3) setTimeout(go,1500); else fail(); }   // KV can take a moment to show a brand-new link
  function go(){ fetch(API.replace(/\/$/,'')+'/get?id='+m[3]).then(function(r){ if(r.status===404){ again(); return; } if(!r.ok) throw 0; return r.text().then(dec); }).catch(again); }
  go();
}catch(e){} })();
