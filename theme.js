(function(){
  var root=document.documentElement, saved=null;
  try{saved=localStorage.getItem('theme');}catch(e){}
  root.dataset.theme=saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  document.addEventListener('DOMContentLoaded',function(){
    document.getElementById('theme').addEventListener('click',function(){
      var t=root.dataset.theme==='dark'?'light':'dark';
      root.dataset.theme=t;
      try{localStorage.setItem('theme',t);}catch(e){}
    });
  });
})();

// Close the Services menu on outside click, link choice or Escape.
document.addEventListener('click',function(e){
  var d=document.querySelector('.drop');
  if(d&&d.open&&(!d.contains(e.target)||e.target.closest('a'))) d.open=false;
});
document.addEventListener('keydown',function(e){
  var d=document.querySelector('.drop');
  if(e.key==='Escape'&&d&&d.open){d.open=false;d.querySelector('summary').focus();}
});
