import portrait from './saif-front.png'
import Door from './Door'
import Skills from './Skills'
import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight,ArrowDown,ArrowRight,ArrowLeft,ArrowUp,Menu,X,MessageCircle,Phone,Mail,Copy,Check} from 'lucide-react'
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
const name='Saif',email='saifalamking@gmail.com',linkedin='https://www.linkedin.com/in/thatsaiiff/'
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
 return <div className="art" aria-label="Illustrated portrait of Saif in a blue blazer" role="img"><React.Suspense fallback={null}><Scene/></React.Suspense><img className="saif" src={portrait} alt="" fetchPriority="high"/></div>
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
 gsap.timeline({defaults:{ease:'power3.out'}})
 .from('.saif',{yPercent:6,scale:1.08,opacity:0,duration:1.5,transformOrigin:'50% 24%'})
 .from('.intro > *',{clipPath:'inset(100% 0 -10% 0)',y:35,stagger:.13,duration:1},.18)
 .from('.quote',{opacity:0,y:22,duration:1},.58)
 .from('.quote .signature',{clipPath:'inset(0 100% -20% -20%)',duration:1.2},.9)
 gsap.to('.saif',{filter:'brightness(.64)',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}})
 gsap.to('.art',{yPercent:12,scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}})
 gsap.utils.toArray('.milestones article').forEach((el,i)=>gsap.from(el,{opacity:0,y:50,delay:i*.12,scrollTrigger:{trigger:el,start:'top 94%'}}))
 gsap.utils.toArray('.inner').forEach(el=>gsap.from(el,{opacity:0,y:55,duration:.85,scrollTrigger:{trigger:el,start:'top 93%'}}))
 }
 const watch=()=>{const list=Array.from(document.querySelectorAll('section,footer'));document.querySelector('header').classList.toggle('solid',scrollY>100);select(list.filter(e=>e.getBoundingClientRect().top<=innerHeight*.45).pop()?.id||'home')}
 window.addEventListener('scroll',watch);watch()
 return ()=>{gsap.ticker.remove(tick);lenis?.destroy();window.removeEventListener('scroll',watch)}
 },[])
 return <>
 <header className={menu?'open':''} onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}>
 <a className="logo" href="#home" onClick={()=>toggle(false)}>Saif<span>.</span></a>
 <nav>{['Home','About','Work','Skills','Achievements'].map(t=><a key={t} className={active===t.toLowerCase()?'current':''} href={'#'+t.toLowerCase()} onClick={()=>toggle(false)}>{t}</a>)}</nav>
 <a className="talk" href="#contact" onClick={()=>toggle(false)}>Let’s talk <ArrowUpRight size={17}/></a>
 <button className="mobile" aria-expanded={menu} aria-label="Menu" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main><section id="home"><Art/>
 <div className="intro"><small>Hi, I’m {name}</small>
 <h1>Customer<br/>Support<br/><em>Representative</em></h1>

 <a className="pill" href="#work">See my work <ArrowDown/></a></div>
 <div className="quote">I want every customer to know <strong>what happened</strong> and <strong>what comes next.</strong><div className="signature">Saif</div></div></section>
 <Door><div className="split intro-bio"><div><small>About me</small><h2>First, I <em>listen.</em></h2><div className="signature">Saif</div></div>
 <div><p>I’m {name}. At Amazon, I handled 1,870+ customer contacts in a month. Now I’m interested in remote support for insurance software.</p><p>My first question is usually “What were you trying to get done?” That tells me how urgent the issue is, what to check first, and when a workaround might help.</p></div></div></Door>
 <Work/>
 <section id="skills"><div className="inner"><small>Skills</small><h2>How I <em>work.</em></h2><p className="hint">Drag and toss the skills, or explore them below.</p><Skills/>
<div className="split"><h3>In practice</h3>
 <div>{skills.map(([title,lead,body],i)=><details key={title} name="skill" open={i===0}><summary>{title}</summary><strong>{lead}</strong><p>{body}</p></details>)}</div></div></div></section>
 <section id="achievements"><div className="inner"><small>Achievements</small><h2>Recognition at <em>Amazon.</em></h2>
 <div className="milestones"><article><b>1,870+</b><h3>Customer contacts</h3><p>Handled in one month.</p></article><article><b>6.5</b><h3>Minutes per contact</h3><p>Average handle time (AHT).</p></article>
 <article className="awards"><small>Amazon awards</small><h3>Top Performer</h3><p>Quarterly recognition · August–September</p><hr/><h3>BSC Champion</h3><p>Recognized month after month.</p></article></div>
 </div></section>
 </main>
 <footer id="contact"><div className="inner"><small>Contact</small><h2>Let’s <em>talk.</em></h2>
 <p>Mohammad Saif Alam</p><div className="email"><a href={'mailto:'+email}>{email}</a><button aria-label="Copy email" onClick={async()=>{try{await navigator.clipboard.writeText(email);copy(true);setTimeout(()=>copy(false),2000)}catch{window.prompt('Copy email',email)}}}>{copied?<Check/>:<Copy/>}</button></div>
 <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18}/></a></div>
 <div className="bottom"><span>© {new Date().getFullYear()} {name}</span><a href="#home">Back to top <ArrowUp size={16}/></a></div></footer></>
}
createRoot(document.querySelector('#root')).render(<App/>)
