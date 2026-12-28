const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const skills = [
  ['JavaScript','javascript',9], ['React.js','react',8],
  ['Node.js','nodedotjs',8], ['TypeScript','typescript',7],
  ['C++','cplusplus',8], ['Data Structures & Algorithms','tree',8],
  ['Python','python',7], ['MongoDB','mongodb',8],
  ['MySQL','mysql',7], ['Git & GitHub','git',9],
  ['Docker','docker',7], ['Linux','linux',7],
  ['Networking','networking',7]
]
const belt = [['React.js','react'],['Node.js','nodedotjs'],['JavaScript','javascript'],['C++','cplusplus'],['TypeScript','typescript'],['Python','python'],['MongoDB','mongodb'],['Next.js','nextdotjs'],['Docker','docker'],['FastAPI','fastapi'],['Git','git']]
const projects = [
  {
    type:'Video streaming', action:'Visit CineMirror',
    intro:'I built CineMirror in Next.js and TypeScript, with a React interface for finding and playing videos.',
    details:['Integrated HLS.js for streaming in the browser.', 'Used adaptive playback so the player can switch between available video qualities as bandwidth changes.']
  },
  {
    type:'Web & Android', action:'View on GitHub',
    intro:'I built Entwyne around mutual interest. People can set preferences, discover profiles and choose who gets access to private photos.',
    details:['Shared the React and TypeScript interface between web and Android using Capacitor.','Used Fastify, SQLite and WebSockets to handle matches and real-time conversations.','Added blocking, reporting and moderation tools.']
  },
  {
    type:'Local AI', action:'View on GitHub',
    intro:'I implemented a 6.5-million-parameter Transformer and trained it locally. The public repository includes a small training demo.',
    details:['Built a byte-level tokenizer and six Transformer layers with grouped-query attention.','Added a cache for faster text generation and a FastAPI dashboard for chat and document search.','Tested saving and resuming training across CPU and GPU.']
  }
]
$('#year').textContent = new Date().getFullYear()
const colors = {react:'#51dafb',nodedotjs:'#86d967',javascript:'#ffde53',cplusplus:'#58abff',python:'#ffc35a',typescript:'#569fff',mongodb:'#52d88a',nextdotjs:'#f3f5ff',docker:'#48acff',fastapi:'#39d8c1',git:'#ff765b',mysql:'#71ceff',linux:'#f7ce67',networking:'#64d7fc',tree:'#c7a4ff'}
const icon = key => key === 'tree' ? '<svg viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/></svg>' : '<i class="tech-icon" aria-hidden="true" style="--ink:'+colors[key]+';--shape:url(assets/'+key+'.svg)"></i>'
const row = document.createElement('div')
row.innerHTML = belt.map(([label,key]) => '<span>'+ icon(key) +label+'</span>').join('')
const repeat = row.cloneNode(true)
repeat.setAttribute('aria-hidden','true')
$('.belt').append(row,repeat)
$('.skills').innerHTML = skills.map(([label,key,score]) =>
  '<div class="skill" style="--ink:'+colors[key]+'"><div><span class="brand">'+icon(key)+'</span>'+label+
  '<strong>'+score+'<span>/10</span></strong></div><div class="meter" aria-hidden="true"><i style="width:'+score*10+'%"></i></div></div>').join('')

const menu = $('.menu')
function toggleNav(open) {
  $('nav').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')
}
menu.onclick = () => toggleNav(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleNav(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('nav').classList.contains('open')) {toggleNav(false);menu.focus()}
})
$('header').addEventListener('focusout',e=>{if(!$('header').contains(e.relatedTarget)) toggleNav(false)})
const navLinks = all('nav a')
const sections = all('main section')
let scheduled = false
function highlight(){
  const current = sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.4).pop()
  navLinks.forEach(link=>{
    if(link.hash==='#'+current?.id) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
  scheduled=false
}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(highlight)}},{passive:true})
highlight()

const dialog = $('dialog')
all('[data-id]').forEach(button=>{
  button.onclick = ()=>{
    const article = button.closest('article')
    const data = projects[button.dataset.id]
    $('dialog .eyebrow').textContent = data.type
    $('#detailtitle').textContent = article.querySelector('h3').textContent
    $('dialog p').textContent = data.intro
    $('dialog ul').replaceChildren(...data.details.map(line=>{const li=document.createElement('li');li.textContent=line;return li}))
    $('dialog a').href = article.querySelector('.project-link').href
    $('dialog a span').textContent = data.action
    dialog.showModal()
    dialog.scrollTop=0
  }
})
$('.close').onclick = ()=> dialog.close()
dialog.onclick = event=>{
  const rect=dialog.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()
}
let notice
$('.copy').onclick = async()=>{
  const status = $('.contact-row small')
  try {
    await navigator.clipboard.writeText($('.email').textContent)
    status.textContent='Email copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('.email'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    if(document.execCommand && document.execCommand('copy')){
      getSelection().removeAllRanges()
      status.textContent='Email copied'
    } else status.textContent='Email selected. Use Copy to save it.'
  }
  clearTimeout(notice)
  notice=setTimeout(()=>status.textContent='',3500)
}

if('IntersectionObserver' in window && !reduced.matches){
  const reveal=new IntersectionObserver(entries=>{
    for(const e of entries) if(e.isIntersecting){
      e.target.classList.remove('waiting')
      reveal.unobserve(e.target)
    }
  },{rootMargin:'0px 0px -3% 0px'})
  all('.projects, .skill, .job, .block h2, .contact-row').forEach(el=>{
    el.classList.add('reveal','waiting')
    reveal.observe(el)
  })
}
const orbit = $('.orbit')
$('#home').addEventListener('pointermove',e=>{
  if(reduced.matches || e.pointerType!=='mouse')return
  orbit.style.setProperty('--x',(e.clientX/innerWidth-.5)*18+'px')
  orbit.style.setProperty('--y',(e.clientY/innerHeight-.5)*14+'px')
})
$('#home').addEventListener('pointerleave',()=>orbit.removeAttribute('style'))

// The point cloud only runs while the project artwork is visible.
const canvas = $('.model canvas')
const ctx = canvas.getContext('2d')
let visible=false,frame=0,last=-100
function paint(t){
  ctx.clearRect(0,0,720,480)
  for(let i=0;i<23;i++){
    ctx.fillStyle='hsla('+(188+i*2.4)+',95%,78%,'+(.4+i*.02)+')'
    ctx.beginPath()
    for(let x=0;x<725;x+=8){
      const y=245+(i-11)*9+106*Math.sin(x*.008+i*.103+t*.0006)+42*Math.cos(x*.014-t*.0009+i*.1)
      ctx.moveTo(x+2,y)
      ctx.arc(x,y,1.6,0,Math.PI*2)
    }
    ctx.fill()
  }
}
function loop(t){
  if(t-last>40){paint(t);last=t}
  frame=requestAnimationFrame(loop)
}
function playback(){
  cancelAnimationFrame(frame)
  if(visible&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(loop)
}
paint(0)
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  playback()
}).observe(canvas)
reduced.addEventListener('change',playback)
document.addEventListener('visibilitychange',playback)
