import React,{useEffect,useRef} from 'react'
import * as T from 'three'


const reel=[
 ['Support samples','Live chat','Phone','Email'],
 ['Amazon award','Top Performer','August – September'],
 ['Phone','A frozen claim form','“Will I lose the details I entered?”','Check the saved draft first.'],
 ['Amazon performance','6.5 min','Average handle time'],
 ['Email','A delayed report','“I need the export by noon.”','Check the queue and confirm timing.'],
 ['Amazon award','BSC Champion','Month after month'],
 ['Amazon performance','1,870+','Customer contacts in one month'],
 ['Live chat','A missing policy','“Where is my renewed policy?”','Check the start date and filters.']
]

function display(i){
 const [type,title,detail,reply]=reel[i]
 const award=type==='Amazon award', metric=type==='Amazon performance'
 const light=award||metric
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=640
 const c=canvas.getContext('2d')
 const ink=light?'#0b2044':'#f6fbff',accent=light?'#234e95':'#a6ceff'
 function text(str,x,y,size,color=ink,font='Arial',align='left'){
  c.font=size+'px '+font;c.fillStyle=color;c.textAlign=align;c.fillText(str,x,y,900)
 }
 function box(x,y,w,h,r,color){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 const bg=c.createLinearGradient(0,0,960,640)
 bg.addColorStop(0,light?'#accfff':'#102443')
 bg.addColorStop(.55,light?'#f3f8ff':'#183c73')
 bg.addColorStop(1,light?'#94bdfc':'#07172d')
 box(0,0,1024,640,34,'#a0caff');box(4,4,1016,632,31,bg)
 text((reply?'Sample case   /   ':'')+type.toUpperCase(),62,91,34,accent,'monospace')
 text('0'+(i+1)+' / 08',960,91,30,accent,'monospace','right')
 box(62,132,900,2,1,accent)
 if(award){
  for(const sign of [-1,1]){
   c.save();c.translate(512,265);c.scale(sign,1);c.fillStyle=accent
   for(let k=0;k<9;k++){
    c.save();c.rotate(-.18*k+.29);c.translate(102,0);c.rotate(.62)
    c.beginPath();c.ellipse(0,0,8,22,0,0,Math.PI*2);c.fill();c.restore()
   }
   c.restore()
  }
  text('★',512,299,122,accent,'Arial','center')
  text(title,512,451,120,ink,'Georgia','center')
  text(detail,512,545,46,accent,'Arial','center')
 }else if(metric){
  for(let j=0;j<16;j++){
   c.beginPath();c.arc(995,620,65+j*21,Math.PI,Math.PI*1.5);c.strokeStyle='#4a85db40';c.lineWidth=3;c.stroke()
  }
  text(title,58,411,220,ink,'Georgia')
  text(detail,67,523,51,accent)
 }else if(reply){
  text(title,60,270,92,ink,'Georgia')
  box(58,334,832,96,38,'#c5dfff22')
  text(detail,86,397,43)
  box(137,465,828,100,38,'#a7cfff')
  text(reply,169,530,43,'#102444')
 }else{
  ;[title,detail,reply].forEach((channel,k)=>{
   text(channel,62,268+k*136,60,ink,'Georgia')
   text(reel[[7,2,4][k]][1],960,268+k*136,45,accent,'Arial','right')
  })
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 return tex
}
function mount(el){
 const r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,60)
 camera.position.z=9
 const ring=new T.Group();scene.add(ring)
 for(let i=0;i<8;i++){
  const g=new T.PlaneGeometry(8.45,5.3,32,1),v=g.attributes.position
  for(let j=0;j<v.count;j++){const a=v.getX(j)/12;v.setXYZ(j,12*Math.sin(a),v.getY(j),12*(1-Math.cos(a)))}
  const screen=new T.Mesh(g,new T.MeshBasicMaterial({map:display(i),transparent:true,opacity:.94}))
  const pivot=new T.Group();pivot.rotation.y=i*Math.PI/4;pivot.add(screen);screen.position.z=-12;ring.add(pivot)
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let frame,active=false,elapsed=0,last=0,pan=0,goal=0
 function move(e){goal=e.clientX/innerWidth-.5}
 if(!reduced)window.addEventListener("pointermove",move)
 function draw(t=0){
  if(last&&t>last)elapsed+=Math.min(t-last,80)*.001
  last=t
  const u=reduced?0:elapsed
  pan+=(goal-pan)*.045
  // Ease past each pair of screens, keeping the text readable between moves.
  const beat=u/6.4
  const glide=beat-.82*Math.sin(2*Math.PI*beat)/(2*Math.PI)
  const progress=reduced?0:Math.min(1,scrollY/el.offsetHeight)
  ring.rotation.y=(glide+(el.offsetWidth<=800?.5:0))*Math.PI/4+pan*.085+progress*.62
  ring.rotation.z=Math.sin(u*.43)*.012+pan*.018
  ring.position.z=1+Math.sin(u*.7)*.34+progress*1.6
  if(!reduced)ring.position.z-=2.4*Math.exp(-u*2)

  r.render(scene,camera)
  if(active&&!reduced)frame=requestAnimationFrame(draw)
 }
 const ro=new ResizeObserver(()=>{
  const w=el.offsetWidth,h=el.offsetHeight
  if(!w||!h)return
  const mobile=w<=800
  camera.aspect=w/h
  camera.fov=mobile?2*Math.atan(.49*h/w)*180/Math.PI:2*Math.atan(.83*h/w)*180/Math.PI
  camera.updateProjectionMatrix()
  ring.position.z=1
  ring.position.y=0
  ring.scale.y=mobile?Math.min(1, .5*h/w):Math.min(1,1.6*h/w)
   r.setPixelRatio(Math.min(devicePixelRatio,1.65));r.setSize(w,h,false);if(!active||reduced)draw()
 })
 ro.observe(el)
 const io=new IntersectionObserver(([e])=>{last=0;active=e.isIntersecting;cancelAnimationFrame(frame);if(active)draw()})
 io.observe(el)

 el.append(r.domElement)
 return ()=>{active=false;window.removeEventListener("pointermove",move);cancelAnimationFrame(frame);io.disconnect();ro.disconnect();scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});r.dispose();r.domElement.remove()}
}
export default function Scene(){
 const ref=useRef()
 useEffect(()=>{try{return mount(ref.current)}catch(e){console.warn(e)}},[])
 return <div ref={ref} className="stage"/>
}
