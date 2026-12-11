(function(){
var KEY='drm-qco',$=function(i){return document.getElementById(i)};
var AR=function(){return document.documentElement.lang==='ar'};
var TX={
 t:['Quote for my client','عرض سعر لزبوني'],qon:['Make a quote for my client','اعمل عرض سعر لزبوني'],
 s:['Turn this nesting into a price quote with your own logo, ready to send to your client on WhatsApp.','حوّل هذا التعشيش إلى عرض سعر بشعارك، جاهز للإرسال لزبونك على واتساب.'],
 need:['Add a drawing and nest it above, then make the quote here.','أضف رسمة واعمل التعشيش في الأعلى، ثم اعمل عرض السعر هنا.'],
 co:['My company name','اسم شركتي'],coi:['Phone · address (optional)','الهاتف · العنوان (اختياري)'],logo:['Logo','الشعار'],addlogo:['Add my logo','أضف شعاري'],chlogo:['Change logo','غيّر الشعار'],rmlogo:['Remove','إزالة'],logoh:['PNG or JPG. It goes on every quote.','PNG أو JPG. يظهر على كل عرض سعر.'],
 cl:['Client name','اسم الزبون'],mode:['Price as','طريقة التسعير'],job:['Per job','للشغلة'],part:['Per part','للقطعة'],min:['Per minute','للدقيقة'],
 mat:['Material ($)','المادة ($)'],matu:['Material price is','سعر المادة'],psheet:['Per sheet','للوح الواحد'],ptotal:['Total for the job','إجمالي للشغلة'],cut:['Cutting ($)','القص ($)'],ppart:['Price per part ($)','سعر القطعة ($)'],pmin:['Price per cutting minute ($)','سعر دقيقة القص ($)'],
 ext:['Bending / extra ($)','ثني / إضافات ($)'],vat:['VAT %','الضريبة %'],val:['Valid for (days)','صالح لمدة (أيام)'],
 terms:['Terms (you can type your own)','الشروط (يمكنك كتابة شروطك)'],termsP:['Terms','الشروط'],pay:['Payment terms','شروط الدفع'],payc:['Choose…','اختر…'],termsD:['50% advance, balance on delivery.','50% دفعة مسبقة، والباقي عند التسليم.'],
 tot:['Total incl. VAT','المجموع مع الضريبة'],pp:['per part','للقطعة'],
 pdf:['Create quote PDF','إنشاء عرض السعر PDF'],wa:['Send on WhatsApp','أرسل على واتساب'],
 QUOTE:['QUOTE','عرض سعر'],no:['No.','رقم'],date:['Date','التاريخ'],until:['Valid until','صالح حتى'],for:['Quote for','عرض سعر لـ'],jobL:['Job','الشغلة'],
 desc:['Description','البيان'],det:['Details','التفاصيل'],amt:['Amount','المبلغ'],matR:['Material','المادة'],cutR:['Laser cutting','قص ليزر'],extR:['Bending / extra work','ثني / أعمال إضافية'],
 parts:['parts','قطعة'],sheets:['sheets','ألواح'],sheet:['sheet','لوح'],drw:['Part drawing','رسمة القطعة'],mtype:['Material','نوع المادة'],thk:['Thickness','السماكة'],gas:['Gas','الغاز'],nest:['Nesting','التعشيش'],pps:['Parts per sheet','قطع لكل لوح'],shn:['Sheets needed','عدد الألواح'],use:['Sheet use','استغلال اللوح'],cl2:['Cut length','طول القص'],pie:['Pierces','عدد الثقوب'],time:['Cutting time','وقت القص'],showt:['Show the cutting time on the quote','إظهار وقت القص في عرض السعر'],
 sub:['Subtotal','المجموع'],vatR:['VAT','الضريبة'],total:['Total','المجموع الكلي'],ppR:['Price per part','سعر القطعة'],
 prep:['Prepared by','أعدّه'],appr:['Client approval','موافقة الزبون'],made:['Made with Dr.Machine Laser Help · app.drmachine.shop','صُنع بتطبيق Dr.Machine Laser Help · app.drmachine.shop'],
 wait:['Making the PDF…','جارٍ إنشاء الملف…'],done:['Quote saved.','تم حفظ عرض السعر.'],err:['Could not make the PDF. Try again.','تعذّر إنشاء الملف. حاول مجدداً.'],noco:['Type your company name first.','اكتب اسم شركتك أولاً.']
};
function T(k){return TX[k][AR()?1:0]}
function QON(){try{return localStorage.getItem('drm-qon')==='1'}catch(e){return false}}
function NON(){try{return localStorage.getItem('drm-nestOn')==='1'}catch(e){return false}}
var PAY=[['100% cash on delivery.','100% نقداً عند التسليم.'],['50% advance, balance on delivery.','50% دفعة مسبقة، والباقي عند التسليم.'],['100% advance before cutting.','100% دفعة مسبقة قبل القص.'],['30% advance, balance on delivery.','30% دفعة مسبقة، والباقي عند التسليم.'],['Payment within 7 days after delivery.','الدفع خلال 7 أيام بعد التسليم.'],['Payment within 30 days after delivery.','الدفع خلال 30 يوماً بعد التسليم.'],['Payment by bank transfer, Whish or OMT.','الدفع بتحويل مصرفي أو Whish أو OMT.']];
function co(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
function saveCo(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function num(id){var v=parseFloat(String(($(id)||{}).value||'').replace(',','.'));return isFinite(v)?v:0}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function job(){
  var N=window._drmNestReal||window.NEST,C=window.CR;if(!C||!C.Q)return null;if(NON()&&(!N||!N.sheets))return null;if(!N){var m0=document.querySelector('#dtPanel .dtk');N={w:0,h:0,sheets:0,per:0,useAll:0};var sz=m0&&m0.innerText.match(/([\d.]+)\s*×\s*([\d.]+)\s*mm/);if(sz){N.w=+sz[1];N.h=+sz[2]}}
  var f=document.querySelector('#dtPanel .dtk b');var name=f?f.innerText.replace(/\.(dxf|pdf)$/i,''):'Part';
  var sel=function(i){var e=$(i);return e&&e.selectedOptions[0]?e.selectedOptions[0].text:''};
  return {name:name,q:C.Q,w:N.w,h:N.h,mat:sel('cM'),th:($('cT')||{}).value||'',gas:sel('cG'),kw:($('cP')||{}).value||'',
    nest:NON(),min:NON()?C.totMin:(C.partMin||0)*C.Q,L:C.L*C.Q,H:Math.round(C.H*C.Q),sheets:N.sheets,per:N.per,use:N.useAll,SL:num('nsL')||3000,SW:num('nsW')||1500};
}
function fmtMin(m){var A=AR();if(m<1)return Math.round(m*60)+(A?' ثانية':' s');var h=Math.floor(m/60),mm=(m-h*60).toFixed(1);if(mm==='60.0'){h++;mm='0.0'}return (h?h+(A?' ساعة ':' h '):'')+mm+(A?' دقيقة':' min')}
function pct(u){return (u<1?u.toFixed(2):u<10?u.toFixed(1):u.toFixed(0))+'%'}
function money(v){return '$'+(Math.round(v*100)/100).toFixed(2)}
function calc(j){
  var m=(document.querySelector('#qMode .on')||{}).dataset;m=m?m.m:'job';
  var mp=num('qMat'),mu=($('qMatU')||{}).value||'sheet',ns=j.nest&&j.sheets>0?j.sheets:1,mat=mu==='sheet'?mp*ns:mp,cut=num('qCut'),ext=num('qExt'),vat=num('qVat'),sub;
  if(m==='part'){cut=num('qPP')*j.q;}
  if(m==='min'){cut=num('qPM')*j.min;}
  sub=mat+cut+ext;var v=sub*vat/100;return {mode:m,mp:mp,mu:mu,ns:ns,mat:mat,cut:cut,ext:ext,vat:vat,sub:sub,v:v,tot:sub+v,pp:(sub+v)/j.q};
}
var built=false;
function build(){
  var host=$('dtPanel');if(!host)return;var old=$('qPanel');if(old)old.remove();
  var c=co(),p=document.createElement('div');p.id='qPanel';p.className='panel';p.style.marginTop='16px';
  var L=function(k,id,v,ph,im){return '<label>'+T(k)+'<input id="'+id+'" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'"'+(im?' inputmode="'+im+'"':'')+' style="min-height:44px"></label>'};
  p.innerHTML='<h2 style="display:flex;align-items:center;gap:10px">'+T('t')+'<span style="background:#2fbf71;color:#fff;border-radius:20px;font-size:12px;padding:3px 10px">NEW</span></h2>'
   +'<p class="note" style="margin:0 0 12px">'+T('s')+'</p><label id="qOnL" style="display:flex;align-items:center;gap:12px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 12px;cursor:pointer;font-size:15px"><input type="checkbox" id="qOn" style="width:22px;height:22px;accent-color:#d71920;flex:none"'+(QON()?' checked':'')+'><b>'+T('qon')+'</b></label><div id="qBody"'+(QON()?'':' hidden')+'></div>';
  host.insertAdjacentElement('afterend',p);
  $('qOn').onchange=function(){try{localStorage.setItem('drm-qon',this.checked?'1':'0')}catch(e){}$('qBody').hidden=!this.checked;if(this.checked)upd()};
  var body=$('qBody');
  body.innerHTML='<div id="qNeed" class="note"></div><div id="qMain">'
   +'<div id="qSum" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"></div>'
   +'<div style="display:flex;gap:12px;align-items:flex-end"><div id="qLogo" style="width:56px;height:56px;border-radius:12px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;color:#fff;background:#1e5aa8;overflow:hidden;cursor:pointer" title="'+T('logo')+'"></div><div class="form" style="flex:1;margin:0">'+L('co','qCo',c.n||'','')+'</div></div>'
   +'<input type="file" id="qLogoIn" accept="image/*" hidden><div style="display:flex;gap:10px;align-items:center;margin-top:8px"><button class="btn" id="qLogoB" type="button" style="min-height:40px;padding:8px 12px;font-size:14px;white-space:nowrap">'+T('addlogo')+'</button><button class="btn" id="qLogoX" type="button" style="min-height:40px;padding:8px 12px;font-size:14px;white-space:nowrap" hidden>'+T('rmlogo')+'</button><span class="note" style="font-size:12px">'+T('logoh')+'</span></div>'
   +'<div class="form" style="margin-top:10px">'+L('coi','qCoI',c.i||'','+961 …')+L('cl','qCl','','')+'</div>'
   +'<div style="margin:12px 0 4px;font-size:14px">'+T('mode')+'</div><div class="chips" id="qMode"><button class="chip on" data-m="job" type="button">'+T('job')+'</button><button class="chip" data-m="part" type="button">'+T('part')+'</button><button class="chip" data-m="min" type="button">'+T('min')+'</button></div>'
   +'<label id="qTimeW" style="display:flex;gap:10px;align-items:center;margin-top:12px;font-size:15px;cursor:pointer"><input type="checkbox" id="qTime" style="width:22px;height:22px;flex:none">'+T('showt')+'</label>'
   +'<div class="form" style="margin-top:10px"><label>'+T('matu')+'<select id="qMatU" style="min-height:44px"><option value="sheet">'+T('psheet')+'</option><option value="total">'+T('ptotal')+'</option></select></label><span id="qJobF">'+L('mat','qMat','','0','decimal')+L('cut','qCut','','0','decimal')+'</span>'
   +'<span id="qPartF" hidden>'+L('mat','qMat2','','0','decimal')+L('ppart','qPP',c.pp||'','0','decimal')+'</span>'
   +'<span id="qMinF" hidden>'+L('mat','qMat3','','0','decimal')+L('pmin','qPM',c.pm||'','0','decimal')+'</span>'
   +'<div id="qMatH" class="note" style="grid-column:1/-1;margin:-4px 0 4px;color:#5bd16f;font-weight:600"></div>'+L('ext','qExt','','0','decimal')+L('vat','qVat',c.v!=null?c.v:'11','','decimal')+L('val','qVal',c.d||'7','','numeric')
   +'<label>'+T('pay')+'<select id="qPay" style="min-height:44px"><option value="">'+T('payc')+'</option>'+PAY.map(function(p,i){return '<option value="'+i+'">'+p[AR()?1:0]+'</option>'}).join('')+'</select></label>'+'<label>'+T('terms')+'<textarea id="qTerms" rows="2" style="min-height:44px">'+esc(c.t!=null?c.t:T('termsD'))+'</textarea></label></div>'
   +'<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);margin-top:14px;padding-top:12px"><span class="note" id="qPPt"></span><b id="qTot" style="font-size:26px"></b></div>'
   +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn fill" id="qPdf" type="button">'+T('pdf')+'</button><button class="btn" id="qWa" type="button">'+T('wa')+'</button></div><div id="qMsg" class="note" style="margin-top:8px"></div></div>';
  // keep the 3 material inputs in sync
  ['qMat','qMat2','qMat3'].forEach(function(id){$(id).addEventListener('input',function(e){['qMat','qMat2','qMat3'].forEach(function(o){if(o!==id)$(o).value=e.target.value});upd()})});
  $('qMode').onclick=function(e){var b=e.target.closest('.chip');if(!b)return;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});$('qJobF').hidden=b.dataset.m!=='job';$('qPartF').hidden=b.dataset.m!=='part';$('qMinF').hidden=b.dataset.m!=='min';$('qTimeW').style.display=b.dataset.m==='min'?'none':'flex';upd()};
  try{$('qTime').checked=localStorage.getItem('drm-qtime')==='1'}catch(e){}
  try{var mu0=localStorage.getItem('drm-qmatu');if(mu0)$('qMatU').value=mu0}catch(e){}
  $('qMatU').onchange=upd;
  $('qTime').onchange=function(){try{localStorage.setItem('drm-qtime',this.checked?'1':'0')}catch(e){}};
  body.addEventListener('input',upd);
  $('qPay').onchange=function(){var i=this.value;if(i==='')return;var tx=PAY[+i][AR()?1:0],ta=$('qTerms');var add=$('qVal').value?(AR()?' صالح لمدة '+$('qVal').value+' أيام.':' Prices valid for '+$('qVal').value+' days.'):'';ta.value=tx+add;upd();this.value=''};
  $('qLogo').onclick=$('qLogoB').onclick=function(){$('qLogoIn').click()};$('qLogoX').onclick=function(){var o=co();delete o.logo;saveCo(o);$('qLogoIn').value='';logo()};
  $('qLogoIn').onchange=function(e){var f=e.target.files[0];if(!f)return;var img=new Image(),r=new FileReader();r.onload=function(){img.onload=function(){var cv=document.createElement('canvas'),s=Math.min(1,240/Math.max(img.width,img.height));cv.width=Math.round(img.width*s);cv.height=Math.round(img.height*s);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);var o=co();o.logo=cv.toDataURL('image/png');saveCo(o);logo()};img.src=r.result};r.readAsDataURL(f)};
  $('qPdf').onclick=function(){make(false)};$('qWa').onclick=function(){make(true)};
  logo();upd();built=true;
}
function logo(){var c=co(),e=$('qLogo');if(!e)return;var B=$('qLogoB'),X=$('qLogoX');if(B)B.textContent=T(c.logo?'chlogo':'addlogo');if(X)X.hidden=!c.logo;if(c.logo){e.style.background='#fff';e.innerHTML='<img src="'+c.logo+'" style="max-width:100%;max-height:100%">'}else{e.style.background='#1e5aa8';e.textContent=ini(($('qCo')||{}).value||c.n||'')||'+'}}
function ini(s){return s.trim().split(/\s+/).slice(0,2).map(function(w){return w[0]||''}).join('').toUpperCase()}
function upd(){
  var j=job();if(!$('qMain'))return;$('qNeed').textContent=j?'':T('need');$('qMain').style.display=j?'':'none';if(!j)return;
  var box=function(a,b){return '<div style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:9px 10px"><small class="note" style="display:block">'+a+'</small><b>'+esc(b)+'</b></div>'};
  $('qSum').innerHTML=box(T('jobL'),j.name)+box(AR()?'الكمية':'Quantity',j.q+' '+T('parts'))+box(AR()?'المادة':'Material',j.mat+' '+j.th+' mm')+box(T('time'),fmtMin(j.min))+(j.nest?box(T('shn'),j.sheets+' × '+j.SL+'×'+j.SW)+box(T('use'),pct(j.use)):'');
  var r=calc(j);$('qTot').textContent=money(r.tot);var mh=$('qMatH');if(mh){mh.style.color='#5bd16f';mh.textContent=r.mu==='sheet'&&r.mp>0?(j.nest?(AR()?r.ns+' '+T(r.ns==1?'sheet':'sheets')+' × '+money(r.mp)+' = '+money(r.mat):r.ns+' '+T(r.ns==1?'sheet':'sheets')+' × '+money(r.mp)+' = '+money(r.mat)):(mh.style.color='#ffb020',AR()?'شغّل التعشيش ليُحسب عدد الألواح. الآن محسوب لوح واحد.':'Turn on nesting to count the sheets. Now counted as 1 sheet.')):''}try{localStorage.setItem('drm-qmatu',r.mu)}catch(e){}$('qPPt').innerHTML=T('tot')+'<br>'+money(r.pp)+' '+T('pp');
  if(!$('qLogo').querySelector('img'))logo();
  var c=co();c.n=$('qCo').value;c.i=$('qCoI').value;c.v=$('qVat').value;c.d=$('qVal').value;c.t=$('qTerms').value;c.pp=$('qPP').value;c.pm=$('qPM').value;saveCo(c);
}
function loadPDF(){return window.jspdf?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function loadImg(src){return new Promise(function(ok){if(!src)return ok(null);var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=src})}
function page(j,r,c,img,dimg){var showT=r.mode==='min'||!!(document.getElementById('qTime')||{}).checked;
  var W=1240,H=1754,cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),ar=AR(),BL='#1e5aa8';
  var F=function(sz,b){g.font=(b?'700 ':'')+sz+'px Arial, "Segoe UI", Tahoma, sans-serif'};
  var X=function(x){return ar?W-x:x};
  var t=function(s,x,y,sz,b,col,al){s=String(s==null?'':s);if(ar)s=s.replace(/[A-Za-z0-9$₂][A-Za-z0-9$₂.,:×%+\-\/ ]*[A-Za-z0-9$₂%]|[0-9$]/g,function(m){return '\u2066'+m+'\u2069'});F(sz,b);g.fillStyle=col||'#1a1b1e';g.direction=ar?'rtl':'ltr';g.textAlign=al==='r'?(ar?'left':'right'):(al==='c'?'center':(ar?'right':'left'));g.fillText(s,X(x),y)};
  g.fillStyle='#fff';g.fillRect(0,0,W,H);var M=86;
  // header
  if(img){var s=Math.min(110/img.width,110/img.height);g.drawImage(img,ar?W-M-img.width*s:M,70,img.width*s,img.height*s)}
  else{g.fillStyle=BL;var lx=ar?W-M-110:M;g.beginPath();g.roundRect?g.roundRect(lx,70,110,110,20):g.rect(lx,70,110,110);g.fill();F(44,1);g.fillStyle='#fff';g.textAlign='center';g.direction='ltr';g.fillText(ini(c.n)||'Q',lx+55,141)}
  t(c.n,M+130,112,36,1);t(c.i||'',M+130,152,20,0,'#666');
  t(T('QUOTE'),W-M,112,50,1,BL,'r');var qn=(+localStorage.getItem('drm-qn')||0)+1,d=new Date(),dd=function(x){return ('0'+x.getDate()).slice(-2)+'/'+('0'+(x.getMonth()+1)).slice(-2)+'/'+x.getFullYear()};
  var vd=new Date(d.getTime()+(+c.d||7)*864e5);r.qn='Q-'+d.getFullYear()+'-'+('000'+qn).slice(-4);
  t(T('no')+' '+r.qn,W-M,150,20,0,'#555','r');t(T('date')+': '+dd(d),W-M,178,20,0,'#555','r');t(T('until')+': '+dd(vd),W-M,206,20,0,'#555','r');
  g.fillStyle=BL;g.fillRect(M,232,W-2*M,5);
  t(T('for').toUpperCase(),M,286,16,0,'#888');t(r.client||'—',M,322,30,1);
  t(T('jobL').toUpperCase(),W-M,286,16,0,'#888','r');t(j.name+' · '+j.q+' '+T('parts'),W-M,322,24,1,'#1a1b1e','r');
  // table
  var y=372;g.fillStyle='#f0f3f7';g.fillRect(M,y,W-2*M,50);t(T('desc').toUpperCase(),M+16,y+33,17,1,'#555');t(T('det').toUpperCase(),M+330,y+33,17,1,'#555');t(T('amt').toUpperCase(),W-M-16,y+33,17,1,'#555','r');
  var rows=[[T('matR'),j.mat+' '+j.th+' mm'+(j.nest?' · '+j.sheets+' '+T(j.sheets==1?'sheet':'sheets')+' '+j.SL+'×'+j.SW+(r.mu==='sheet'&&r.mp>0?' × '+money(r.mp):''):''),r.mat],[T('cutR'),j.q+' '+T('parts')+(showT?' · '+fmtMin(j.min):'')+' · '+j.gas,r.cut]];
  if(r.ext)rows.push([T('extR'),'',r.ext]);
  y+=32;rows.forEach(function(rw){y+=58;t(rw[0],M+16,y,22);t(rw[1],M+330,y,20,0,'#333');t(money(rw[2]),W-M-16,y,22,0,'#1a1b1e','r');g.fillStyle='#e5e7eb';g.fillRect(M,y+22,W-2*M,2)});
  // part drawing + nest image side by side, then info
  y+=60;var gap=30,bw=j.nest?(W-2*M-gap)/2:(W-2*M),bh=330,bx1=ar?W-M-bw:M,bx2=ar?M:M+bw+gap;
  var box=function(x,lab){g.strokeStyle='#e5e7eb';g.lineWidth=2;g.strokeRect(x,y,bw,bh);g.fillStyle='#f6f8fb';g.fillRect(x+1,y+1,bw-2,40);t(lab,ar?W-(x+bw-16):x+16,y+28,17,1,'#555')};
  var fit=function(im,iwid,ihei,x,bold){var s=Math.min((bw-30)/iwid,(bh-80)/ihei),iw=Math.round(iwid*s),ih=Math.round(ihei*s),src=im;if(bold){var tc=document.createElement('canvas');tc.width=iw;tc.height=ih;var tg=tc.getContext('2d');tg.fillStyle='#fff';tg.fillRect(0,0,iw,ih);tg.imageSmoothingQuality='high';tg.globalCompositeOperation='darken';var o=bold,st=[];for(var dx=-o;dx<=o;dx+=0.5)for(var dy=-o;dy<=o;dy+=0.5)if(dx*dx+dy*dy<=o*o)st.push([dx,dy]);st.forEach(function(p){tg.drawImage(im,p[0],p[1],iw,ih)});var id=tg.getImageData(0,0,iw,ih),d=id.data;for(var i=0;i<d.length;i+=4){var v=(d[i]+d[i+1]+d[i+2])/3;if(v<235){var k=v<200?0.25:0.6;d[i]=d[i]*k;d[i+1]=d[i+1]*k;d[i+2]=d[i+2]*k}}tg.putImageData(id,0,0);src=tc}g.drawImage(src,x+(bw-iw)/2,y+48+(bh-56-ih)/2,iw,ih)};
  if(!j.nest)bx1=M;box(bx1,T('drw')+' · '+j.w.toFixed(0)+' × '+j.h.toFixed(0)+' mm');if(j.nest)box(bx2,T('nest')+' · '+j.SL+' × '+j.SW+' mm');
  if(dimg)fit(dimg,dimg.width,dimg.height,bx1,1.6);
  var nc=j.nest&&document.querySelector('#nsOut canvas');if(nc)fit(nc,nc.width,nc.height,bx2);
  y+=bh+20;
  var info=[[T('mtype'),j.mat],[T('thk'),j.th+' mm'],[T('gas'),j.gas]].concat(j.nest?[[T('pps'),j.per],[T('shn'),j.sheets+' × '+j.SL+' × '+j.SW+' mm'],[T('use'),pct(j.use)]]:[]).concat([[T('cl2'),(j.L).toFixed(1)+' m'],[T('pie'),j.H]].concat(showT?[[T('time'),fmtMin(j.min)]]:[]));
  var cw=(W-2*M)/3;
  info.forEach(function(it,i){var c0=i%3,r0=Math.floor(i/3),x0=M+c0*cw,yy=y+r0*64;g.fillStyle='#f6f8fb';g.fillRect(ar?W-x0-cw+8:x0,yy,cw-8,56);t(it[0],x0+14,yy+23,15,0,'#666');t(String(it[1]),x0+14,yy+47,20,1,'#1a1b1e')});
  y+=Math.ceil(info.length/3)*64;
  // totals
  y+=40;var tx=W-M-440;var line=function(a,b,big){t(a,tx,y,big?32:21,big,big?BL:'#333');t(b,W-M,y,big?32:21,big,big?BL:'#333','r')};
  if(ar)tx=M+440;
  line(T('sub'),money(r.sub));y+=40;line(T('vatR')+' '+r.vat+'%',money(r.v));y+=22;g.fillStyle=BL;g.fillRect(ar?M:W-M-440,y,440,4);y+=48;line(T('total'),money(r.tot),1);y+=36;t(T('ppR')+' '+money(r.pp),W-M,y,18,0,'#777','r');
  // terms + signatures
  y+=70;if(c.t){t(T('termsP')+':',M,y,19,1,'#444');var words=c.t.split(' '),ln='',yy=y;F(19,0);words.forEach(function(w){var test=ln?ln+' '+w:w;if(g.measureText(test).width>W-2*M-140){t(ln,M+110,yy,19,0,'#555');ln=w;yy+=28}else ln=test});t(ln,M+110,yy,19,0,'#555');y=yy}
  y+=120;g.fillStyle='#aaa';g.fillRect(M,y,360,2);g.fillRect(W-M-360,y,360,2);t(T('prep'),M,y+30,18,0,'#777');t(T('appr'),W-M,y+30,18,0,'#777','r');
  g.fillStyle='#eee';g.fillRect(M,H-80,W-2*M,2);t(c.n,M,H-48,15,0,'#9aa0a7');t(T('made'),W-M,H-48,15,0,'#9aa0a7','r');
  return cv;
}
function make(share){
  var j=job(),msg=$('qMsg');if(!j)return;var c=co();if(!(c.n||'').trim()){msg.textContent=T('noco');$('qCo').focus();return}
  var r=calc(j);r.client=$('qCl').value.trim();msg.textContent=T('wait');
  var dp=null;try{var dd=window.drawingPng&&drawingPng(1800,1320);dp=dd&&dd.d}catch(e){}
  Promise.all([loadPDF(),loadImg(c.logo),loadImg(dp)]).then(function(a){
    var cv=page(j,r,c,a[1],a[2]);var P=new window.jspdf.jsPDF({unit:'mm',format:'a4'});P.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297);
    localStorage.setItem('drm-qn',String((+localStorage.getItem('drm-qn')||0)+1));
    var fn=(r.qn+' '+(r.client||j.name)).replace(/[^\w؀-ۿ .-]+/g,'').trim()+'.pdf';var blob=P.output('blob'),file=new File([blob],fn,{type:'application/pdf'});
    if(share&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:fn}).catch(function(){});msg.textContent=T('done');return}
    var u=URL.createObjectURL(blob),a2=document.createElement('a');a2.href=u;a2.download=fn;document.body.appendChild(a2);a2.click();a2.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);
    if(share){var tx=(AR()?'عرض سعر ':'Quote ')+r.qn+' · '+j.name+' · '+j.q+' '+T('parts')+' · '+T('total')+' '+money(r.tot);window.open('https://wa.me/?text='+encodeURIComponent(tx),'_blank')}
    msg.textContent=T('done');
  }).catch(function(){msg.textContent=T('err')});
}
var last='';
function tick(){
  if(!$('dtPanel'))return;var lang=document.documentElement.lang;
  if(!$('qPanel')||last!==lang){last=lang;build();return}
  var j=job(),k=j?[j.q,j.sheets,j.nest,(j.min).toFixed(2),j.name,j.mat,j.th].join():'';if(k!==tick.k){tick.k=k;upd()}
}
setInterval(tick,1200);tick();
})();
/* one margin field for all 4 sides of the nest */
(function(){
var IDS=['nsMR','nsMT','nsMB'];
function ar(){return document.documentElement.lang==='ar'}
function setup(){
  var L=document.getElementById('nsML');if(!L)return;
  var lab=L.parentElement;
  if(!L.dataset.one){
    L.dataset.one='1';
    L.addEventListener('input',sync);L.addEventListener('change',sync);
    IDS.forEach(function(id){var e=document.getElementById(id);if(e)e.parentElement.style.display='none'});
    sync();
  }
  var txt=ar()?'الهامش من كل الجهات (مم)':'Margin, all sides (mm)';
  if(lab.firstChild&&lab.firstChild.nodeType===3&&lab.firstChild.nodeValue!==txt)lab.firstChild.nodeValue=txt;
  IDS.forEach(function(id){var e=document.getElementById(id);if(e&&e.parentElement.style.display!=='none')e.parentElement.style.display='none'});
}
function sync(){
  var L=document.getElementById('nsML');if(!L)return;
  IDS.forEach(function(id){var e=document.getElementById(id);if(e&&e.value!==L.value){e.value=L.value;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}});
}
setInterval(setup,700);setup();
})();
/* total cutting time visible + report heading */
(function(){
function ar(){return document.documentElement.lang==='ar'}
function fm(m){var A=ar();if(m<1)return (m*60).toFixed(1).replace(/\.0$/,'')+(A?' ثانية':' s');var h=Math.floor(m/60),mm=(m-h*60).toFixed(1);if(mm==='60.0'){h++;mm='0.0'}return (h?h+(A?' ساعة ':' h '):'')+mm+(A?' دقيقة':' min')}
function bar(id,after){
  var e=document.getElementById(id);if(e)return e;var a=document.getElementById(after);if(!a)return null;
  e=document.createElement('div');e.id=id;e.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;background:#d71920;color:#fff;border-radius:14px;padding:14px 16px;margin:12px 0';
  a.insertAdjacentElement('afterend',e);return e;
}
function tick(){
  var C=window.CR,N=window.NEST,dt=document.getElementById('dtTime');
  var ok=C&&C.totMin&&dt&&dt.offsetParent&&document.querySelector('#dtPanel .dtk');
  ['qTotA','qTotB','qTotC'].forEach(function(id){var e=document.getElementById(id);if(e&&!ok)e.style.display='none'});
  if(ok){
    var sh=N&&N.sheets?N.sheets:0,html='<div style="white-space:nowrap"><div style="font-size:13px;opacity:.9">'+(ar()?'وقت القص الكلي':'Total cutting time')+'</div><div style="font-size:13px;opacity:.9">'+C.Q+(ar()?' قطعة':(C.Q==1?' part':' parts'))+(sh?' · '+sh+(ar()?(sh==1?' لوح':' ألواح'):(sh==1?' sheet':' sheets')):'')+'</div></div><b style="font-size:28px;white-space:nowrap">'+fm(C.totMin)+'</b>';
    var plain=(C.partMin||0)*C.Q,save=plain-C.totMin,ce=save>0.004;
    var mk=function(min,extra){return '<div style="white-space:nowrap"><div style="font-size:13px;opacity:.9">'+(ar()?'وقت القص الكلي':'Total cutting time')+'</div><div style="font-size:13px;opacity:.9">'+C.Q+(ar()?' قطعة':(C.Q==1?' part':' parts'))+(sh?' · '+sh+(ar()?(sh==1?' لوح':' ألواح'):(sh==1?' sheet':' sheets')):'')+'</div>'+(extra?'<div style="font-size:12px;opacity:.95;margin-top:2px">'+extra+'</div>':'')+'</div><b style="font-size:28px;white-space:nowrap">'+fm(min)+'</b>'};
    var mx=!!(window.MXON&&window.MXON()),hA='<div style="white-space:nowrap"><div style="font-size:13px;opacity:.9">'+(mx?(ar()?'متوسط وقت القطعة':'Average time per part'):(ar()?'وقت قص القطعة الواحدة':'Cutting time for 1 part'))+'</div><div style="font-size:13px;opacity:.9">'+(ar()?'الوقت الكلي لكل القطع في الأسفل':'Total for all parts: see below')+'</div></div><b style="font-size:28px;white-space:nowrap">'+fm(C.partMin||0)+'</b>',hB=mk(C.totMin,ce?(ar()?'مع القص بالحافة المشتركة: توفير '+fm(save):'With co-edge: saves '+fm(save)):'');
    var eA=bar('qTotA','dtTime'),eB=bar('qTotB','nsOut');
    if(eA){eA.style.display='flex';if(eA.innerHTML!==hA)eA.innerHTML=hA}
    var on=localStorage.getItem('drm-nestOn')==='1',nf=document.querySelector('#dtRes .nest .nsf');
    if(eB){eB.style.display=on?'flex':'none';if(eB.innerHTML!==hB)eB.innerHTML=hB}
    var eC=document.getElementById('qTotC');if(!eC&&nf){eC=document.createElement('div');eC.id='qTotC';eC.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;background:#d71920;color:#fff;border-radius:14px;padding:14px 16px;margin:12px 0';nf.insertAdjacentElement('afterend',eC)}
    if(eC){var sh0=sh;sh=0;var hC=mk(plain,'');sh=sh0;eC.style.display=on?'none':'flex';if(eC.innerHTML!==hC)eC.innerHTML=hC}
    [].forEach.call(document.querySelectorAll('#dtTime table > tr'),function(r){if(r.style.display!=='none')r.style.display='none'});
  }
  var co=document.getElementById('cOut');
  if(co&&!document.getElementById('rpHead')){var h=document.createElement('div');h.id='rpHead';h.style.cssText='margin:18px 0 8px';co.insertAdjacentElement('beforebegin',h)}
  var h2=document.getElementById('rpHead');
  if(h2){var t='<h2 style="margin:0 0 4px;display:flex;align-items:center;gap:10px">'+(ar()?'تقرير الإنتاج':'Production report')+' <span style="background:#3b82c4;color:#fff;border-radius:20px;font-size:12px;padding:3px 10px">PDF</span></h2><p class="note" style="margin:0">'+(ar()?'تقرير لك وللمشغّل: وقت القص، الباراميترات، الرسمة والتعشيش. لإرسال سعر لزبونك استعمل «عرض سعر لزبوني» في الأعلى.':'A report for you and the operator: cutting time, parameters, drawing and nesting. To send a price to your client, use "Quote for my client" above.')+'</p>';if(h2.innerHTML!==t)h2.innerHTML=t}
}
setInterval(tick,800);tick();
})();

/* nesting on/off switch */
(function(){
function ar(){return document.documentElement.lang==='ar'}
function on(){try{return localStorage.getItem('drm-nestOn')==='1'}catch(e){return false}}
function apply(){
  var box=document.querySelector('#dtRes .nest');if(!box)return;
  var h3=box.querySelector('h3'),sw=document.getElementById('nsOn');
  if(!sw&&h3){
    var l=document.createElement('label');l.id='nsOnL';l.style.cssText='display:flex;align-items:center;gap:12px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:6px 0 12px;cursor:pointer;font-size:15px';
    l.innerHTML='<input type="checkbox" id="nsOn" style="width:22px;height:22px;accent-color:#d71920;flex:none"><span id="nsOnT"></span>';
    h3.insertAdjacentElement('afterend',l);sw=document.getElementById('nsOn');
    sw.addEventListener('change',function(){try{localStorage.setItem('drm-nestOn',sw.checked?'1':'0')}catch(e){}
      if(!sw.checked){var ce=document.getElementById('nsCE');if(ce&&ce.checked){ce.checked=false;ce.dispatchEvent(new Event('change',{bubbles:true}));ce.dispatchEvent(new Event('input',{bubbles:true}))}}
      apply()});
  }
  if(!sw)return;var o=on();if(sw.checked!==o)sw.checked=o;
  var t=document.getElementById('nsOnT'),tx=ar()?'<b>اعمل تعشيش على لوح</b><br><small class="note">عدد الألواح، استغلال اللوح وملف DXF لـ CypCut. اتركه بدون إشارة لحساب وقت القطع فقط.</small>':'<b>Nest the parts on a sheet</b><br><small class="note">Sheets needed, sheet use and the DXF for CypCut. Leave it off to get only the cutting time for your parts.</small>';
  if(t&&t.innerHTML!==tx)t.innerHTML=tx;
  var show=function(el,v){if(el&&el.style.display!==(v?'':'none'))el.style.display=v?'':'none'};
  show(box.querySelector('.nss'),o);show(document.getElementById('nsOut'),o);
  [].forEach.call(box.querySelectorAll(':scope > p.note'),function(p){show(p,o)});
  var nf=box.querySelector('.nsf');
  if(nf)[].forEach.call(nf.children,function(c){if(c.querySelector&&c.querySelector('#nsMR,#nsMT,#nsMB'))return;var keep=c.querySelector&&c.querySelector('#nsQ');if(!keep&&c.id!=='qTotC')show(c,o)});
}
setInterval(apply,600);apply();
})();

/* production report: leave the nesting out when nesting is off */
(function(){
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#cPdf,#cPdfSh');if(!b)return;
  var on=false;try{on=localStorage.getItem('drm-nestOn')==='1'}catch(x){}
  if(on||!window.NEST)return;
  window._drmNestKeep=window.NEST;window.NEST=null;
  setTimeout(function(){if(window.NEST==null)window.NEST=window._drmNestKeep},10000);
},true);
})();

/* when nesting is off, the whole app (times, report) works as if there is no nest */
(function(){
var real=window.NEST;
function off(){try{return localStorage.getItem('drm-nestOn')!=='1'}catch(e){return true}}
try{Object.defineProperty(window,'NEST',{configurable:true,get:function(){return off()?null:real},set:function(v){real=v}});
Object.defineProperty(window,'_drmNestReal',{configurable:true,get:function(){return real}})}catch(e){}
var last=off();
setInterval(function(){var o=off();if(o!==last){last=o;var q=document.getElementById('nsQ');if(q){q.dispatchEvent(new Event('input',{bubbles:true}));q.dispatchEvent(new Event('change',{bubbles:true}))}
  var c=document.getElementById('cQ');if(c){c.dispatchEvent(new Event('input',{bubbles:true}))}}},400);
})();

/* DWG drawings: turn DWG into DXF in the phone (free LibreDWG reader, loaded only when a DWG is opened) */
(function(){
var VER='0.9.11',BASES=['https://cdn.jsdelivr.net/npm/@mlightcad/libredwg-web@'+VER+'/wasm/','https://unpkg.com/@mlightcad/libredwg-web@'+VER+'/wasm/'];
var modP=null;
function ar(){return document.documentElement.lang==='ar'}
function getMod(){
  if(!modP){modP=(async function(){var err;for(var i=0;i<BASES.length;i++){var b=BASES[i];try{var m=await import(b+'libredwg-web.js');return await m.default({locateFile:function(p){return b+p}})}catch(e){err=e}}throw err||new Error('dwg')})();
    modP.catch(function(){modP=null})}
  return modP}
async function isDwg(f){
  if(/\.dwg$/i.test(f.name||''))return true;
  try{var h=new TextDecoder().decode(await f.slice(0,6).arrayBuffer());return /^AC1\d{3}$/.test(h)}catch(e){return false}}
function msg(html){var r=document.getElementById('dtRes');if(r)r.innerHTML=html}
function failMsg(){
  msg('<p class="note" style="color:#ff8a80">'+(ar()
   ?'تعذّر فتح ملف DWG هذا. احفظ الرسمة بصيغة DXF (في AutoCAD أو CypCut: حفظ باسم ← DXF) ثم أضفها من جديد.'
   :'Could not open this DWG file. Please save the drawing as DXF (in AutoCAD or CypCut: Save As → DXF) and add it again.')+'</p>')}
async function dwgToDxf(f){
  var mod=await getMod();
  var buf=new Uint8Array(await f.arrayBuffer());
  var inN='drm_in.dwg',outN='drm_out.dxf';
  try{
    mod.FS.writeFile(inN,buf);
    var code=mod.dwg_write_dxf(inN,outN);
    var ok=mod.FS.analyzePath(outN,false).exists;
    if(!ok)throw new Error('dwg '+code);
    var out=mod.FS.readFile(outN);
    if(!out||out.length<200||(code&128))throw new Error('dwg '+code);
    return out;
  }finally{try{mod.FS.unlink(inN)}catch(e){}try{mod.FS.unlink(outN)}catch(e){}}}
var busy=false;
function feed(bytes,name){
  var inp=document.getElementById('dtIn');if(!inp)return;
  var dt=new DataTransfer();dt.items.add(new File([bytes],name,{type:'application/dxf'}));
  inp.files=dt.files;inp._drmDxf=true;inp.dispatchEvent(new Event('change',{bubbles:true}));inp._drmDxf=false;
  var n=0,t=setInterval(function(){var r=document.getElementById('dtRes');var s=r?r.innerText||'':'';
    if(/Could not read|تعذّر|تعذر/.test(s)){clearInterval(t);failMsg()}else if(++n>20)clearInterval(t)},150)}
async function openDwg(f){
  if(busy)return;busy=true;
  msg('<p class="note">'+(ar()?'جارٍ فتح رسمة DWG… (أول مرة تحتاج إنترنت وتأخذ بضع ثوانٍ)':'Opening DWG drawing… (the first time needs internet and takes a few seconds)')+'</p>');
  try{var dxf=await dwgToDxf(f);var name=(f.name&&f.name!=='drawing')?f.name:'drawing.dwg';feed(dxf,name)}
  catch(e){failMsg()}
  finally{busy=false}}
document.addEventListener('change',function(e){
  var inp=e.target;if(!inp||inp.id!=='dtIn'||inp._drmDxf)return;
  var f=inp.files&&inp.files[0];if(!f)return;
  if(/\.dwg$/i.test(f.name||'')){e.stopImmediatePropagation();e.preventDefault();openDwg(f);return}
},true);
/* DWG shared from WhatsApp (Android app) */
(async function(){try{
  if(!('caches' in window))return;
  var c=await caches.open('drm-share'),r=await c.match('shared-file');if(!r)return;
  var blob=await r.clone().blob(),name=decodeURIComponent(r.headers.get('x-name')||'drawing');
  var f=new File([blob],name);if(!(await isDwg(f)))return;
  await c.delete('shared-file');
  if(/[?&]shared=1/.test(location.search))history.replaceState(null,'',location.pathname+'#calc');
  var go=function(){location.hash='#calc';openDwg(f);setTimeout(function(){var x=document.getElementById('dtRes');if(x)x.scrollIntoView({behavior:'smooth',block:'center'})},400)};
  if(document.readyState==='complete')go();else addEventListener('load',function(){setTimeout(go,300)});
}catch(e){}})();
/* button text and file types */
function ui(){
  var inp=document.getElementById('dtIn');
  if(inp&&inp.accept.indexOf('.dwg')<0)inp.accept='.dxf,.dwg,.pdf,application/pdf,image/vnd.dxf,application/dxf,image/vnd.dwg,image/x-dwg,application/acad,application/x-dwg';
  var lb=document.querySelector('label[for=dtIn]');
  if(lb){var t=lb.textContent;
    if(t.indexOf('DWG')<0){
      if(/DXF or PDF/.test(t))lb.textContent=t.replace('DXF or PDF','DXF, DWG or PDF');
      else if(/DXF أو PDF/.test(t))lb.textContent=t.replace('DXF أو PDF','DXF أو DWG أو PDF');}}
  var nt=inp&&inp.nextElementSibling;
  if(nt&&nt.classList.contains('note')){var s=nt.textContent;
    if(s.indexOf('DWG')<0){
      if(/DXF or PDF/.test(s))nt.textContent=s.replace('DXF or PDF','DXF, DWG or PDF');
      else if(/DXF أو PDF/.test(s))nt.textContent=s.replace('DXF أو PDF','DXF أو DWG أو PDF');}}
}
setInterval(ui,700);ui();
})();

/* big-screen nest preview */
(function(){
function ar(){return document.documentElement.lang==='ar'}
var st={i:0,z:1};
function sheets(){try{return window.drmNestSheets?window.drmNestSheets():[]}catch(e){return []}}
function open(i){var S=sheets();if(!S.length)return;st.i=Math.max(0,Math.min(i||0,S.length-1));st.z=1;
  var o=document.getElementById('nbBig');if(!o){o=document.createElement('div');o.id='nbBig';
    o.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b0b0c;display:flex;flex-direction:column;color:#fff;font-family:inherit';
    o.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));border-bottom:1px solid #2a2a2e">'
     +'<b id="nbT" style="flex:1;font-size:15px;line-height:1.3"></b>'
     +'<button id="nbZo" type="button" style="width:44px;height:44px;border-radius:10px;border:1px solid #444;background:#1c1c1f;color:#fff;font-size:22px">−</button>'
     +'<button id="nbZi" type="button" style="width:44px;height:44px;border-radius:10px;border:1px solid #444;background:#1c1c1f;color:#fff;font-size:22px">+</button>'
     +'<button id="nbX" type="button" aria-label="Close" style="width:44px;height:44px;border-radius:10px;border:0;background:#d71920;color:#fff;font-size:22px">✕</button></div>'
     +'<div id="nbS" style="flex:1;overflow:auto;-webkit-overflow-scrolling:touch;display:flex;align-items:center;justify-content:center;padding:10px;touch-action:pan-x pan-y pinch-zoom"><img id="nbI" alt="" style="display:block;max-width:none;border-radius:6px;background:#fff"></div>'
     +'<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;padding-bottom:max(10px,env(safe-area-inset-bottom));border-top:1px solid #2a2a2e">'
     +'<button id="nbP" type="button" style="flex:1;min-height:46px;border-radius:10px;border:1px solid #444;background:#1c1c1f;color:#fff;font-size:15px"></button>'
     +'<span id="nbN" dir="ltr" style="min-width:70px;text-align:center;font-size:14px;opacity:.85"></span>'
     +'<button id="nbNx" type="button" style="flex:1;min-height:46px;border-radius:10px;border:1px solid #444;background:#1c1c1f;color:#fff;font-size:15px"></button></div>';
    document.body.appendChild(o);
    o.querySelector('#nbX').onclick=close;o.querySelector('#nbP').onclick=function(){go(-1)};o.querySelector('#nbNx').onclick=function(){go(1)};
    o.querySelector('#nbZi').onclick=function(){st.z=Math.min(6,st.z*1.5);size()};o.querySelector('#nbZo').onclick=function(){st.z=Math.max(1,st.z/1.5);size()};
    document.addEventListener('keydown',function(e){var ob=document.getElementById('nbBig');if(!ob||ob.style.display==='none')return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(ar()?-1:1);if(e.key==='ArrowLeft')go(ar()?1:-1)})}
  o.style.display='flex';document.documentElement.style.overflow='hidden';draw()}
function close(){var o=document.getElementById('nbBig');if(o)o.style.display='none';document.documentElement.style.overflow=''}
function go(d){var S=sheets();st.i=Math.max(0,Math.min(S.length-1,st.i+d));st.z=1;draw()}
function size(){var im=document.getElementById('nbI'),sc=document.getElementById('nbS');if(!im||!sc)return;var W=sc.clientWidth-20,H=sc.clientHeight-20,r=im.naturalWidth/im.naturalHeight||2,w=Math.min(W,H*r);im.style.width=Math.round(w*st.z)+'px';sc.style.justifyContent=st.z>1?'flex-start':'center';sc.style.alignItems=st.z>1?'flex-start':'center'}
function draw(){var S=sheets(),s=S[st.i];if(!s){close();return}var A=ar(),c=null;try{c=window.drmNestImg(st.i,2400)}catch(e){}
  if(!c){var cs=document.querySelectorAll('#nsOut canvas');c=cs[st.i]||cs[0]}if(!c)return;var im=document.getElementById('nbI');im.onload=size;im.src=c.toDataURL('image/png');
  var L=(document.getElementById('nsL')||{}).value,W=(document.getElementById('nsW')||{}).value,sh=s.same>1?(A?'الألواح 1–'+s.same:'Sheets 1–'+s.same):(A?'اللوح '+s.label:'Sheet '+s.label);
  document.getElementById('nbT').textContent=sh+(A?' من ':' of ')+s.of+' · '+s.n+(A?' قطعة':' parts')+(s.same>1?(A?' لكل لوح':' each'):'')+' · \u2066'+L+'×'+W+' mm\u2069';
  document.getElementById('nbN').textContent=(st.i+1)+' / '+S.length;
  var p=document.getElementById('nbP'),n=document.getElementById('nbNx');p.textContent=A?'→ السابق':'← Previous';n.textContent=A?'التالي ←':'Next →';p.disabled=st.i===0;n.disabled=st.i>=S.length-1;p.style.opacity=p.disabled?.35:1;n.style.opacity=n.disabled?.35:1}
addEventListener('resize',function(){var o=document.getElementById('nbBig');if(o&&o.style.display!=='none')size()});
function btn(){var out=document.getElementById('nsOut');if(!out)return;var cv=out.querySelector('canvas');var b=document.getElementById('nbOpen');
  if(!cv){if(b)b.remove();return}
  var t=ar()?'🔍 عرض التعشيش على كامل الشاشة':'🔍 View nesting full screen';
  if(!b||b.parentNode!==out){if(b)b.remove();b=document.createElement('button');b.id='nbOpen';b.type='button';b.className='btn';b.style.cssText='width:100%;margin:8px 0 4px;min-height:46px';b.onclick=function(){open(0)};out.insertBefore(b,cv)}
  if(b.textContent!==t)b.textContent=t;
  out.querySelectorAll('canvas').forEach(function(c,i){if(!c._nb){c._nb=1;c.style.cursor='zoom-in';c.addEventListener('click',function(){var all=[].slice.call(document.querySelectorAll('#nsOut canvas'));open(Math.max(0,all.indexOf(c)))})}})}
setInterval(btn,600);
})();
