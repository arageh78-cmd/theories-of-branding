(function(){
  // mobile menu
  var m=document.querySelector('.menu'),n=document.getElementById('nav');
  if(m&&n)m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  // flashcards
  document.querySelectorAll('.flash').forEach(function(box){
    JSON.parse(box.dataset.terms).forEach(function(t){
      var b=el('button','fc');b.type='button';b.setAttribute('aria-label','Flashcard: '+t.t+'. Press to flip.');
      var inn=el('span','in'),f=el('span','f'),bk=el('span','b');
      f.appendChild(el('small',null,'Key term'));f.appendChild(document.createTextNode(t.t));
      bk.appendChild(document.createTextNode(t.d));
      if(t.a){var a=el('span','ar',t.a);a.lang='ar';a.dir='rtl';bk.appendChild(a)}
      inn.appendChild(f);inn.appendChild(bk);b.appendChild(inn);
      b.addEventListener('click',function(){b.classList.toggle('flip');b.setAttribute('aria-pressed',b.classList.contains('flip'))});
      box.appendChild(b);
    });
  });
  // self-test quiz: definition -> term
  document.querySelectorAll('.quiz').forEach(function(box){
    var terms=JSON.parse(box.dataset.terms),N=Math.min(12,terms.length),qs,i,score;
    function start(){qs=shuffle(terms).slice(0,N);i=0;score=0;show()}
    function show(){
      box.innerHTML='';
      if(i>=N){
        var p=el('p','q');p.innerHTML='';p.textContent='You scored '+score+' out of '+N+'. '+(score>=10?'Excellent: you know this chapter’s vocabulary.':score>=7?'Good. Review the flashcards for the terms you missed, then try again.':'Review the flashcards and the chapter summary, then try again.');
        box.appendChild(p);var r=el('button','ctl','Take a new quiz');r.onclick=start;box.appendChild(r);r.focus();return;
      }
      var q=qs[i],bar=el('div','bar');bar.appendChild(el('span',null,'Question '+(i+1)+' of '+N));bar.appendChild(el('span',null,'Score: '+score));box.appendChild(bar);
      var pr=el('div','prog'),pi=el('i');pi.style.width=(i/N*100)+'%';pr.appendChild(pi);box.appendChild(pr);
      box.appendChild(el('p','q','Which term matches this definition? “'+q.d+'”'));
      var opts=shuffle([q].concat(shuffle(terms.filter(function(x){return x!==q})).slice(0,3)));
      var ow=el('div','opts'),fb=el('p','fb');fb.setAttribute('aria-live','polite');
      opts.forEach(function(o){
        var b=el('button',null,o.t);b.type='button';
        b.onclick=function(){
          ow.querySelectorAll('button').forEach(function(x){x.disabled=true;if(x.textContent===q.t)x.classList.add('ok')});
          if(o===q){score++;fb.textContent='Correct. '+(q.a?'Arabic: '+q.a:'')}
          else{b.classList.add('no');fb.textContent='Not quite. The answer is “'+q.t+'”. '+(o.d?'“'+o.t+'” means: '+o.d:'')}
          var nx=el('button','ctl',i+1<N?'Next question':'See my score');nx.onclick=function(){i++;show()};box.appendChild(nx);nx.focus();
        };
        ow.appendChild(b);
      });
      box.appendChild(ow);box.appendChild(fb);
    }
    start();
  });
  // glossary filter
  var gq=document.getElementById('gq'),gch=document.getElementById('gch');
  if(gq){
    var rows=[].slice.call(document.querySelectorAll('.gloss tbody tr')),cnt=document.getElementById('gcount');
    function f(){var q=gq.value.trim().toLowerCase(),c=gch.value,k=0;
      rows.forEach(function(r){var ok=(!q||r.textContent.toLowerCase().indexOf(q)>-1)&&(!c||r.dataset.ch.split(/[,;\s]+/).indexOf(c)>-1);r.hidden=!ok;if(ok)k++});
      cnt.textContent=k+' terms'}
    gq.addEventListener('input',f);gch.addEventListener('change',f);f();
  }
})();
