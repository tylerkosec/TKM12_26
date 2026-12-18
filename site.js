/* The quiet pages share one top bar, one menu, one footer and one player popup.
   They are built here so every page stays the same. No scroll animation: hover only. */
(function(){
  var page=document.body.getAttribute('data-page')||'';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* One call to action across the site: a 30-minute growth call. */
  var BOOK='https://cal.com/tyler-kosec-iyhtld/30-min-meeting';
  var MAIL='tyler@tylerkosec.com';
  var LINKS=[['work','Work','/work'],['websites','Websites','/websites'],['pricing','Pricing','/pricing'],['contact','Book a growth call',BOOK]];
  function el(html){var d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild}

  /* top bar + menu */
  var nav=LINKS.map(function(l){return '<a href="'+l[2]+'"'+(l[0]===page?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  document.body.insertBefore(el('<div class="top"><a class="top__home" href="/" aria-label="Tyler Kosec Media, home"><img src="assets/dog-mark-white-sm.png" alt="" width="37" height="40"></a><nav class="top__nav" aria-label="Main">'+nav+'<a class="top__mail" href="mailto:'+MAIL+'">'+MAIL+'</a></nav><button class="top__m" type="button" aria-expanded="false">Menu</button></div>'),document.body.firstChild);
  var menu=el('<div class="menu" aria-hidden="true"><button class="menu__x" type="button">Close</button><nav>'+nav+'<a href="/faq">Questions</a><a href="mailto:'+MAIL+'">'+MAIL+'</a></nav></div>');
  document.body.appendChild(menu);
  var mBtn=document.querySelector('.top__m');
  function setMenu(o){menu.classList.toggle('open',o);mBtn.setAttribute('aria-expanded',o);menu.setAttribute('aria-hidden',!o);if(window.__lenis){o?window.__lenis.stop():window.__lenis.start()}}
  mBtn.onclick=function(){setMenu(true)};menu.querySelector('.menu__x').onclick=function(){setMenu(false)};

  /* footer: the journey page's, word for word */
  document.body.appendChild(el('<footer class="ft"><div class="ft__top">'+
    '<div><a href="/work">Work</a><a href="/websites">Websites</a><a href="/pricing">Pricing</a><a href="/faq">Questions</a></div>'+
    '<div><a href="/fit">See if we fit</a><a href="https://instagram.com/tylerkosec">Instagram</a><a href="https://www.linkedin.com/in/tylerkosecmedia">LinkedIn</a></div></div>'+
    '<div class="ft__mid"><a class="ft__btn" href="'+BOOK+'" aria-label="Let\'s talk. Book a growth call."><span class="ft__dogw"><img class="ft__col" src="assets/dog-collar-blaze.webp" alt="" loading="lazy" decoding="async"><img class="ft__dog" src="assets/dog-nocollar-blaze.webp" alt="" loading="lazy" decoding="async"></span><span class="ft__cta">Let\'s talk</span></a>'+
    '<a class="ft__mail" href="mailto:tyler@tylerkosec.com">tyler@tylerkosec.com</a><div class="ft__c">&copy; 2026 &middot; Colorado &middot; Working anywhere in the US</div><nav class="ft__svc" aria-label="Legal"><a href="/privacy">Privacy</a></nav></div>'+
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

  /* every video tile gets a play mark now; its YouTube picture (maxres, or hq when a video has no maxres) loads below */
  [].slice.call(document.querySelectorAll('[data-yt]')).forEach(function(b){
    var box=b.querySelector('.iph__s')||b;
    if(!b.querySelector('.play')){var p=document.createElement('span');p.className='play';p.setAttribute('aria-hidden','true');box.appendChild(p)}
  });

  /* Pictures and clips load as you come near them, so the first screen shows up fast.
     Anything in a sideways row loads with its row, so nothing is blank when you swipe. */
  (function(){
    var q=[].slice.call(document.querySelectorAll('[data-yt],[data-bg],img[data-src],video[data-src],video[data-poster]'));
    var NO_HD=['NvW41ErDqn0','xbjuFyB_TvA','k4oWly6fC7k'];/* YouTube has no HD picture for these */
    function thumb(b){var box=b.querySelector('.iph__s')||b;if(box.querySelector('img,video'))return;
      var im=new Image();im.alt='';im.decoding='async';
      im.onload=function(){if(im.naturalWidth<=120&&im.src.indexOf('maxres')>-1)im.src=im.src.replace('maxresdefault','hqdefault')};
      var id=b.getAttribute('data-yt');im.src='https://i.ytimg.com/vi/'+id+'/'+(NO_HD.indexOf(id)>-1?'hq':'maxres')+'default.jpg';box.insertBefore(im,box.firstChild)}
    function go(e){
      if(e.hasAttribute('data-yt'))thumb(e);
      if(e.dataset.bg){e.style.backgroundImage='url('+e.dataset.bg+')';e.removeAttribute('data-bg')}
      if(e.dataset.poster){e.poster=e.dataset.poster;e.removeAttribute('data-poster')}
      if(e.dataset.src){e.src=e.dataset.src;e.removeAttribute('data-src');
        if(e.tagName==='VIDEO'){var pl=e.play();if(pl&&pl.catch)pl.catch(function(){})}}
    }
    if(!('IntersectionObserver' in window)){q.forEach(go);return}
    var keys=[],groups=[];
    q.forEach(function(e){var k=e.closest('.car__track,.phones')||e,i=keys.indexOf(k);if(i<0){keys.push(k);groups.push([e])}else groups[i].push(e)});
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){groups[keys.indexOf(x.target)].forEach(go);io.unobserve(x.target)}})},{rootMargin:'1200px 0px'});
    keys.forEach(function(k){io.observe(k)});
  })();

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
  if(window.Lenis&&!reduce){var lenis=new Lenis({lerp:.1,wheelMultiplier:.9,smoothWheel:true});window.__lenis=lenis;(function r(t){lenis.raf(t);requestAnimationFrame(r)})(performance.now())}
})();
