const main = document.querySelector('main');
const demo = document.querySelector('#demo');
const storageKey = 'grade8.catch-the-star.last-step.v1';
const iconPaths = {
  folder:'<path fill="#ffcf7a" stroke="#483544" stroke-width="2" stroke-linejoin="round" d="M3 8h7l3 3h15v15H3z"/><path d="M3 15h25l-3 11H3z" fill="#ffa95c" stroke="#483544" stroke-width="2" stroke-linejoin="round"/><path d="M7 19h8" stroke="#fff2cb" stroke-width="2"/>',
  blocks:'<g stroke="#433458" stroke-width="1.7" stroke-linejoin="round"><path fill="#ac8bf0" d="M4 5h7v2h5V5h10v8H15v2h-5v-2H4z"/><path fill="#f9c46d" d="M6 16h6v2h5v-2h11v8H17v2h-5v-2H6z"/></g>',
  flag:'<path d="M7 28V5" stroke="#293b3b" stroke-width="3"/><path d="M8 6c6-5 11 4 19 0l-2 12c-6 4-11-5-17 0z" stroke="#344947" stroke-width="1.8" fill="#74c99c"/><path d="M3 28h10" stroke="#344947" stroke-width="2"/>'
};
function icon(which) {return '<svg viewBox="0 0 32 32" aria-hidden="true">'+iconPaths[which]+'</svg>';}
function chapterSteps(index) {return steps.filter(step=>step.chapter===index);}
function getLastStep() {
  try {return steps.find(step=>step.id===localStorage.getItem(storageKey));} catch {return undefined;}
}
function cover() {
  const last = getLastStep();
  return '<section class="cover"><div class="wrap hero"><div class="intro"><div class="eyebrow"><span class="pixel-dot"></span>Grade 8 Technology</div><h1>Catch the<br><span>Star</span><img src="assets/pixel-star.png" alt=""></h1><p>Build a Scratch game where you steer Player toward a star, dodge an obstacle and score a point.</p><div class="hero-actions"><a class="primary" href="#'+(last?.id||'open')+'">'+(last?'Continue guide':'Start building')+' <span>→</span></a><a id="files" class="text-link" href="'+starterFile+'" download>Download Scratch starter <span aria-hidden="true">↓</span></a></div></div><div class="arcade"><div class="arcade-head"><span><i></i> Part 1 preview</span><span aria-hidden="true">▪ ▪ ▪</span></div><img class="cover-art" src="assets/night-level.png" alt="A blue-hooded scout stands between ruby crystals and a golden star on a moonlit mountain path."><div class="arcade-foot"><span class="keyhint"><kbd>←</kbd><kbd>→</kbd> Move Player</span><button class="play" data-play><span aria-hidden="true">▶</span> Try the game</button></div></div></div></section>'+
  '<div class="wrap home-content"><section aria-labelledby="path-heading"><div class="section-head"><h2 id="path-heading">Your build guide</h2><span class="meta">2 parts · '+steps.length+' steps</span></div><div class="chapters">'+chapters.map((c,i)=>{
    const list=chapterSteps(i);
    return '<a class="chapter-card '+c.tint+'" href="#'+list[0].id+'"><div class="card-top"><span class="chapter-icon">'+icon(c.icon)+'</span><span class="chapter-no">'+(i===3?'Part 2':'Part 1 · Chapter '+(i+1))+'</span></div><h3>'+c.name+'</h3><p>'+c.summary+'</p><div class="card-bottom"><span>'+list.length+' steps</span><b aria-hidden="true">→</b></div></a>';
  }).join('')+'</div></section></div>';
}
function menu(step) {
  return chapters.map((c,i)=>'<div class="menu-group"><div>'+c.name+'</div>'+chapterSteps(i).map(s=>'<a href="#'+s.id+'" '+(s.id===step.id?'aria-current="step"':'')+'>'+s.title+'</a>').join('')+'</div>').join('');
}
function lesson(step) {
  const i=steps.indexOf(step), next=steps[i+1], prev=steps[i-1];
  const nav=menu(step);
  return '<div class="wrap lesson-shell"><aside><a class="back-guide" href="#home">← Game guide</a><nav aria-label="Guide steps">'+nav+'</nav></aside><article><details class="mobile-menu"><summary>Guide steps</summary><nav aria-label="All steps">'+nav+'</nav></details><div class="lesson-label"><span class="pixel-dot"></span>'+chapters[step.chapter].name+' <span> / </span> Step '+(i+1)+' of '+steps.length+'</div><h1>'+step.title+'</h1><p class="lead">'+step.lead+'</p><ol class="actions">'+step.instructions.map(s=>'<li>'+s+'</li>').join('')+'</ol>'+(step.visual||'')+'<section class="checkpoint"><h2>Check your work</h2><p>'+step.check+'</p></section><section class="step-questions" hidden><h2>Your answers</h2><div id="step-fields"></div><p id="step-save-status" role="status"></p></section><details class="trouble"><summary>Need a hand?</summary><p>'+step.fix+'</p></details><div class="lesson-nav"><a class="back-guide" href="#'+(prev?.id||'home')+'">← '+(prev?'Previous':'Game guide')+'</a><a class="primary" href="#'+(next?.id||'home')+'">'+(next?.id==='part-2'?'Start Part 2':next?'Next step':'Back to guide')+' <span>→</span></a></div></article></div>';
}
function route(moveFocus=false) {
  const id=location.hash.slice(1);
  if(id==='main') {main.focus();return;}
  const step=steps.find(s=>s.id===id);
  if(step) {try {localStorage.setItem(storageKey,step.id);} catch {}}
  main.innerHTML=step?lesson(step):cover();
  if (step) gameLog.showStep(step.id);
  document.title=(step?step.title+' · ':'')+'Catch the Star · Grade 8 Scratch workshop';
  document.querySelector('#nav-guide').toggleAttribute('data-active',step?.id!=='present');
  document.querySelector('#nav-exam').toggleAttribute('data-active',step?.id==='present');
  if(id==='files') {const files=document.querySelector('#files');files.focus({preventScroll:true});files.scrollIntoView();}
  else {if(moveFocus) main.focus({preventScroll:true});window.scrollTo(0,0);}
}
window.addEventListener('hashchange',()=>route(true));
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus();main.scrollIntoView();});
route();
gameLog.promptForDetails();

let x=0, state='ready', timer;
const player=document.querySelector('#piece-player');
const message=document.querySelector('#speech');
const statusText=document.querySelector('#game-status');
function showPosition() {
  const percent=(x+240)/480*100+'%';
  player.style.left=percent;message.style.left=percent;
  document.querySelector('#position').textContent='x = '+x;
}
function resetRound() {
  clearTimeout(timer);state='ready';x=0;showPosition();
  document.querySelector('#score').textContent='0';message.hidden=true;
  statusText.textContent='New round. Player is in the middle.';
}
function move(amount) {
  if(state!=='ready')return;
  x+=amount;showPosition();
  // At half size, the sprite costumes first overlap within one 20-unit tap.
  if(Math.abs(x)<100){statusText.textContent='Player x = '+x;return;}
  const caught=x>0;
  state=caught?'caught':'returning';
  message.textContent=caught?'Caught!':'Try again';message.hidden=false;
  if(caught)document.querySelector('#score').textContent='1';
  statusText.textContent=caught?'Caught! Score 1.':'Try again. Player touched Obstacle.';
  timer=setTimeout(()=>{message.hidden=true;if(caught){state='ended';statusText.textContent='Round over. Click the green flag to play again.';}else{x=0;state='ready';showPosition();statusText.textContent='Player is back at x = 0. Try moving right.';}},1000);
}
main.addEventListener('click',e=>{if(e.target.closest('[data-play]')){resetRound();demo.append(document.querySelector('#log-launcher'));demo.showModal();document.querySelector('#reset-demo').focus();}});
document.querySelector('#close-demo').addEventListener('click',()=>demo.close());
demo.addEventListener('close',()=>{clearTimeout(timer);document.body.append(document.querySelector('#log-launcher'));});
document.querySelector('#reset-demo').addEventListener('click',resetRound);
document.querySelector('#move-left').addEventListener('click',()=>move(-20));
document.querySelector('#move-right').addEventListener('click',()=>move(20));
demo.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-20:20);}});
