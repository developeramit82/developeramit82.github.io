(()=>{
'use strict'
const host=document.createElement('orbit-guide')
const root=host.attachShadow({mode:'open'})
const $=s=>root.querySelector(s), page=s=>document.querySelector(s)
const endpoint='https://amit-portfolio-orbit.xcyber821.workers.dev/api'
const prefs=matchMedia('(prefers-reduced-motion: reduce)')
const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,'0')).join('')
function save(key,value){try{sessionStorage.setItem('orbit-'+key,value)}catch{}}
function read(key){try{return sessionStorage.getItem('orbit-'+key)}catch{return null}}
const sid=read('id')||id()
save('id',sid)
const trackingBlocked=navigator.globalPrivacyControl||navigator.doNotTrack==='1'
root.innerHTML=`
<link rel="stylesheet" href="assets/orbit.css?v=7">
<button id="restore" hidden aria-label="Show Orbit">✦ Show Orbit</button>
<div id="field" hidden><div id="bar"><strong>Catch Orbit</strong><b id="score"></b><span id="time"></span><button id="quit">Exit</button></div><div id="board"></div><p id="tip" aria-live="polite">Tap Orbit as many times as you can!</p></div>
<button id="pet" aria-label="Chat with Orbit, Amit’s AI assistant" aria-expanded="false" aria-controls="panel" style="visibility:hidden">
 <figure aria-hidden="true"><canvas data-mood="wave"></canvas><span class="flat">
 <svg viewBox="0 0 100 100" width="100%" height="100%">
 <defs><linearGradient id="pearl" x2=".24" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#abbdec"/></linearGradient></defs>
 <path d="M50 24L54 8M41 79L39 89M59 79L61 89M69 70L81 56M31 70L23 80" stroke="#a299fd" stroke-width="9" stroke-linecap="round"/>
 <circle cx="54" cy="9" r="5" fill="#81fff1"/>
 <rect x="32" y="55" width="36" height="30" rx="15" fill="url(#pearl)"/>
 <rect x="41" y="69" width="18" height="9" rx="5" fill="#21264c"/>
 <rect x="10" y="30" width="80" height="23" rx="10" fill="#8675ff"/>
 <rect x="15" y="17" width="70" height="49" rx="24" fill="url(#pearl)"/>
 <rect x="21" y="26" width="58" height="36" rx="18" fill="#111e3e"/>
 <path d="M36 39v6M64 39v6M46 48q4 6 8 0" fill="none" stroke="#61fbe1" stroke-width="5" stroke-linecap="round"/>
 <path d="M31 50h5M64 50h5" stroke="#ff8eba" stroke-width="3" stroke-linecap="round"/></svg></span></figure>
 <span id="bubble" hidden></span>
</button>
<section id="panel" role="dialog" aria-label="Orbit, portfolio guide" hidden>
 <header><button id="back" aria-label="Back to chat" hidden>‹</button><button id="portrait" aria-label="Make Orbit wave"></button><div><strong>Orbit</strong><span>Amit’s AI assistant</span></div><button id="settings" aria-label="Motion and privacy settings">⚙</button><button id="close" aria-label="Close chat">×</button></header>
 <div id="thread" class="scroll chat" role="log" aria-live="polite">
  <p>Hi, I’m Orbit, Amit’s AI assistant! I can show you his projects, tell you about his experience or help you get in touch with him.</p>
  <div class="choices"><button data-topic="about">Meet Amit</button><button data-topic="projects">Explore projects</button><button data-topic="skills">Skills</button><button data-topic="experience">Experience</button></div>
 </div>
 <div class="tools chat"><button id="talk">Talk to Amit</button><a download href="assets/Amit-Sharma-Resume.pdf?v=4">Résumé ↓</a><button id="play">Games</button><button id="dance">Dance</button><button id="trick">Tricks ✦</button></div>
 <form id="ask" class="chat"><input id="q" aria-label="Ask Orbit" maxlength="460" required placeholder="Ask Orbit anything…" autocomplete="off"><button id="send" aria-label="Send question">↑</button></form>
 <button class="chat" id="notice">Cloudflare AI · Activity alerts to Amit · Privacy</button>
 <section class="scroll" id="arcade" hidden>
  <h2>Orbit Arcade</h2><p>Three quick games. Can you beat your best?</p>
  <button data-game="catch"><b>◎</b><span>Catch Orbit<small>Tap the flying robot · 15s</small></span>›</button>
  <button data-game="star"><b>★</b><span>Star Rush<small>Find the gold star · 20s</small></span>›</button>
  <button data-game="echo"><b>⠿</b><span>Echo Grid<small>Remember the lights · 30s</small></span>›</button>
 </section>
 <form class="scroll" id="lead" hidden><h2>Talk to Amit</h2>
 <p id="intent">Amit gets a contact alert. Add your details for a reply, or <a href="mailto:amitshar82@gmail.com">email him directly</a>.</p>
 <label>Your name<input name="name" required maxlength="55" autocomplete="name"></label>
 <label>Email, phone or Telegram @username<input name="contact" required maxlength="110" autocomplete="email"></label>
 <label>What would you like to discuss?<textarea name="note" rows="3" required maxlength="420"></textarea></label>
 <input type="text" name="website" autocomplete="off" hidden tabindex="-1">
 <label><input name="consent" type="checkbox" required> Send these details to Amit via Telegram so he can reply.</label>
 <p id="result" role="status"></p><button id="deliver">Send to Amit</button></form>
 <div class="scroll" id="options" hidden><h2>Orbit settings</h2>
 <label><input id="motion" type="checkbox"> Roam, dance and play tricks</label>
 <label><input id="analytics" type="checkbox"> Share visit and play activity</label>
 <p>Amit gets a random tab ID, approximate device and browser, selected topics, game scores and time played via Telegram. No name is inferred. Activity resets at midnight in India. Messages already sent to Telegram may remain in the chat.</p>
 <p>Free-text questions and recent context may go to Cloudflare AI. Answers can be wrong. Keep sensitive information out of chat. Requests to speak with Amit may trigger a contact alert. Only the contact form sends your details to Amit.</p>
 <p>Preferences apply to this tab. Browser privacy signals turn off optional alerts.</p><button id="hide">Hide Orbit for this tab</button>
 </div>
</section>`
document.body.append(host)
const pet=$('#pet'),panel=$('#panel'),avatar=$('figure'),canvas=$('canvas'),thread=$('#thread'),lead=$('#lead'),q=$('#q')
dispatchEvent(new Event('orbit-ready'))
$('#analytics').checked=!trackingBlocked&&read('privacy')!=='off'
$('#analytics').disabled=!!trackingBlocked
$('#motion').checked=read('motion')==='on'||(!prefs.matches&&read('motion')!=='off')
function motion(){return $('#motion').checked}
function syncMotion(){
 canvas.dataset.still=String(!motion())
}
syncMotion()
prefs.addEventListener('change',()=>{$('#motion').checked=!prefs.matches;syncMotion();park()})
$('#motion').onchange=e=>{save('motion',e.target.checked?'on':'off');syncMotion()}
$('#analytics').onchange=e=>save('privacy',e.target.checked?'on':'off')
async function api(kind,params={},signal){
 const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,id:sid,...params}),credentials:'omit',referrerPolicy:'no-referrer',keepalive:kind!=='ask',signal:signal||AbortSignal.timeout(kind==='ask'?22000:12000)})
 if(!r.ok){
  if(kind==='ask'&&r.status===429)throw (await r.json().catch(()=>({}))).error||'rate'
  throw r.status
 }
 return r.json()
}
const sent=new Set()
function track(kind,topic,info={}){
 if(!$('#analytics').checked&&kind!=='intent')return
 const key=kind+topic
 if(!info.round&&(sent.has(key)||read(key)))return
 sent.add(key)
 api(kind,{topic,...info}).then(()=>{if(!info.round)save(key,'1')}).catch(()=>sent.delete(key))
}
function visit(){if(!document.hidden)track('visit',['projects','skills','experience','contact'].includes(location.hash.slice(1))?location.hash.slice(1):'home')}
document.addEventListener('visibilitychange',visit)
visit()
const links={entwyne:['Entwyne on GitHub','https://github.com/Amit8964/Entwyne'],codesaathi:['CodeSaathi on GitHub','https://github.com/Amit8964/CodeSaathi'],cinemirror:['Open CineMirror','https://cinemirror.online/'],about:['GitHub profile','https://github.com/Amit8964'],resume:['Download résumé','assets/Amit-Sharma-Resume.pdf?v=4']}
const facts={
 about:'Amit Sharma is a full stack developer in Bhopal, India. He builds React interfaces, Node.js APIs and Android apps. He earned a B.Tech in Computer Science at SAM College of Engineering and Technology in 2023. He’s open to relocation and available immediately.',
 projects:'Amit built a dating app for web and Android, trained a small language model locally and created an adaptive streaming site. Pick a project to see how it works.',
 entwyne:'Entwyne is an adult dating app for web and Android. Two people can chat after a mutual match. They control access to private photos and can block or report users.\n\nAmit shared a React and TypeScript interface using Capacitor. Fastify and SQLite handle the backend, with WebSockets for live chat.',
 codesaathi:'CodeSaathi is Amit’s local language model lab. He built a byte-level tokenizer and trained a six-layer, 6.5M-parameter Transformer from scratch. Grouped-query attention and a KV cache help with generation.\n\nThe FastAPI dashboard combines chat with SQLite document search. The public demo tests the pipeline using sample data. Trained weights are private.',
 cinemirror:'CineMirror is a streaming website built with Next.js, React and TypeScript. Amit used HLS.js for playback. The player can switch between quality levels as bandwidth changes, so viewers on slower connections can keep watching.',
 experience:'At Mantis Eye (May–July 2024), Amit shipped MERN features and fixed React and Node.js bugs. At Cybrom Technology (Dec 2023–May 2024), he worked on Google sign-in, one-time passwords and cloud integrations.',
 skills:'Frontend • React, TypeScript, JavaScript\nBackend • Node.js, Express, Fastify, REST, WebSockets\nData • MongoDB, SQL, SQLite\nTools • Git, Linux, Docker, networking\nAlso • Python, C++ and data structures',
 resume:'Here’s Amit’s résumé with his experience, education, projects and contact details.',
 dance:'Tiny feet, big moves!',
 play:'Ready for a 15-second round? Press Play and catch me!'
}
const localized={
 hi:{
 about:'अमित शर्मा भोपाल के फ़ुल स्टैक डेवलपर हैं। उन्होंने 2023 में कंप्यूटर साइंस में बीटेक किया। वे React और Node.js से वेब और Android ऐप बनाते हैं। वे तुरंत काम शुरू कर सकते हैं और दूसरी जगह जाने के लिए तैयार हैं।',
 projects:'अमित ने Entwyne डेटिंग ऐप, CodeSaathi लोकल भाषा मॉडल और CineMirror स्ट्रीमिंग वेबसाइट बनाई है। आप किसके बारे में जानना चाहेंगे?',
 entwyne:'Entwyne एक डेटिंग ऐप है जहाँ दोनों लोगों के एक-दूसरे को पसंद करने के बाद चैट शुरू होती है। अमित ने React, TypeScript और Capacitor से वेब और Android के लिए एक ही इंटरफ़ेस बनाया। सर्वर पर Fastify और SQLite हैं। लाइव चैट WebSockets से चलती है।',
 codesaathi:'अमित ने CodeSaathi में छह लेयर वाला 65 लाख पैरामीटर का Transformer शुरू से ट्रेन किया। उन्होंने अपना टोकनाइज़र बनाया और जवाब तेज़ी से तैयार करने के लिए KV कैश लगाया। FastAPI डैशबोर्ड से चैट और दस्तावेज़ों में खोज कर सकते हैं।',
 cinemirror:'CineMirror एक वीडियो स्ट्रीमिंग वेबसाइट है। अमित ने इंटरफ़ेस Next.js, React और TypeScript से बनाया। HLS.js की मदद से प्लेयर इंटरनेट की स्पीड के हिसाब से वीडियो की क्वालिटी बदलता है।',
 experience:'अमित ने Mantis Eye में React और Node.js पर काम किया। इससे पहले Cybrom Technology में उन्होंने Google साइन-इन, OTP और क्लाउड सेवाएँ जोड़ीं।',
 skills:'अमित React, TypeScript, JavaScript, Node.js, Fastify, SQL और MongoDB पर काम करते हैं। उन्हें C++, Python, Linux, Docker और नेटवर्किंग का भी अनुभव है।',
 resume:'यह रहा अमित का रिज़्यूमे।',dance:'चलो, थोड़ा नाचते हैं!',play:'Play दबाइए और 15 सेकंड में मुझे पकड़कर दिखाइए!'
 },
 mix:{
 about:'Amit Sharma Bhopal ke full stack developer hain. Unhone 2023 mein Computer Science mein B.Tech kiya. Woh React aur Node.js se web aur Android apps banate hain. Woh turant join kar sakte hain aur relocation ke liye bhi ready hain.',
 projects:'Amit ne Entwyne dating app, CodeSaathi local language model aur CineMirror streaming site banayi hai. Kaunsa project explore karein?',
 entwyne:'Entwyne mein dono log ek doosre ko like karen tab chat shuru hoti hai. Amit ne React, TypeScript aur Capacitor se web aur Android ke liye ek hi interface banaya. Backend mein Fastify aur SQLite hain, aur live chat WebSockets se chalti hai.',
 codesaathi:'Amit ne CodeSaathi ka 6-layer, 6.5M parameter Transformer scratch se train kiya. Apna tokenizer banaya aur fast generation ke liye KV cache lagaya. FastAPI dashboard se chat aur document search kar sakte ho.',
 cinemirror:'CineMirror ek video streaming site hai. Amit ne Next.js, React aur TypeScript se interface banaya. HLS.js se player internet ki speed ke hisaab se video quality adjust karta hai.',
 experience:'Amit ne Mantis Eye mein React aur Node.js par kaam kiya. Usse pehle Cybrom Technology mein Google sign-in, OTP aur cloud services integrate ki thi.',
 skills:'Amit React, TypeScript, Node.js, Fastify, SQL aur MongoDB par kaam karte hain. Unhe C++, Python, Linux, Docker aur networking bhi aati hai.',
 resume:'Ye raha Amit ka résumé.',dance:'Chalo, thoda dance ho jaaye!',play:'Play dabao aur 15 second mein mujhe pakad ke dikhao!'
 }}
let lang='en',lastTopic='about'
const local=k=>localized[lang]?.[k]||facts[k]
const tr=(en,hi,mix)=>lang==='hi'?hi:lang==='mix'?mix:en
function language(s){
 if(/[\u0900-\u097f]/.test(s))return 'hi'
 if(/\b(kaise|kya|kaun|kon|kab|kahan?|kyu[n]?|kitna|kitne|kaam|karta|karti|karna|bata\w*|bolo|dikha\w*|banay\w*|banai|kiya|kiya|hai[n]?|tha|ho|baare|bare|bhai|yaar|mujhe|mujhko|isse|inse|usse|usko|iska|uska|usne|ka|ki|ke|se|karo|kar|nahi|aur|bhi|chahiye|raha|milega|samjha\w*|hinglish|namaste)\b/i.test(s))return 'mix'
 if(/\b(english|hello|can|would|could|tell|please|what|who|how|why|which|when|where|explain|more|does|his|he|about|the|and|is|i|my|a|want|show|me|you|in|share|need|let|call)\b/i.test(s))return 'en'
 return lang
}
function classify(s){
 if(/एंटवाइन|डेटिंग/.test(s))return 'entwyne'
 if(/कोड\s*साथी|मॉडल/.test(s))return 'codesaathi'
 if(/सिने|वीडियो/.test(s))return 'cinemirror'
 if(/प्रोजेक्ट|परियोजना/.test(s))return 'projects'
 if(/अनुभव|इंटर्न/.test(s))return 'experience'
 if(/स्किल|तकनीक|कौशल/.test(s))return 'skills'
 if(/रिज़?्यूमे|बायोडाटा/.test(s))return 'resume'
 if(/अमित|पढ़ाई|भोपाल/.test(s))return 'about'
 return Object.keys({entwyne:1,codesaathi:1,cinemirror:1,experience:1,skills:1,resume:1,projects:1,play:1,dance:1,about:1}).find(k=>({
  entwyne:/entw|dating|matching|marzi/i,codesaathi:/code\s*sa|llm|local ai|transformer|language model/i,cinemirror:/cine|stream|video/i,experience:/intern|experience|mantis|cybrom|jobs|kaam kiya/i,skills:/skill|technolog|stack|language|tools/i,resume:/résumé|resume|\bcv\b/i,projects:/project|built|banaya|portfolio/i,play:/game|play|khel/i,dance:/dance|nach/i,about:/about|amit|education|college|location|who|kaun|kaha|bata/i
 })[k].test(s))
}
function contact(s){
 if(/(?:don't|do not|no need|not looking|nahi|nhi|mat |नहीं)/i.test(s))return false
 return /^(?:(?:i (?:want|need|would like) to |can i |please |let me )?(?:contact|hire|call|reach|talk to|speak (?:to|with)|connect (?:me )?with|interview|meet|message|email) (?:amit(?: sharma)?|him|the owner|the developer|a human|the creator)|(?:mujhe |bhai )?(?:amit|owner|inse|unse|usse|us se|un se|developer|sir)(?: se)? (?:baat|bat) (?:karwa|kara|kra|karni|krni|karna|krna)(?: do| hai| dijiye)?|अमित से बात कर(?:नी है|वा दो)|(?:amit(?:'s)? )?(?:phone number|contact details|email address)|talk to amit|call me)[.!? ]*$/i.test(s)
}
function say(text,topic='',mine=false){
 const p=document.createElement('p')
 p.textContent=text
 if(mine)p.className='mine'
 else if(links[topic]){
  const a=document.createElement('a')
  a.href=links[topic][1];a.textContent=links[topic][0]+' ↗';a.rel='noopener';a.target='_blank'
  p.append(a)
 }
 thread.append(p)
 if(topic==='projects'){
  const choices=document.createElement('div')
  choices.className='choices'
  for(const k of ['entwyne','codesaathi','cinemirror']){
   const b=document.createElement('button');b.dataset.topic=k;b.textContent=facts[k].split(' ')[0];choices.append(b)
  }
  thread.append(choices)
 }
 while(thread.childElementCount>36)thread.firstElementChild.remove()
 thread.scrollTop=thread.scrollHeight
 return p
}
let moodTimer,bubbleTimer,mode='free',round=null,chat=[],asking=false
function mood(name,ms=0){
 clearTimeout(moodTimer)
 canvas.dataset.mood=name
 if(ms)moodTimer=setTimeout(()=>mood('idle'),ms)
}
function bubble(text,ms=2100){
 clearTimeout(bubbleTimer)
 const b=$('#bubble')
 b.textContent=text;b.hidden=!text
 b.classList.toggle('left',x<125)
 bubbleTimer=setTimeout(()=>b.hidden=true,ms)
}
function view(tab){
 for(const el of root.querySelectorAll('.chat'))el.hidden=tab!=='chat'
 $('#arcade').hidden=tab!=='arcade'
 $('#options').hidden=tab!=='options';lead.hidden=tab!=='lead';$('#back').hidden=tab==='chat'
 if(tab==='chat')thread.scrollTop=thread.scrollHeight
}
function open(tab='chat'){
 cancelTrick()
 mode='chat';pet.hidden=true;panel.hidden=false;$('#portrait').append(avatar)
 pet.setAttribute('aria-expanded','true')
 view(tab);mood('wave',1750)
 if(tab==='chat')track('interact','chat')
 if(innerWidth>650&&tab==='chat')q.focus({preventScroll:true})
 else $('#close').focus({preventScroll:true})
}
function close(){
 mode='free';panel.hidden=true;pet.hidden=read('hidden')==='1';pet.prepend(avatar)
 pet.setAttribute('aria-expanded','false')
 park();mood('wink',1200)
}
function talk(){
 const fields=lead.querySelectorAll('label')
 lead.querySelector('h2').textContent=tr('Talk to Amit','अमित से बात करें','Amit se baat karein')
 $('#intent').firstChild.textContent=tr('Amit gets a contact alert. Leave details for a reply, or ','अमित को सूचना मिलेगी। जवाब के लिए अपनी जानकारी दें या ','Amit ko alert milega. Reply ke liye details dein ya ')
 $('#intent a').textContent=tr('email him directly','सीधे ईमेल करें','seedha email karein')
 fields[0].firstChild.textContent=tr('Your name','आपका नाम','Aapka naam')
 fields[1].firstChild.textContent=tr('Email, phone or Telegram @username','ईमेल, फ़ोन या Telegram @username','Email, phone ya Telegram @username')
 fields[2].firstChild.textContent=tr('What would you like to discuss?','आप क्या बात करना चाहते हैं?','Kis baare mein baat karni hai?')
 fields[3].lastChild.textContent=tr(' Send these details to Amit via Telegram so he can reply.',' जवाब के लिए ये जानकारी अमित को Telegram पर भेजें।',' Ye details Amit ko Telegram par bhejein taaki woh reply kar sakein.')
 $('#deliver').textContent=tr('Send to Amit','अमित को भेजें','Amit ko bhejein')
 view('lead');track('intent','talk')
 mood('love',1800)
 if(innerWidth>650)lead.elements.name.focus({preventScroll:true})
}
$('#talk').onclick=talk
$('#back').onclick=()=>view('chat')
$('#portrait').onclick=()=>mood('wave',2000)
$('#settings').onclick=$('#notice').onclick=()=>view('options')
$('#close').onclick=()=>{close();pet.focus({preventScroll:true})}
function restore(){
 save('hidden','0');$('#restore').hidden=true;pet.hidden=false
 page('#orbit-options').textContent='Orbit & privacy'
 park();mood('wave',1800);bubble('I’m back!',1300);idleUntil=Date.now()+1200
 pet.focus({preventScroll:true})
}
function showRestore(){
 $('#restore').hidden=false;page('#orbit-options').textContent='Show Orbit'
}
$('#hide').onclick=()=>{save('hidden','1');close();showRestore();$('#restore').focus({preventScroll:true})}
$('#restore').onclick=restore
page('#orbit-options').onclick=()=>{if(read('hidden')==='1')restore();else open('options')}
$('#dance').onclick=()=>{track('action','dance');mood('dance',3800);say(facts.dance)}
thread.onclick=e=>{
 const k=e.target.dataset.topic
 if(!k||asking)return
 lastTopic=k
 track('action',k);say(e.target.textContent,'',true);say(local(k),k)
 chat=[{role:'user',content:e.target.textContent},{role:'assistant',content:local(k)}]
 mood('wink',1600)
}
$('#ask').onsubmit=async e=>{
 e.preventDefault()
 const text=q.value.trim()
 if(!text||asking)return
 q.value=''
 lang=language(text)
 q.placeholder=tr('Ask Orbit anything…','कुछ भी पूछें…','Kuch bhi poochho…')
 if(contact(text)||/[^\s@]+@[^\s@]+|(?:\+?\d[\d ()-]{8,}\d)/.test(text)){talk();return}
 if(/^(?:hi|hey|hello|namaste|नमस्ते|हैलो|हेलो|who are you|tum kaun ho|आप कौन हैं)[.!? ]*$/i.test(text)){
  say(text,'',true);say(tr('I’m Orbit, Amit’s AI assistant. What’s on your mind?','मैं ऑर्बिट हूँ, अमित का एआई असिस्टेंट। आप उनके बारे में क्या जानना चाहेंगे?','Main Orbit hoon, Amit ka AI assistant. Aap unke baare mein kya jaanna chahenge?'));mood('wave',1800);return
 }
 say(text,'',true)
 const k=/amit|entw|marzi|codesaathi|code saathi|cinemirror|your projects|his projects|अमित|कोडसाथी|एंटवाइन|सिनेमिरर/i.test(text)?classify(text):null
 if(k)lastTopic=k
 if(k)track('action',k)
 if(/^(?:(?:show|download|send|open) )?(?:amit['’]s )?(?:resume|résumé|cv)[.!? ]*$/i.test(text)){say(local('resume'),'resume');return}
 if(/^(dance|dance karo|naacho|नाचो)[.!? ]*$/i.test(text)){say(local('dance'));mood('dance',2400);return}
 if(/^(play|game|play a game|khelte hain|game khelo)[.!? ]*$/i.test(text)){view('arcade');return}
 asking=true;$('#send').disabled=true;mood('think')
 const pending=say(tr('Thinking…','सोच रहा हूँ…','Soch raha hoon…'))
 try{
  let {reply,handoff}=await api('ask',{q:text,context:chat.slice(-4),lang})
  pending.remove()
  if(handoff){talk();return}
  if(!reply)throw Error()
  say(reply,k||'')
  chat=[...chat.slice(-2),{role:'user',content:text},{role:'assistant',content:reply}]
 }catch(err){
  pending.remove()
  const reason=err==='daily'?tr('My daily AI allowance is used up. Try the project buttons.','आज की AI सीमा पूरी हो गई। प्रोजेक्ट बटन अभी भी काम करते हैं।','Aaj ka AI quota khatam ho gaya. Project buttons abhi bhi kaam karenge.'):err==='rate'?tr('Please try again in a minute.','एक मिनट बाद फिर पूछें।','Ek minute baad phir poochho.'):tr('I couldn’t reach the AI. Please try again shortly.','AI से संपर्क नहीं हो पाया। कुछ देर में दोबारा पूछें।','AI se connect nahi ho paaya. Thodi der mein phir poochho.')
  say(reason)
  if(k)say(local(k),k)
  if(!q.value)q.value=text
 }finally{asking=false;$('#send').disabled=false;mood('wink',1200)}
}
lead.onsubmit=async e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(lead))
 $('#deliver').disabled=true;$('#result').textContent='Sending…'
 try{
  const r=await api('lead',{...data,consent:lead.elements.consent.checked,topic:'talk'})
  if(!r.ok)throw 503
  lead.reset();$('#result').textContent=''
  view('chat');say(tr('Delivered to Amit on Telegram. He can reply using the details you shared.','आपका संदेश अमित को Telegram पर भेज दिया गया है।','Amit ko aapka message Telegram par bhej diya hai.'));mood('love',2900)
 }catch(status){$('#result').textContent=status===400?'Check your name, message and contact details.':status===409||status===429?'Please wait a minute before sending again.':'Delivery unconfirmed. You can email Amit directly above.'}
 finally{$('#deliver').disabled=false}
}
document.addEventListener('click',e=>{
 const el=e.composedPath().find(a=>a.tagName==='A'||a.dataset?.id)
 if(!el)return
 const k=['cinemirror','entwyne','codesaathi'][el.dataset.id]||classify(el.href||'')
 if(k&&k!=='about')track('action',k)
},true)
// The launcher owns all motion. The hero controls stay in the document at their original hit targets.
let x=0,y=0,size=0,seq=0,clean=()=>{},busy=false,lastInput=0,trickIndex=0
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const ease=t=>t*t*(3-2*t)
function move(a,b){
 x=clamp(a,0,innerWidth-size);y=clamp(b,0,innerHeight-size)
 pet.style.transform='translate3d('+x+'px,'+y+'px,0)'
}
function cancelTrick(){
 canvas.pitch=canvas.thrust=canvas.squat=0;canvas.stride=null
 seq++;clean();clean=()=>{};busy=false;canvas.dataset.strike='0'
 bubble('')
}
function avoid(a,b){
 const controls=document.querySelectorAll('main a,main button,footer a,footer button')
 return [...controls].every(el=>{
  const r=el.getBoundingClientRect()
  return !r.width||r.left>=a+size||r.right<=a||r.top>=b+size||r.bottom<=b
 })
}
function park(){
 if(mode!=='free')return
 cancelTrick()
 size=pet.offsetWidth||80
 const right=innerWidth-size-9,edge=page('.technologies').getBoundingClientRect().top
 const bottom=(edge>innerHeight*.65&&edge<innerHeight?edge:innerHeight)-size-9
 let dest=[right,bottom]
 for(const a of [[right,bottom],[right,bottom-size],[9,bottom],[right,bottom-2*size],[9,bottom-size]]){
  if(avoid(...a)){dest=a;break}
 }
 move(...dest);mood('idle')
}
function frame(ms,fn,token){
 return new Promise(resolve=>{
  const start=performance.now()
  function tick(t){
   if(seq!==token||mode!=='free'||document.hidden)return resolve(false)
   const k=clamp((t-start)/ms,0,1)
   fn(k)
   if(k>=1)resolve(true)
   else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 })
}
// Use a travel direction, foot phase and a smooth acceleration curve shared by all acts.
let steps=0,flightTrail=0
function exhaust(dir,power){
 if(performance.now()-flightTrail<48||power<.3)return
 flightTrail=performance.now()
 const e=document.createElement('i')
 e.className='jet'
 e.style.left=x+size*(dir>0?.21:.79)+'px'
 e.style.top=y+size*.72+'px'
 root.append(e)
 const dx=-dir*(27+power*32),dy=12+Math.random()*8
 e.animate([{transform:'scale(.9)',opacity:.85},{transform:'translate('+dx+'px,'+dy+'px) scale(.12)',opacity:0}],{duration:310,easing:'ease-out'}).finished.then(()=>e.remove())
}
async function fly(a,b,ms,token,arc=36){
 if(token!==seq)return false
 a=clamp(a,2,innerWidth-size-2);b=clamp(b,74,innerHeight-size-5)
 const px=x,py=y,dx=a-px,dy=b-py,dir=Math.sign(dx)||1,distance=Math.hypot(dx,dy)
 const launch=canvas.dataset.mood==='rocket'||dy<-.88*size
 const walk=!launch&&Math.abs(dy)<size*.58&&distance>size*.6
 canvas.dataset.dir=String(dir);canvas.flightDir=dir
 const phase=steps
 if(launch){
  mood('rocket');canvas.thrust=.12
  if(!await frame(260,k=>{canvas.squat=Math.sin(k*Math.PI)*.57;canvas.thrust=k;exhaust(dir,k)},token))return false
 }else mood(walk?'walk':dy>size?'oops':'idle')
 const travel=clamp(ms*.53+distance*(walk?1.36:.70),310,walk?2360:1840)
 const ok=await frame(travel,k=>{
  const f=ease(k),power=4*k*(1-k)
  const hump=walk?0:Math.min(arc,Math.max(0,Math.min(b,py)-74))
  if(launch){
   canvas.pitch=dir*clamp(-dy/(Math.abs(dx)+size),-.62,.7)*power
   canvas.thrust=.15+power;exhaust(dir,power)
  }
  if(walk){
   steps=phase+distance*f/size*11.6;canvas.stride=steps
  }
  move(px+dx*f,py+dy*f-4*f*(1-f)*hump)
 },token)
 if(!ok)return false
 canvas.stride=null;canvas.thrust=0;canvas.pitch=0
 if(walk){mood('idle')}
 if(launch||dy>size*.7){
  mood('idle')
  if(!await frame(270,k=>canvas.squat=Math.sin(k*Math.PI)*(1-k)*1.4,token))return false
 }
 canvas.squat=0
 return true
}
function sparks(a,b,n=12){
 if(!motion())return
 for(let i=0;i<n;i++){
  const el=document.createElement('i');el.className='speck'
  el.style.cssText='left:'+a+'px;top:'+b+'px;background:'+['#6ef4e0','#b79cff','#ffd780'][i%3]
  root.append(el)
  const vx=(Math.random()-.5)*165,vy=-100-Math.random()*175
  const keys=Array.from({length:16},(_,j)=>{
   const t=j/25
   return {transform:'translate('+vx*t+'px,'+(vy*t+465*t*t)+'px) rotate('+t*590+'deg)',opacity:1-j/15}
  })
  el.animate(keys,600).finished.finally(()=>el.remove())
 }
}
function visible(el){
 const r=el.getBoundingClientRect()
 return r.top>size*.74+65&&r.bottom<innerHeight-25&&r.width>0&&r.right<=innerWidth
}
// Copy only visible pixels into clipped, inert DOM fragments. Original controls retain focus and hit areas.
const touched=new WeakMap()
let hitOrder=0
// Only page content may break. Measure a visible line rather than a full-width heading box.
function canBreak(el){
 return !!el?.closest('main,footer')&&!el.closest('header,nav,dialog,[hidden],.waiting,[inert]')&&
  !el.matches(':hover,:focus-visible')&&!page('dialog[open],nav.open')
}
function aimAt(el){
 if(!canBreak(el))return null
 const r=el.getBoundingClientRect()
 const ceiling=Math.max(74,Math.ceil(page('header').getBoundingClientRect().bottom)+2)
 const dim=pet.getBoundingClientRect().width||size
 const end=canvas.hammerEnd||{u:.83,v:.89}
 const ayOffset=end.v*dim
 const style=getComputedStyle(el)
 if(r.width<8||r.height<8||r.left<0||r.right>innerWidth+1||r.bottom>innerHeight-35||
    r.top<ceiling||style.visibility!=='visible'||Number(style.opacity)<.96)return null
 const solid=el.matches('.btn,.visual,.status,.project-link,.copy')||parseFloat(style.borderTopWidth)>0
 let line=r
 if(!solid){
  const range=document.createRange()
  range.selectNodeContents(el)
  line=[...range.getClientRects()].find(rect=>rect.width>6&&rect.height>5&&rect.bottom>r.top&&rect.top<r.bottom)
  if(!line)return null
 }
 const ty=solid?r.top+Math.min(3,r.height*.12):Math.max(r.top+2,line.top+line.height*.29)
 const ay=ty-ayOffset
 if(ay<ceiling||ay+dim>innerHeight-5)return null
 const margin=Math.min(line.width*.24,Math.max(5,dim*.11))
 const lo=line.left+margin,hi=line.right-margin
 const desired=clamp(line.left+line.width*.62,lo,hi)
 for(const side of [desired>innerWidth/2?1:-1,desired>innerWidth/2?-1:1]){
  const offset=(side===1?end.u:1-end.u)*dim
  const tx=clamp(desired,offset+2,innerWidth-dim+offset-2)
  if(tx<lo||tx>hi)continue
  const hit=document.elementFromPoint(tx,ty)
  if(hit&&hit!==host&&!el.contains(hit)&&!hit.contains(el))continue
  return {r,ax:tx-offset,ay,tx,ty,side,dim}
 }
 return null
}
function targets(type){
 const buttons='main a,main button,footer a,footer button'
 const text='main h1,main h2,main h3,main p,main li,main .status,main .eyebrow,main .location,.job strong,main time,.skill>div:first-child,.skill strong,.llm,footer>span,.contact-row small,.body a,.socials a,.contact-row a,.out a,article button'
 return [...document.querySelectorAll(type==='buttons'?buttons:text)].filter(el=>aimAt(el))
  .sort((a,b)=>(touched.get(a)||0)-(touched.get(b)||0))
}
function pick(type){
 const list=targets(type)
 if(!list.length)return null
 const fresh=list.filter(e=>!touched.has(e))
 const el=fresh.length?fresh[Math.floor(Math.random()*fresh.length)]:list[0]
 touched.set(el,++hitOrder);return el
}
function fragments(el,r){
 const master=el.cloneNode(true)
 const sources=[el,...el.querySelectorAll('*')]
 ;[master,...master.querySelectorAll('*')].forEach((copy,i)=>{
  const src=sources[i],style=getComputedStyle(src)
  for(const k of ['display','position','top','right','left','bottom','font','font-size','font-weight','line-height','text-align','letter-spacing','color','background','background-clip','-webkit-text-fill-color','border','border-radius','padding','margin','box-sizing','gap','align-items','justify-content','height','width','fill','stroke','stroke-width','object-fit','overflow','white-space','flex-shrink','text-transform','box-shadow','opacity']){
   copy.style.setProperty(k,style.getPropertyValue(k))
  }
  copy.style.animation='none';copy.style.transition='none';copy.style.pointerEvents='none'
  copy.removeAttribute('id');copy.removeAttribute('href');copy.removeAttribute('data-id')
  if(copy.localName==='use')copy.setAttribute('href',src.getAttribute('href'))
  if(copy.localName==='canvas')copy.replaceWith(Object.assign(document.createElement('img'),{src:src.toDataURL()}))
 })
 master.inert=true;master.setAttribute('aria-hidden','true')
 Object.assign(master.style,{position:'fixed',margin:'0',left:r.left+'px',top:r.top+'px',bottom:'auto',right:'auto',width:r.width+'px',height:r.height+'px',zIndex:'99',opacity:'1',willChange:'transform',display:getComputedStyle(el).display==='inline'?'block':getComputedStyle(el).display})
 const count=clamp(Math.round(r.width/53),3,7)
 const pieces=[]
 for(let i=0;i<count;i++){
  const part=master.cloneNode(true),a=i*100/count,b=(i+1)*100/count
  const edge=n=>n===0||n===count?0:Math.sin(n*4)*4
  part.style.clipPath='polygon('+a+'% 0,'+b+'% 0,'+(b+edge(i+1))+'% 49%,'+b+'% 100%,'+a+'% 100%,'+(a+edge(i))+'% 49%)'
  part.style.transformOrigin=(a+b)/2+'% 50%'
  document.body.append(part)
  pieces.push({part,vx:(i-(count-1)/2)*22,vy:-88-Math.random()*87,x:0,y:0,spin:(Math.random()-.5)*100,angle:0,floor:Math.min(innerHeight-r.bottom-12,36+Math.random()*33)})
 }
 return pieces
}
function impact(r,cx,cy){
 const layer=document.createElement('div')
 layer.className='damage'
 const h=r.height,w=r.width
 Object.assign(layer.style,{left:r.left+'px',top:r.top+'px',width:w+'px',height:h+'px'})
 root.append(layer)
 {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox','0 0 '+w+' '+h)
  svg.setAttribute('width',w);svg.setAttribute('height',h)
  layer.append(svg)
  const paths=[]
  for(let j=0;j<7;j++){
   let px=cx,py=cy
   const angle=j*.897+.29
   let d='M'+cx+' '+cy
   for(let i=1;i<=7;i++){
    const step=Math.min(25,w*.14)*(1+Math.cos(j*4+i)*.28)
    const dir=angle+Math.sin(i*5+j)*.48
    px+=Math.cos(dir)*step;py+=Math.sin(dir)*step*.59
    d+='L'+px+' '+py
    if(i===2||i===4)d+='l'+Math.cos(dir+.85)*step*.9+' '+Math.sin(dir+.85)*step*.7+' M'+px+' '+py
   }
   paths.push(d)
  }
  for(const [color,width] of [['#091224',3.3],['#fff8dc',1.25]]){
   const p=document.createElementNS(svg.namespaceURI,'path')
   p.setAttribute('d',paths.join(' '));p.setAttribute('pathLength','1');p.setAttribute('fill','none');p.setAttribute('stroke',color)
   p.setAttribute('stroke-width',width);p.setAttribute('stroke-dasharray','1')
   svg.append(p);p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:310,easing:'ease-out',fill:'forwards'})
  }
 }
 const ring=document.createElement('i');ring.className='shock';layer.append(ring)
 ring.style.left=cx+'px';ring.style.top=cy+'px'
 ring.animate([{transform:'scale(.25)',opacity:1},{transform:'scale(3.2)',opacity:0}],{duration:345,easing:'ease-out',fill:'forwards'})
 for(let i=0;i<16;i++){
  const puff=document.createElement('i')
  const rad=24+Math.random()*46,dx=(Math.random()-.63)*Math.min(w,175),dy=14+Math.random()*52
  puff.className='puff';layer.append(puff)
  Object.assign(puff.style,{width:rad+'px',height:rad+'px',left:cx-rad*.5+'px',top:cy-rad*.5+'px'})
  puff.animate([{transform:'scale(.18)',opacity:0},{transform:'translate('+dx*.43+'px,-'+dy*.18+'px) scale(.66)',opacity:.84,offset:.24},{transform:'translate('+dx+'px,-'+dy+'px) scale(1.52)',opacity:0}],{duration:660+Math.random()*480,delay:i*21,fill:'both',easing:'ease-out'})
 }
 return layer
}
async function repair(el,token,heavy){
 const plan=aimAt(el)
 if(!plan)return
 const {r,ax,ay,tx,ty,side}=plan
 if(!await fly(ax,ay,1050,token))return
 function aligned(){
  const current=aimAt(el)
  return current&&current.side===side&&Math.abs(current.tx-tx)<1&&Math.abs(current.ty-ty)<1
 }
 if(!aligned())return
 canvas.hammerSide=side
 canvas.dataset.strike='0'
 mood('hammer')
 let hit=null,flatTool=null
 const flat=!canvas.classList.contains('ready')
 if(flat){
  flatTool=document.createElement('i')
  flatTool.className='flatHammer'
  flatTool.style.left=(tx-ax)+'px';flatTool.style.top=(ty-ay)+'px'
  pet.append(flatTool)
 }
 const reset=()=>{canvas.onHammerContact=null;canvas.hammerSide=1;flatTool?.remove()}
 clean=reset
 const swing=k=>{
  canvas.dataset.strike=String(k)
  if(flatTool)flatTool.style.transform='scaleX('+side+') rotate('+(-80*(1-k))+'deg)'
 }
 if(!await frame(heavy?730:570,k=>swing(.99*ease(k**3)),token))return
 if(!aligned()){reset();return}
 // Contact is acknowledged by the renderer, after the hammer has actually been drawn.
 canvas.onHammerContact=point=>{hit=point}
 swing(1)
 if(flat)hit={u:(tx-ax)/plan.dim,v:(ty-ay)/plan.dim}
 const deadline=performance.now()+650
 while(!hit&&performance.now()<deadline&&token===seq)await new Promise(requestAnimationFrame)
 if(token!==seq)return
 if(!hit||!aligned()){reset();return}
 const rect=avatar.getBoundingClientRect()
 const hx=rect.left+hit.u*rect.width,hy=rect.top+hit.v*rect.height
 if(Math.hypot(hx-tx,hy-ty)>1.5){reset();return}
 const dust=impact(r,hx-r.left,hy-r.top)
 const shake=el.animate([0,-1,2,-1,0].map(d=>({transform:'translate('+d+'px,'+Math.abs(d)*.8+'px)'})),{duration:180})
 const stop=()=>{reset();shake.cancel();dust.remove()}
 clean=stop
 el.addEventListener('pointerenter',interrupt);el.addEventListener('focusin',interrupt)
 clean=()=>{stop();el.removeEventListener('pointerenter',interrupt);el.removeEventListener('focusin',interrupt)}
 sparks(hx,hy,heavy?13:8)
 if(!await frame(heavy?420:350,k=>swing(1-.33*ease(clamp((k-.17)/.72,0,1))),token))return
 reset()
 dust.querySelector('svg')?.remove()
 const pieces=fragments(el,r)
 const mask=el.animate([{opacity:0},{opacity:0}],{duration:5500,fill:'forwards'})
 const restore=()=>{
  mask.cancel();dust.remove();pieces.forEach(p=>p.part.remove())
  el.removeEventListener('pointerenter',interrupt);el.removeEventListener('focusin',interrupt)
 }
 clean=restore
 sparks(hx,hy)
 let prev=0
 const draw=(p,f)=>p.part.style.transform='translate('+p.x*f+'px,'+p.y*f+'px) rotate('+p.angle*f+'deg)'
 mood('oops')
 if(!await frame(920,k=>{
  const t=k*.92
  while(prev<t){
   const dt=Math.min(t-prev,1/120);prev+=dt
   for(const p of pieces){
    p.vy+=1240*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.angle+=p.spin*dt
    if(p.y>=p.floor&&p.vy>0){p.y=p.floor;p.vy=p.vy>36?-p.vy*.34:0;p.vx*=.62;p.spin*=.45}
   }
  }
  pieces.forEach(p=>draw(p,1))
 },token))return
 mood('worried')
 if(!await frame(370,k=>{canvas.squat=ease(k)*.65;move(ax,ay+46*ease(k))},token))return
 mood('lift')
 if(!await frame(1020,k=>{
  canvas.squat=.65*(1-ease(k));pieces.forEach((p,i)=>draw(p,1-ease(clamp(k*1.26-i*.038,0,1))))
  move(ax,ay+46*(1-ease(k)))
 },token))return
 restore();clean=()=>{};sparks(hx,hy,7)
 mood('wink');bubble('Fixed it!',860)
 await frame(850,()=>{},token)
}
const projectButtons=()=>[...document.querySelectorAll('.project-actions button')].filter(visible)
// A short powered climb leads into free fall. Match the recovery pose to the last impact.
async function stumble(token,ledge,climb){
 const edge=ledge?.getBoundingClientRect()
 const dir=edge&&edge.right+size*.74>innerWidth?-1:1
 const top=edge?edge.top-size*.9:innerHeight-size-58
 const lip=edge?(dir>0?edge.right:edge.left)-size*.5:innerWidth*.49-size*.5
 const drop=edge?Math.min(innerHeight-size-top-8,size*1.25):42
 const start=lip-dir*Math.min(size*.82,innerWidth*.25)
 const side=lip+dir*size*.48
 canvas.dataset.dir=String(dir)
 if(!await fly(climb?side:start,climb?top+drop:top,890,token))return
 mood(climb?'climb':'walk')
 if(!await frame(1050,k=>{
  const u=ease(k)
  move(climb?side+(lip-side)*u:start+(lip-start)*u,climb?top+drop*(1-u):top)
 },token))return
 mood('fall')
 let vy=-66,vx=dir*size*.98,height=0,offset=0,elapsed=0,hits=0
 let tilt=0,spin=3.45
 if(!await frame(1120,k=>{
  while(elapsed<1.12*k){
   const dt=Math.min(1/120,k*1.12-elapsed);elapsed+=dt
   vy+=1650*dt;height+=vy*dt;offset+=vx*dt
   tilt+=spin*dt
   if(tilt>=1){tilt=1;spin=-.72}
   spin+=(1-tilt)*dt*8
   if(height>=drop&&vy>0){
    height=drop;vy=vy>37?-vy*.31:0;vx*=.56
    if(!hits++)sparks(lip+offset+size*.5,top+drop+size*.82,6)
   }
  }
  canvas.dataset.tilt=String(tilt);move(lip+offset,top+height)
 },token))return
 bubble('Oops!',720)
 if(!await frame(380,()=>{},token))return
 mood('rise')
 if(!await frame(760,k=>{
  canvas.dataset.tilt=String(tilt*(1-ease(k))-.13*Math.sin(Math.PI*k)**2)
  move(lip+offset,top+drop-12*Math.sin(Math.PI*k))
 },token))return
 canvas.dataset.tilt='0';mood('wave');bubble('I’m okay!',1050)
 await frame(1100,()=>{},token)
}
let busySince=0,lastAct='',cycle=[],lastProject='',idleUntil=0
function nextAct(){
 if(!cycle.length){
  cycle=['rocket','hammer','climb','dance','push','spin','sit','slip','star','wave','invite','giggle','cool','sleep','hop','hammer','push','shy','curious','love']
  for(let i=cycle.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[cycle[i],cycle[j]]=[cycle[j],cycle[i]]
  }
 }
 if(cycle[0]===lastAct&&cycle.length>1)cycle.push(cycle.shift())
 trickIndex++
 return lastAct=cycle.shift()
}
async function trick(manual=false){
 if(mode!=='free'||pet.hidden||busy||!motion()||document.hidden||page('dialog[open],nav.open'))return
 if(!manual&&(Date.now()-lastInput<550||Date.now()<idleUntil))return
 cancelTrick()
 busySince=Date.now();busy=true
 const token=seq,button=page('.actions .primary'),dot=page('h1 span')
 const available=projectButtons()
 const kind=nextAct()
 pet.dataset.act=kind
 const r=Math.random(),far=x>innerWidth/2?12:innerWidth-size-12
 const project=available[Math.floor(Math.random()*available.length)]
 if(kind==='invite'){
  const options=['CineMirror','Entwyne','CodeSaathi'].filter(n=>n!==lastProject)
  lastProject=options[Math.floor(Math.random()*options.length)]
  const dest=page('.actions .primary')
  const pos=dest.getBoundingClientRect()
  if(!await fly(visible(dest)?pos.left:far,visible(dest)?pos.top-size:innerHeight*.5,820,token))return
  mood('wave');bubble('Explore '+lastProject+' ↘',1800)
  await frame(1920,()=>{},token)
 }else if(kind==='climb'||kind==='slip'){
  const ledge=[button,...available,...targets('buttons')].find(el=>visible(el)&&el.getBoundingClientRect().top<innerHeight-90)
  await stumble(token,ledge,kind==='climb'&&!!ledge)
 }else if(project&&kind==='wave'){
  const pos=project.getBoundingClientRect()
  const name=project.closest('article').querySelector('h3').textContent
  if(!await fly(pos.right-size,pos.top-size,1050,token))return
  mood('wave');bubble('Explore '+name+' ↘',2150)
  await frame(2400,()=>{},token)
 }else if(kind==='hammer'||kind==='push'){
  const hit=kind==='hammer'?pick('buttons'):pick('text')
  const target=hit||pick(kind==='push'?'buttons':'text')
  if(target)await repair(target,token,kind==='hammer')
  else {mood('laugh');await frame(1100,()=>{},token)}
 }else if(kind==='sit'){
  const edges=[dot,button,...available,...targets('text')].filter(visible)
  const el=edges[Math.floor(r*edges.length)]
  const p=el?.getBoundingClientRect()
  if(!await fly(p?p.right-size*.8:far,p?p.top-size*.89:innerHeight-size-10,1040,token))return
  if(!await frame(320,k=>canvas.squat=ease(k)*.78,token))return
  mood('sit')
  if(!await frame(1930,k=>{canvas.squat=Math.max(0,.78-k*3);if(k>.46&&k<.52)react('giggle',670)},token))return
  mood('focused')
  if(!await frame(460,k=>canvas.squat=Math.sin(k*Math.PI)*.86,token))return
 }else if(kind==='hop'){
  const sx=x,sy=y
  mood('laugh')
  await frame(1730,k=>{
   const u=(k*3)%1;canvas.squat=.64*Math.max(0,1-u*4)
   move(sx+(far-sx)*ease(k),sy-4*u*(1-u)*size*.6)
  },token)
 }else if(kind==='rocket'){
  mood('rocket')
  if(!await fly(far,Math.max(110,innerHeight*.27),1250,token,44))return
  mood('rocket')
  if(!await fly(far===12?innerWidth-size-8:8,innerHeight*.53,1120,token,innerHeight*.17))return
  mood('spin');await frame(1250,()=>{},token)
 }else{
  const by=kind==='wave'||kind==='dance'?innerHeight-size-6:innerHeight*(.28+r*.38)
  if(kind==='dance'&&Math.abs(y-by)>size*.5&&!await fly(x,by,650,token,4))return
  if(!await fly(far,by,1520,token,48))return
  mood(['push','hammer','sit'].includes(kind)?'wave':kind)
  if(kind==='star')sparks(x+size*.85,y+size*.44)
  if(kind==='wave'||kind==='sit')bubble(x<145&&innerWidth<360?'Explore projects':r<.5?'Ask about Entwyne':'Try CineMirror',1950)
  await frame(1980,()=>{},token)
 }
 if(token!==seq)return
 mood('idle')
 canvas.squat=0
 if(!avoid(x,y)){
  const safe=[10,innerWidth-size-10].find(a=>avoid(a,y))
  if(safe!=null&&!await fly(safe,y,540,token))return
 }
 if(seq===token){busy=false;mood('idle');idleUntil=Date.now()+480+Math.random()*640}
}
$('#trick').onclick=()=>{
 track('action','trick')
 if(!motion()){$('#motion').checked=true;save('motion','on');syncMotion()}
 close();trick(true)
}
function wander(){
 if(mode==='free'&&!document.hidden){
  if(busy&&Date.now()-busySince>12500)pauseHere()
  if(!busy){busySince=Date.now();trick().catch(()=>pauseHere())}
 }
 setTimeout(wander,300)
}
function interrupt(){interruptHere()}
let settle,reactionTimer,faceIndex=0
const faces=['love','wink','curious','giggle','shy','sparkle','cool','laugh','oops','dizzy','sleep','think','sad','wave']
function react(face,ms=940){
 clearTimeout(reactionTimer);canvas.reaction=face
 reactionTimer=setTimeout(()=>{canvas.reaction=''},ms)
}
function pauseHere(){
 if(mode!=='free')return
 cancelTrick();mood('idle')
}
function interruptHere(){
 lastInput=Date.now()
 if(mode==='free'&&busy)pauseHere()
}
addEventListener('scroll',()=>{
 if(mode!=='free'||pet.hidden)return
 lastInput=Date.now()
 if(!settle){
  if(busy&&!['rocket','spin','dance','star','wave','giggle','cool','sleep'].includes(pet.dataset.act))pauseHere()
  canvas.lookY=.63
 }
 clearTimeout(settle)
 settle=setTimeout(()=>{
  settle=null;canvas.lookY=0
  if(mode!=='free'||busy||pet.hidden)return
  if(!avoid(x,y)){
   if(!motion())return park()
   const dest=x<innerWidth/2?innerWidth-size-10:10
   busySince=Date.now();busy=true
   const key=seq
   fly(dest,clamp(y,112,innerHeight-size-16),600,key).then(()=>{if(seq===key){busy=false;mood('idle')}})
  }
 },155)
},{passive:true})
addEventListener('resize',()=>{
 if(mode==='free'||mode==='game'){
  if(mode==='free')pauseHere()
  size=pet.offsetWidth||size;move(x,y)
 }
})
document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host))interruptHere()},true)
document.addEventListener('focusin',e=>{if(e.target!==host)interruptHere()})
let proximity=false
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||mode!=='free'||!motion()||pet.hidden)return
 const dx=e.clientX-x-size/2,dy=e.clientY-y-size/2,near=Math.hypot(dx,dy)<size*2.1
 canvas.lookX=near?clamp(dx/size,-1,1):0
 canvas.lookY=near?clamp(dy/size,-1,1):0
 if(near&&!proximity)react('curious')
 proximity=near
},{passive:true})
pet.addEventListener('pointerenter',e=>{
 if(mode!=='free'||e.pointerType!=='mouse')return
 idleUntil=Math.max(idleUntil,Date.now()+1150)
 react(faces[faceIndex++%faces.length],1400)
 if(!busy){mood('wave',1250);bubble('Ask Orbit',1400)}
})
pet.addEventListener('pointerleave',()=>{canvas.lookX=canvas.lookY=0})
pet.addEventListener('pointerdown',()=>{if(mode==='free'){pauseHere();react('love')}})
function catchMe(){
 const px=x,py=y
 for(let i=0;i<12;i++){
  const a=10+Math.random()*(innerWidth-size-20),b=94+Math.random()*Math.max(0,innerHeight-size-185)
  if(Math.hypot(px-a,py-b)>size||i===11){move(a,b);break}
 }
}
const games={
 catch:{title:'Catch Orbit',seconds:15,unit:'catches',hint:'Tap Orbit before the clock runs out.'},
 star:{title:'Star Rush',seconds:20,unit:'stars',hint:'Find the golden star. A decoy costs one point.'},
 echo:{title:'Echo Grid',seconds:30,unit:'patterns',hint:'Watch the lights, then repeat the sequence.'}
}
function game(type){
 if(round||!Object.hasOwn(games,type))return
 close();cancelTrick()
 mode='game';host.classList.add('playing')
 const g=games[type],board=$('#board')
 $('#field').hidden=false;pet.hidden=type!=='catch';pet.setAttribute('aria-label','Catch Orbit')
 page('main').inert=true;page('header').inert=true;page('footer').inert=true
 size=pet.offsetWidth
 round={type,round:id(),score:0,start:performance.now(),last:0,seconds:g.seconds,turn:0}
 track('game','play',{round:round.round,game:type})
 $('#bar strong').textContent=g.title
 $('#tip').textContent=g.hint
 $('#score').textContent='0 pts';$('#time').textContent=g.seconds+'s'
 board.className=type;board.replaceChildren()
 if(type==='catch'){pet.focus({preventScroll:true});catchMe();mood('wave',1300)}
 else{
  const count=type==='star'?9:4
  for(let i=0;i<count;i++){
   const cell=document.createElement('button')
   cell.className='tile';cell.type='button';cell.textContent=i+1
   cell.onclick=()=>hit(i)
   board.append(cell)
  }
  board.firstElementChild.focus({preventScroll:true})
  if(type==='star')newStar()
  else {round.pattern=[];echo(true)}
 }
 round.timer=setInterval(()=>{
  const left=g.seconds-(performance.now()-round.start)/1000
  $('#time').textContent=Math.max(0,Math.ceil(left))+'s'
  if(left<=0)finish(true)
 },100)
}
function newStar(){
 const cells=$('#board').children
 const n=round.target==null?Math.floor(Math.random()*9):(round.target+1+Math.floor(Math.random()*8))%9
 round.target=n
 for(let i=0;i<9;i++){
  cells[i].className=i===n?'tile gold':'tile'
  cells[i].textContent=i===n?'★':['✧','◇','✦','◯'][i%4]
  cells[i].setAttribute('aria-label',(i===n?'Golden star ':'Decoy ')+(i+1))
 }
}
function hit(i){
 if(!round||round.locked)return
 const now=performance.now()
 if(now-round.start>=round.seconds*1000)return finish(true)
 if(now-round.last<90)return
 round.last=now
 const cell=$('#board').children[i],pos=cell.getBoundingClientRect()
 if(round.type==='star'){
  const good=i===round.target
  round.score=Math.max(0,round.score+(good?1:-1))
  if(good)sparks(pos.left+pos.width/2,pos.top+pos.height/2,6)
  else cell.animate([{background:'#9b324e'},{}],340)
  newStar()
 }else{
  cell.animate([{background:'#876aff'},{}],280)
  if(round.pattern[round.pos]!==i){
   $('#tip').textContent='Almost! Watch the same pattern again.'
   echo(false)
  }else if(++round.pos===round.pattern.length){
   round.score++
   sparks(pos.left+pos.width/2,pos.top+pos.height/2)
   $('#tip').textContent='Nice! One more light…'
   echo(true)
  }
 }
 $('#score').textContent=round.score+(round.score===1?' pt':' pts')
}
async function echo(extend){
 const r=round,cells=$('#board').children
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
 r.locked=true;r.pos=0
 if(extend)do{r.pattern.push(Math.floor(Math.random()*4))}while(r.pattern.length<2)
 await wait(780)
 if(r!==round)return
 $('#tip').textContent='Watch '+r.pattern.length+' lights…'
 for(const i of r.pattern){
  cells[i].classList.add('lit');await wait(425)
  if(r!==round)return
  cells[i].classList.remove('lit');await wait(150)
  if(r!==round)return
 }
 $('#tip').textContent='Your turn. Repeat the pattern!'
 r.locked=false
}
function finish(done){
 if(!round)return
 const r=round;round=null;clearInterval(r.timer)
 const seconds=done?r.seconds:Math.min(r.seconds,Math.round((performance.now()-r.start)/1000))
 track('result','play',{round:r.round,game:r.type,score:r.score,seconds,done})
 $('#field').hidden=true;host.classList.remove('playing');pet.setAttribute('aria-label','Chat with Orbit, Amit’s AI assistant')
 page('main').inert=false;page('header').inert=false;page('footer').inert=false
 open()
 const key='best-'+r.type,best=Math.max(Number(read(key)),r.score);save(key,best)
 const g=games[r.type]
 say(g.title+' · '+r.score+' '+g.unit+' in '+seconds+'s. Your best this tab is '+best+'.')
 thread.querySelector('.replay')?.remove()
 const replay=document.createElement('div')
 replay.className='choices replay'
 replay.innerHTML='<button>Play again ↻</button><button>All games</button>'
 replay.firstElementChild.onclick=()=>game(r.type);replay.lastElementChild.onclick=()=>view('arcade')
 thread.append(replay);thread.scrollTop=thread.scrollHeight
 mood('dance',2500)
}
$('#play').onclick=()=>view('arcade')
$('#arcade').onclick=e=>{const b=e.target.closest('[data-game]');if(b)game(b.dataset.game)}
$('#quit').onclick=()=>finish(false)
addEventListener('pagehide',()=>finish(false))
document.addEventListener('visibilitychange',()=>{if(document.hidden){finish(false);interrupt()}})
pet.onclick=()=>{
 if(!round){open();return}
 const now=performance.now()
 if(now-round.start>=15000)return finish(true)
 if(now-round.last<160)return
 round.last=now
 sparks(x+size/2,y+size/2)
 $('#score').textContent=++round.score+(round.score===1?' pt':' pts')
 mood(['love','wink','laugh','oops','star','spin'][round.score%6],680);catchMe()
}
addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(round)finish(false)
  else if(mode==='chat'){if(!$('#back').hidden)view('chat');else $('#close').click()}
  else park()
 }
 if(round&&e.key==='Tab'){
  e.preventDefault()
  const controls=[$('#quit'),...(round.type==='catch'?[pet]:$('#board').children)]
  controls[(controls.indexOf(root.activeElement)+(e.shiftKey?-1:1)+controls.length)%controls.length].focus()
 }
 if(round&&round.type!=='catch'&&/^[1-9]$/.test(e.key)&&!e.repeat&&Number(e.key)<=$('#board').childElementCount)hit(Number(e.key)-1)
 if(round&&e.repeat&&(e.key===' '||e.key==='Enter'))e.preventDefault()
})
function start(){
 pet.style.visibility='visible'
 pet.hidden=read('hidden')==='1'
 if(pet.hidden)showRestore()
 park()
 mood('wave',1900);bubble(motion()?'Hi, I’m Orbit!':'Tap me → Tricks',2800)
 setTimeout(wander,850)
}
const css=$('link')
if(css.sheet)start()
else css.onload=start
})()
