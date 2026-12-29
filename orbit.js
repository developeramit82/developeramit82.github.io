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
<link rel="stylesheet" href="assets/orbit.css?v=4">
<button id="restore" hidden aria-label="Show Orbit">✦ Show Orbit</button>
<div id="field" hidden><div id="bar"><strong>Catch Orbit</strong><b id="score"></b><span id="time"></span><button id="quit">Exit</button></div><p id="tip">Tap Orbit as many times as you can!</p></div>
<button id="pet" aria-label="Chat with Orbit, Amit’s AI guide" aria-expanded="false" aria-controls="panel" style="visibility:hidden">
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
 <header><button id="back" aria-label="Back to chat" hidden>‹</button><button id="portrait" aria-label="Make Orbit wave"></button><div><strong>Orbit</strong><span>Amit’s AI guide</span></div><button id="settings" aria-label="Motion and privacy settings">⚙</button><button id="close" aria-label="Close chat">×</button></header>
 <div id="thread" class="scroll chat" role="log" aria-live="polite">
  <p>Hi, I’m Orbit, Amit’s AI assistant! Ask me about his work in English, Hindi or Hinglish.</p>
  <div class="choices"><button data-topic="about">Meet Amit</button><button data-topic="projects">Explore projects</button><button data-topic="skills">Skills</button><button data-topic="experience">Experience</button></div>
 </div>
 <div class="tools chat"><button id="talk">Talk to Amit</button><a download href="assets/Amit-Sharma-Resume.pdf?v=4">Résumé ↓</a><button id="play">Play</button><button id="dance">Dance</button><button id="trick">Tricks ✦</button></div>
 <form id="ask" class="chat"><input id="q" aria-label="Ask Orbit" maxlength="460" required placeholder="Ask about Amit’s work…" autocomplete="off"><button id="send" aria-label="Send question">↑</button></form>
 <button class="chat" id="notice">Cloudflare AI · Activity alerts to Amit · Privacy</button>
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
 const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,id:sid,...params}),credentials:'omit',referrerPolicy:'no-referrer',keepalive:kind!=='ask',signal:signal||AbortSignal.timeout(12000)})
 if(!r.ok)throw r.status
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
 if(/(?:don't|do not|no need|don't want|nahi|nhi|mat |नहीं).{0,30}(?:contact|connect|call|talk|baat|send|hire|बात)|(?:baat|contact|call|बात).{0,8}(?:nahi|nhi|नहीं)/i.test(s))return false
 return /(?:talk|connect|chat|speak|meet|reach|message|email|write|introduce|put me through|pass.{0,15}(?:message|details)|get in touch).{0,24}(?:amit|him|owner|human|real person|developer|creator|guy|directly|sharma)|(?:amit|owner|inse|unse|usse|us se|un se|isko|inko|usko|developer|sir|sharma|bande).{0,28}(?:milwa|baat|bat |connect|talk|call|contact|message|number|phone|email|mail|whatsapp|sampark|bula|interview|bol do|bata do)|\b(?:contact|hire|hiring|recruit|interview|callback|call me|human please|speak directly|collaborate|freelance|get in touch|phone number|whatsapp|email address|connect me|ping him|book a call|schedule a call|connect kar|baat kar|baat kr|baat kara|baat kra|milwa|milna|number do|mail id|naukri|job offer|opportunity for|project banwa|kaam karwa)|(?:call|meeting).{0,16}(?:ho|possible|kar|arrange|schedule)|(?:बात|संपर्क|मिलना|फ़ोन|फोन|नंबर|कॉल|इंटरव्यू)/i.test(s)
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
 q.placeholder=tr('Ask about Amit’s work…','अमित के काम के बारे में पूछें…','Amit ke kaam ke baare mein poochho…')
 if(contact(text)||/[^\s@]+@[^\s@]+|(?:\+?\d[\d ()-]{8,}\d)/.test(text)){talk();return}
 if(/^(?:hi|hey|hello|namaste|नमस्ते|हैलो|हेलो|who are you|tum kaun ho|आप कौन हैं)[.!? ]*$/i.test(text)){
  say(text,'',true);say(tr('I’m Orbit, Amit’s AI assistant. What would you like to know about him?','मैं ऑर्बिट हूँ, अमित का एआई असिस्टेंट। आप उनके बारे में क्या जानना चाहेंगे?','Main Orbit hoon, Amit ka AI assistant. Aap unke baare mein kya jaanna chahenge?'));mood('wave',1800);return
 }
 say(text,'',true)
 const k=classify(text)
 if(k)lastTopic=k
 if(k)track('action',k)
 if(k==='resume'||k==='dance'||k==='play'){
  say(local(k),k);mood(k==='dance'?'dance':'wave',2400);return
 }
 asking=true;$('#send').disabled=true;mood('think')
 const pending=say(tr('Thinking…','सोच रहा हूँ…','Soch raha hoon…'))
 try{
  let {reply,handoff}=await api('ask',{q:text,context:chat.slice(-4),lang})
  pending.remove()
  if(handoff){talk();return}
  if(!reply)throw Error()
  if((lang==='hi'&&!/[\u0900-\u097f]/.test(reply))||(lang==='mix'&&language(reply)!=='mix')||(lang==='en'&&/[\u0900-\u097f]/.test(reply)))reply=local(lastTopic)
  say(reply,k)
  chat=[...chat.slice(-2),{role:'user',content:text},{role:'assistant',content:reply}]
 }catch{
  pending.remove()
  say(tr('Offline guide','ऑफ़लाइन गाइड','Offline guide')+' · '+local(lastTopic),lastTopic)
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
function fly(a,b,ms,token,arc=36){
 const px=x,py=y
 return frame(ms,k=>{
 const f=ease(k)
  move(px+(a-px)*f,py+(b-py)*f-4*f*(1-f)*arc)
 },token)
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
async function repair(el,token,hammer){
 const r=el.getBoundingClientRect(),isButton=el.tagName==='A'
 const ax=clamp(r.right-size*.95,0,innerWidth-size),ay=r.top-size*.92
 if(!await fly(ax,ay,1050,token))return
 mood(hammer?'hammer':'push')
 if(!await frame(540,k=>canvas.dataset.strike=String(ease(k**3)),token))return
 const ghost=el.cloneNode(true)
 ghost.setAttribute('aria-hidden','true');ghost.inert=true
 ghost.removeAttribute('href')
 const style=getComputedStyle(el)
 Object.assign(ghost.style,{position:'fixed',display:isButton?'flex':'block',margin:0,left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',font:style.font,fontSize:style.fontSize,lineHeight:style.lineHeight,letterSpacing:style.letterSpacing,color:style.color,background:style.background,animation:'none',transition:'none',pointerEvents:'none',zIndex:'98',willChange:'transform'})
 document.body.append(ghost)
 const mask=el.animate([{opacity:0},{opacity:0}],{duration:4600,fill:'forwards'})
 const restore=()=>{mask.cancel();ghost.remove();el.removeEventListener('pointerenter',park);el.removeEventListener('focus',park)}
 clean=restore;el.addEventListener('pointerenter',park);el.addEventListener('focus',park)
 sparks(r.right-12,r.top+5)
 let dx=0,dy=0,angle=0,vy=-78,vx=61,g=1230,prev=0
 const floor=Math.min(isButton?64:48,innerHeight-r.bottom-12)
 const draw=()=>ghost.style.transform='translate('+dx+'px,'+dy+'px) rotate('+angle+'deg)'
 mood('oops')
 if(!await frame(930,k=>{
  const t=k*.93
  while(prev<t){
   const dt=Math.min(t-prev,1/120);prev+=dt
   vy+=g*dt;dy+=vy*dt;dx+=vx*dt;angle+=vx*dt*.4
   if(dx>innerWidth-r.right-5){vx=-Math.abs(vx)*.55;dx=innerWidth-r.right-5}
   if(dy>=floor&&vy>0){dy=floor;vy=vy>32?-vy*.36:0;vx*=.67}
  }
  draw()
 },token))return
 const endX=dx,endY=dy,rot=angle
 if(!await fly(ax+dx,ay+dy,400,token,5))return
 mood('lift')
 if(!await frame(840,k=>{
  const f=1-ease(k)
  dx=endX*f;dy=endY*f;angle=rot*f
  move(ax+dx,ay+dy);draw()
 },token))return
 restore();clean=()=>{};sparks(r.right-9,r.top,7)
 mood('wink');bubble('Fixed it!',1150)
 await frame(1230,()=>{},token)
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
let manualIndex=0,cycle=[],lastProject='',idleUntil=0
function nextAct(){
 if(!cycle.length){
  cycle=['rocket','hammer','climb','dance','push','spin','sit','slip','star','wave','invite']
  if(trickIndex>0)for(let i=cycle.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[cycle[i],cycle[j]]=[cycle[j],cycle[i]]
  }
 }
 trickIndex++
 return cycle.shift()
}
async function trick(manual=false){
 if(mode!=='free'||pet.hidden||busy||!motion()||document.hidden||page('dialog[open],nav.open'))return
 if(!manual&&(Date.now()-lastInput<550||Date.now()<idleUntil))return
 cancelTrick()
 busy=true
 const token=seq,home=[x,y],button=page('.actions .primary'),dot=page('h1 span')
 const available=projectButtons()
 const kind=manual?['hammer','climb','rocket','slip','push','star','dance','spin'][manualIndex++%8]:nextAct()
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
  const ledge=[button,...available].find(el=>visible(el)&&el.getBoundingClientRect().top<innerHeight-90)
  await stumble(token,ledge,kind==='climb'&&!!ledge)
 }else if(project&&(manual||['wave','sit','hammer','push'].includes(kind))){
  const pos=project.getBoundingClientRect()
  const name=project.closest('article').querySelector('h3').textContent
  if(!await fly(pos.right-size,pos.top-size,1050,token))return
  mood('wave');bubble('Explore '+name+' ↘',2150)
  await frame(2400,()=>{},token)
 }else if((kind==='push'||kind==='hammer')&&visible(kind==='push'?dot:button)&&innerHeight>(kind==='push'?dot:button).getBoundingClientRect().bottom+74){
  await repair(kind==='push'?dot:button,token,kind==='hammer')
 }else if(kind==='sit'&&(visible(button)||visible(dot))){
  const el=visible(dot)&&(!visible(button)||trickIndex<12||r<.55)?dot:button
  const p=el.getBoundingClientRect()
  if(!await fly(p.right-size*.8,p.top-size*.86,1200,token))return
  mood('sit')
  await frame(2350,()=>{},token)
 }else if(kind==='rocket'){
  mood('rocket')
  if(!await fly(10,innerHeight-size-28,1050,token,40))return
  if(!await fly(innerWidth-size-8,Math.max(100,innerHeight*.28),1560,token,innerHeight*.13))return
  mood('spin');await frame(1250,()=>{},token)
 }else{
  const by=innerHeight*(.28+r*.38)
  if(!await fly(far,by,1520,token,48))return
  mood(['push','hammer','sit'].includes(kind)?'wave':kind)
  if(kind==='star')sparks(x+size*.85,y+size*.44)
  if(kind==='wave'||kind==='sit')bubble(x<145&&innerWidth<360?'Explore projects':r<.5?'Ask about Entwyne':'Try CineMirror',1950)
  await frame(1980,()=>{},token)
 }
 if(token!==seq)return
 mood('idle')
 if(await fly(...home,790,token,15)){park();idleUntil=Date.now()+480+Math.random()*640}
}
$('#trick').onclick=()=>{
 track('action','trick')
 if(!motion()){$('#motion').checked=true;save('motion','on');syncMotion()}
 close();trick(true)
}
function wander(){
 if(mode==='free'&&!busy&&!document.hidden)trick().catch(()=>park())
 setTimeout(wander,300)
}
function interrupt(){
 lastInput=Date.now()
 if(mode==='free'&&busy)park()
}
let scrollTick=0
addEventListener('scroll',()=>{
 lastInput=Date.now()
 if(mode==='free'&&!scrollTick)scrollTick=requestAnimationFrame(()=>{scrollTick=0;park()})
},{passive:true})
addEventListener('resize',()=>{if(mode==='free')park();else if(mode==='game'){size=pet.offsetWidth;move(x,y)}})
document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host))interrupt()},true)
document.addEventListener('focusin',e=>{if(e.target!==host)interrupt()})
pet.addEventListener('mouseenter',()=>{
 if(mode==='free'&&!busy&&matchMedia('(hover:hover)').matches){mood('love',1500);bubble('Ask Orbit')}
})
function catchMe(){
 const px=x,py=y
 for(let i=0;i<12;i++){
  const a=10+Math.random()*(innerWidth-size-20),b=94+Math.random()*Math.max(0,innerHeight-size-185)
  if(Math.hypot(px-a,py-b)>size||i===11){move(a,b);break}
 }
}
function game(){
 if(round)return
 close();cancelTrick()
 mode='game';host.classList.add('playing')
 $('#field').hidden=false;pet.hidden=false;pet.setAttribute('aria-label','Catch Orbit')
 page('main').inert=true;page('header').inert=true;page('footer').inert=true
 size=pet.offsetWidth
 round={round:id(),score:0,start:performance.now(),last:0}
 track('game','play',{round:round.round})
 $('#score').textContent='0 pts';$('#time').textContent='15s'
 pet.focus({preventScroll:true});catchMe();mood('wave',1300)
 round.timer=setInterval(()=>{
  const left=15-(performance.now()-round.start)/1000
  $('#time').textContent=Math.max(0,Math.ceil(left))+'s'
  if(left<=0)finish(true)
 },100)
}
function finish(done){
 if(!round)return
 const r=round;round=null;clearInterval(r.timer)
 const seconds=done?15:Math.min(15,Math.round((performance.now()-r.start)/1000))
 track('result','play',{round:r.round,score:r.score,seconds,done})
 $('#field').hidden=true;host.classList.remove('playing');pet.setAttribute('aria-label','Chat with Orbit, Amit’s AI guide')
 page('main').inert=false;page('header').inert=false;page('footer').inert=false
 open()
 const best=Math.max(Number(read('best')),r.score);save('best',best)
 say((done?'Time’s up! ':'Round ended. ')+r.score+' catches in '+seconds+'s. Your tab best is '+best+'. Play again?')
 mood('dance',2500)
}
$('#play').onclick=game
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
  else if(mode==='chat'){if(!lead.hidden||!$('#options').hidden)view('chat');else $('#close').click()}
  else park()
 }
 if(round&&e.key==='Tab'){e.preventDefault();(root.activeElement===pet?$('#quit'):pet).focus()}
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
