var ICOPY='<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>';
var IOK='<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>';
document.addEventListener('click',function(e){
  var b=e.target.closest('button[data-code]'); if(!b) return;
  var code=b.getAttribute('data-code'), label=b.getAttribute('data-label')||b.textContent, isIcon=b.getAttribute('data-icon')==='1';
  function done(){
    if(isIcon){b.innerHTML=IOK;b.classList.add('copied');setTimeout(function(){b.innerHTML=ICOPY;b.classList.remove('copied');},1600);}
    else{b.textContent='تم النسخ';b.style.background='#1f7a3a';setTimeout(function(){b.textContent=label;b.style.background='';},1600);}
    if(window.goatcounter&&window.goatcounter.count){try{window.goatcounter.count({path:'copy-'+code,title:'copy '+code,event:true});}catch(err){}}
  }
  function fallback(){var t=document.createElement('textarea');t.value=code;t.setAttribute('readonly','');t.style.position='absolute';t.style.left='-9999px';document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(err){}document.body.removeChild(t);done();}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(done,fallback);}else{fallback();}
});
document.addEventListener('click',function(e){
  var a=e.target.closest('a'); if(!a) return;
  var h=a.href||'', name=null;
  if(h.indexOf('rzekl.com')>-1){name='click-ali';}
  else if(h.indexOf('shein.com')>-1){name='click-shein';}
  else if(h.indexOf('noon.com')>-1){name='click-noon';}
  if(!name) return;
  if(window.goatcounter&&window.goatcounter.count){try{window.goatcounter.count({path:name,title:name,event:true});}catch(err){}}
});

/* channel attribution: carry utm_source into affiliate subid so Admitad clicks are separable */
(function(){
  try{
    var m=location.search.match(/[?&]utm_source=([^&]+)/);
    var ch=m?decodeURIComponent(m[1]).replace(/[^a-z0-9_-]/gi,'').slice(0,24):'';
    if(ch){document.cookie='ch='+ch+';path=/;max-age=2592000;samesite=lax';}
    else{var c=document.cookie.match(/(?:^|;\s*)ch=([^;]+)/);ch=c?c[1]:'';}
    if(!ch) return;
    var hosts=['rzekl.com','ad.admitad.com','plrvq.com','dorinebeaumont.com'];
    function fix(){
      var as=document.querySelectorAll('a[href]');
      for(var i=0;i<as.length;i++){
        var a=as[i], h=a.getAttribute('href')||'';
        if(h.indexOf('/g/')<0) continue;
        var ok=false;
        for(var j=0;j<hosts.length;j++){ if(h.indexOf(hosts[j])>-1){ok=true;break;} }
        if(!ok) continue;
        if(/[?&]subid=/.test(h)){ a.setAttribute('href', h.replace(/([?&])subid=[^&]*/,'$1subid='+ch)); }
        else { a.setAttribute('href', h + (h.indexOf('?')>-1?'&':'?') + 'subid=' + ch); }
      }
    }
    if(document.readyState!=='loading') fix(); else document.addEventListener('DOMContentLoaded',fix);
  }catch(e){}
})();
