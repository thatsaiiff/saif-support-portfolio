import React,{useEffect,useRef} from 'react'
import * as T from 'three'


function display(i){
 const canvas=document.createElement('canvas');canvas.width=800;canvas.height=500
 const c=canvas.getContext('2d')
 function rect(x,y,w,h,color,r=6){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function text(str,x,y,size=20,color='#e7f1ff'){c.fillStyle=color;c.font='500 '+size+'px Arial';c.fillText(str,x,y)}
 const blue='#80baff',muted='#8a9dc5'
 rect(0,0,800,500,blue,26);rect(3,3,794,494,i%2?'#203f79':'#111d35',24)
 for(let j=0;j<3;j++)rect(30+j*19,24,11,11,muted)
 text('Saif.   /   Support workspace',300,36,17,muted)
 rect(4,56,792,2,'#334a71')
 ;['Inbox','Reports','Tickets','Team','Settings'].forEach((str,k)=>{
  if(k===i%3)rect(20,94+k*50,134,38,'#2b5494')
  rect(30,106+k*50,13,13,blue);text(str,55,120+k*50,18)
 })
 text(['Case activity','Live chat','Support queue','Weekly report','Customer care','Policy requests','Resolution time','Help center'][i],189,120,32)
 if(i%3===0){
  for(let k=0;k<3;k++){rect(190+k*196,152,177,99,'#233b61');text(['Open','Pending','Resolved'][k],209+k*196,183,17,muted);text(['12','05','48'][k],209+k*196,228,34)}
  for(let k=0;k<23;k++){const h=60+Math.sin(k*1.4+i)*32+k*4;rect(192+k*25,450-h,17,h,k%3?'#4e8ae6':blue)}
 }else if(i%3===1){
  ;['Can you help me find my policy?','Of course. Let’s check the date filter.','Found it under renewals. Thanks!','Happy to help.'].forEach((str,k)=>{
   const x=k%2?333:190
   rect(x,162+k*72,425,54,k%2?'#3267bc':'#293e61',22);text(str,x+22,196+k*72)
  })
 }else{
  ;['Policy renewal','Report export','Claim form','Billing question','Document upload'].forEach((str,k)=>{
   rect(190,158+k*60,565,52,'#1c3153');text('#0'+(81+k),212,191+k*60,17,muted);text(str,313,191+k*60)
   text(k%2?'Pending':'Open',637,191+k*60,17,blue)
  })
 }
 if(i%3===0){c.globalCompositeOperation="difference";rect(0,0,800,500,"#ffffff",26);c.globalCompositeOperation="source-over";c.globalCompositeOperation="color";rect(0,0,800,500,"#739eff",26)}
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
  const screen=new T.Mesh(g,new T.MeshBasicMaterial({map:display(i),transparent:true,opacity:.79}))
  const pivot=new T.Group();pivot.rotation.y=i*Math.PI/4;pivot.add(screen);screen.position.z=-12;ring.add(pivot)
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let frame,active=false
 function draw(t=0){
  const u=reduced?0:t*.001
  ring.rotation.y=u*.06+.13
  r.render(scene,camera)
  if(active&&!reduced)frame=requestAnimationFrame(draw)
 }
 const ro=new ResizeObserver(()=>{
  const w=el.offsetWidth,h=el.offsetHeight
  if(!w||!h)return
  const mobile=w<=800
  camera.aspect=w/h
  camera.fov=mobile?41:2*Math.atan(.83*h/w)*180/Math.PI
  camera.updateProjectionMatrix()
  ring.position.z=1
  ring.position.y=0
  ring.scale.y=mobile?.48:Math.min(1,1.6*h/w)
   r.setPixelRatio(Math.min(devicePixelRatio,1.65));r.setSize(w,h,false);if(!active||reduced)draw()
 })
 ro.observe(el)
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;cancelAnimationFrame(frame);if(active)draw()})
 io.observe(el)

 el.append(r.domElement)
 return ()=>{active=false;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});r.dispose();r.domElement.remove()}
}
export default function Scene(){
 const ref=useRef()
 useEffect(()=>{try{return mount(ref.current)}catch(e){console.warn(e)}},[])
 return <div ref={ref} className="stage"/>
}
