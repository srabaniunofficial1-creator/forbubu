/* ===== EDIT YOUR TEXT AND SETTINGS HERE ===== */
const START_DATE = "2026-07-29";   // the day you met (YYYY-MM-DD)
const MUSIC_FILE = "";             // e.g. "assets/song.mp3"; empty = built-in soft melody
const HELLO = "Hi Bubu,\nA small token of love from me ♡";
const CHAPTERS = [
 ["And Then, There Was You...","A quiet voice channel, and one unexpected arrival.",["Our story started in a Discord voice channel.","I was sitting in a VC with Soumya when suddenly you entered.","You joined Discord with your username: PyThOn","You simply entered the VC and sat with us.","Funny thing is, at first, we didn't really like you that much.","We had absolutely no idea that the random person who had just joined our VC would eventually become such an important part of my life."]],
 ["You Started Becoming Familiar","The same join sound, on more and more days.",["Slowly, you began hanging out with us more often.","You started joining our VCs. You became a familiar presence. We talked, spent time together, and shared random conversations.","Without even realizing it, your presence started becoming a normal part of my days.","The person who was once just another random Discord user was slowly becoming someone I looked forward to seeing online."]],
 ["I Started Catching Feelings","Somewhere along the way, something changed.",["Somewhere between all those random conversations, VC sessions, jokes, and little moments, something changed.","I slowly started developing feelings for you.","I don't think there was one particular moment when it happened. It was gradual.","I just started noticing you differently. Your presence mattered more. Your attention mattered more. And somehow, I started looking forward to you.","But there was one tiny problem...","You were completely NONCHALANT."]],
 ["The Effort Behind That One Notification","Operation: get noticed.",["Now this is where things get funny.","I started working my ass off day by day just to get your attention.","I wanted you to notice me. I wanted to spend more time with you. I wanted to become someone you would look for too.","Every little interaction mattered. Every conversation felt special.","And while you were being your usual nonchalant self, I was out here putting in the effort.","Honestly, the amount of effort I put into getting your attention deserves its own award."]],
 ["From a Random VC to Us","Same channel. A very different feeling.",["And now... here we are.","Who would've thought that a random person entering a Discord VC with the username PyThOn would eventually become someone so special to me?","From not liking you much initially, to getting used to your presence, to slowly developing feelings, to trying so hard to get your attention...","And now we have our own little story.","It wasn't planned. It wasn't something I expected. But I'm genuinely glad that our paths crossed."]]
];
const LETTER = `Hi Bubu,

I know we haven't been able to talk as much these days, and I'm sorry about that.

I've been quite busy lately, and I know that means we haven't been spending as much time together as we used to.

But I don't want you to mistake my busy days for a lack of affection.

Even when life gets hectic, you still hold a special place in my little world.

I miss our random conversations, our VCs, our silly moments, and all those little interactions that somehow became such an important part of my day.

I hope we get to spend more time together soon.

And until then, here's a little reminder that someone out here took the time to make an entire website just for you.

Because apparently, getting your attention wasn't enough. I had to become a whole web developer too.

With love,
Your girl ♡`;
const THINGS = [["Even doing nothing","Your presence, even when you're doing absolutely nothing."],["The talking","Our random conversations."],["The small stuff","The little moments we share."],["Every day","The way you became part of my everyday life."],["How it began","The fact that our story started so randomly."],["The obvious one","YOU, obviously."]];
const SECRETS = {star:"Secret: I still smile a little when your name pops up. ✦",flower:["You found a pressed petal. I'd find you in any voice channel.","Hidden note: being nonchalant did not save you.","PyThOn, you're my favourite username."]};
/* ===== END OF EDITABLE CONTENT ===== */

const $=s=>document.querySelector(s), el=(t,h="",c="")=>{const e=document.createElement(t);e.innerHTML=h;e.className=c;return e};
let page=0,timers=[],noteT,flowers=0;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
function note(t){const n=$("#note");n.textContent=t;n.classList.add("on");clearTimeout(noteT);noteT=setTimeout(()=>n.classList.remove("on"),4500)}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));scrollTo(0,0)}
function type(){let i=0;const h=$("#hello");clearInterval(type.t);type.t=setInterval(()=>{h.textContent=HELLO.slice(0,++i);if(i>=HELLO.length)clearInterval(type.t)},60)}

const user=(n,s="",c="")=>`<div class="user ${c}"><span class="av">${n[0]}</span><span>${n}</span><small>${s}</small></div>`;
function scene(i,box){
 box.innerHTML=`<div class="room">🔊 late night VC</div>`;
 const add=(h,ms)=>later(()=>box.insertAdjacentHTML("beforeend",h),ms), say=(t,ms)=>add(`<div class="msg">${t}</div>`,ms), toast=(t,ms)=>add(`<div class="toast">${t}</div>`,ms);
 if(i===0){add(user("Me","talking","speak")+user("Soumya","talking","speak"),0);toast("PyThOn joined the voice channel.",1800);add(user("PyThOn","just sitting"),2400);say("Me: ...who is this?",3800);say("Soumya: no idea.",5200);say("PyThOn: hi",7000);say("* awkward silence *",8400)}
 if(i===1){add(user("Me","","speak")+user("Soumya")+user("PyThOn","","speak"),0);["Monday, 9:14 pm","Wednesday, 10:02 pm","Friday, 11:47 pm","Saturday, again"].forEach((d,k)=>toast(`🕰 ${d}: PyThOn joined`,900+k*1400));say("one more round?",2000);say("wait, what happened next?",4800)}
 if(i===2){add(user("Me","<span class='pulse'>♥</span>","speak")+user("PyThOn","idle 😐"),0);say("Me: I had such a fun time today!!",1200);say("Me: you're really funny, you know",2800);say("PyThOn: ok",4800);add(`<div class="pulse">♥</div>`,5600)}
 if(i===3){add(user("Me","trying very hard","speak")+user("PyThOn","unbothered"),0);
  const w=el("div","","tries");box.append(w);let n=0;
  [["Send a meme","lol"],["Say good night","gn"],["Ask him to stay","hmm ok"],["Be extra funny","...ok that was good"]].forEach(([a,r])=>{const b=el("button",a,"btn");b.onclick=()=>{b.disabled=true;box.insertAdjacentHTML("beforeend",`<div class="msg">PyThOn: ${r}</div>`);if(++n===4)box.insertAdjacentHTML("beforeend",`<div class="toast">🏆 Achievement Unlocked: Got His Attention ♡</div>`)};w.append(b)})}
 if(i===4){add(user("Me","","speak")+user("Soumya","","speak")+user("PyThOn","staying","speak"),0);add(`<div class="pulse">♥</div>`,900);say("Some of the best stories begin unexpectedly. ♡",1800)}
}
function chapter(i){
 timers.forEach(clearTimeout);timers=[];page=i;
 const [title,intro,lines]=CHAPTERS[i], a=$("#chapter");
 a.innerHTML=`<div><p class="num">Chapter 0${i+1}</p><h2>${title}</h2><p class="intro">${intro}</p>${lines.map(l=>`<p>${l}</p>`).join("")}<button class="secret" data-s="flower" aria-label="A pressed petal">❀</button></div><div class="scene" aria-live="polite"></div>`;
 a.style.animation="none";a.offsetWidth;a.style.animation="";
 scene(i,a.lastElementChild);
 $("#progress i").style.width=(i+1)*20+"%";$("#progress").setAttribute("aria-valuenow",i+1);
 $("#count").textContent=`${i+1} of 5`;$("#prev").disabled=!i;$("#next").textContent=i<4?"NEXT CHAPTER":"OPEN YOUR LETTER";scrollTo(0,0)
}
$("#enter").onclick=()=>{show("story");chapter(0)};
$("#prev").onclick=()=>page&&chapter(page-1);
$("#next").onclick=()=>page<4?chapter(page+1):show("keep");
addEventListener("keydown",e=>{if(!$("#story").classList.contains("on"))return;if(e.key==="ArrowRight")$("#next").click();if(e.key==="ArrowLeft")$("#prev").click()});
document.addEventListener("click",e=>{const s=e.target.closest("[data-s]");if(s)note(s.dataset.s==="star"?SECRETS.star:SECRETS.flower[flowers++%3])});

$("#envelope").onclick=()=>{$("#envelope").classList.add("open");$("#envelope").setAttribute("aria-expanded",true);later(()=>{const l=$("#letter");l.textContent=LETTER;l.hidden=false;l.scrollIntoView({behavior:"smooth"})},900)};
CHAPTERS.forEach((c,i)=>{const b=el("button",`${i+1}. ${c[0]}`);b.onclick=()=>{show("story");chapter(i)};$("#book").append(b)});
["the first VC","us, somewhere","a favourite moment","your smile","a screenshot worth keeping","us, next time"].forEach((c,i)=>{const f=el("figure",`<div class="ph">Add photo:<br>assets/photos/${i+1}.jpg</div><figcaption>${c}</figcaption>`),img=new Image();img.alt=c;img.onload=()=>f.firstChild.append(img);img.src=`assets/photos/${i+1}.jpg`;$("#photos").append(f)});
THINGS.forEach(([front,back])=>{const b=el("button",front);b.setAttribute("aria-expanded",false);b.onclick=()=>{const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",o);b.textContent=o?back:front};$("#things").append(b)});
let size=1;$("#heart").onclick=()=>{size=size<2.2?size+.2:1;$("#heart").style.transform=`scale(${size})`;$("#heartText").textContent=size>1.9?"Full. That's how much.":size===1?"Tap the heart.":"A little more..."};
$("#miss").onclick=()=>note("I miss you too. Come find me in VC soon. ♡");
const since=$("#since");try{since.value=localStorage.getItem("since")||START_DATE}catch{since.value=START_DATE}
function days(){const d=Math.floor((Date.now()-new Date(since.value+"T00:00"))/864e5);$("#days").textContent=d>=0?d:0}
since.onchange=()=>{since.value||=START_DATE;try{localStorage.setItem("since",since.value)}catch{}days()};days();
$("#finish").onclick=()=>show("final");
$("#again").onclick=()=>{$("#envelope").classList.remove("open");$("#envelope").setAttribute("aria-expanded",false);$("#letter").hidden=true;show("open");type()};

/* Music: starts only when pressed */
let playing=false,ctx,loop,audio,step=0;
function tone(){const chords=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];const f=chords[Math.floor(step/8)%4][[0,1,2,3,2,1,2,1][step%8]];step++;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+2);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+2)}
$("#music").onclick=()=>{playing=!playing;$("#music").textContent=playing?"Mute music":"Play music";$("#music").setAttribute("aria-pressed",playing);
 if(MUSIC_FILE){audio||=Object.assign(new Audio(MUSIC_FILE),{loop:true,volume:.4});playing?audio.play():audio.pause()}
 else{ctx||=new (window.AudioContext||window.webkitAudioContext)();clearInterval(loop);if(playing){ctx.resume();loop=setInterval(tone,480)}}};

/* Petals and the cursor heart */
const cv=$("#petals"),x=cv.getContext("2d");let W,H,mx=-50,my=-50,hx=-50,hy=-50;
const size_=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size_();addEventListener("resize",size_);
addEventListener("pointermove",e=>{mx=e.clientX+18;my=e.clientY+18});
const P=Array.from({length:28},()=>({x:Math.random()*W,y:Math.random()*H,s:4+Math.random()*8,v:.3+Math.random()*.6,a:Math.random()*6}));
(function draw(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.y+=p.v;p.a+=.01;p.x+=Math.sin(p.a)*.5;if(p.y>H+20){p.y=-20;p.x=Math.random()*W}
 x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=.6;
 if(i<20){x.scale(1,.4+Math.abs(Math.cos(p.a*2))*.6);x.fillStyle=i%2?"#d9a9ad":"#efd0cf";x.beginPath();x.moveTo(0,p.s);x.bezierCurveTo(-p.s*1.3,0,-p.s*.7,-p.s,0,-p.s*.5);x.bezierCurveTo(p.s*.7,-p.s,p.s*1.3,0,0,p.s);x.fill()}
 else{x.fillStyle="#fff3d6";x.shadowColor="#c99a9d";x.shadowBlur=12;x.beginPath();x.arc(0,0,2,0,7);x.fill()}x.restore()});
 hx+=(mx-hx)*.08;hy+=(my-hy)*.08;x.fillStyle="#713D4C";x.font="14px serif";x.fillText("♥",hx,hy);requestAnimationFrame(draw)})();
type();
