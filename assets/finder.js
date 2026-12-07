(function(){
  var q=document.getElementById('tq'),out=document.getElementById('tresults'),cnt=document.getElementById('tcount'),data=[];
  function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function render(){
    var s=q.value.trim().toLowerCase(),res=[];
    data.forEach(function(t){
      if(!s){res.push([t,esc(t.core)+'…']);return}
      var hay=(t.num+' '+t.name+' chapter '+t.ch+' '+t.chtitle).toLowerCase(),txt=t.text.toLowerCase(),p=txt.indexOf(s);
      if(hay.indexOf(s)>-1)res.push([t,esc(t.core)+'…',0]);
      else if(p>-1){var a=Math.max(0,p-110),b=Math.min(t.text.length,p+s.length+150);
        var snip=(a?'…':'')+esc(t.text.slice(a,p))+'<mark>'+esc(t.text.slice(p,p+s.length))+'</mark>'+esc(t.text.slice(p+s.length,b))+'…';
        var n=txt.split(s).length-1;res.push([t,snip,1,n])}
    });
    if(s)res.sort(function(x,y){return (x[2]-y[2])||((y[3]||0)-(x[3]||0))});
    out.innerHTML=res.map(function(r){var t=r[0];return '<a class="tres" href="chapter-'+t.ch+'.html#t'+t.id+'"><b>'+t.num+' '+esc(t.name)+'</b> <span class="small muted">Chapter '+t.ch+': '+esc(t.chtitle)+(r[3]?' · '+r[3]+' mention'+(r[3]>1?'s':''):'')+'</span><div class="small">'+r[1]+'</div></a>'}).join('')||'<p>No theory mentions that yet. Try a broader word.</p>';
    cnt.textContent=res.length+' theories';
  }
  data=window.THEORIES||[];var u=new URLSearchParams(location.search).get('q');if(u)q.value=u;render();
  q.addEventListener('input',render);
})();
