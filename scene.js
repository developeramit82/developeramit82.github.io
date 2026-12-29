import * as THREE from 'three'
import './robot.js'

// The page and its links work independently of the optional WebGL layer.
const canvas = document.querySelector('.sky')
const hero = document.querySelector('#home')
const preferences = matchMedia('(prefers-reduced-motion: reduce)')
const gl = canvas.getContext('webgl2', { alpha:true, antialias:false, powerPreference:'low-power' })
if(gl) setup()

function setup(){
  const renderer = new THREE.WebGLRenderer({canvas,context:gl,alpha:true})
  renderer.setClearColor(0,0)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(49,1,.01,50)
  camera.position.z=5
  const uniforms = {
    tick:{value:0}, aspect:{value:1}, phone:{value:0}, density:{value:1},
    pointer:{value:new THREE.Vector2(0,0)}
  }
  const params={transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}
  const target=new THREE.Vector2()
  function follow(e){
    const r=hero.getBoundingClientRect()
    target.set((e.clientX-r.left)/r.width-.5,.5-(e.clientY-r.top)/r.height)
  }
  hero.addEventListener('pointermove',follow,{passive:true})
  hero.addEventListener('pointerdown',follow,{passive:true})
  hero.addEventListener('pointerleave',()=>target.set(0,0))
  // Two curved surfaces. The vertex shader changes height, twist and depth.
  // Derivative-based filtering keeps the fine illuminated lines stable on smaller screens.
  const cloth = new THREE.PlaneGeometry(1,1,192,42)
  for(const layer of [0,1]){
    const material = new THREE.ShaderMaterial({
      ...params,side:THREE.DoubleSide,forceSinglePass:true,
      uniforms:{...uniforms,layer:{value:layer}},
      vertexShader:`
        uniform float tick,aspect,phone,layer;
        uniform vec2 pointer;
        varying vec2 coord;
        varying float intensity;
        void main(){
          coord=uv;
          float x=uv.x*2.-1.;
          float u=uv.y-.5;
          float t=tick*.43+layer*3.2;
          float v=x+u*.18+pointer.x*.12;
          float ridge=sin(4.*v+t*.68)*.066+sin(7.*v-t*.65+u*1.9)*.055;
          float lift=.56*exp(-pow(abs(v-.33+.09*sin(t)),2.)*9.)+.32*exp(-pow(abs(v-1.),2.)*18.);
          float twist=sin(v*4.2+t*.9)*.32+.1;
          float y=-.79+lift+ridge+twist*u+pointer.y*.14+layer*.06;
          y+=.27*exp(-pow(abs(v+1.),2.)*32.);
          y=mix(y,-.83+.36*abs(x)+.075*sin(v*5.+t)+.12*layer+u*twist*.73,phone);
          float z=1.22*u*cos(x*4.+t)+layer*.22;
          vec3 p=vec3(x*2.55*aspect,y*2.27,z);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          intensity=mix(.12,.96,smoothstep(-.48,.3,x))+ .22*smoothstep(.7,1.,-x);
          intensity=mix(intensity,.84,phone);
        }`,
      fragmentShader:`
        uniform float tick,phone,layer;
        varying vec2 coord;
        varying float intensity;
        void main(){
          float bands=coord.y*mix(34.,22.,phone);
          float dist=abs(fract(bands+.5)-.5);
          float aa=max(.02,fwidth(bands));
          float strand=(1.-smoothstep(.0,.06+aa*.62,dist))*min(1.,.22/aa);
          float beam=pow(.5+.5*cos(coord.y*6.283+layer+tick*.32),5.);
          float edge=smoothstep(0.,.19,coord.y)*(1.-smoothstep(.78,1.,coord.y));
          vec3 mint=vec3(.07,.95,1.);
          vec3 blue=vec3(.13,.37,1.);
          vec3 violet=vec3(.75,.26,1.);
          vec3 rgb=mix(mint,blue,smoothstep(.50,.72,coord.x));
          rgb=mix(rgb,violet,smoothstep(.72,.98,coord.x));
          rgb=mix(rgb,vec3(.3,.41,1.),layer*.47);
          float power=(strand*.79+.045+beam*.15)*intensity*edge*(1.-layer*.37);
          gl_FragColor=vec4(rgb,power);
        }`
    })
    const mesh=new THREE.Mesh(cloth,material)
    mesh.frustumCulled=false
    scene.add(mesh)
  }
  const points = new THREE.BufferGeometry()
  const vertices=[],weights=[]
  let seed=529
  function random(){ seed=(1664525*seed+1013904223)>>>0; return seed/4294967296 }
  for(let i=0;i<830;i++){
    vertices.push((random()-.5)*7,(random()-.5)*7,random()*3.8-2.4)
    weights.push(random())
  }
  points.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  points.setAttribute('weight',new THREE.Float32BufferAttribute(weights,1))
  const dust = new THREE.Points(points,new THREE.ShaderMaterial({
    ...params,uniforms,
    vertexShader:`
      uniform float tick,aspect,phone,density;
      uniform vec2 pointer;
      attribute float weight;
      varying float bright,tint;
      void main(){
        vec3 p=position;
        p.xy+=.06*vec2(sin(tick*.4+position.x),cos(tick*.34+position.y))+pointer*(position.z+3.)*.09;
        p.x*=aspect;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=(1.35+pow(weight,5.)*3.7)*density;
        vec2 uv=gl_Position.xy/gl_Position.w;
        bright=(.33+.23*sin(tick*.95+weight*30.))*(.28+.72*weight);
        bright*=mix(.24,1.,smoothstep(-.4,.4,uv.x-uv.y*.52));
        bright*=1.-phone*smoothstep(-.03,.6,uv.y);
        tint=weight;
      }`,
    fragmentShader:`
      varying float bright,tint;
      void main(){
        float dist=length(gl_PointCoord-.5);
        gl_FragColor=vec4(mix(vec3(.2,.83,1.),vec3(.95,.78,1.),tint),bright*(1.-smoothstep(.03,.5,dist)));
      }`
  }))
  dust.frustumCulled=false
  scene.add(dust)
  let visible=true,raf=0,prev=0,slow=0
  function draw(){
    renderer.render(scene,camera)
    hero.classList.add('webgl')
  }
  function size(){
    const w=hero.clientWidth,h=hero.clientHeight
    if(!w||!h)return
    const ratio=Math.min(devicePixelRatio,w<=760?1.3:1.6,Math.sqrt(2350000/(w*h)))
    renderer.setPixelRatio(ratio)
    renderer.setSize(w,h,false)
    uniforms.aspect.value=camera.aspect=w/h
    uniforms.density.value=ratio
    uniforms.phone.value=innerWidth<=760?1:0
    camera.updateProjectionMatrix()
    draw()
  }
  function animate(now){
    const elapsed=now-prev
    if(elapsed>(innerWidth<=760?40:32)){
      // Prioritize Orbit and scrolling if the graphics driver cannot sustain both scenes.
      slow=elapsed>92?slow+1:Math.max(0,slow-1)
      if(slow>=4)return
      prev=now
      uniforms.tick.value+=Math.min(elapsed,100)*.001
      uniforms.pointer.value.lerp(target,.085)
      draw()
    }
    raf=requestAnimationFrame(animate)
  }
  function resume(){
    cancelAnimationFrame(raf)
    prev=performance.now()
    slow=0
    if(!preferences.matches&&!document.hidden&&visible&&!gl.isContextLost())raf=requestAnimationFrame(animate)
  }
  new ResizeObserver(size).observe(hero)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(hero)
  preferences.addEventListener('change',resume)
  document.addEventListener('visibilitychange',resume)
  canvas.addEventListener('webglcontextlost',()=>{hero.classList.remove('webgl');resume()})
  canvas.addEventListener('webglcontextrestored',()=>{size();resume()})
  size()
  resume()
}
