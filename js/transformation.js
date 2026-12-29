/* Accueil : une pièce se transforme au défilement (images/transformation/etape-1 à 5.webp) */(function(){
  var ETAPES=[
    ["La pièce brute","Murs abîmés, sol usé, câbles apparents : on part de l'existant."],
    ["Le BA13","Les plaques sont posées, les joints sont faits."],
    ["L'enduit","Les murs deviennent lisses, prêts à peindre."],
    ["Peinture et parquet","La couleur arrive au mur, le chêne au sol."],
    ["La pièce terminée","Il ne reste plus qu'à s'installer."]];
  var N=ETAPES.length,reno=document.getElementById('transformation'),vue=reno.querySelector('.transfo__vue'),c=document.getElementById('transfoToile'),x=c.getContext('2d'),
      m=document.createElement('canvas'),y=m.getContext('2d'),
      titre=document.getElementById('transfoTitre'),desc=document.getElementById('transfoDesc'),barre=document.getElementById('transfoBarre'),voile=document.getElementById('transfoVoile'),
      calme=matchMedia('(prefers-reduced-motion: reduce)').matches,imgs=[],pos=-1,etape=-1,enCours=false;
  function cible(){ if(calme) return 1; var h=reno.offsetHeight-vue.offsetHeight; return Math.min(1,Math.max(0,(parseFloat(getComputedStyle(vue).top)-reno.getBoundingClientRect().top)/h)); }
  function ok(i){ return imgs[i]&&imgs[i].complete&&imgs[i].naturalWidth; }
  function pose(k,im){ var s=Math.max(c.width/im.naturalWidth,c.height/im.naturalHeight)*(1+.06*pos),w=im.naturalWidth*s,h=im.naturalHeight*s;
    k.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h); }
  function dessine(){
    var f=pos*(N-.4)-.2,i=Math.max(0,Math.min(N-1,Math.floor(f))),t=f-i;
    t=i===N-1?0:Math.min(1,Math.max(0,(t-.2)/.6));            // une pause sur chaque étape
    if(ok(i)) pose(x,imgs[i]);
    if(t>0&&ok(i+1)){                                          // la suivante se dévoile de gauche à droite
      var bord=c.width*.14,p=t*(c.width+bord),g=y.createLinearGradient(p-bord,0,p,0);
      g.addColorStop(0,'#000'); g.addColorStop(1,'transparent');
      y.globalCompositeOperation='source-over'; y.clearRect(0,0,m.width,m.height); pose(y,imgs[i+1]);
      y.globalCompositeOperation='destination-in'; y.fillStyle=g; y.fillRect(0,0,m.width,m.height);
      x.drawImage(m,0,0);
    }
    var e=t>.5?i+1:i;
    if(e!==etape){ etape=e; titre.textContent=ETAPES[e][0]; desc.textContent=ETAPES[e][1]; }
    barre.style.transform='scaleX('+pos+')'; }
  function devoile(){                                           // la photo émerge du bleu nuit pendant son arrivée à l'écran
    var v=vue.getBoundingClientRect(),haut=parseFloat(getComputedStyle(vue).top)||0,e=Math.min(1,Math.max(0,(v.top-haut)/(v.height*.8)));
    voile.style.opacity=e*e*(3-2*e); }
  function boucle(){ devoile(); var b=cible(); if(pos<0) pos=b; pos+=(b-pos)*.14; if(Math.abs(b-pos)<.0004) pos=b;
    dessine(); if(pos!==b) requestAnimationFrame(boucle); else enCours=false; }
  function lance(){ if(!enCours){ enCours=true; requestAnimationFrame(boucle); } }
  function taille(){ var r=Math.min(devicePixelRatio||1,2); m.width=c.width=c.clientWidth*r; m.height=c.height=c.clientHeight*r; x.imageSmoothingQuality=y.imageSmoothingQuality='high'; lance(); }
  var hd=innerWidth*Math.min(devicePixelRatio||1,2)>1400?'-hd':'';   // grands écrans : 2560 px, sinon 1344 px
  function charge(){ for(var i=1;i<=N;i++){ var im=new Image(); im.onload=lance; im.src='images/transformation/etape-'+i+hd+'.webp'; imgs.push(im); } }
  if('IntersectionObserver' in window){                        // images chargées seulement à l'approche de la section
    var o=new IntersectionObserver(function(v){ if(v[0].isIntersecting){ o.disconnect(); charge(); } },{rootMargin:'1200px 0px'});
    o.observe(reno);
  } else charge();
  addEventListener('scroll',lance,{passive:true}); addEventListener('resize',taille); taille();
})();
