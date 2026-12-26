import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight,ArrowDown,ArrowRight,ArrowLeft,ArrowUp,Globe2,Menu,X,MessageCircle,Phone,Mail,Copy,Check} from 'lucide-react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/inter-tight'
import '@fontsource/space-mono/latin-400.css'
import '@fontsource/mrs-saint-delafield/latin.css'
import './style.css'
const Scene=React.lazy(()=>import('./Scene'))
gsap.registerPlugin(ScrollTrigger)
const name='Mohammadsaifalam',email='saifalamking@gmail.com',linkedin='https://www.linkedin.com/in/thatsaiiff/'
const cases=[
 [MessageCircle,'Live chat','A missing policy','“I just renewed a policy and now I can’t find it. Did it go through?”','I understand why you’d want to confirm that before trying again. Let’s check whether the list is showing only active policies. Can you change the filter to include future start dates?','Check the renewal status in the authorized system. If it’s still unclear, flag the case for policy operations and agree on a time to update the customer.'],
 [Phone,'Phone','A frozen claim form','“The form stopped responding. I’ve spent half an hour entering these details.”','That’s a lot of work to repeat. Please leave the tab open while we check whether your draft has saved. What was the last step you completed?','Record the time, browser, last action and draft status. Escalate to technical support if the form remains frozen and follow up before the agreed deadline.'],
 [Mail,'Email','A delayed report','“My monthly export hasn’t arrived. I need it for a meeting at noon.”','Thanks for letting me know about the noon deadline. I’ll check the export queue now. Could you confirm the report name and time zone so I can locate the right run?','Check for failed jobs and similar reports. Share an approved alternative if available, then confirm that the original export arrives.']
]
const skills=[
 ['Active listening','Start with the customer’s goal.','“You need the report before the meeting, and the usual export hasn’t arrived. Have I got that right?”'],
 ['Troubleshooting','Change one thing at a time.','For a missing record, check filters and date ranges first. Note what changed after each step so the next person can pick up where I left off.'],
 ['Queue management','Prioritize by impact and urgency.','Check for widespread issues and approaching deadlines. Set a reminder for each promised update, including cases waiting on another team.'],
 ['Escalation','Give the next team a clear starting point.','Summarize the impact, the steps to reproduce the problem, expected and actual behavior, and what’s already been tried. Keep the customer informed.'],
 ['Documentation','Make the next case easier.','Turn a repeat question into a short guide with the symptom, verified steps, and a way to tell whether the fix worked.']
]
function Art(){
 return <div className="art" aria-hidden="true">
 <div className="orbit"/><div className="orbit outer"/>
 <svg className="portrait" viewBox="0 0 585 780">
 <defs><clipPath id="face"><path d="M0 565 Q70 529 176 479 L198 419 Q170 396 161 334 Q144 340 140 285 Q126 225 155 242 L154 209 Q137 152 160 132 Q188 78 264 55 C321 38 370 44 380 99 Q448 126 423 203 L417 245 Q451 212 439 269 Q431 351 402 332 Q398 379 380 417 L409 479 Q528 535 585 564 V780 H0Z"/></clipPath></defs>
 <image href="./portrait.jpg" width="585" height="780" clipPath="url(#face)"/>
 </svg>
 <div className="orbit front"/><React.Suspense fallback={null}><Scene/></React.Suspense>
 </div>
}
function Work(){
 const [n,set]=useState(0),[Icon,type,title,question,reply,note]=cases[n]
 return <section id="work"><div className="inner">
 <small>Sample cases</small><h2>Support <em>in action.</em></h2>
 <div className="tabs">{cases.map(([Symbol,label],i)=><button key={label} aria-pressed={n===i} onClick={()=>set(i)}><Symbol size={18}/>{label}</button>)}</div>
 <div className="case" aria-live="polite" key={n}><article><small>0{n+1} / 03 · {type}</small><h3>{title}</h3><p>{question}</p>
 <div className="controls"><button aria-label="Previous case" onClick={()=>set((n+2)%3)}><ArrowLeft/></button><button aria-label="Next case" onClick={()=>set((n+1)%3)}><ArrowRight/></button></div></article>
 <aside><small>My reply</small><p>{reply}</p><hr/><small>Next steps</small><p>{note}</p></aside></div>
 </div></section>
}
function App(){
 const [menu,toggle]=useState(false),[copied,copy]=useState(false),[active,select]=useState('home')
 useEffect(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const lenis=reduced?null:new Lenis({anchors:true})
 const tick=t=>lenis?.raf(t*1000)
 if(lenis){
 lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick)
 gsap.from('.intro > :not(a)',{y:22,opacity:.35,stagger:.06,duration:.62,ease:'power3.out'})
 gsap.from('.art',{opacity:.6,scale:.96,duration:.8})
 gsap.to('.art',{yPercent:12,scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}})
 gsap.utils.toArray('.inner').forEach(el=>gsap.from(el,{opacity:0,y:55,duration:.85,scrollTrigger:{trigger:el,start:'top 93%'}}))
 }
 const watch=()=>{const list=Array.from(document.querySelectorAll('section,footer'));document.querySelector('header').classList.toggle('solid',scrollY>100);select(list.filter(e=>e.getBoundingClientRect().top<=innerHeight*.45).pop()?.id||'home')}
 window.addEventListener('scroll',watch);watch()
 return ()=>{gsap.ticker.remove(tick);lenis?.destroy();window.removeEventListener('scroll',watch)}
 },[])
 return <>
 <header className={menu?'open':''} onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}>
 <a className="logo" href="#home" onClick={()=>toggle(false)}>saif<span>.</span></a>
 <nav>{['Home','About','Work','Skills'].map(t=><a key={t} className={active===t.toLowerCase()?'current':''} href={'#'+t.toLowerCase()} onClick={()=>toggle(false)}>{t}</a>)}</nav>
 <a className="talk" href="#contact" onClick={()=>toggle(false)}>Let’s talk <ArrowUpRight size={17}/></a>
 <button className="mobile" aria-expanded={menu} aria-label="Menu" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main><section id="home"><Art/>
 <div className="intro"><small>Hi, I’m {name}</small>
 <h1>Customer Support<br/><em>Representative</em></h1>
 <p>I help people work through software issues with clear answers, patience, and follow-through.</p>
 <a className="pill" href="#work">See my work <ArrowDown/></a></div>
 <div className="bottom"><a href="#about"><ArrowDown size={17}/> Scroll to explore</a><span><Globe2 size={16}/> Remote · India</span></div></section>
 <section id="about"><div className="inner split"><div><small>About me</small><h2>First, I <em>listen.</em></h2><div className="signature">Saif Alam</div></div>
 <div><p>I’m {name}. I’m interested in remote support for insurance software, where a stalled form or a missing record can hold up someone’s entire day.</p><p>My first question is usually “What were you trying to get done?” That tells me how urgent the issue is, what to check first, and when a workaround might help.</p></div></div></section>
 <Work/>
 <section id="skills"><div className="inner split"><div><small>Skills</small><h2>How I <em>work.</em></h2></div>
 <div>{skills.map(([title,lead,body],i)=><details key={title} name="skill" open={i===0}><summary>{title}</summary><strong>{lead}</strong><p>{body}</p></details>)}</div></div></section>
 </main>
 <footer id="contact"><div className="inner"><small>Contact</small><h2>Let’s <em>talk.</em></h2>
 <div className="email"><a href={'mailto:'+email}>{email}</a><button aria-label="Copy email" onClick={async()=>{try{await navigator.clipboard.writeText(email);copy(true);setTimeout(()=>copy(false),2000)}catch{window.prompt('Copy email',email)}}}>{copied?<Check/>:<Copy/>}</button></div>
 <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18}/></a></div>
 <div className="bottom"><span>© {new Date().getFullYear()} {name}</span><a href="#home">Back to top <ArrowUp size={16}/></a></div></footer></>
}
createRoot(document.querySelector('#root')).render(<App/>)
