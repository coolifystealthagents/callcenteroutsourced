(()=>{
 const data={"/blog/call-center-outsourcing": ["3e0a8c96d37b5f8821", "Call Center Outsourcing", "/dec15/call-center-outsourcing.png"], "/blog/call-center-pricing-models": ["fee0c01003df61774f", "Call Center Pricing Models: Compare Cost Without Losing Service Quality", "/blog-aug20/outsourced-call-center-qa-sample-selection.png"], "/blog/call-recording-consent-outsourcing": ["bc26c0d764953a7770", "Call Recording Consent for Outsourced Call Centers", "/blog-aug20/outsourced-call-center-qa-sample-selection.png"], "/blog/call-center-outsourcing-rfp-template": ["14ac97c5d9feeeb96b", "Call Center Outsourcing RFP Template and Evaluation Guide", "/blog-aug20/outsourced-call-center-qa-sample-selection.png"], "/blog/ecommerce-call-center-outsourcing": ["dbbfd3df99904b4958", "Ecommerce Call Center Outsourcing Guide", "/blog-aug20/outsourced-call-center-qa-sample-selection.png"], "/blog/multilingual-call-center-outsourcing": ["95d6454da26ea055c3", "Multilingual Call Center Outsourcing: Buyer Requirements", "/blog-aug20/outsourced-call-center-qa-sample-selection.png"], "/blog/saas-customer-support-outsourcing": ["da76ecac0e3f2b147b", "SaaS Customer Support Outsourcing: Scope and Controls", "/blog-aug20/outsourced-call-center-qa-sample-selection.png"], "/blog/call-center-qa-scorecard-template": ["8902752127703939da", "Call Center QA Scorecard Template: What to Measure", ""]}, aliases={}, prefix='/post-covers-v1/';
 function route(link) {
  try {
   const url=new URL(link,location.href);
   if(url.hostname.replace(/^www\./,'')!==location.hostname.replace(/^www\./,''))return '';
   const p=decodeURIComponent(url.pathname).replace(/\/+$/,'');return aliases[p]||p;
  }catch{return ''}
 }
 const dest=a=>route(a.href);
 function isPhoto(i){
  return !i.closest('footer,nav,[role=navigation]') && !/avatar|logo|author-|favicon|stealthagents-team|signature[.]|profile-picture|[/-](chart|graph|figure|diagram)[-./]/i.test(i.src)
 }
 function apply(i,p,hero){
  const [id,title]=data[p],src=prefix+id+'.webp';
  if(i.getAttribute('src')===src && i.dataset.cover===id && !i.srcset)return;
  i.dataset.cover=id;i.removeAttribute('srcset');i.removeAttribute('sizes');
  i.closest('picture')?.querySelectorAll('source').forEach(s=>s.removeAttribute('srcset'));
  i.alt=title;i.width=1200;i.height=630;i.loading=hero?'eager':'lazy';
  i.style.setProperty('object-fit','contain','important');
  i.style.setProperty('object-position','center','important');
  if(getComputedStyle(i).position!=='absolute'){
   i.style.setProperty('height','auto','important');i.style.setProperty('aspect-ratio','1200 / 630','important');
   i.style.setProperty('max-width','100%','important');
  }
  i.setAttribute('src',src)
 }
 function fresh(){
  const img=document.createElement('img');img.style.cssText='display:block;width:100%;margin:0 auto 1rem;border-radius:8px;max-height:660px';return img
 }
 function refresh(){
  const p=route(location.href);if(!/^\/(blog|research)(\/|$)/.test(p))return;
  const main=document.querySelector('main')||document.body;
  const h=main.querySelector('h1')||document.querySelector('h1');
  if(data[p]&&h){
   const old=data[p][2];
   const imgs=Array.from(main.querySelectorAll('img')).filter(i=>isPhoto(i)&&!i.closest('a[href]')?.matches('a[href*="/blog/"],a[href*="/research/"]'));
   let i=imgs.find(x=>x.dataset.cover===data[p][0])||imgs.find(x=>old&&decodeSafe(x.src).includes(old))||imgs.find(x=>x.closest('[class*="hero"],[class*="cover"],[class*="featured"]')&&!x.closest('[class*="related"]'));
   if(!i){i=fresh();h.after(i)}
   apply(i,p,true);
  }
  const seen=new Set();
  for(const a of main.querySelectorAll('a[href]')){
   const q=dest(a);if(!data[q]||q===p||a.closest('nav,footer,[role=navigation]'))continue;
   let card=a.closest('article,li')||a.closest('[class*="card"],[class*="Card"]')||a;
   const placeholder=a.querySelector('.gradient-placeholder');
   if(placeholder){placeholder.style.display='none';if(!a.querySelector('img'))a.prepend(fresh())}
   if(card!==a&&Array.from(card.querySelectorAll('a[href]')).some(b=>data[dest(b)]&&dest(b)!==q))card=a;
   let img=Array.from(a.querySelectorAll('img')).find(isPhoto)||Array.from(card.querySelectorAll('img')).find(isPhoto);
   if(!img&&!data[p]&&!seen.has(q)&&!a.closest('p,aside')&&(card!==a||a.querySelector('h2,h3,h4')||a.closest('h2,h3,h4'))){
    img=fresh();(card===a?a:card).prepend(img)
   }
   if(img){apply(img,q,false);seen.add(q)}
  }
 }
 function decodeSafe(v){try{return decodeURIComponent(v)}catch{return v}}
 let frame=0;
 function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})}
 if(!window.__postCoverWatch){
  window.__postCoverWatch=new MutationObserver(queue);
  window.__postCoverWatch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset']});
  window.addEventListener('pageshow',queue);window.addEventListener('popstate',queue);
  refresh()
 }
})();
