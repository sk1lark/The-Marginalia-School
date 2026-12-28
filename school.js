const $=s=>document.querySelector(s),panel=$('#panel'),content=$('#content'),back=$('#back');
// Keep the original page visible above the revision until the fold passes it.
function turnSheet(sheet,leaf,forward){
 const stack=sheet.parentElement;
 stack.querySelectorAll('.turning').forEach(el=>el.remove());
 leaf.classList.add('turning');
 leaf.inert=true;
 leaf.setAttribute('aria-hidden','true');
 leaf.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
 sheet.after(leaf);
 const from=forward?'right':'left';
 leaf.style.transformOrigin=forward?'left center':'right center';
 const sign=forward?-1:1;
 const flip=leaf.animate([
  {transform:'none',opacity:1},
  {transform:'rotateY('+sign*32+'deg) skewY('+sign*1.2+'deg)',opacity:1,offset:.43},
  {transform:'rotateY('+sign*87+'deg)',opacity:.25}
 ],{duration:710,easing:'cubic-bezier(.5,0,.22,1)',fill:'forwards'});
 leaf.style.setProperty('--edge',from);
 flip.onfinish=flip.oncancel=()=>leaf.remove();
 sheet.getAnimations().forEach(anim=>anim.cancel());
 sheet.animate([{filter:'brightness(.83)'},{filter:'brightness(1)'}],{duration:720,easing:'ease-in-out'});
}
function view(mode,html,previous){
 back.textContent='All courses';panel.className=mode;content.innerHTML=html;back.hidden=!previous;back.onclick=previous||null;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
 const title=$('#dialogTitle');title.tabIndex=-1;title.focus({preventScroll:true});
}
function menu(){
 view('menu','<h2 id="dialogTitle" class="kicker" style="color:#fff">Menu</h2><a href="#diagnostic">Writing diagnostic</a><a href="#workshop">In the margins</a><a href="#programs">Our programs</a><button data-catalog>Course catalog</button><a href="#pager">Essay Pager</a><a href="#first-stories">First Stories · Ages 5–7</a><a href="#approach">How I teach</a><a href="#about">Meet Hayden</a><a href="review.html">The Marginalia Review</a><a href="gallery.html">Student gallery</a><a href="#tuition">Tuition &amp; availability</a><a href="Marginalia-Prospectus.pdf" download>Course prospectus (PDF)</a><button data-consult>Request a consultation</button><a href="#faq">Questions &amp; answers</a><a href="#contact">Contact</a>');
}
function catalog(area='',query='',focus=false){
 view('catalog','<div class="kicker">Live online classes</div><h2 id="dialogTitle">'+(area|| (focus?'Search courses':'Course catalog'))+'</h2><input id="find" type="search" placeholder="Search by course, age, or topic" aria-label="Search courses"><p id="count" aria-live="polite"></p><div id="list"></div>',area?()=>catalog():null);
 const field=$('#find');
 field.value=query;
 function filter(){
  const q=field.value.trim().toLowerCase().replace(/(\d)\s*-\s*(\d)/g,'$1–$2');
  const results=courses.filter(c=>{
    if(area&&area!==c.area)return false;
    const range=c.age.match(/\d+/g).map(Number);
    const ages=Array.from({length:range[1]-range[0]+1},(_,i)=>range[0]+i);
    const haystack=[c.title,c.age,c.area,c.intro,...ages,...c.plan,c.exercise].join(' ').toLowerCase();
    return q.split(/\s+/).every(term=>/^\d+$/.test(term)?ages.includes(Number(term)):haystack.includes(term));
  });
  $('#count').textContent=results.length?results.length+(results.length===1?' course':' courses'):'No courses found. Try “story”, “essay”, or an age.';
  const list=$('#list');list.replaceChildren();
  results.forEach(c=>{
   const b=document.createElement('a');b.className='result';
   b.innerHTML='<span><b>'+c.title+'</b><small>'+c.area+' · '+c.age+' · '+fee(c)+'</small></span><span aria-hidden="true" class="plus">→</span>';
   b.href=courseUrl(c);
   list.append(b);
  });
 }
 field.oninput=filter;filter();if(focus)field.focus();
}
function course(id){
 const c=courses.find(c=>c.id===id);
 if(c)location.href=courseUrl(c);
}
$('#close').onclick=()=>panel.close();
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close();
 if(!b)return;
 if(b.closest('dialog')&&b.tagName==='A')panel.close();
 if(b.hasAttribute('data-menu'))menu();
 if(b.hasAttribute('data-consult'))consult(b.dataset.consult);
 if(b.hasAttribute('data-inquire'))inquire(b.dataset.inquire);
 if(b.hasAttribute('data-catalog'))catalog();
 if(b.hasAttribute('data-search'))catalog('','',true);
 if(b.dataset.subject)catalog(b.dataset.subject);
 if(b.dataset.course)course(b.dataset.course);
});

for(const badge of document.querySelectorAll('[data-price]'))badge.textContent='$'+prices[badge.dataset.price];
for(const b of document.querySelectorAll('.program')){
 const minimum=Math.min(...courses.filter(c=>c.area===b.dataset.subject).map(c=>prices[c.id]));
 const tag=document.createElement('div');tag.className='kicker';tag.textContent='From $'+minimum;b.querySelector('h3').before(tag);
}
function rates(subject){
 const list=$('#rates');list.replaceChildren();
 for(const c of courses.filter(c=>subject==='All courses'||c.area===subject)){
  const b=document.createElement('a');
  b.className='rate';b.href=courseUrl(c);
  b.innerHTML='<span>'+c.title+'<small>'+format(c)+' · '+c.age+'</small></span><span>'+c.format+'</span><span>'+fee(c)+'</span><span class="sign" aria-hidden="true">→</span>';
  list.append(b);
 }
 for(const b of $('#filters').children)b.setAttribute('aria-pressed',String(b.textContent===subject));
}
for(const label of ['All courses','Creative Writing','Academic Writing','College Essays']){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>rates(label);$('#filters').append(b);
}
rates('All courses');
function inquire(id=''){
 const start=courses.find(c=>c.id===id);
 view('inquiry','<div class="kicker">Email Hayden Park</div><h2 id="dialogTitle">Course inquiry</h2><p>For a student under 18, a parent or guardian should send the email. Please leave out children’s names and personal details.</p><label for="choice">Course</label><div class="select"><select id="choice"><option value="">Help me choose a course</option>'+courses.map(c=>'<option value="'+c.id+'">'+c.title+' · '+fee(c)+'</option>').join('')+'</select></div><label for="goal">Writing goals or scheduling questions</label><textarea id="goal" rows="4" maxlength="700" placeholder="We’re looking for a weekend writing class for a beginning storyteller."></textarea><p class="hint">This opens a draft addressed to <a href="mailto:hpark119@jh.edu">hpark119@jh.edu</a>. Review and send it in your email app. No payment or registration is made here.</p><div class="send"><a class="download" id="mail">Open email draft</a><button class="under" id="copy">Copy message</button></div><p role="status" id="status"></p><textarea id="fallback" readonly hidden aria-label="Message to copy" rows="7"></textarea>',start?()=>course(id):null);
 const choice=$('#choice'),goal=$('#goal');
 choice.value=start?id:'';
 if(start)back.textContent='Course page';
 function update(){
  const c=courses.find(c=>c.id===choice.value);
  const subject=c?'Inquiry about '+c.title:'Help choosing a writing course';
  const msg=['Hello Hayden,','',c?'I’m interested in '+c.title+' ('+fee(c)+'). Could you send the upcoming dates, available places, and enrollment details?':'Could you help me choose a writing course and share the upcoming dates?',...(goal.value.trim()?['',goal.value.trim()]:[]),'','Thank you!'].join('\n');
  $('#mail').href='mailto:hpark119@jh.edu?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);
  $('#fallback').value=msg;$('#fallback').hidden=true;$('#status').textContent='';
 }
 choice.onchange=goal.oninput=update;update();
 $('#copy').onclick=async()=>{
  const box=$('#fallback'),status=$('#status');
  try{await navigator.clipboard.writeText(box.value);status.textContent='Message copied. Paste it into an email to hpark119@jh.edu.'}
  catch{box.hidden=false;box.focus();box.select();status.textContent='Copy the selected text and email it to hpark119@jh.edu.'}
 };
}
panel.addEventListener('close',()=>{if(panel.classList.contains('inquiry'))content.replaceChildren()});
const pref=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=pref.matches;
const toggle=$('#motion'),root=document.documentElement;
const titleInk=$('.hero .ink'),tip=$('.pen-tip');
const libraryLight=$('.library-light');
const navTargets=Array.from($('.ribbon').querySelectorAll('a:not(:first-child)'),a=>[a,$(a.hash)]);
let activeSection=null;
// Drive the nib and the line from one curve, including the return stroke.
function signTitle(){
 const inkLength=titleInk.getTotalLength();
 const frames=[];
 const timing={delay:720,duration:1100,easing:'cubic-bezier(.43,.07,.24,1)',fill:'backwards'};
 for(let i=0;i<=120;i++){
  const f=i/120,point=titleInk.getPointAtLength(f*inkLength);
  const lift=Math.max(0,(f-.92)/.08);
  frames.push({transform:'translate('+(point.x+lift*6)+'px,'+(point.y-lift*14)+'px)',opacity:Math.min(1,f*16,1-lift),offset:f});
 }
 titleInk.animate([{strokeDashoffset:1},{strokeDashoffset:0}],timing);
 tip.animate(frames,timing);
}
function lightLibrary(){
 const fragment=document.createDocumentFragment();
 for(let i=0;i<34;i++){
  const mote=document.createElement('i');
  mote.style.cssText='left:'+(35+Math.random()*60)+'%;top:'+(10+Math.random()*86)+'%;--size:'+(1+Math.random()*2)+'px;--wind:'+(-40+Math.random()*65)+'px;--shine:'+(0.15+Math.random()*.45)+';--start:'+Math.random()*1.4+'s';
  fragment.append(mote);
 }
 libraryLight.append(fragment);
 libraryLight.addEventListener('animationend',e=>{
  if(e.target.tagName==='I')e.target.remove();
 });
}
function motion(val){
 if(val){
  for(const el of [titleInk,tip,...document.querySelectorAll('.paper')])el.getAnimations().forEach(a=>a.cancel());
  document.querySelectorAll('.turning').forEach(el=>el.remove());
  libraryLight.replaceChildren();
 }
 reduced=val;root.classList.toggle('animate',!val);root.classList.toggle('reduced',val);
 toggle.textContent=val?'Enable motion':'Reduce motion';toggle.setAttribute('aria-pressed',String(val));
 render();
}
toggle.onclick=()=>motion(!reduced);pref.addEventListener('change',e=>motion(e.matches));
const clamp=n=>Math.max(0,Math.min(1,n));
const feature=$('.intro'),hero=$('.hero'),rail=$('.ribbon'),trail=$('#trail'),plane=$('#plane'),scene=$('.scene'),progress=$('.progress');
const length=trail.getTotalLength();
let ticking=false;
function render(){
 ticking=false;
 const y=window.scrollY,h=innerHeight;
 const heroH=hero.offsetHeight;
 const r=feature.getBoundingClientRect();
 let active=null;
 for(const [link,target] of navTargets){
  const bounds=target.getBoundingClientRect();
  if(bounds.top<=h*.34&&bounds.bottom>h*.34)active=link;
 }
 if(activeSection!==active){
  activeSection?.removeAttribute('aria-current');
  active?.setAttribute('aria-current','location');
  activeSection=active;
 }
 const end=document.documentElement.scrollHeight-h;
 const pct=clamp((h-r.top-30)/Math.max(260,h*.63));
 const t=reduced?1:Math.min(.98,pct);
 const point=trail.getPointAtLength(t*length),next=trail.getPointAtLength(Math.min(1,t+.01)*length);
 const angle=Math.atan2(next.y-point.y,next.x-point.x)*180/Math.PI;
 trail.style.strokeDashoffset=1-t;
 plane.setAttribute('transform','translate('+point.x+' '+point.y+') rotate('+angle+')');
 scene.style.transform=reduced?'none':'translate3d(0,'+clamp(y/heroH)*heroH*.19+'px,0) scale('+(1+clamp(y/heroH)*.075)+')';
 progress.style.transform='scaleX('+clamp(y/end)+')';
 rail.classList.toggle('pinned',y>=heroH-2);
}
function requestRender(){if(!ticking){ticking=true;requestAnimationFrame(render)}}
motion(reduced);
if(!reduced&&hero.getBoundingClientRect().bottom>0){
 signTitle();
 lightLibrary();
}
window.addEventListener('scroll',requestRender,{passive:true});
window.addEventListener('resize',requestRender);window.addEventListener('load',requestRender);
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
},{threshold:.05,rootMargin:'0px 0px -4% 0px'});
document.querySelectorAll('.program,.split,.intro,.pager-copy,.pager-thread,.manuscript,.issue-copy,.starting>div:first-child,.lab-head,#approach>div,.portrait,.bio,.questions>div,.end .wrap,.story-image,#rates').forEach(el=>{
 el.classList.add('reveal');observer.observe(el);
});
// Trigger from stationary rows. Overlap adjacent reveals, even on a fast jump.
const thread=$('.pager-thread');
const messages=Array.from(thread.querySelectorAll('li'));
let lastStart=0;
const arrivals=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting || !target.classList.contains('pending'))continue;
  const now=performance.now();
  lastStart=reduced?now:Math.max(now,lastStart+155);
  target.style.setProperty('--lag',(lastStart-now)+'ms');
  target.classList.remove('pending');
  if(!reduced)target.classList.add('entering');
 }
},{threshold:.12});
for(const message of messages){
 message.classList.add('pending');
 arrivals.observe(message);
}
thread.addEventListener('animationend',event=>{
 if(event.animationName==='thread-rise')event.target.closest('li').classList.remove('entering');
});
// Only reset after scrolling back above the entire demo.
new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting && entry.boundingClientRect.top>=innerHeight){
  lastStart=0;
  for(const message of messages){
   message.classList.remove('entering');
   message.classList.add('pending');
  }
 }
}).observe(thread);
$('#credits').onclick=()=>view('credits',`<h2 id="dialogTitle">Photo credits</h2>
<p>These photographs appear under the <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash License</a>. Select a photographer’s name to see the original image.</p>
<ul class="credits-list">
<li><span>Trinity College Library, Dublin</span><a href="https://unsplash.com/photos/a-large-library-filled-with-lots-of-books-wP7cWr3Ii_c" target="_blank" rel="noopener noreferrer">Bree Anne</a></li>
<li><span>Academic Writing</span><a href="https://unsplash.com/photos/a-person-sitting-at-a-table-with-a-book-and-pen-E26TmOHAJfY" target="_blank" rel="noopener noreferrer">Kelly Sikkema</a></li>
<li><span>Creative Writing</span><a href="https://unsplash.com/photos/black-typewriter-machine-o7BP1GRKk1s" target="_blank" rel="noopener noreferrer">Daniel McCullough</a></li>
<li><span>College Essays · Princeton University</span><a href="https://unsplash.com/photos/collegiate-gothic-archway-on-university-campus-aCP1Lex3UeI" target="_blank" rel="noopener noreferrer">Lumin Osity</a></li>
<li><span>First Stories</span><a href="https://unsplash.com/photos/a-child-is-drawing-a-picture-with-a-pencil-wIx7-JJBit8" target="_blank" rel="noopener noreferrer">Richard Bell</a></li>
<li><span>Workshop, Essay Pager and Contact</span><a href="https://unsplash.com/photos/a-stack-of-old-books-sitting-on-top-of-a-table--Ha85DgjT2k" target="_blank" rel="noopener noreferrer">neil macc</a></li>
</ul>`);
