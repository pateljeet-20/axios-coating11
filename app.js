(function(){var d=document.documentElement;d.classList.add('js');d.classList.remove('nojs');
var m=document.querySelector('.menu'),l=document.querySelector('.links');
if(m){m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)});}
document.querySelectorAll('[role=tablist]').forEach(function(tl){var t=[].slice.call(tl.querySelectorAll('[role=tab]'));
function sel(b,f){t.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)b.focus()}
t.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(n!==null){e.preventDefault();sel(t[(n+t.length)%t.length],true)}})});
sel(t[0]);});
var f=document.getElementById('rfq');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var o=[];new FormData(f).forEach(function(v,k){if(String(v).trim()&&k!=='_')o.push(k+': '+String(v).trim())});
var s=encodeURIComponent('Coating review request'+(f.elements['Part number'].value?' – '+f.elements['Part number'].value:''));
var b=encodeURIComponent('Hello Axios Coating,\n\nPlease review the part below.\n\n'+o.join('\n')+'\n\nI will attach the drawing to this email.');
document.getElementById('sent').hidden=false;window.location.href='mailto:coating@axiosgroup.in?subject='+s+'&body='+b;});}
})();
