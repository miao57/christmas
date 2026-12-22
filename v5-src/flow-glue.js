window.__SHORT_API = window.__SHORT_API || '@@SHORT_API@@';
/* anonymous visit counting (GoatCounter): page path only, never the # card data; ONLY on the production hosts (off on file://, localhost, test.* and preview addresses). ?from=x -> one event from-x */
(function(){ var h=location.hostname; if(!/^https?:$/.test(location.protocol) || !/^(cyberromance\.pages\.dev|cyber-romance\.netlify\.app)$/.test(h)){ window.__gc=function(){}; return; }
  try{if(/[?&]dev=1/.test(location.search))localStorage.setItem("cr_dev","1");if(/[?&]dev=0/.test(location.search))localStorage.removeItem("cr_dev");var fm0=/[?&]from=([^&#]*)/.exec(location.search);if(fm0){var fv0=decodeURIComponent(fm0[1]).toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,20);if(fv0)sessionStorage.setItem("cr_from",fv0)}if(localStorage.getItem("cr_dev")==="1"){window.__gc=function(){};return}}catch(e){}
  window.goatcounter={ no_onload:true }; var s=document.createElement('script'); s.async=true; s.src='https://gc.zgo.at/count.js'; s.setAttribute('data-goatcounter','https://cyberromance.goatcounter.com/count');
  s.onload=function(){ try{ window.goatcounter.count({ path: location.pathname.replace(/\/c\/[A-Za-z0-9]+\/?$/,"/c") }); }catch(e){} try{ var fm=/[?&]from=([^&#]*)/.exec(location.search); var fv=fm?decodeURIComponent(fm[1]).toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,20):''; if(fv) window.goatcounter.count({ path:'from-'+fv, title:'from-'+fv, event:true }); }catch(e){} }; document.head.appendChild(s);
  window.__gc=function(c){try{var g=window.goatcounter;if(g&&g.count){g.count({path:c,title:c,event:true});var f=sessionStorage.getItem('cr_from');if(f&&/^(enter-click|create-start|create-link|share-click|recv-open|walk-finish)$/.test(c))g.count({path:'f-'+f+'/'+c,title:'f-'+f+'/'+c,event:true})}}catch(e){}}; })();
/* logo: pale-gold one-stroke version on the seal screen (very small) and the end sheet; colour version + copyright in the about panel */
(function(){ var LL=window.__LOGO_LINE; if(!LL) return;
  var sv=document.getElementById('sealVeil'); if(sv){ var d=document.createElement('div'); d.id='sealLogo'; d.setAttribute('aria-hidden','true'); d.innerHTML=LL; sv.appendChild(d); }
  var sh=document.querySelector('#endVeil .sheet'); if(sh){ var e=document.createElement('div'); e.id='endLogo'; e.setAttribute('aria-hidden','true'); e.innerHTML=LL; sh.appendChild(e); } })();
/* ---- constants (edit here) ---- */
var FEEDBACK_FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSfQGG93fw0lvc-2KSibttAblKhWj_kwG3ggJpYQWAxi_zza3A/formResponse';   /* paste the Google Form 'prefilled link' base URL here; empty = fall back to mailto */
var FEEDBACK_ENTRY={cat:'entry.78194230',text:'entry.1650719785',contact:'entry.958262317',info:'entry.1604247235'};  /* the form's long-answer field id, e.g. entry.123456 */
var CONTACT_EMAIL='cyber.romance66@gmail.com', VERSION_TAG='v6 · 2026-12-13', MAKER_NAME='Cyber Romance';
/* tokusho (特定商取引法) notice: add here when the paid edition starts */
var ERRS=[]; function pushErr(m){ ERRS.push(String(m).slice(0,180)); if(ERRS.length>5) ERRS.shift(); }
addEventListener('error', function(e){ pushErr((e.message||'error')+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno); });
addEventListener('unhandledrejection', function(e){ pushErr('promise: '+((e.reason&&e.reason.message)||e.reason)); });

/* ===================== v5 glue: the same paper-world flow as v4, minus the old 3D ===================== */
(function(){
var O={
 zh:{ hint:(window.matchMedia&&matchMedia('(pointer:coarse)').matches)?'推动右下角的圆点前进<br>拖动屏幕转视角 · 双指拉远':'按住屏幕，朝想去的方向走<br>横向拖动转视角 · 双指 / 滚轮拉远', cardNote:'卡上的小镇是真的——走进去，找路边的信', sp2:'路上有五封信，<br>每一封，都藏着我想对你说的话。', tCard:'', tWalk:'', tStay:'随便逛逛吧 · 拖动转视角 · 双指或滚轮拉远看天色',
   tFar:'再走近一点，再点', linkBusy:'正在生成短链接…', famEdit:'✎ 回到编辑', tBack:'往回走，点开第一个信封 ✉', tOrder:'请按顺序，先打开前面的信封', tNext:'去找下一封信 ✉', tGiftGo:'去大树下，打开礼物 🎁', hold:'点一下火漆，打开卡片', holding:'……', mkSeal:'印章字（可留空）', mkSealPh:'一个字或 emoji；留空用心形', loadFail:'加载似乎遇到问题，点这里重试', mkN:'信封数量', mkN3:'3 封', mkN5:'5 封', shNative:'分享…', shIg:'Instagram：复制链接后，粘贴到私信，或做成快拍的「链接」贴纸。', nfLink:'想要更多？新主题和新功能上线时，第一时间通知我 →', nfTitle:'想要更多？第一时间通知我', nfSub:'计划中：更多主题（例如日式新年、生日、纪念日…）、可放照片和更多页面，先到先得。', mkNote:'文字定制 · 新主题计划中', wlH:'想要更多？新主题和新功能上线时，第一时间通知你', nfPh:'邮箱或社交账号，只用于通知……', nfNote:'内容只在你点「发出去」时才会发送。', fbCatPhoto:'照片版等候名单', shLead:'满意的话，把它送给 TA ♥', shLine:'LINE', shX:'X', famPrev:'‹ 返回修改', fbTag:'反馈', fbTitle:'想对我们说一句', fbPh:'哪里卡、哪里不好看、想要什么功能……', fbSend:'发出去', fbNote:'内容只在你点「发出去」时才会发送。会附上版本号、浏览器型号和最近的错误提示，方便我们排查。', panelClose:'合上', abTag:'关于·隐私', abTitle:'关于这张卡', abMaker:'出品人', abContact:'联系', abPrivH:'隐私', abPriv:'贺卡的内容只存在分享链接里，不会上传到服务器，我们也不保存你的内容。反馈只在你主动提交时才会发送。 只统计匿名访问次数，不记录卡片内容。', fam:'✎ 我也要做', tGift:'点开这份礼物', sealing:'正在为你封好这封信…', loading:'纸页正在展开…', tOpen:'点开这封信', tNeedAll:'五封信都读完，礼物才会醒来', tAll:'✨ 五盏灯，都亮了 · 去大树下，拆开礼物' },
 ja:{ hint:(window.matchMedia&&matchMedia('(pointer:coarse)').matches)?'右下のスティックで前へ<br>ドラッグで視点 · ピンチで遠景':'画面を押して、行きたい方へ歩く<br>横にドラッグで視点 · ピンチ / ホイールで遠景', cardNote:'カードの中の街は本物——入って、道ばたの手紙を探して', sp2:'道ばたに五通の手紙。<br>どれも、あなたに伝えたい言葉です。', tCard:'', tWalk:'', tStay:'ご自由にどうぞ · ドラッグで視点 · ピンチで遠景',
   tFar:'もう少し近づいてからタップ', linkBusy:'短いリンクをつくっています…', famEdit:'✎ 編集に戻る', tBack:'引き返して、最初の封筒をひらいてね ✉', tOrder:'順番に、前の封筒からひらいてね', tNext:'次の封筒をさがそう ✉', tGiftGo:'大きな木の下で、プレゼントを開こう 🎁', hold:'封蝋をタップして、ひらいてね', holding:'……', mkSeal:'印の文字（空欄可）', mkSealPh:'1文字か絵文字。空欄ならハート', loadFail:'読み込みに問題があるようです。ここをタップして再試行', mkN:'手紙の数', mkN3:'3通', mkN5:'5通', shNative:'共有…', shIg:'Instagram：リンクをコピーして、DMやストーリーズのリンクスタンプに貼り付けてください。', nfLink:'もっと素敵に？新テーマ・新機能の公開をいち早くお知らせ →', nfTitle:'もっと素敵に？いち早くお知らせ', nfSub:'計画中：新テーマ（例：和風のお正月、誕生日、記念日…）、写真や追加ページ。先着順です。', mkNote:'文字のカスタマイズ · 新テーマは計画中', wlH:'もっと素敵に？新テーマ・新機能の公開をお知らせします', nfPh:'メールまたはSNSアカウント（お知らせにのみ使用）', nfNote:'内容は「送る」を押したときだけ送信されます。', fbCatPhoto:'写真版ウェイティングリスト', shLead:'気に入ったら、大切な人に贈ろう ♥', shLine:'LINE', shX:'X', famPrev:'‹ 編集にもどる', fbTag:'ご意見', fbTitle:'ひとこと聞かせてください', fbPh:'つまずいたところ、見づらいところ、ほしい機能……', fbSend:'送る', fbNote:'内容は「送る」を押したときだけ送信されます。バージョン、ブラウザ情報、直近のエラーが添付されます。', panelClose:'閉じる', abTag:'概要·プライバシー', abTitle:'このカードについて', abMaker:'制作', abContact:'連絡先', abPrivH:'プライバシー', abPriv:'カードの内容は共有リンクの中にだけ存在し、サーバーにはアップロードされません。当方は内容を保存しません。ご意見は、ご自身で送信したときだけ送られます。 匿名のアクセス数だけを集計し、カードの内容は記録しません。', fam:'✎ 私も作る', tGift:'プレゼントを開く', sealing:'お手紙を封じています…', loading:'ページを広げています…', tOpen:'この手紙を開く', tNeedAll:'五通とも読むと、プレゼントが目覚めます', tAll:'✨ 五つの灯りがともりました · 大きな木の下へ' },
 en:{ hint:(window.matchMedia&&matchMedia('(pointer:coarse)').matches)?'Push the stick (bottom right) to walk<br>drag to look · pinch to zoom out':'Press where you want to go<br>drag sideways to look · pinch / wheel to zoom out', cardNote:'The little town on the card is real — step in and find the letters by the lane', sp2:'Five letters wait beside the lane,<br>each holding something I want to tell you.', tCard:'', tWalk:'', tStay:'Wander freely · drag to look · pinch to see the sky',
   tFar:'Come a little closer, then tap', linkBusy:'Making a short link…', famEdit:'✎ Back to edit', tBack:'Walk back and open the first envelope ✉', tOrder:'One at a time — open the earlier envelope first', tNext:'Find the next envelope ✉', tGiftGo:'Open the gift under the big tree 🎁', hold:'Tap the wax seal to open', holding:'…', mkSeal:'Seal mark (optional)', mkSealPh:'One character or emoji; blank = heart', loadFail:'Loading seems stuck — tap here to retry', mkN:'Letters', mkN3:'3 letters', mkN5:'5 letters', shNative:'Share…', shIg:'Instagram: copy the link, then paste it into a DM or a Story link sticker.', nfLink:'Want more? Get notified first when new themes and features launch →', nfTitle:'Want more? Be the first to know', nfSub:'Planned: more themes (e.g. Japanese New Year, birthdays, anniversaries…), photos and extra pages. First come, first served.', mkNote:'Personalised text · New themes are planned', wlH:'Want more? Get notified when new themes and features launch', nfPh:'Email or social handle — used only to notify you', nfNote:'Nothing is sent until you press Send.', fbCatPhoto:'Photo edition waitlist', shLead:'Happy with it? Send it to them ♥', shLine:'LINE', shX:'X', famPrev:'‹ Back to editing', fbTag:'Feedback', fbTitle:'Tell us one thing', fbPh:'What got stuck, what looks off, what you would love…', fbSend:'Send', fbNote:'Nothing is sent until you press Send. We attach the version, your browser and recent errors so we can find the problem.', panelClose:'Close', abTag:'About · Privacy', abTitle:'About this card', abMaker:'Made by', abContact:'Contact', abPrivH:'Privacy', abPriv:'Your card lives only inside the share link. It is never uploaded to a server and we do not keep it. Feedback is sent only when you choose to send it. We only count anonymous visits and never record card content.', fam:'✎ Make my own', tGift:'Tap to open the gift', sealing:'Sealing your letter…', loading:'Unfolding the pages…', tOpen:'Tap to open', tNeedAll:'Read all five letters first', tAll:'✨ All five lights glow · go to the tree and open the gift' }
};
for(var lg in O) for(var k in O[lg]) I18N[lg][k]=O[lg][k];
TH('hint','hint');
function $(id){ return document.getElementById(id); }
var A=window.V5ASSETS||{};

/* ---- the 3-letter default stories (a full arc, not a cut-down five): meet / together / from now on ---- */
var TPL3={
 zh:{ love:[['那一天','遇见你','人海里那么多人，偏偏是你，走进了我的冬天。'],['后来','牵起我的手','和你在一起的日子，连最冷的冬夜都变得温暖——你的手一牵，我就不想放开了。'],['往后','每一个圣诞','谢谢你一直都在。往后的每一个圣诞，我都想和你一起过。']],
      family:[['小时候','家里的灯','不管多晚回家，家里总有一盏灯为我亮着。'],['长大以后','你们的唠叨','以前嫌你们唠叨，现在才懂那是最长情的牵挂；陪你们的时间太少，我一直记着。'],['往后','平平安安','谢谢你们把最好的都给了我。愿你们身体健康，我会常回家看看。']],
      friend:[['那年','认识你','第一次见面就觉得，这个人一定会成为很好的朋友。'],['后来','你一直都在','一起疯过的夜，也有我最难的时候——你陪我说了一整夜的话。'],['明年','还要一起','谢谢你一直都在。新的一年，继续做彼此最好的朋友吧！']] },
 ja:{ love:[['あの日','出会えた日','たくさんの人の中で、あなたに出会えたこと。それが私の奇跡です。'],['それから','つないだ手','あなたといる毎日は、寒い冬の夜でも温かい。つないだ手を、もう離したくない。'],['これから','毎年のクリスマス','いつもそばにいてくれてありがとう。これから先のクリスマスも、ずっとあなたと過ごしたい。']],
      family:[['子どもの頃','家の灯り','どんなに遅く帰っても、家にはいつも灯りがついていました。'],['大人になって','いつもの心配','うるさいと思っていた言葉が、今はいちばんの愛情だとわかります。なかなか会えなくてごめんね。'],['これから','元気でいてね','たくさんの愛情をありがとう。どうか体に気をつけて、もっと会いに帰るからね。']],
      friend:[['あの頃','出会い','初めて会った日から、きっと仲良くなれると思ってた。'],['それから','そばにいてくれた','夜ふかしも寄り道も大切な思い出。いちばん落ち込んでいた夜も、ずっと話を聞いてくれたね。'],['来年も','よろしくね','いつもありがとう。来年も、たくさん笑って、たくさん遊ぼうね！']] },
 en:{ love:[['That day','When I met you','Out of everyone in the world, you walked into my winter.'],['Later','You held my hand','Even the coldest night felt warm with you — and I never wanted to let go.'],['From now on','Every Christmas','Thank you for always being here. I want every Christmas to come with you.']],
      family:[['Growing up','The porch light','No matter how late I came home, there was always a light on for me.'],['All grown up','Your worrying','I used to call it nagging. Now I know it was love — and I\'m sorry I haven\'t visited enough.'],['From now on','Stay well','Thank you for giving me the very best. Please take care — I\'ll come home more often.']],
      friend:[['Back then','Meeting you','From day one, I knew we\'d be good friends.'],['Since then','You were there','All the late nights and street food — and on my worst night, you stayed on the phone till morning.'],['Next year','More adventures','Thank you for always being there. Here\'s to another year of being each other\'s favorite people!']] }
};
window.V5T3=function(k){ var t=(TPL3[LANG]||TPL3.en); return (t[k]||t.love).map(function(a){ return a.slice(); }); };
var NSTN=(CFG&&+CFG.n===3)?3:5; (function(){ var m=location.search.match(/[?&]n=(3|5)/); if(m) NSTN=+m[1]; })();
(function(){ var own3=Array.isArray(CFG.st)&&CFG.st.length===3, idx= NSTN===3 ? (own3? [0,1,2] : [0,2,4]) : [0,1,2,3,4], pic= NSTN===3 ? [0,2,4] : [0,1,2,3,4], all=MILESTONES.slice(); MILESTONES.length=0;
  idx.forEach(function(i,j){ var m=all[i]; m._pi=pic[j]; m.cap=T('cap',{n:j+1}); MILESTONES.push(m); });
  if(NSTN===3){ for(var lg in I18N) for(var k in I18N[lg]){ var v=I18N[lg][k]; if(typeof v==='string') I18N[lg][k]=v.replace(/五(?=[盏封站])/g,'三').replace(/五つ/g,'三つ').replace(/五通/g,'三通').replace(/\bfive\b/g,'three').replace(/\bFive\b/g,'Three'); }
    TH('endP','endP'); TH('sp2','sp2'); } })();
var V5=window.V5={ audio:AudioSys, T:T, MILESTONES:MILESTONES, LETTER:LETTER, N:NSTN };
/* ---- toast + progress dots ---- */
var toastEl=$('toast'), toastTimer=null;
V5.toast=function(msg, ms){ if(!msg) return; toastEl.textContent=msg; toastEl.classList.add('show'); if(toastTimer) clearTimeout(toastTimer); if(ms) toastTimer=setTimeout(function(){ toastEl.classList.remove('show'); }, ms); };
var dotsEl=$('dots'); MILESTONES.forEach(function(){ var d=document.createElement('div'); d.className='dot'; dotsEl.appendChild(d); });
var fd=document.createElement('div'); fd.className='dot final'; dotsEl.appendChild(fd);
V5.setProgress=function(n){ var ds=dotsEl.children; for(var i=0;i<NSTN;i++) ds[i].classList.toggle('done', i<n); ds[NSTN].classList.toggle('done', false);
  AudioSys.setStage(n>=5? 3 : (n>=2? 2 : 1)); };
V5.showTip=function(){ var t=$('v5tip'); if(!t) return; t.innerHTML=T('hint'); t.style.opacity='1'; clearTimeout(V5._tt); V5._tt=setTimeout(function(){ t.style.opacity='0'; }, 7500); };
/* ---- station photos (inlined) ---- */
window.__stPhoto={}; (A.photos||[]).forEach(function(u,i){ window.__stPhoto[i]=u; });
/* ---- reader (a photo sheet that comes to the front; the long letter writes itself) ---- */
var readerVeil=$('readerVeil'), writingUntil=0, readerCb=null, readerIsOpen=false, revisitNoEnv=false;
var giftEl=document.createElement('div'); giftEl.id='giftOpen'; giftEl.innerHTML='<div class="g1"></div><div class="g2"></div>'; document.body.appendChild(giftEl);
giftEl.firstChild.style.backgroundImage='url('+A.coverRed+')'; giftEl.lastChild.style.backgroundImage='url('+A.openRed+')';
function giftCeremony(done){
  giftEl.className='on'; AudioSys.paper(true);
  setTimeout(function(){ giftEl.classList.add('shake'); AudioSys.paper(false); AudioSys.crack(2); }, 1100);
  setTimeout(function(){ giftEl.classList.add('open'); AudioSys.shatter(); AudioSys.sparkle(); goldBurst(parseFloat(hot.style.left)||innerWidth/2, parseFloat(hot.style.top)||innerHeight/2); }, 2100);
  setTimeout(function(){ done(); giftEl.classList.add('out'); }, 3500);
  setTimeout(function(){ giftEl.className=''; }, 4500);
}
function showReader(isLetter, idx){
  var dEl=$('readerDate'), tEl=$('readerTitle'), iEl=$('readerImg'), lEl=$('readerLine'), LEl=$('readerLetter');
  if(isLetter){
    dEl.textContent=LETTER.date; tEl.textContent=LETTER.title;
    iEl.style.display='none'; lEl.style.display='none'; LEl.style.display='block';
    LEl.textContent=''; LEl.classList.remove('done'); LEl.className='hand-'+LANG;
    var parts=LETTER.body.map(function(p){ return ['',p]; });
    if(LETTER.closing) parts.push(['closing', LETTER.closing]);
    if(LETTER.sign) parts.push(['sign', LETTER.sign]);
    var total=0; parts.forEach(function(pp){ total+=Array.from(pp[1]).length; });
    var per=Math.min(0.045, 9/Math.max(1,total)), t=(!REDUCED && !revisitNoEnv)? 2.0 : 0.3, lastAt=t;
    parts.forEach(function(pp){
      var pe=document.createElement('p'); if(pp[0]) pe.className=pp[0];
      Array.from(pp[1]).forEach(function(ch){ var sp=document.createElement('span'); sp.className='ch'; sp.textContent=ch; sp.style.animationDelay=t.toFixed(3)+'s'; lastAt=t; t+= /\s/.test(ch)? per*0.4 : per; pe.appendChild(sp); });
      t+=0.35; LEl.appendChild(pe);
    });
    var st=document.createElement('div'); st.className='stamp'; if(CFG.sl){ st.textContent=CFG.sl; } else { st.innerHTML='<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M20 33C8 25 6 17 10.5 12.5 14 9 18.5 10.5 20 14.5 21.5 10.5 26 9 29.5 12.5 34 17 32 25 20 33Z" fill="#ffe9b8" stroke="#c9922e" stroke-width="1.4"/><path d="M20 15.5l1.5 3.2 3.4.4-2.5 2.3.7 3.4-3.1-1.7-3.1 1.7.7-3.4-2.5-2.3 3.4-.4z" fill="#d6a548"/></svg>'; st.style.display='flex'; st.style.alignItems='center'; st.style.justifyContent='center'; } st.style.animationDelay=t.toFixed(2)+'s'; LEl.appendChild(st);
    writingUntil=performance.now()+t*1000; $('readerClose').style.animationDelay=(lastAt+0.15).toFixed(2)+'s';
  } else {
    $('readerClose').style.animationDelay='0.6s';
    var m=MILESTONES[idx];
    dEl.textContent=m.date; tEl.textContent=m.title;
    iEl.src=m.img || window.__stPhoto[m._pi!=null?m._pi:idx] || ''; iEl.style.display='block';
    lEl.style.display='block'; lEl.textContent=m.line; lEl.className='hand-'+LANG;
    LEl.style.display='none';
  }
  var sh=$('readerSheet'), env=$('envelope');
  sh.scrollTop=0; readerVeil.scrollTop=0; sh.classList.remove('unfold'); sh.classList.remove('trifold');
  if(isLetter && !REDUCED && !revisitNoEnv){
    sh.style.display='none'; env.hidden=true;
    giftCeremony(function(){ sh.style.display=''; void sh.offsetWidth; sh.classList.add('trifold'); AudioSys.paper(true); });
  } else { env.hidden=true; sh.style.display=''; void sh.offsetWidth; sh.classList.add(isLetter? 'trifold' : 'unfold'); }
  iEl.classList.remove('rise'); lEl.classList.remove('rise'); void iEl.offsetWidth;
  iEl.classList.add('rise'); iEl.style.animationDelay='.35s'; lEl.classList.add('rise'); lEl.style.animationDelay='.8s';
  readerVeil.classList.remove('hidden'); readerIsOpen=true;
  requestAnimationFrame(function(){ $('readerHint').textContent = readerVeil.scrollHeight>readerVeil.clientHeight+10 ? T('hintLong') : T('hintTap'); });
  AudioSys.setReading(true);
}
function closeReader(){
  if(!readerIsOpen) return; readerIsOpen=false;
  readerVeil.classList.add('hidden'); AudioSys.setReading(false); AudioSys.paper(false);
  var cb=readerCb; readerCb=null; if(cb) setTimeout(cb, 250);
}
V5.openStation=function(i, cb){ readerCb=cb; AudioSys.paper(false); showReader(false, i); };
V5.openLetter=function(cb){ readerCb=cb; showReader(true, -1); };
(function(){
  var rd=null, sheetEl=$('readerSheet');
  function atBottom(){ return readerVeil.scrollHeight-readerVeil.clientHeight-readerVeil.scrollTop<10; }
  readerVeil.addEventListener('pointerdown', function(e){ rd={ x:e.clientX, y:e.clientY, t:performance.now(), bottom:atBottom() }; });
  readerVeil.addEventListener('pointermove', function(e){
    if(!rd || !readerIsOpen) return;
    var dx=e.clientX-rd.x, dy=e.clientY-rd.y;
    if((dx<-64 && Math.abs(dy)<110) || (rd.bottom && atBottom() && dy<-64 && Math.abs(dx)<110)){ rd=null; closeReader(); }
  });
  readerVeil.addEventListener('pointerup', function(e){
    var wasTap = rd && (performance.now()-rd.t<350) && Math.hypot(e.clientX-rd.x, e.clientY-rd.y)<12;
    if(wasTap && performance.now()<writingUntil && e.target.id!=='readerClose'){ $('readerLetter').classList.add('done'); $('readerClose').style.animationDelay='0s'; writingUntil=0; rd=null; return; }
    var ok = rd && (rd.bottom || e.target===readerVeil); rd=null;
    if(wasTap && ok && readerIsOpen) closeReader();
  });
  $('readerClose').addEventListener('click', function(e){ e.stopPropagation(); closeReader(); });
  readerVeil.addEventListener('pointercancel', function(){ rd=null; });
})();
/* ---- the end card ---- */
var endH=null;
V5.showEnd=function(h){ endH=h; var ev=$('endVeil'); var sh=ev.querySelector('.sheet'); sh.classList.remove('unfold'); void sh.offsetWidth; sh.classList.add('unfold'); ev.classList.remove('hidden'); dotsEl.children[NSTN].classList.add('done'); };
$('stayBtn').addEventListener('click', function(){ $('endVeil').classList.add('hidden'); if(endH&&endH.stay) endH.stay(); });
$('againBtn').addEventListener('click', function(){ $('endVeil').classList.add('hidden'); if(endH&&endH.again) endH.again(); });
(function(){ var mb=$('muteBtn'), saved=0; try{ saved=+localStorage.getItem('v5mute')||0; }catch(e){}
  mb.textContent='♪'; if(saved){ AudioSys.toggleMute(); mb.classList.add('off'); }
  mb.addEventListener('click', function(e){ e.stopPropagation(); AudioSys.start(); var m=AudioSys.toggleMute(); mb.classList.toggle('off', m); if(!m) AudioSys.rawBeep(); try{ localStorage.setItem('v5mute', m?'1':'0'); }catch(e2){} });
  ['pointerdown','touchstart','pointerup','click','touchend','keydown'].forEach(function(ev){ document.addEventListener(ev, function(){ AudioSys.start(); }, { passive:true }); });
})();
document.addEventListener('visibilitychange', function(){ AudioSys.visibility(document.hidden); });
// a call / notification / app switch can leave the AudioContext suspended or 'interrupted': bring the music back when the page returns or on the next touch
['pageshow','focus'].forEach(function(e){ window.addEventListener(e, function(){ AudioSys.recover(); }); });
['touchstart','touchend','pointerdown','click','keydown'].forEach(function(e){ document.addEventListener(e, function(){ AudioSys.recover(); }, {passive:true, capture:true}); });
setInterval(function(){ AudioSys.recover(); }, 2000);
/* ---- the red envelope cover: the real gold seal in the picture is the button ---- */
var sealVeil=$('sealVeil'), pic=$('sealPic'), pic2=$('sealPic2'), hot=$('sealHot'), SEAL={x:281/540, y:604/1170, r:50/540};
(function(){ var mh=document.createElement('div'); mh.id='musicHint'; var L=(typeof LANG!=='undefined'&&LANG)||document.documentElement.lang||'ja'; mh.textContent=(L==='zh'?'请打开音乐，走进这座小町 ♪':(L==='en'?'Turn on music and walk through the town ♪':'音楽をオンにして、町を歩いてみてください ♪')); mh.setAttribute('aria-hidden','true'); sealVeil.appendChild(mh); })();
var barEl=$('sealBar'), barFill=barEl.querySelector('i'), barTxt=barEl.querySelector('span'), progMax=0;
var lastProgT=Date.now(), failShown=false;
function showFail(msg){ if(failShown||window.__booted) return; failShown=true; var n=$('sealNote'); n.textContent=T('loadFail')+(msg?'\n'+msg:''); n.style.whiteSpace='pre-line'; n.style.pointerEvents='auto'; n.style.cursor='pointer'; n.style.zIndex=6; n.style.fontSize='16px'; n.addEventListener('click', function(){ location.reload(); }); barEl.classList.add('gone'); }
V5.bootFail=function(msg){ showFail(String(msg||'').slice(0,140)); };
setInterval(function(){ if(!window.__booted && Date.now()-lastProgT>15000) showFail(window.__v5err||''); }, 2000);
V5.prog=function(x){ lastProgT=Date.now(); if(x<=progMax) return; progMax=x; var pc=Math.round(Math.min(1,x)*100); barFill.style.transform='scaleX('+Math.min(1,x)+')'; barTxt.textContent=pc+'%'; };
V5.prog(.05);
(function(){ var im=new Image(); im.onload=function(){ pic.style.backgroundImage='url('+A.coverRed+')'; pic.style.setProperty('background-image','url('+A.coverRed+')','important'); V5.prog(.15); }; im.src=A.coverRed; var im2=new Image(); im2.src=A.openRed; pic2.style.backgroundImage='url('+A.openRed+')'; })();
function layoutSeal(){
  var W=innerWidth, H=innerHeight, k=Math.max(W/540, H/1170), dw=540*k, dh=1170*k, ox=(W-dw)/2, oy=(H-dh)/2;
  var d=SEAL.r*2*dw*1.25; hot.style.left=(ox+SEAL.x*dw)+'px'; hot.style.top=(oy+SEAL.y*dh)+'px'; hot.style.width=d+'px'; hot.style.height=d+'px'; var orb=$('sealOrbit'); orb.style.left=hot.style.left; orb.style.top=hot.style.top; orb.style.width=(d*1.25)+'px'; orb.style.height=(d*1.25)+'px';
}
layoutSeal(); addEventListener('resize', layoutSeal);
setTimeout(function(){ sealVeil.classList.add('lit'); }, 1500);
var sealHold={ on:false, p:0, ticks:0, broken:false };
function goldBurst(cx, cy){
  if(REDUCED) return;
  for(var i=0;i<34;i++){
    var sp=document.createElement('span'); sp.className='gold-spark'; sp.style.left=(cx-3.5)+'px'; sp.style.top=(cy-3.5)+'px'; document.body.appendChild(sp);
    var a=Math.random()*Math.PI*2, d=60+Math.random()*150, sc=0.6+Math.random()*1.4;
    var an=sp.animate([{ transform:'translate(0,0) scale('+sc+')', opacity:1 },{ transform:'translate('+(Math.cos(a)*d)+'px,'+(Math.sin(a)*d-40)+'px) scale('+(sc*0.4)+')', opacity:0 }], { duration:900+Math.random()*700, easing:'cubic-bezier(.15,.7,.3,1)' });
    an.onfinish=(function(n){ return function(){ n.remove(); }; })(sp);
  }
}
function sealDown(e){ if(hot.disabled || sealHold.broken) return; if(e&&e.preventDefault) e.preventDefault(); AudioSys.start(); sealHold.on=true;
  if(e && e.pointerId!=null && hot.setPointerCapture) try{ hot.setPointerCapture(e.pointerId); }catch(_){} $('sealNote').textContent=T('holding'); }
function sealUp(e){ AudioSys.start(); if(!sealHold.on) return; sealHold.on=false; if(!sealHold.broken && e && e.type==='pointerup'){ sealHold.p=1; breakSeal(); return; } if(!sealHold.broken && sealHold.p<1) $('sealNote').textContent=T('hold'); }
hot.addEventListener('pointerdown', sealDown); hot.addEventListener('pointerup', sealUp); hot.addEventListener('pointercancel', sealUp); hot.addEventListener('contextmenu', function(e){ e.preventDefault(); });
(function loop(){
  if(sealHold.broken) return; requestAnimationFrame(loop);
  var dt=1/60; if(sealHold.on) sealHold.p=Math.min(1, sealHold.p+dt/(REDUCED?0.3:1.1)); else sealHold.p=Math.max(0, sealHold.p-dt*2.2);
  var p=sealHold.p; hot.style.setProperty('--p', p.toFixed(3));
  var j=p*p*5; pic.style.transform='translate('+((Math.random()-0.5)*j).toFixed(2)+'px,'+((Math.random()-0.5)*j).toFixed(2)+'px) scale('+(1+p*0.012).toFixed(4)+')';
  var tk=Math.floor(p*4); if(sealHold.on && tk>sealHold.ticks){ sealHold.ticks=tk; AudioSys.crack(tk); if(navigator.vibrate) navigator.vibrate(8+tk*6); }
  if(!sealHold.on && p===0) sealHold.ticks=0;
  if(p>=1){ sealHold.on=false; breakSeal(); }
})();
function breakSeal(){
  if(sealHold.broken) return; sealHold.broken=true; try{ if(window.__gc) window.__gc('enter-click'); }catch(e){} pic.style.transform='';
  if(navigator.vibrate) navigator.vibrate([30,40,60]);
  AudioSys.shatter(); AudioSys.paper(true); AudioSys.setStage(1);
  var r=hot.getBoundingClientRect(); goldBurst(r.left+r.width/2, r.top+r.height/2);
  sealVeil.classList.add('breaking'); hot.style.display='none'; $('sealNote').style.opacity='0';
  setTimeout(function(){ sealVeil.classList.add('opening'); AudioSys.paper(false); }, REDUCED? 0 : 700);
  setTimeout(function(){ sealVeil.classList.add('hidden'); openCard(); }, REDUCED? 60 : 2000);
}
/* ---- the card: the upright paper card, then into its little town ---- */
var cardEl=$('cardVeil'), lcOn=false;
function openCard(){
  if(!lcOn){ lcOn=true;
    var L=window.V4_LAYOUT&&V4_LAYOUT.lettercard;
    if(L&&A.letterCard){
      var Ar=L.areas, Tr=Ar.tray, t=Ar.title, b=Ar.body, sp=cardEl.querySelector('.spread'), pl=cardEl.querySelector('.page.left'), pr=cardEl.querySelector('.page.right');
      function box(n,o){ n.style.left=o.left+'%'; n.style.top=o.top+'%'; n.style.width=o.width+'%'; n.style.height=o.height+'%'; }
      box(pr,Tr); var tp=t.cy-t.h/2, bt=b.cy+b.h/2; pl.style.left=(b.cx-b.w/2)+'%'; pl.style.top=tp+'%'; pl.style.width=b.w+'%'; pl.style.height=Math.min(bt-tp, 94-tp)+'%'; pl.style.transformOrigin='50% 50%'; pl.style.transform='rotate('+b.angle+'deg)';
      cardEl.style.setProperty('--lc','url('+A.letterCard+')'); cardEl.style.setProperty('--ar',L.size[0]+'/'+L.size[1]); cardEl.style.setProperty('--arn',L.size[0]/L.size[1]);
      cardEl.style.setProperty('--tcx',Tr.cx+'%'); cardEl.style.setProperty('--tcy',Tr.cy+'%'); cardEl.classList.add('lc');
    }
  }
  cardEl.style.setProperty('--figher','url('+A.figHer+')');
  cardEl.classList.remove('hidden');
  requestAnimationFrame(function(){ fitCard(); requestAnimationFrame(fitCard); }); setTimeout(fitCard, 400);
}
// long text: shrink the cover letter's type until the sign-off sits inside the card
function fitCard(){ try{ var pl=cardEl.querySelector('.page.left'); if(!pl||!pl.clientHeight) return; var f=1; cardEl.style.setProperty('--fit','1');
  for(var i=0;i<16;i++){ var last=pl.lastElementChild; while(last && !last.offsetHeight) last=last.previousElementSibling; if(!last) break; var need=last.offsetTop+last.offsetHeight+pl.clientHeight*0.04; if(need<=pl.clientHeight||f<=0.45) break; f*=0.94; cardEl.style.setProperty('--fit',f.toFixed(3)); } }catch(e){} }
window.addEventListener('resize', function(){ clearTimeout(fitCard._t); fitCard._t=setTimeout(fitCard,250); });
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ setTimeout(fitCard,50); });
var loadTag=document.createElement('div'); loadTag.id='v5load'; loadTag.innerHTML='<span></span><i></i>'; cardEl.appendChild(loadTag);
function doEnter(){
  AudioSys.paper(true); AudioSys.sparkle(); cardEl.classList.add('diving');
  if(V5.onEnter) setTimeout(function(){ V5.onEnter(); }, 300);
  setTimeout(function(){ cardEl.classList.add('hidden'); cardEl.classList.remove('diving'); }, REDUCED? 60 : 1500);
}
$('enterBtn').addEventListener('click', function(){
  if(window.__booted) return doEnter();
  V5._wait=true; loadTag.firstChild.textContent=T('loading'); loadTag.classList.add('on');
});
/* ---- ready: the world is built, the seal may be pressed ---- */
$('sealNote').textContent=T('sealing');

/* ---- modes (sender preview / receiver), share block, feedback, about ---- */
var IS_RECV = IS_GIFT && !IS_PREVIEW;
var panelEl=document.createElement('div'); panelEl.id='v5Panel'; panelEl.hidden=true; panelEl.innerHTML='<div class="psheet"><h2></h2><div class="pbody"></div><div class="pbtns"><button class="pbtn" id="pClose"></button></div></div>'; document.body.appendChild(panelEl);
function openPanel(title, build){ panelEl.querySelector('h2').textContent=title; var b=panelEl.querySelector('.pbody'); b.innerHTML=''; build(b); $('pClose').textContent=T('panelClose'); panelEl.hidden=false; }
function closePanel(){ panelEl.hidden=true; }
$('pClose').addEventListener('click', closePanel); panelEl.addEventListener('pointerdown', function(e){ if(e.target===panelEl) closePanel(); });
function mkEl(tag, cls, txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
function sendFeedback(text, cat, kind){ window.__gc(cat?'notify-submit':'feedback-submit');
  var errs=ERRS.slice(); if(window.__v5err) errs.push('v5: '+window.__v5err);
  var info=VERSION_TAG+' · '+LANG+'\n'+navigator.userAgent+'\n'+(errs.join('\n')||'no errors');
  var body=(cat?'['+cat+']\n':'')+text+'\n\n---\n'+info;
  function viaMail(){ location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent('Cyber Romance feedback')+'&body='+encodeURIComponent(body); }
  function thanks(){ var th={zh:['已收到','谢谢你！'],ja:['受け取りました','ありがとう！'],en:['Received','Thank you!']}[LANG]||['Received','Thank you!']; openPanel(th[0], function(b){ b.appendChild(mkEl('p',null,th[1])); }); }
  if(!FEEDBACK_FORM_URL){ viaMail(); return; }
  var fd=new URLSearchParams(); fd.set(FEEDBACK_ENTRY.cat, cat?'升级版与新主题等候名单':(kind==='bug'?'错误报告':'反馈')); fd.set(FEEDBACK_ENTRY.text,text); fd.set(FEEDBACK_ENTRY.contact,'-'); fd.set(FEEDBACK_ENTRY.info,info);
  try{ fetch(FEEDBACK_FORM_URL,{method:'POST',mode:'no-cors',body:fd}).then(thanks,viaMail); }catch(e){ viaMail(); }
}
var tagsEl=document.createElement('div'); tagsEl.id='v5Tags';
var fbBtn=mkEl('button','vtag',T('fbTag')), abBtn=mkEl('button','vtag',T('abTag')); abBtn.id='abTag'; tagsEl.appendChild(fbBtn); tagsEl.appendChild(abBtn); document.body.appendChild(tagsEl);
function openFeedback(cat){ openPanel(T(cat?'nfTitle':'fbTitle'), function(b){ var ta=mkEl('textarea'); if(cat) b.appendChild(mkEl('p',null,T('nfSub'))); ta.maxLength=600; ta.rows=cat?3:5; ta.placeholder=T(cat?'nfPh':'fbPh'); b.appendChild(ta); var kindSel=null; if(!cat){ var kl={zh:['反馈','错误报告'],ja:['ご意見','不具合'],en:['Feedback','Bug report']}[LANG]||['Feedback','Bug report']; kindSel=mkEl('select'); kindSel.style.cssText='margin:6px 0;font:inherit;padding:3px 6px'; kindSel.innerHTML='<option value="fb">'+kl[0]+'</option><option value="bug">'+kl[1]+'</option>'; b.appendChild(kindSel); } b.appendChild(mkEl('p','pnote',T(cat?'nfNote':'fbNote')));
  var bt=mkEl('button','pbtn gold',T('fbSend')); bt.addEventListener('click', function(){ if(ta.value.trim()){ sendFeedback(ta.value.trim(), cat?T('fbCatPhoto'):'', kindSel?kindSel.value:'fb'); } else ta.focus(); }); b.appendChild(bt); if(!cat){ var nb=mkEl('button','nfLink',T('nfLink')); nb.style.cssText='display:block;margin:12px auto 0;background:none;border:0;border-bottom:1px dashed #8a6a3a;cursor:pointer;color:#8a1f1f;font-size:15px;padding:2px 0'; nb.addEventListener('click', function(){ closePanel(); V5.openNotify(); }); b.appendChild(nb); } }); }
(function(){ var d=document.createElement('button'); d.id='v5Done'; d.className='vtag'; d.hidden=true; document.body.appendChild(d); var cb=null;
  V5.showDone=function(f){ cb=f; d.textContent=(IS_PREVIEW? {zh:'↩ 回到分享',ja:'↩ 共有にもどる',en:'↩ Back to share'} : {zh:'看完了',ja:'見終わり',en:'Done'})[LANG]||'Done'; d.hidden=!!(IS_PREVIEW && !V5.__seen); };
  V5.hideDone=function(){ d.hidden=true; };
  d.addEventListener('click', function(){ if(cb) cb(); }); })();
V5.openNotify=function(){ window.__gc('notify-open'); openFeedback(true); };
V5.gc=window.__gc; if(IS_RECV) window.__gc('recv-open');
fbBtn.addEventListener('click', function(){ openFeedback(false); });
abBtn.addEventListener('click', function(){ openPanel(T('abTitle'), function(b){
  b.appendChild(mkEl('h3',null,T('abMaker'))); b.appendChild(mkEl('p',null,MAKER_NAME));
  b.appendChild(mkEl('h3',null,T('abContact'))); var p=mkEl('p'); var a=mkEl('a',null,CONTACT_EMAIL); a.href='mailto:'+CONTACT_EMAIL; p.appendChild(a); b.appendChild(p);
  b.appendChild(mkEl('h3',null,T('abPrivH'))); b.appendChild(mkEl('p',null,T('abPriv'))); b.appendChild(mkEl('p','pnote',VERSION_TAG)); if(window.__LOGO_FLAT){ var lg=mkEl('div'); lg.id='aboutLogo'; lg.innerHTML=window.__LOGO_FLAT; b.appendChild(lg); } b.appendChild(mkEl('p','pnote','© 2026 Cyber Romance™. All rights reserved.')); }); });
/* share block at the end of the preview */
(function(){
  var sh=$('shopLink'), wl=$('wlForm'); if(wl) wl.style.display='none';

  if(/[?&](debug|shortcheck)=/.test(location.search)){ var dbg=document.createElement('pre'); dbg.id='v5ShortDbg'; dbg.style.cssText='position:fixed;left:4px;bottom:4px;z-index:99998;max-width:92vw;max-height:40vh;overflow:auto;font:11px/1.3 monospace;background:#000c;color:#9f9;padding:6px;border-radius:6px;white-space:pre-wrap;word-break:break-all'; document.body.appendChild(dbg);
    var API=window.__SHORT_API||'';
    dbg.textContent='build: '+(window.__BUILD||'?')+'\npage: '+location.origin+'\nworker: '+(API||'(none)');
    (function(){ var q=document.createElement('pre'); q.id='v5TierDbg'; q.style.cssText='position:fixed;left:4px;top:4px;z-index:99998;max-width:92vw;margin:0;padding:6px 8px;background:rgba(0,0,0,.72);color:#9f9;font:12px/1.4 monospace;border-radius:6px;pointer-events:none;white-space:pre-wrap'; document.body.appendChild(q); var fr=0, last=performance.now(), fps=0; (function tick(){ fr++; var t=performance.now(); if(t-last>1000){ fps=Math.round(fr*1000/(t-last)); fr=0; last=t; var v=window.__v5, c=document.querySelector('canvas'); q.textContent='TIER: '+(v?v.TIER:'?')+'  prCap: '+(v?v.QUALITY.prCap:'?')+'  prScale: '+(v&&v.QUALITY.prScale!=null?v.QUALITY.prScale.toFixed(2):'?')+'\ncanvas: '+(c?c.width+'x'+c.height:'?')+'  dpr: '+devicePixelRatio+'  fps: '+fps+'\ncores: '+(navigator.hardwareConcurrency||'?')+'  mem: '+(navigator.deviceMemory||'n/a'); } requestAnimationFrame(tick); })(); })();
    if(/shortcheck=/.test(location.search)&&API){ var base=API.replace(/\/$/,'');
      fetch(base+'/').then(function(r){ return r.text().then(function(t){ dbg.textContent+='\n1 GET /  -> '+r.status+' '+t.slice(0,40); }); }).catch(function(e){ dbg.textContent+='\n1 GET /  -> FAIL '+e; })
      .then(function(){ return fetch(base+'/put',{method:'POST',headers:{'Content-Type':'text/plain'},body:'dGVzdA'}).then(function(r){ return r.text().then(function(t){ dbg.textContent+='\n2 PUT test -> '+r.status+' '+t.slice(0,60)+(r.status===403?'   (Worker does not allow this origin: re-paste worker-v3)':''); try{ var id=JSON.parse(t).id; if(id) return fetch(base+'/get?id='+id).then(function(r2){ return r2.text().then(function(t2){ dbg.textContent+='\n3 GET back -> '+r2.status+' '+t2.slice(0,30); }); }); }catch(e){} }); }).catch(function(e){ dbg.textContent+='\n2 PUT test -> FAIL (CORS/network) '+e; }); }); }
  }
  if(!IS_PREVIEW){ return; }
  if(sh) sh.style.setProperty('display','none','important');
  var eb=document.querySelector('#endVeil .end-btns'), box=document.createElement('div'); box.id='shareBox';
  box.innerHTML='<p class="sb-h"></p><div class="end-btns"><button class="btn gold" id="shCopy"></button><button class="btn" id="shNative" hidden></button><button class="btn" id="shLine"></button><button class="btn" id="shX"></button></div><p class="small" id="shNote" style="text-align:center"></p><p class="small" id="shIg" style="text-align:center"></p><div class="end-btns"><button class="btn" id="shStay"></button><button class="btn" id="shBack"></button></div>';
  eb.parentNode.insertBefore(box, eb); eb.style.display='none';
  box.querySelector('.sb-h').textContent=T('shLead'); $('shCopy').textContent=T('mkCopy'); $('shLine').textContent=T('shLine'); $('shIg').textContent=T('shIg'); if(navigator.share && location.protocol!=='file:'){ $('shNative').hidden=false; $('shNative').textContent=T('shNative'); } $('shX').textContent=T('shX'); $('shBack').textContent=T('fabBack'); $('shStay').textContent={zh:'回到小镇预览',ja:'まちの散歩にもどる',en:'Back to the town'}[LANG];
  function LURL(lg){ if(!/^https?:$/.test(location.protocol)) return BASE_URL; return BASE_URL.replace(/index\.html$/,'').replace(/(zh|ja|en)\/$/,'').replace(/\/?$/,'/')+(lg||LANG)+'/'; }
  window.__LURL=LURL;
  function longUrl(){ return LURL((CFG&&CFG.lg)||LANG)+(/^https?:$/.test(location.protocol)?'?v=2':'')+(window.__mkHash||location.hash).replace(/&?p=1/,'').replace(/#&/,'#'); }
  // short link: the card text is encrypted (AES-GCM) in this browser; only the ciphertext goes to the store, the key stays after the # of the link
  var SHORT={ long:null, url:null, fail:null, busy:false, cbs:[] };
  function b64u(buf){ var s='', a=new Uint8Array(buf); for(var i=0;i<a.length;i++) s+=String.fromCharCode(a[i]); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  function why(m){ if(!window.__SHORTWHY) window.__SHORTWHY=m; try{ console.warn('[short] '+m); }catch(e){} var d=document.getElementById('v5ShortDbg'); if(d) d.textContent+='\nfail: '+m; }
  function shorten(long, cb){
    var API=window.__SHORT_API; if(!API || !window.crypto || !crypto.subtle || !window.fetch || !/^https?:$/.test(location.protocol)){ why('unavailable: api='+(!!API)+' subtle='+(!!(window.crypto&&crypto.subtle))+' proto='+location.protocol); return cb(null); }
    var m=long.match(/#d=([A-Za-z0-9_~-]+)/); if(!m || m[1].length>6000){ why(!m?'no #d= in link':'payload too long '+m[1].length+'>6000'); return cb(null); }
    var done=false, to=setTimeout(function(){ why('timeout 7s'); fin(null); }, 7000); function fin(u){ if(done) return; done=true; clearTimeout(to); cb(u); }
    crypto.subtle.generateKey({name:'AES-GCM',length:128}, true, ['encrypt']).then(function(k){
      var iv=crypto.getRandomValues(new Uint8Array(12));
      return crypto.subtle.encrypt({name:'AES-GCM',iv:iv}, k, new TextEncoder().encode(m[1])).then(function(ct){
        var all=new Uint8Array(12+ct.byteLength); all.set(iv,0); all.set(new Uint8Array(ct),12);
        return crypto.subtle.exportKey('raw',k).then(function(raw){
          return fetch(API.replace(/\/$/,'')+'/put', { method:'POST', headers:{'Content-Type':'text/plain'}, body:b64u(all) }).then(function(r){ if(!r.ok){ why('HTTP '+r.status+' from /put (403=origin not allowed by Worker, 413=too big, 429=rate limit)'); throw 0; } return r.json(); }).then(function(j){
            if(!j || !/^[A-Za-z0-9]{10}$/.test(j.id)){ why('bad response '+JSON.stringify(j)); throw 0; } fin(LURL((CFG&&CFG.lg)||LANG)+'c/'+j.id+'#k='+b64u(raw)); }); }); }); }).catch(function(e){ why('network/CORS error: '+(e&&e.message||e||'')+' (page origin '+location.origin+')'); fin(null); });
  }
  function prefetchShort(cb){ var L=longUrl(); if(!window.__SHORT_API || !/#d=/.test(L) || (SHORT.long===L && SHORT.url) || SHORT.fail===L){ if(cb) cb(); return; }
    SHORT.cbs.push(cb||function(){}); if(SHORT.busy) return; SHORT.busy=true;
    shorten(L, function(u){ SHORT.busy=false; if(u){ SHORT.long=L; SHORT.url=u; SHORT.fail=null; } else SHORT.fail=L; var c=SHORT.cbs; SHORT.cbs=[]; c.forEach(function(f){ f(); }); }); }
  function shareUrl(){ var L=longUrl(); return (SHORT.long===L && SHORT.url) ? SHORT.url : L; }
  var _se=V5.showEnd; V5.showEnd=function(h){ V5.__seen=true; _se.apply(V5, arguments); try{ if(IS_PREVIEW) prefetchShort(); }catch(e){} };
  function shareTxt(){ return T('shareText')+'\n'+({zh:'1 月 7 日 0 点前可打开',ja:'1月7日0時まで開けます',en:'Opens until Jan 7, 12:00 AM (JST)'}[LANG]||'Opens until Jan 7, 12:00 AM (JST)'); }
  var LM={zh:{h:'链接生成好了 ✉',d:'把它发给你想送信的人，TA 打开就能走进这封信。链接在 1 月 7 日 0 点前有效。',cp:'复制链接',cpd:'已复制 ✓',sh:'分享…',edit:'返回修改',again:'再预览一次',hint:'点 LINE / X 会在新页面打开，浏览器若询问是否允许，选“允许”即可。',manual:'自动复制没成功，请长按下面的链接复制。',wx:'链接已复制 ✓ 若分享失败，粘贴到想发送的应用里即可。'},
    ja:{h:'リンクができました ✉',d:'贈りたい相手に送ってください。開くだけでこの手紙の中へ歩いていけます。リンクは1月7日0時まで有効です。',cp:'リンクをコピー',cpd:'コピーしました ✓',sh:'共有…',edit:'修正にもどる',again:'もう一度プレビュー',hint:'LINE / X は新しいページで開きます。確認が出たら「許可」を選んでください。',manual:'自動コピーできませんでした。下のリンクを長押ししてコピーしてください。',wx:'リンクをコピーしました ✓ 共有に失敗したら、送りたいアプリに貼り付けて送ってください。'},
    en:{h:'Your link is ready ✉',d:'Send it to the person you made this for — opening it walks them into the letter. The link works until Jan 7, 12:00 AM (JST).',cp:'Copy link',cpd:'Copied ✓',sh:'Share…',edit:'Back to edit',again:'Preview again',hint:'LINE / X open in a new page. If your browser asks to allow it, choose Allow.',manual:'Auto-copy did not work — press and hold the link below to copy.',wx:'Link copied ✓ If sharing fails, paste it into any app you like.'}}[LANG];
  function copyText(url, ok, fail){
    function legacy(){ try{ var ta=document.createElement('textarea'); ta.value=url; ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;left:-999px;top:0;opacity:0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0,url.length); var r=document.execCommand('copy'); document.body.removeChild(ta); if(r) ok(); else fail(); }catch(e){ fail(); } }
    if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(url).then(ok, legacy); } else legacy();
  }
  function linkModal(){ window.__gc('create-link'); SHORT.fail=null; var L=longUrl(); if(!window.__SHORT_API || (SHORT.long===L && SHORT.url)) return linkModal2(); V5.toast(T('linkBusy'), 7000); prefetchShort(function(){ linkModal2(); }); }
  function linkModal2(){ var url=shareUrl(), local=location.protocol==='file:';
    openPanel(LM.h, function(b){
      b.appendChild(mkEl('p',null,LM.d));
      var cp=mkEl('button','pbtn gold',LM.cp); cp.style.cssText='width:100%;font-size:18px;padding:10px 0;margin:8px 0'; b.appendChild(cp);
      var box=document.createElement('input'); box.type='text'; box.readOnly=true; box.value=url; box.style.cssText='width:100%;box-sizing:border-box;font-size:12px;padding:7px;margin:4px 0;border:1px dashed #b99a5e;background:rgba(255,250,235,.8);border-radius:6px'; box.addEventListener('focus', function(){ box.select(); }); b.appendChild(box);
      var note=mkEl('p','pnote',''); b.appendChild(note);
      function ok(){ cp.textContent=LM.cpd; note.textContent=local?T('mkLocal'):''; }
      function fail(){ note.textContent=LM.manual; box.focus(); box.select(); }
      cp.addEventListener('click', function(){ window.__gc('share-click'); copyText(shareTxt()+'\n'+url, ok, fail); });
      var row=mkEl('div','pbtns'); row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:6px';
      if(navigator.share && !local){ var nb=mkEl('button','pbtn',LM.sh); nb.addEventListener('click', function(){ window.__gc('share-click'); copyText(url, function(){ note.textContent=LM.wx; }, fail); try{ navigator.share({ title:T('shareTitle',{who:(CFG&&CFG.to)||T('you')}), text:shareTxt()+'\n'+url }).catch(function(e){ if(e && e.name!=='AbortError') copyText(url, function(){ ok(); note.textContent=LM.wx; }, fail); }); }catch(e){ copyText(url, function(){ ok(); note.textContent=LM.wx; }, fail); } }); row.appendChild(nb); }
      var lb=mkEl('button','pbtn',T('shLine')); lb.addEventListener('click', function(){ window.__gc('share-click'); window.open('https://line.me/R/msg/text/?'+encodeURIComponent(shareTxt()+'\n'+url), '_blank'); }); row.appendChild(lb);
      var xb=mkEl('button','pbtn',T('shX')); xb.addEventListener('click', function(){ window.__gc('share-click'); window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(shareTxt())+'&url='+encodeURIComponent(url), '_blank'); }); row.appendChild(xb);
      b.appendChild(row); b.appendChild(mkEl('p','pnote',LM.hint));
      var r2=mkEl('div','pbtns'); r2.style.cssText='display:flex;gap:8px;justify-content:center;margin-top:6px';
      var eb2=mkEl('button','pbtn',LM.edit); eb2.addEventListener('click', function(){ closePanel(); if(!window.__mkHash) $('shBack').click(); }); r2.appendChild(eb2);
      var ag=mkEl('button','pbtn',LM.again); ag.addEventListener('click', closePanel); r2.appendChild(ag); b.appendChild(r2);
      setTimeout(function(){ copyText(shareTxt()+'\n'+url, ok, function(){}); }, 0);
    });
  }
  V5.linkModal=linkModal;
  $('shCopy').addEventListener('click', linkModal);
  $('shNative').addEventListener('click', function(){ var url=shareUrl(); navigator.share({ title:T('shareTitle',{who:(CFG&&CFG.to)||T('you')}), text:shareTxt()+'\n'+url }).catch(function(e){ if(e && e.name!=='AbortError') linkModal(); }); });
  $('shLine').addEventListener('click', function(){ window.__gc('share-click'); window.open('https://line.me/R/msg/text/?'+encodeURIComponent(shareTxt()+'\n'+shareUrl()), '_blank'); });
  $('shX').addEventListener('click', function(){ window.__gc('share-click'); window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(shareTxt())+'&url='+encodeURIComponent(shareUrl()), '_blank'); });
  $('shStay').addEventListener('click', function(){ $('endVeil').classList.add('hidden'); if(endH&&endH.stay) endH.stay(); });
  $('shBack').addEventListener('click', function(){ $('endVeil').classList.add('hidden'); var f=$('makeFab'); if(f) f.click(); });
})();
(function(){ var sh=document.querySelector('#endVeil .sheet'); if(!sh) return; var p=mkEl('p','nfLine'); var b=mkEl('button','nfLink',T('nfLink')); b.addEventListener('click', function(){ V5.openNotify(); }); p.appendChild(b); sh.appendChild(p); })();
var fam=document.createElement('button'); fam.id='famTag'; fam.hidden=true; document.getElementById('stage').appendChild(fam);
V5.showFam=function(){ fam.textContent= !IS_GIFT? T('famEdit') : (IS_PREVIEW? T('famPrev') : T('fam')); fam.hidden=false; };
V5.hideFam=function(){ fam.hidden=true; };
fam.addEventListener('click', function(){ if(IS_PREVIEW||!IS_GIFT){ if(window.openMaker) window.openMaker(); else { var f=$('makeFab'); if(f) f.click(); } } else window.open(BASE_URL+'#make&lang='+LANG, '_blank'); });
V5.ready=function(){ window.__booted=true; V5.prog(1); setTimeout(function(){ barEl.classList.add('gone'); }, 500); setTimeout(function(){ hot.disabled=false; sealVeil.classList.add('ready'); $('sealNote').textContent=T('hold'); }, 650); loadTag.classList.remove('on'); if(V5._wait){ V5._wait=false; doEnter(); } };
})();

/* links carry the hour they were made; after 7 days the page shows an expiry notice (front-end only: old links without a stamp never expire) */
(function(){ try{
  window.addEventListener('v5short-fail', function(){ try{ showExp(); }catch(e){} });
  if(window.__SHORT && window.__SHORT.failed) return showExp();
  if(!RAWCFG || !RAWCFG.ts || /[#&]p=1/.test(location.hash)) return;
  var nowH=Date.now()/3600000, expH=(window.__V5_CUT && RAWCFG.ts>=window.__V5_CUT) ? window.__V5_EXP : RAWCFG.ts+168; if(nowH <= expH) return;
  showExp(); }catch(e){}
  function showExp(){ if(document.getElementById('v5Expired')) return;
  var X={zh:['这个链接已经过了有效期','这张贺卡的链接已经过期，没法再打开了。如果你想看，可以问问送你的人再发一次；也可以自己做一张送给重要的人。','自己也做一张'],ja:['このリンクは有効期限が切れました','このカードのリンクは期限が過ぎて、もう開けなくなりました。もう一度見たいときは、送ってくれた方にお願いしてみてください。あなたも、大切な人にカードをつくれます。','自分でも作る'],en:['This link has expired','This card\'s link is no longer open. If you\'d like to see it again, ask the person who sent it. You can also make one of your own for someone you love.','Make my own']}[LANG]||['This link has expired','This card\'s link is no longer open. If you\'d like to see it again, ask the person who sent it. You can also make one of your own for someone you love.','Make my own'];
  window.__expired=true; var o=document.createElement('div'); o.id='v5Expired'; o.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#1d2340;padding:24px';
  o.innerHTML='<div style="max-width:360px;width:100%;box-sizing:border-box;background:#fbf3df;border-radius:6px;padding:28px 22px;text-align:center;color:#4a3424;box-shadow:0 14px 40px rgba(0,0,0,.5)"><h2 style="margin:0 0 12px;font-size:22px;color:#7a2a22"></h2><p style="margin:0 0 20px;line-height:1.7;font-size:15px"></p><button style="font:700 17px/1 sans-serif;padding:12px 28px;border-radius:999px;border:0;background:#b3382d;color:#fff3da;cursor:pointer"></button></div>';
  var q=o.querySelectorAll('h2,p,button'); q[0].textContent=X[0]; q[1].textContent=X[1]; q[2].textContent=X[2];
  q[2].addEventListener('click', function(){ var u=(window.__LURL?window.__LURL(LANG):BASE_URL)+'#make&lang='+LANG; location.replace(u); location.reload(); });
  document.body.appendChild(o); } })();
/* receiver end page: small note with the link's last day (only for links made by this version or later) */
(function(){ try{ if(IS_PREVIEW || !RAWCFG || !window.__V5_CUT || !(RAWCFG.ts>=window.__V5_CUT)) return; var sh=document.querySelector('#endVeil .sheet'); if(!sh) return; var p=document.createElement('p'); p.id='endExp'; p.style.cssText='margin:10px 0 0;text-align:center;font-size:12px;opacity:.65;line-height:1.5'; p.textContent=({zh:'这个链接 1 月 7 日 0 点前可打开',ja:'このリンクは1月7日0時まで開けます',en:'This link opens until Jan 7, 12:00 AM (JST)'}[LANG]||'This link opens until Jan 7, 12:00 AM (JST)'); sh.appendChild(p); }catch(e){} })();
