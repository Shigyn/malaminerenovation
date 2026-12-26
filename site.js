var f=document.getElementById('form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('merci').hidden=false});
var o=document.querySelector('.ouvrir');
if(o){
  var r=o.querySelectorAll('input'),touche=false,pose=function(){o.classList.toggle('sans',r[1].checked)};
  r.forEach(function(x){x.addEventListener('change',function(){touche=true;pose()})});pose();
  // le mur tombe tout seul une fois, quand le plan arrive à l'écran
  if('IntersectionObserver' in window){var i=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;i.disconnect();setTimeout(function(){if(!touche){r[1].checked=true;pose()}},1100)},{threshold:.6});i.observe(o.querySelector('.plan'))}
}
