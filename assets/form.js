(function(){
  var f=document.getElementById('bookform');if(!f)return;
  var st=f.querySelector('.fstatus'),btn=f.querySelector('button[type=submit]'),url=f.dataset.endpoint;
  function sync(){var c=f.querySelector('input[name=interest]:checked'),k=c?c.dataset.k:'';
    f.querySelectorAll('.cond').forEach(function(l){l.hidden=!k||l.dataset.for.split(' ').indexOf(k)<0})}
  var h=location.hash.slice(1);if(h){var r=f.querySelector('input[data-k="'+h+'"]');if(r)r.checked=true}
  f.addEventListener('change',sync);sync();
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!f.checkValidity()){st.textContent='Please choose what you would like, fill in your name and a valid email, and tick the consent box.';st.className='fstatus err';var bad=f.querySelector(':invalid');if(bad)bad.focus();return}
    if(!url){st.textContent='The form is not connected yet. Please use the email address below.';st.className='fstatus err';return}
    var d=new URLSearchParams(new FormData(f));d.set('page',location.href.split('#')[0]);
    btn.disabled=true;st.textContent='Sending…';st.className='fstatus';
    fetch(url,{method:'POST',mode:'no-cors',body:d}).then(function(){
      f.reset();sync();st.textContent='Thank you. Your request has been received, and Prof. Rageh will reply by email.';st.className='fstatus ok';
    }).catch(function(){st.textContent='Sorry, the form could not be sent. Please check your connection or use the email address below.';st.className='fstatus err'})
      .then(function(){btn.disabled=false});
  });
})();
