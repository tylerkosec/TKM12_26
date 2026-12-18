/* The quiet pages share one top bar, one menu, one footer and one player popup.
   They are built here so every page stays the same. No scroll animation: hover only. */
(function(){
  var page=document.body.getAttribute('data-page')||'';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BOOK='https://cal.com/tyler-kosec-iyhtld/15min';
  var MAIL='tyler@tylerkosec.com';
  var LINKS=[['work','Work','/work'],['websites','Websites','/websites'],['pricing','Pricing','/pricing'],['contact','Book a call',BOOK]];
  function el(html){var d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild}

  /* top bar + menu */
  var nav=LINKS.map(function(l){return '<a href="'+l[2]+'"'+(l[0]===page?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  document.body.insertBefore(el('<div class="top"><a class="top__home" href="/" aria-label="Tyler Kosec Media, home"><img src="assets/dog-mark-white.png" alt=""></a><nav class="top__nav" aria-label="Main">'+nav+'<a class="top__mail" href="mailto:'+MAIL+'">'+MAIL+'</a></nav><button class="top__m" type="button" aria-expanded="false">Menu</button></div>'),document.body.firstChild);
  var menu=el('<div class="menu" aria-hidden="true"><button class="menu__x" type="button">Close</button><nav>'+nav+'<a href="/bands">Bands</a><a href="mailto:'+MAIL+'">'+MAIL+'</a></nav></div>');
  document.body.appendChild(menu);
  var mBtn=document.querySelector('.top__m');
  function setMenu(o){menu.classList.toggle('open',o);mBtn.setAttribute('aria-expanded',o);menu.setAttribute('aria-hidden',!o);if(window.__lenis){o?window.__lenis.stop():window.__lenis.start()}}
  mBtn.onclick=function(){setMenu(true)};menu.querySelector('.menu__x').onclick=function(){setMenu(false)};

  /* footer: the journey page's, word for word */
  document.body.appendChild(el('<footer class="ft"><div class="ft__top">'+
    '<div><a href="/work">Work</a><a href="/websites">Websites</a><a href="/pricing">Pricing</a><a href="/bands">Bands</a></div>'+
    '<div><a href="/fit">Find your setup</a><a href="https://instagram.com/tylerkosec">Instagram</a><a href="https://www.linkedin.com/in/tylerkosecmedia">LinkedIn</a></div></div>'+
    '<div class="ft__mid"><a class="ft__btn" href="'+BOOK+'" aria-label="Let\'s talk. Book a call."><span class="ft__dogw"><img class="ft__col" src="assets/dog-collar-blaze.png" alt=""><img class="ft__dog" src="assets/dog-nocollar-blaze.png" alt=""></span><span class="ft__cta">Let\'s talk</span></a>'+
    '<a class="ft__mail" href="mailto:tyler@tylerkosec.com">tyler@tylerkosec.com</a><div class="ft__c">&copy; 2026 &middot; Loveland, Colorado</div><nav class="ft__svc" aria-label="Services"><a href="/video-production-northern-colorado">Video production</a><a href="/social-media-management-northern-colorado">Social media management</a><a href="/website-design-northern-colorado">Website design</a><a href="/ai-receptionist-northern-colorado">AI receptionist</a><a href="/music-video-production-colorado">Music video</a><a href="/video-production-golf-courses">Golf courses</a><a href="/video-production-contractors">Contractors</a><a href="/drone-video-northern-colorado">Drone</a><a href="/faq">Questions</a></nav></div>'+
    '<div class="ft__name" aria-label="Kosec Media"></div></footer>'));
  [].slice.call(document.querySelectorAll('.ft__top a')).forEach(function(a){
    var t=a.textContent;a.setAttribute('aria-label',t);a.textContent='';
    t.split('').forEach(function(ch,i){var s=document.createElement('span');s.setAttribute('aria-hidden','true');
      if(ch===' '){s.className='tr sp'}else{s.className='tr';s.innerHTML='<span class="tr__i" style="--i:'+i+'"><b>'+ch+'</b><b>'+ch+'</b></span>'}a.appendChild(s)});
  });
  var nm=document.querySelector('.ft__name');
  'Kosec Media.'.split('').forEach(function(ch,i){var l=document.createElement('span');l.className='l'+(ch===' '?' sp':'');l.setAttribute('aria-hidden','true');
    if(ch!==' ')l.innerHTML='<span class="lr" style="--i:'+i+'"><b'+(ch==='.'?' style="color:var(--blaze)"':'')+'>'+ch+'</b><b>'+ch+'</b></span>';nm.appendChild(l)});
  /* the spike collar spins like a prize wheel when you point at the dog */
  var col=document.querySelector('.ft__col'),cA=0,cV=0,cOn=false,cLast=0;
  function tick(now){var dt=Math.min(.05,(now-(cLast||now))/1000);cLast=now;cA+=cV*dt;cV*=Math.exp(-dt*1.35);col.style.transform='rotate('+cA.toFixed(2)+'deg)';
    if(Math.abs(cV)>3)requestAnimationFrame(tick);else{cOn=false;cLast=0}}
  function flick(v){if(reduce)return;cV+=v;if(!cOn){cOn=true;requestAnimationFrame(tick)}}
  document.querySelector('.ft__btn').addEventListener('mouseenter',function(){flick(620+Math.random()*260)});

  /* YouTube thumbnails (maxres, or hq when a video has no maxres) */
  [].slice.call(document.querySelectorAll('[data-yt]')).forEach(function(b){
    var box=b.querySelector('.iph__s')||b;
    if(!box.querySelector('img,video')){var im=new Image();im.alt='';im.loading='lazy';im.decoding='async';
      im.onload=function(){if(im.naturalWidth<=120&&im.src.indexOf('maxres')>-1)im.src=im.src.replace('maxresdefault','hqdefault')};
      im.src='https://i.ytimg.com/vi/'+b.getAttribute('data-yt')+'/maxresdefault.jpg';box.insertBefore(im,box.firstChild)}
    if(!b.querySelector('.play')){var p=document.createElement('span');p.className='play';p.setAttribute('aria-hidden','true');box.appendChild(p)}
  });

  /* the player popup */
  var pop=el('<div class="pop" role="dialog" aria-modal="true" aria-label="Video"><button class="pill pop__x" type="button">Close</button><div class="pop__box"></div></div>');
  document.body.appendChild(pop);var box=pop.querySelector('.pop__box');
  function closePop(){pop.classList.remove('open');box.innerHTML='';if(window.__lenis)window.__lenis.start()}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-yt]');if(!b)return;e.preventDefault();
    box.className='pop__box'+(b.hasAttribute('data-v')?' v':'');
    box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-yt')+'?autoplay=1&rel=0&playsinline=1&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="'+(b.getAttribute('aria-label')||'Video')+'"></iframe>';
    pop.classList.add('open');if(window.__lenis)window.__lenis.stop()});
  pop.addEventListener('click',function(e){if(e.target===pop||e.target.classList.contains('pop__x'))closePop()});
  addEventListener('keydown',function(e){if(e.key==='Escape'){closePop();setMenu(false)}});

  /* carousels: arrows and a "3 of 7" counter */
  [].slice.call(document.querySelectorAll('[data-car]')).forEach(function(c){
    var tr=c.querySelector('.car__track'),n=tr.children.length,cnt=c.querySelector('.car__count'),bs=c.querySelectorAll('.car__nav button');
    function step(){return tr.children[0].getBoundingClientRect().width+14}
    function upd(){var i=Math.round(tr.scrollLeft/step());cnt.textContent=Math.min(n,i+1)+' of '+n;bs[0].disabled=tr.scrollLeft<4;bs[1].disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4}
    bs[0].onclick=function(){tr.scrollBy({left:-step(),behavior:'smooth'})};bs[1].onclick=function(){tr.scrollBy({left:step(),behavior:'smooth'})};
    tr.addEventListener('scroll',upd,{passive:true});upd();
  });

  /* smooth scrolling, same engine as the journey page */
  if(window.Lenis&&!reduce){var lenis=new Lenis({lerp:.09,wheelMultiplier:.9,smoothWheel:true});window.__lenis=lenis;(function r(t){lenis.raf(t);requestAnimationFrame(r)})(performance.now())}
})();
