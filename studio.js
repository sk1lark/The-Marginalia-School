// The diagnostic uses only this page's in-memory choices.
const finder=$('#finder');
const answers=[];
const starts=[
 ['young','Ages 5–7'],['mid','Ages 8–10'],['eleven','Age 11'],['teen','Ages 12–13'],['older','Ages 14–18'],['app','College applicants in grades 11–12']
];
const interests={
 young:[['tell','Tell a story out loud'],['draw','Make a picture book'],['words','Write a few sentences']],
 mid:[['short','Make up a character'],['short','Write a story'],['short','Finish something I started']],
 eleven:[['short','Write a story'],['short','Finish something I started'],['close','Write about a book for school']],
 teen:[['fiction','Write stories or poems'],['close','Use evidence in a school essay'],['close','Work out what a passage means']],
 older:[['fiction','Write fiction or poetry'],['argument','Develop an argument about a book or play'],['argument','Revise an English paper']],
 app:[['personal','Decide what my personal statement is about'],['personal','Rework a personal statement draft'],['supplements','Tackle short supplemental essays']]
};
const habits={
 creative:[
 ['I know the ending before I know how to start.','Tell the ending to someone. Now ask what they needed to know one minute earlier. Begin there.'],
 ['I get stuck after the first few lines.','Give your character a job to finish before somebody gets home. Follow their hands for the next three sentences.'],
 ['I keep editing the same page.','Put the page away. Tell the story from memory once. Which part did you skip? Try that cut on paper.']],
 academic:[
 ['I spend most of the essay retelling the plot.','Underline one action in your summary. What other choice could the character have made? Explain why that difference matters.'],
 ['I find good quotes and then get stuck.','Change a single verb in a quotation. Explain what your replacement loses, then put the original word back.'],
 ['I have too many ideas for one thesis.','Write the question each paragraph answers in the margin. Which two paragraphs give different answers to the same question?']],
 college:[
 ['I sound much more formal on paper.','Read one paragraph to someone who knows you. Ask them to stop you at the first phrase they’ve never heard you say.'],
 ['I’m trying to fit everything in.','Circle one detail the reader could already find on your activities list. Use that space to tell us something only you remember.'],
 ['I have a subject but no opening.','Start with the last time you did the thing you’re writing about. Give yourself fifty words before you explain why it matters.']],
 early:[
 ['We talk while we draw.','Ask your child what just happened outside the picture. Write their answer word for word along the bottom.'],
 ['We make up stories at bedtime.','Pause just before the ending tonight. Ask your child to finish it twice, once quietly and once as loudly as they dare.'],
 ['We like acting out the parts.','Give a pair of socks two different voices. Let each sock explain where the other one went. Write down the best line.']]
};
function matchCourse(){
 const band=starts[answers[0]][0];
 return band==='young'?'first':interests[band][answers[1]][0];
}
function diagnostic(step=0,focus=false){
 const band=starts[answers[0]]?.[0];
 const id=step>=2?matchCourse():null;
 const type=id==='first'?'early':['short','fiction'].includes(id)?'creative':['personal','supplements'].includes(id)?'college':'academic';
 const title=['Who’s writing?',band==='young'?'What sounds fun to make together?':'What would you like to work on?',type==='early'?'How do you tell stories together?':'Which sounds most like you?'];
 let html='';
 if(step<3){
  const items=step===0?starts.map(a=>a[1]):step===1?interests[band].map(a=>a[1]):habits[type].map(a=>a[0]);
  html='<div class="steps">Question '+(step+1)+' of 3</div><h3 tabindex="-1">'+title[step]+'</h3><div class="choices">'+items.map((label,i)=>'<button data-pick="'+i+'">'+label+'<span aria-hidden="true">→</span></button>').join('')+'</div>';
 }else{
  const c=courses.find(c=>c.id===id);
  const tip=habits[type][answers[2]][1];
  const youngTip=['Tell it aloud first. ','Start with a drawing. ','Let your child write the first word. '][answers[1]];
  html='<div class="steps">Your course recommendation</div><h3 tabindex="-1">'+c.title+'</h3><p class="fit">'+c.age+' · '+c.format+' · '+fee(c)+'</p><p>'+c.intro+'</p><div class="homework"><strong>Try this today</strong><p>'+(type==='early'?youngTip:'')+tip+'</p></div><a class="round-link" href="'+courseUrl(c)+'"><span aria-hidden="true">→</span>View course and tuition</a>';
 }
 finder.innerHTML=html+(step?'<div class="redo"><button class="under" data-prev>Back</button>'+(step>1?'<button class="under" data-reset>Start over</button>':'')+'</div>':'');
 finder.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{answers.length=step;answers.push(Number(b.dataset.pick));diagnostic(step+1,true)});
 if(step)finder.querySelector('[data-prev]').onclick=()=>diagnostic(step-1,true);
 if(step>1)finder.querySelector('[data-reset]').onclick=()=>{answers.length=0;diagnostic(0,true)};
 if(focus){
  finder.querySelector('h3').focus({preventScroll:true});
  if(finder.getBoundingClientRect().top<72||finder.getBoundingClientRect().bottom>innerHeight)finder.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
 }
}
diagnostic();

// Two annotations on each of three drafts. Brackets enclose the phrases under discussion.
const samples=[
 [
  ['Lady Macbeth [calls on the spirits] to make her cruel. This shows that [she is ambitious].',
   '“Calls on” goes by so quickly here. What is she asking the spirits to do that she can’t do for herself?',
   'I can see the ambition. I’m more interested in why a woman who wants this so badly still needs help.'],
  ['Lady Macbeth asks the spirits to [make her cruel]. She [must doubt] that she can go through with the murder.',
   'Read the part about the milk again. What does she think has to come out of her before cruelty can go in?',
   'How certain are you? Try letting the request itself do some of the work of “must.”'],
  ['Lady Macbeth asks the spirits to [take her milk for gall]. In the exchange she imagines, [there is already something in the way] of the cruelty she wants.',
   'The verb “take” gives you an exchange to follow. In the next paragraph, go back to the milk she hears in her husband’s nature.',
   'I like the hesitation here. I’d want the next few lines to ask what she believes the milk would make her do.']
 ],
 [
  ['“Do you want the window seat?” Dad asked. [He was trying to make up for the fight.] I put [my bag] on the seat between us.',
   'Cover this sentence and read straight from the question to the bag. How much of the argument can I hear without it?',
   'Can I tell how much space the bag takes up? I want to know whether there’s actually room for Dad.'],
  ['“Do you want the window seat?” Dad asked. I [slid over] and put my backpack on the seat between us. [Neither of us spoke.]',
   'I had to redraw the row of seats in my head. Which way did you move? If you took the window seat, say so.',
   'What does Dad do with the seat you’ve left him? Let me watch him for another second.'],
  ['“Do you want the window seat?” Dad asked. I [moved to the window] and put my backpack on the seat between us. [He laid his coat over it.]',
   'Now I know exactly where everyone is. I also notice the child answers the question without saying anything.',
   'I can’t decide if he’s making a little joke or accepting the arrangement. I’d leave it there.']
 ],
 [
  ['[I learned to be patient] while teaching my brother to ride a bike. For the first week [he just walked it] to the corner and back.',
   'If you cut the first five words, what would I have to see you do to work this out myself?',
   'I’m curious about “just.” What had you expected him to do by the end of that first afternoon?'],
  ['[On Monday] I ran ahead of my brother with both hands out. [By Friday] he was still walking the bike to the corner.',
   'You’re running and he’s walking. When did you first turn around and notice how far apart you were?',
   'What were you doing by Friday? I’ve lost sight of you.'],
  ['On Monday I [walked backward], both hands out, calling to my brother to get on the bike. By Friday [we were walking side by side]. He still hadn’t put a foot on a pedal.',
   'This is the first time I can picture how badly you wanted him to get on. I’d keep the hands.',
   'I’d like one more block with the two of you here. What did you talk about on the walk back?']
 ]
];
const genres=['Academic essay','Short story','College essay'],stages=['First draft','Second draft','Final draft'];
let genre=0,stage=0,annotation=0;
function annotate(n){
 annotation=n;
 const note=$('#note');
 note.textContent=samples[genre][stage][n+1];
 $('#note-count').textContent=(n+1)+' / 2';
 $('#next-note').textContent=n?'Previous note':'Next note';
 document.querySelectorAll('#draft [data-note]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 note.getAnimations().forEach(a=>a.cancel());
 if(!reduced)note.animate([{opacity:.2,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'});
}
function manuscript(g,s,flip=true){
 const passage=$('#draft');
 genre=g;stage=s;
 let n=0;
 $('#draft-label').textContent=genres[g]+' / '+stages[s];
 $('#folio-number').textContent='0'+(stage+1)+' of 03';
 $('#draft').innerHTML=samples[g][s][0].replace(/\[([^\]]+)\]/g,(_,words)=>'<span role="button" tabindex="0" aria-controls="note" data-note="'+n+++'">'+words+'<sup>' +n+'</sup></span>');
 $('#draft').querySelectorAll('[data-note]').forEach(b=>{
  b.onclick=()=>annotate(Number(b.dataset.note));
  b.onkeydown=e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}
  };
 });
 $('#turn span').textContent=stage===2?'Back to first draft':'Next draft';
 document.querySelectorAll('#examples button').forEach((b,i)=>b.setAttribute('aria-pressed',String(g===i)));
 document.querySelectorAll('#drafts button').forEach((b,i)=>b.setAttribute('aria-pressed',String(s===i)));
 annotate(0);
 if(flip&&!reduced){
  passage.getAnimations().forEach(a=>a.cancel());
  passage.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
 }
}
$('#next-note').onclick=()=>annotate(1-annotation);
$('#turn').onclick=()=>manuscript(genre,(stage+1)%3);
document.querySelectorAll('#examples button').forEach((b,i)=>b.onclick=()=>manuscript(i,0));
document.querySelectorAll('#drafts button').forEach((b,i)=>b.onclick=()=>{if(i!==stage)manuscript(genre,i)});
manuscript(0,0,false);

// Requests are prepared locally. A family sends the email and Hayden confirms by reply.
function consult(id=''){
 view('inquiry consultation','<div class="kicker">Meet Hayden</div><h2 id="dialogTitle">Request a consultation</h2><p>Suggest a time for an introductory call. Hayden will reply by email to confirm or propose another time. For students under 18, a parent or guardian should make the request.</p><form id="request"><label for="class-choice">Course of interest</label><select id="class-choice"><option value="">Help me choose</option>'+courses.map(c=>'<option value="'+c.id+'">'+c.title+'</option>').join('')+'</select><div class="when"><div><label for="day">Preferred date</label><input required id="day" type="date"></div><div><label for="clock">Time</label><input required id="clock" type="time"></div></div><label for="zone">Time zone</label><select id="zone"></select><label for="alternate">Other times that work (optional)</label><input id="alternate" type="text" maxlength="120" placeholder="Weekdays after 4 p.m."><p class="hint">Please leave out student names and contact details. This prepares an email to hpark119@jh.edu. No time is reserved until Hayden confirms.</p><button class="download" type="submit">Prepare request</button></form><div id="ready" hidden><textarea readonly id="prepared" rows="9" aria-label="Consultation request"></textarea><div class="send"><a class="download" id="mail">Open email draft</a><button class="under" id="copy">Copy request</button><button class="under" id="edit">Edit time</button></div><p id="status" role="status"></p></div>');
 const local=Intl.DateTimeFormat().resolvedOptions().timeZone||'America/New_York';
 const zones=new Set([local,'America/New_York','America/Chicago','America/Denver','America/Los_Angeles','UTC',...Intl.supportedValuesOf?.('timeZone')||[]]);
 for(const z of zones)$('#zone').add(new Option(z.replaceAll('_',' '),z));
 const when=(date,zone)=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date).replace(' ','T');
 const day=$('#day'),clock=$('#clock'),zone=$('#zone'),form=$('#request'),ready=$('#ready'),area=$('#prepared');
 $('#class-choice').value=id;
 function reset(){day.min=when(new Date(),zone.value).slice(0,10);clock.setCustomValidity('')}
 reset();form.oninput=reset;zone.onchange=reset;
 form.onsubmit=e=>{
  e.preventDefault();
  if(day.value+'T'+clock.value<=when(new Date(),zone.value)){clock.setCustomValidity('Choose a future time.');clock.reportValidity();return}
  const c=courses.find(c=>c.id===$('#class-choice').value);
  const date=new Date(day.value+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  const msg=['Hello Hayden,','',c?'I’m interested in '+c.title+'.':'I’d like help choosing a writing course.','Would you be available for an introductory call on '+date+' at '+clock.value+' ('+zone.value+')?',...($('#alternate').value.trim()?['Other times that work for me include '+$('#alternate').value.trim()]:[]),'Please let me know what works for you.','','Thank you!'].join('\n');
  area.value=msg;$('#mail').href='mailto:hpark119@jh.edu?subject='+encodeURIComponent('Marginalia consultation request'+(c?' · '+c.title:''))+'&body='+encodeURIComponent(msg);
  form.hidden=true;ready.hidden=false;$('#status').textContent='Review and send the draft in your email app.';area.focus();
 };
 $('#edit').onclick=()=>{ready.hidden=true;form.hidden=false;day.focus()};
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(area.value);$('#status').textContent='Copied. Email your request to hpark119@jh.edu.'}catch{area.select();$('#status').textContent='Copy the selected request and send it to hpark119@jh.edu.'}};
}
const route=new URLSearchParams(location.search);
for(const action of ['consult','inquire']){
 if(!route.has(action))continue;
 const id=courses.find(c=>c.id===route.get(action))?.id||'';
 if(action==='inquire')inquire(id);else consult(id);
 history.replaceState(null,'',location.pathname+location.hash);
 break;
}
