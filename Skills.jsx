import React,{useEffect,useRef} from 'react'
const labels=['Listening','Troubleshooting','Prioritization','Escalation','Case notes','Live chat','Email','Phone','Follow-up','Empathy','Triage','Documentation']
export default function Skills(){
 const area=useRef()
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const box=area.current
  let width,height,held,frame,visible=false,last=0,time=0
  const balls=[...box.children].map(el=>({el}))
  function reset(){
   width=box.clientWidth;height=box.clientHeight
   const cols=width<660?3:6
   const size=Math.min(width/cols*.96,height/(12/cols)*.92)
   balls.forEach((b,i)=>{
    b.r=size*(.43+.04*(i%3));b.el.style.width=2*b.r+'px'
    b.el.style.fontSize=Math.min(21,b.r*.246)+'px'
    b.x=width/cols*(i%cols+.5);b.y=-b.r-size*Math.floor(i/cols)*1.1
    b.vx=Math.random()*5-2.5;b.vy=Math.random()*3
   })
  }
  function step(){
   for(const b of balls)if(b!==held){b.vy+=.54;b.y+=b.vy;b.x+=b.vx;b.vx*=.994}
   for(let k=0;k<6;k++)for(const [i,b] of balls.entries()){
    for(let j=0;j<i;j++){
     const a=balls[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.001,over=a.r+b.r-d
     if(over<=0)continue
     const nx=dx/d,ny=dy/d,f=held===a||held===b?1:.5
     const impact=Math.min(0,(b.vx-a.vx)*nx+(b.vy-a.vy)*ny)*1.54*f
     if(a!==held){a.x-=nx*over*f;a.y-=ny*over*f;a.vx+=impact*nx;a.vy+=impact*ny}
     if(b!==held){b.x+=nx*over*f;b.y+=ny*over*f;b.vx-=impact*nx;b.vy-=impact*ny}
    }
    if(b.x<b.r||b.x>width-b.r){b.x=Math.max(b.r,Math.min(width-b.r,b.x));b.vx*=-.65}
    if(b.y>height-b.r){b.y=height-b.r;b.vy*=-.58;b.vx*=.97}
   }
  }
  function run(t){
   time+=Math.min(50,t-last);last=t
   while(time>=1000/60){step();time-=1000/60}
   balls.forEach(b=>b.el.style.transform='translate3d('+(b.x-b.r)+'px,'+(b.y-b.r)+'px,0)')
   if(visible)frame=requestAnimationFrame(run)
  }
  const ro=new ResizeObserver(reset);ro.observe(box)
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(frame);if(visible)frame=requestAnimationFrame(run)})
  io.observe(box)
  const limit=v=>Math.max(-20,Math.min(20,v))
  box.onpointerdown=e=>{
   held=balls.find(b=>b.el===e.target)
   if(held){held.el.setPointerCapture(e.pointerId);held.vx=held.vy=0}
  }
  box.onpointermove=e=>{
   const rect=box.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
   if(held){
    held.vx=limit(x-held.x);held.vy=limit(y-held.y);held.x=x;held.y=Math.max(held.r,y)
   }else if(e.pointerType==='mouse')for(const b of balls){
    if(Math.hypot(x-b.x,y-b.y)<b.r+10){b.vx=limit((b.x-x)*.19);b.vy=-7}
   }
  }
  box.onlostpointercapture=()=>held=null
  reset()
  return ()=>{ro.disconnect();io.disconnect();cancelAnimationFrame(frame)}
 },[])
 return <div className="balls" ref={area}>{labels.map(label=><span key={label}>{label}</span>)}</div>
}
