import React,{useEffect,useRef} from 'react'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {Headphones,MessageCircleMore,Mail} from 'lucide-react'

function mount(el){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-50,50,50,-50,.1,300)
 camera.position.z=140
 const gen=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=gen.fromScene(room)
 scene.environment=env.texture
 room.dispose();gen.dispose()
 const mat=(color,metalness=.45,roughness=.25)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const blue=mat(0x377dff),light=mat(0x95c9ff),navy=mat(0x102458,.25),white=mat(0xf1ffff,.15)
 function mesh(parent,geo,m,x=0,y=0,z=0){
  const o=new T.Mesh(geo,m);parent.add(o);o.position.set(x,y,z);return o
 }
 function group(x,y){
  const o=new T.Group();scene.add(o);o.position.set(x,y,0);return o
 }
 const box=(p,w,h,d,r,...args)=>mesh(p,new RoundedBoxGeometry(w,h,d,5,r),...args)
 const ball=(p,r,...args)=>mesh(p,new T.SphereGeometry(r,32,24),...args)
 const tube=(p,points,r,m)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),48,r,16,false),m)
 const chat=group(-32,17)
 box(chat,14,10.8,4,2,blue)
 const tail=new T.Shape();tail.moveTo(-4,-4);tail.lineTo(-4.5,-7.4);tail.lineTo(0,-4)
 mesh(chat,new T.ExtrudeGeometry(tail,{depth:1,bevelThickness:.45,bevelSize:.28,bevelSegments:6}),blue,0,0,-.3)
 for(let x of [-3,0,3])ball(chat,.89,white,x,0,2)
 const mail=group(-31,-23)
 box(mail,12.8,9,2.8,1.3,light)
 tube(mail,[[-5.8,3,1.35],[-1,.05,1.45],[0,-.32,1.45],[1,.05,1.45],[5.8,3,1.35]],.38,blue)
 const phones=group(33,6)
 const arch=mesh(phones,new T.TorusGeometry(7,.91,20,80,Math.PI),blue)
 arch.scale.z=1.85
 for(let s of [-1,1]){
  box(phones,1.4,4,2.5,.6,light,s*7,-1.4)
  box(phones,3.5,7.6,6.3,1.7,navy,s*5.65,-4).rotation.z=-s*.14
  box(phones,2.7,7,6,1.32,blue,s*7.5,-4).rotation.z=-s*.14
  box(phones,.7,4,3,.35,light,s*8.8,-4).rotation.z=-s*.14
 }
 tube(phones,[[7.8,-5,1],[7,-7,5],[4,-8,8],[1,-8,8]],.28,light)
 box(phones,3,1.5,1.4,.68,navy,.9,-8,8)
 const key=new T.DirectionalLight(0xffffff,3);key.position.set(-4,8,6);scene.add(key)
 const rim=new T.DirectionalLight(0x87cfff,5);rim.position.set(4,4,-3);scene.add(rim)
 const items=[[chat,17,-.19,.45,.19],[phones,6,.2,-.55,-.32],[mail,-23,.21,.38,-.25]]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let x=0,y=0,frame,active=false
 function move(e){x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
 function draw(t=0){
  items.forEach(([o,h,a,b,c],i)=>{
   const u=reduced?0:t*.0013+2*i
   o.position.y=h+Math.sin(u)*1.1
   o.rotation.set(a+y*.3,b+Math.sin(u)*.15+x*.5,c)
  })
  renderer.render(scene,camera)
  if(active&&!reduced)frame=requestAnimationFrame(draw)
 }
 const ro=new ResizeObserver(()=>{const w=Math.min(1500,el.offsetWidth*devicePixelRatio);renderer.setSize(w,w,false);if(!active||reduced)draw()})
 ro.observe(el)
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;cancelAnimationFrame(frame);if(active)draw()})
 io.observe(el)
 if(!reduced)window.addEventListener('pointermove',move)
 el.replaceChildren(renderer.domElement)
 return ()=>{active=false;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();window.removeEventListener('pointermove',move);scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});env.dispose();renderer.dispose()}
}
export default function Scene(){
 const ref=useRef()
 useEffect(()=>{try{return mount(ref.current)}catch{ref.current.classList.add('fallback')}},[])
 return <div ref={ref} className="objects"><MessageCircleMore/><Headphones/><Mail/></div>
}
