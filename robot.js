import * as T from 'three'

// Orbit's local axes: +Y up, +Z towards the visitor.
function mount(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(!gl)return
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 renderer.setSize(224,224,false)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,30)
 camera.position.set(0,.13,8.9)
 const group=(parent,x=0,y=0,z=0)=>{
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
 }
 const mirror=group(scene),body=group(mirror,0,-.04),head=group(body,0,.54)
 const pearl=new T.MeshStandardMaterial({color:0xe3eeff,metalness:.21,roughness:.24})
 const ink=new T.MeshStandardMaterial({color:0x131f40,metalness:.35,roughness:.31})
 const violet=new T.MeshStandardMaterial({color:0x7659ed,metalness:.3,roughness:.26})
 const mint=new T.MeshBasicMaterial({color:0x61ffeb})
 const sphere=new T.SphereGeometry(1,24,16)
 function part(p,x,y,z,a,b,c,m=pearl,geo=sphere){
  const o=new T.Mesh(geo,m);p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);return o
 }
 const ring=new T.TorusGeometry(1,.085,10,48)
 part(head,0,0,0,1.39,1.06,1.01)
 part(head,0,-.04,.395,1.25,.865,.73,ink)
 const bitmap=document.createElement('canvas')
 bitmap.width=512;bitmap.height=320
 const pen=bitmap.getContext('2d'),screen=new T.CanvasTexture(bitmap)
 screen.colorSpace=T.SRGBColorSpace
 const visor=new T.PlaneGeometry(2,2,40,24),verts=visor.attributes.position
 for(let i=0;i<verts.count;i++){
  const x=verts.getX(i),y=verts.getY(i),az=x*1.39,el=y*1.36
  verts.setXYZ(i,1.254*Math.sin(az)*Math.cos(el),.87*Math.sin(el),.737*Math.cos(az)*Math.cos(el))
 }
 part(head,0,-.04,.395,1,1,1,new T.MeshBasicMaterial({map:screen}),visor)
 const aerial=group(head,0,.86,-.05)
 aerial.rotation.z=-.21
 part(aerial,0,.22,0,.058,.4,.058,ink)
 part(aerial,0,.56,0,.184,.184,.184,mint)
 part(body,0,-.77,0,.76,.72,.58)
 part(body,0,-.82,.41,.402,.32,.2,ink)
 part(body,0,-.84,.611,.195,.105,.05,mint,ring).rotation.z=.45
 part(body,.15,-.73,.628,.063,.063,.063,mint)
 const arms=[],legs=[]
 for(const s of [-1,1]){
  part(head,1.307*s,-.055,0,.25,.51,.49,ink)
  part(head,1.39*s,-.055,0,.25,.428,.412,violet)
  part(head,1.522*s,-.055,0,.14,.298,.29,mint)
  const a=group(body,s*.704,-.63,.01);arms.push(a)
  part(a,0,-.11,0,.18,.25,.18,ink)
  part(a,0,-.38,.05,.244,.344,.253)
  part(a,0,-.57,.089,.226,.15,.244,violet)
  part(a,0,-.694,.12,.222,.222,.235)
  part(a,-s*.17,-.637,.23,.1,.13,.107)
  const l=group(body,s*.38,-1.27);legs.push(l)
  part(l,0,-.095,0,.208,.27,.208,ink)
  part(l,0,-.31,.119,.304,.25,.397)
  part(l,0,-.467,.127,.282,.115,.357,violet)
 }
 const rocket=group(body,0,-1.52,-.17)
 part(rocket,0,0,0,1.68,.64,.65)
 const nose=new T.ConeGeometry(.56,1.13,32)
 part(rocket,1.44,0,0,1,1,1,violet,nose).rotation.z=-Math.PI/2
 part(rocket,-1.43,0,0,.38,.54,.54,ink)
 for(const s of [-1,1])part(rocket,-1.19,s*.42,0,.58,.216,.19,violet).rotation.z=-s*.56
 part(rocket,.42,0,.61,.32,.32,.12,ink)
 part(rocket,.42,0,.68,.242,.242,.09,mint)
 const flame=part(rocket,-1.95,0,0,.62,.33,.33,mint)
 const hammer=group(arms[1],0,-.68,.136)
 part(hammer,0,0,.33,.08,.08,.72,violet)
 part(hammer,0,0,.91,.48,.226,.22,ink,new T.CylinderGeometry(1,1,2,20)).rotation.z=Math.PI/2
 for(const s of [-1,1])part(hammer,s*.425,0,.91,.113,.25,.25,mint)
 // The handle points along local Z and the center of the striking face lies on +X.
 const contact=group(hammer,.538,0,.91)
 const malletBasis=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
  new T.Vector3(0,-1,0),new T.Vector3(0,0,-1),new T.Vector3(1,0,0)
 ))
 const wrist=new T.Quaternion(),zAxis=new T.Vector3(0,0,1),point=new T.Vector3()
 function strikePose(k){
  body.rotation.set(0,0,.08-.21*k)
  body.position.y=-.025-.115*k
  body.scale.setScalar(.85)
  mirror.scale.x=canvas.hammerSide||1
  arms[1].rotation.set(0,0,1.74-1.14*k)
  arms[0].rotation.set(-.18,0,-.42-.79*k)
  // Compensate shoulder rotation so the flat face lands parallel to the surface.
  wrist.setFromAxisAngle(zAxis,1.43*(1-k)-body.rotation.z-arms[1].rotation.z)
  hammer.quaternion.copy(wrist).multiply(malletBasis)
  for(const [i,leg] of legs.entries())leg.rotation.set(-.12-.25*k,0,(i?1:-1)*.23+.12*k)
 }
 function projectedContact(){
  contact.getWorldPosition(point).project(camera)
  return {u:(point.x+1)/2,v:(1-point.y)/2}
 }
 camera.updateMatrixWorld()
 strikePose(1)
 canvas.hammerEnd=projectedContact()
 body.scale.setScalar(1);body.rotation.set(0,0,0);body.position.y=-.04
 arms.forEach(a=>a.rotation.set(0,0,0))
 const wand=group(arms[1],0,-.71,.16)
 part(wand,0,0,.4,.05,.05,.72,ink)
 const star=new T.Shape()
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,r=i%2?.207:.415
  star[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)
 }
 part(wand,0,0,1,.94,.94,.94,new T.MeshBasicMaterial({color:0xffd467}),new T.ExtrudeGeometry(star,{depth:.09,bevelSize:.023,bevelThickness:.022})).rotation.x=1.2
 scene.add(new T.HemisphereLight(0xf3fcff,0x9584fa,1.7))
 for(const [x,y,z,c,p] of [[-4,7,4,0xffffff,2.26],[4,2,-2,0x52fff6,4],[-4,-1,-2,0xc567ff,2.6]]){
  const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)
 }
 const bg=pen.createLinearGradient(0,40,0,270)
 bg.addColorStop(0,'#31476b');bg.addColorStop(.46,'#07172b');bg.addColorStop(1,'#142842')
 const joints=[body,head,...legs,...arms]
 const poses=joints.map(j=>j.quaternion.clone())
 let lookX=0,lookY=0,bend=0,previousY=0
 let faceKey=''
 function paint(mood,blink,side){
  const key=mood+blink+side
  if(key===faceKey)return
  faceKey=key
  const c=pen
  c.fillStyle=bg;c.fillRect(0,0,512,320)
  c.lineCap='round';c.textAlign='center';c.textBaseline='middle'
  function oval(x,y,w,h,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()
  }
  function arc(x,y,w,h,width,color){
   c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y+h,x+w,y);c.stroke()
  }
  for(const s of [-1,1]){
   const x=256+s*71+side,y=149
   oval(x+23*s,185,23,9,'#fa91ba')
   c.shadowColor='#38ffee';c.shadowBlur=14
   const cyan='#76ffed'
   if(blink||mood==='sleep')arc(x,150,23,blink?0:14,10,cyan)
   else if(mood==='dizzy'){
    c.strokeStyle=cyan;c.lineWidth=8;c.beginPath()
    for(let i=0;i<42;i++)c.lineTo(x+i*.72*Math.sin(i*.32),y+i*.72*Math.cos(i*.32))
    c.stroke()
   }else if(mood==='star'||mood==='sparkle'||mood==='rocket'){
    c.font='bold 78px Arial';c.fillStyle='#ffe674';c.fillText('★',x,153)
   }else if(mood==='cool'){
    c.fillStyle='#071324';c.strokeStyle=cyan;c.lineWidth=7
    c.beginPath();c.roundRect(x-44,127,88,46,[4,4,22,22]);c.fill();c.stroke()
    arc(256+side,137,27,-4,6,cyan);arc(x,145,10,-4,5,'#adc3ed')
   }else if(mood==='think'||mood==='curious'){
    oval(x,147,s===1?22:17,s===1?35:23,cyan)
    arc(x,101+(s===1?-4:8),20,-15,7,cyan)
   }else if(mood==='focused'||mood==='hammer'||mood==='climb'){
    oval(x,153,18,22,cyan)
    c.beginPath();c.moveTo(x-s*28,132);c.lineTo(x+s*28,110);c.strokeStyle=cyan;c.lineWidth=9;c.stroke()
   }else if(mood==='sad'||mood==='worried'){
    oval(x,151,15,20,cyan);arc(x-s*7,122,19,-13,7,cyan)
    if(mood==='sad')oval(x+s*12,184,6,13,'#70bdff')
   }else if(mood==='shy'||mood==='giggle'||mood==='wink'&&s===1||['dance','laugh','wave'].includes(mood))arc(x,153,23,-42,13,cyan)
   else if(mood==='love'){c.fillStyle='#ff8cb3';c.font='bold 76px Arial';c.fillText('♥',x,154)}
   else{
    oval(x,y,19,mood==='oops'?38:32,'#55ffe8')
    oval(x-5,y-16,7,9,'white')
   }
   c.shadowBlur=0
  }
  if(['oops','think','dizzy','sleep'].includes(mood))oval(256+side,189,13,17,'#a0fdfa')
  else if(mood==='laugh'||mood==='dance'||mood==='giggle'){
   oval(256+side,194,28,21,'#fff');oval(256+side,201,22,14,'#ff97be')
  }else if(['worried','sad'].includes(mood))arc(256+side,197,19,-28,9,'#acfaff')
  else if(mood==='shy'||mood==='love'){arc(245+side,187,10,15,7,'white');arc(266+side,187,10,15,7,'white')}
  else if(mood==='focused'||mood==='hammer')arc(256+side,189,15,0,9,'white')
  else arc(256+side,181,22,31,9,'#a1fff4')
  screen.needsUpdate=true
 }
 let t=0,last=0,spin=0,angle=0,sit=0,reach=0,previous=''
 function draw(now){
  requestAnimationFrame(draw)
  if(document.hidden||gl.isContextLost()||now-last<32||!canvas.getClientRects().length)return
  const dt=Math.min(.06,(now-last)/1000);last=now
  const still=canvas.dataset.still==='true'
  const m=canvas.dataset.mood||'idle'
  if(still&&previous===m)return
  t+=still?0:dt
  if(!still&&m==='spin'&&previous!==m)spin=t
  previous=m
  if(spin){
   const f=Math.min(1,(t-spin)/1.18)
   angle=2*Math.PI*f*f*(3-2*f)
   if(f===1)spin=angle=0
  }
  const d=m==='dance'?1:0,w=m==='wave'?1:0,b=Math.sin(t*10)
  rocket.visible=m==='rocket'
  mirror.scale.x=1
  hammer.visible=m==='hammer'
  wand.visible=m==='star'
  flame.scale.x=.63+.17*Math.sin(t*31)
  sit+=((m==='sit'||rocket.visible?1:0)-sit)*dt*11
  reach+=((m==='push'||m==='lift'?1:0)-reach)*dt*14
  body.rotation.set(.04+reach*.27,angle+.21*Math.sin(t*1.6)+d*.52*b+reach*.4,.045*Math.sin(t*2)+d*.24*b+w*.1)
  body.position.y=-.04+.067*Math.sin(t*3)*(1-sit)+d*.12*Math.cos(t*20)-sit*.19
  head.rotation.z=.087*Math.sin(t*2.1)+w*.13+(m==='think'?-.24:0)
  head.rotation.y=.12*Math.sin(t*1.36)
  aerial.rotation.z=-.2+.09*Math.sin(t*4)+d*.25*b
  arms.forEach((a,i)=>{
   a.rotation.y=0
   const s=i?1:-1
   a.rotation.z=s*(.44+.12*Math.sin(t*3)+d*(1.11+s*.87*b)+(i?w*(1.73+.36*b):0))
   a.rotation.x=-.24-reach*1.39-d*.5-(m==='think'&&!i?1.75:0)
   legs[i].rotation.x=-.23-sit*1.32+s*(.16+.33*sit+.38*d)*Math.sin(t*(d?10:4))
   legs[i].rotation.z=s*.14
  })
  if(wand.visible){
   arms[1].rotation.z=1.37
   arms[1].rotation.x=-1.43+.36*b
  }
  if(rocket.visible){body.rotation.z=.12;body.rotation.y=(canvas.flightDir||1)*.24;body.position.y=.21}
  for(const leg of legs){leg.position.y=-1.27;leg.position.z=0}
  const gait=Math.sin(m==='walk'&&canvas.stride!=null?canvas.stride:t*13)
  if(m==='walk'||m==='climb'){
   const climb=m==='climb',dir=Number(canvas.dataset.dir||1)
   body.rotation.y=dir*(climb?1.05:.94)
   body.rotation.z=dir*(-.09+.045*gait)
   body.position.y=-.1+.077*(1-gait*gait)
   for(let i=0;i<2;i++){
    const stride=(i?1:-1)*gait
    arms[i].rotation.z=(i?1:-1)*(climb?.76:.32)
    arms[i].rotation.x=(climb?-1.98:-.24)+stride*.74
    legs[i].rotation.x=(climb?-.75:-.15)-stride*.83
    if(!climb){
     const forward=(i?1:-1)*Math.cos(canvas.stride??t*13)
     legs[i].position.y+=Math.max(0,forward)*.23-.09*gait*gait
     legs[i].position.z+=stride*.28
    }
   }
  }
  if(m==='fall'||m==='rise'){
   const k=Number(canvas.dataset.tilt||0),dir=Number(canvas.dataset.dir||1)
   body.rotation.set(-.12,dir*.24,-dir*k*1.54)
   body.position.y=-.05-.26*k
   head.rotation.z=dir*k*.13
   for(let i=0;i<2;i++){
    const s=i?1:-1
    arms[i].rotation.z=s*(.4+(m==='fall'?1.3+gait*.48:.51)*Math.min(1,k*3))
    arms[i].rotation.x=-.34-(m==='rise'?1.06*k:0)
    legs[i].rotation.x=-.3+k*(-.45+s*gait*.7)
   }
  }
  body.scale.setScalar(rocket.visible?.8:hammer.visible||wand.visible?.86:1)
  const follow=1-Math.exp(-dt*10)
  lookX+=((canvas.lookX||0)-lookX)*follow
  lookY+=((canvas.lookY||0)-lookY)*follow
  bend+=((canvas.squat||0)-bend)*follow
  head.rotation.x=lookY*.24+.12*bend
  head.rotation.y+=lookX*.48
  head.rotation.z+=m==='curious'?.25:m==='shy'?-.19:0
  body.position.y-=bend*.26
  legs.forEach(l=>l.rotation.x-=bend*.9)
  if(rocket.visible){
   rocket.scale.x=(canvas.flightDir||1)*(.82+.18*(canvas.thrust||0))
   body.rotation.z=(canvas.pitch||0)
   flame.scale.x*=.4+(canvas.thrust||0)
  }
  if(m==='shy'||m==='giggle')arms.forEach((a,i)=>a.rotation.set(-1.97,(i?1:-1)*-.34,(i?1:-1)*.19))
  if(m==='sleep')head.rotation.x=.32
  if(m==='cool')head.rotation.z=.16
  if(m==='lift'||m==='hammer'||m==='push')head.rotation.x=.25
  if(hammer.visible){
   strikePose(Number(canvas.dataset.strike||0))
   head.rotation.y=.32;head.rotation.z=-.05
  }
  const blend=still||hammer.visible?1:1-Math.exp(-dt*17)
  joints.forEach((j,i)=>{poses[i].slerp(j.quaternion,blend);j.quaternion.copy(poses[i])})
  previousY+=(body.position.y-previousY)*blend;body.position.y=previousY
  const face=canvas.reaction||({fall:'oops',rise:'wink',spin:'dizzy',lift:'focused',push:'focused',sit:'shy',walk:'curious'})[m]||m
  paint(face,!still&&t%3.81<.11,Math.round(14*lookX+5*Math.sin(t*1.28)))
  renderer.render(scene,camera)
  if(hammer.visible&&canvas.dataset.strike==='1'&&canvas.onHammerContact){
   const hit=canvas.onHammerContact
   canvas.onHammerContact=null
   hit(projectedContact())
  }
  canvas.classList.add('ready')
 }
 canvas.addEventListener('webglcontextlost',()=>canvas.classList.remove('ready'))
 draw(performance.now())
}
function init(){
 const canvas=document.querySelector('orbit-guide')?.shadowRoot?.querySelector('canvas')
 if(canvas)mount(canvas)
 else addEventListener('orbit-ready',init,{once:true})
}
init()
