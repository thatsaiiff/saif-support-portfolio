import React,{useLayoutEffect,useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function Door({children}){
 const ref=useRef()
 useLayoutEffect(()=>{
  const media=gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference) and (min-height: 620px)',()=>{
   const timeline=gsap.timeline({scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true}})
   timeline.to('.door-copy',{opacity:0,y:-28,duration:.22})
   .to('.leaf.left',{rotationY:100,filter:'brightness(.42)',duration:.55,ease:"power1.inOut"},.15)
   .to('.leaf.right',{rotationY:-100,filter:'brightness(.42)',duration:.55,ease:"power1.inOut"},.15)
   .to('.arch',{scale:()=>Math.max(2.6,innerWidth/document.querySelector('.arch').offsetWidth*1.38),duration:.58,ease:'power2.inOut'},.24)
   .fromTo('.bio',{scale:.68,opacity:.35},{scale:1,opacity:1,duration:.6},.21)
   .to('.curtain',{autoAlpha:0,duration:.09},.78)
   .to({},{duration:.13})
  })
  return ()=>media.revert()
 },[])
 return <section id="about" ref={ref}><div className="door-stage">
 <div className="bio">{children}</div>
 <div className="curtain" aria-hidden="true"><div className="arch">
 <div className="leaf left"/><div className="leaf right"/>
 <div className="door-copy"><small>Why Saif?</small><h2>Every case<br/>starts with<br/><em>a person.</em></h2><div className="signature">Saif</div><small>Scroll to open ↓</small></div>
 </div></div></div></section>
}
