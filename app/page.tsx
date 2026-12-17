"use client";
import {useEffect,useRef,useState} from "react";
import {motion} from "framer-motion";
import {Gift as Icon,Volume2,VolumeX} from "lucide-react";
import confetti from "canvas-confetti";
import {Drum,Gift} from "./Gift";
import {score} from "./sound";

const colors=["#ffd166","#fff8e7","#ff8235","#ffdf32","#ff7199"];

function Sky(){
 return <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
 {Array.from({length:52},(_,i)=><i key={i} className="dust" style={{left:(i*47%101)+"%",top:(i*i*13%103)+"%",animationDelay:-i*.38+"s",width:2+i%3}}/>)}
 {[0,1].map(i=><svg key={i} viewBox="0 0 200 110" className={"cloud c"+i} fill="none" stroke="currentColor">
 {[0,9,18,27].map(n=><path key={n} transform={`translate(${-n} ${n})`} d="M-10 10Q30 -5 46 30C62 14 99 27 92 54C110 46 127 56 128 68H193Q166 76 135 77H0"/>)}
 </svg>)}
 </div>
}
export default function Page(){
 const [phase,set]=useState("idle"),[muted,mute]=useState(false);
 const audio=useRef<AudioContext|null>(null),bus=useRef<GainNode|null>(null);
 const lock=useRef(false),timers=useRef<number[]>([]);
 const idle=phase==="idle",final=phase==="final";
 function clear(){
   timers.current.forEach(window.clearTimeout); timers.current=[];
   confetti.reset();bus.current?.disconnect();bus.current=null;
 }
 useEffect(()=>()=>{clear();void audio.current?.close()},[]);
 function open(){
   if(lock.current)return;
   lock.current=true;set("shake");
   try{
     const ctx=audio.current??=new AudioContext();
     void ctx.resume().catch(()=>{});
     const gain=bus.current=ctx.createGain();gain.gain.value=muted?0:1;
     gain.connect(ctx.destination);score(ctx,gain);
   }catch{/* Visuals still run without Web Audio. */}
   const later=(ms:number,fn:()=>void)=>timers.current.push(window.setTimeout(fn,ms));
   later(800,()=>{
     set("burst");
     void confetti({colors,particleCount:104,spread:360,startVelocity:39,origin:{y:.48}});
     void confetti({colors,particleCount:19,spread:360,shapes:["star"],scalar:1.8,origin:{y:.48}});
   });
   later(1500,()=>set("win"));
   later(2300,()=>{set("scratch");confetti.reset()});
   later(2560,()=>{
     set("final");
     void confetti({particleCount:60,colors,spread:120,origin:{y:.6}});
     timers.current.push(window.setInterval(()=>void confetti({colors,particleCount:3,angle:270,spread:65,startVelocity:6,ticks:220,origin:{x:Math.random(),y:-.05}}),350))
   });
 }
 return <main data-phase={phase} className="relative isolate flex items-center justify-center overflow-hidden text-center text-white">
 <Sky/>
 <button className="sound absolute grid place-items-center rounded-full z-20" aria-label={muted?"Bật âm thanh":"Tắt âm thanh"} onClick={()=>{
   if(bus.current)bus.current.gain.value=muted?1:0;
   mute(!muted)
 }}>{muted?<VolumeX size={19}/>:<Volume2 size={19}/>}</button>
 <section className="stage relative flex flex-col items-center justify-evenly">
 <header>
 <p className="eyebrow flex items-center justify-center">SHDC 11A5 x 10A9</p>
 <h1>CHỦ ĐỀ: KẾ THỪA <br/>TRUYỀN THỐNG CHA ANH – <br/>TRÁCH NHIỆM CỦA CÔNG DÂN</h1>
 <div aria-hidden="true" className="divider flex items-center justify-center">★</div>
 </header>
 <div className="relative flex flex-col items-center justify-evenly w-full play" aria-live="polite">
 {["idle","shake","burst"].includes(phase)?<>
 <button className="present relative" disabled={!idle} onClick={open} aria-label="Mở hộp quà">
 <div className="rays"/><Drum/><div className="glow"/>
 <div className="float"><Gift/></div><div className="flash"/>
 {[[8,33,33],[79,12,28],[86,68,24],[17,78,17],[28,5,15],[94,39,17],[1,59,15],[66,91,14],[61,19,13],[24,52,21],[69,73,19],[45,30,12]].map(([x,y,s],i)=><i aria-hidden="true" key={x} className={i<3?"star":"spark"} style={{left:x+"%",top:y+"%",width:s,animationDelay:-i*.43+"s"}}/>)}
 </button>
 <div className="actions">
 <p>Bạn có một phần quà đặc biệt!</p>
 <button disabled={!idle} onClick={open} className="cta"><Icon size={24} strokeWidth={2.5}/>MỞ QUÀ NGAY</button>
 <small>Chạm vào hộp quà để khám phá</small>
 </div>
 </>:final?<div className="result">
 {[0,1,2,3].map(i=><span aria-hidden="true" key={i} className={"mini m"+i}>😂</span>)}
 <motion.div initial={{scale:.2,rotate:-10}} animate={{scale:1,rotate:0}} transition={{type:"spring",stiffness:240,damping:11}}>
 <p>Chúc mừng bạn</p><h2>ĐÃ BỊ LỪA!</h2>
 <div className="laugh">😂</div></motion.div>
 <button className="cta" onClick={()=>{clear();lock.current=false;set("idle")}}>Thử lại vận may 🤡</button>
 </div>:<h2 className="win">CHÚC MỪNG BẠN!</h2>}
 </div>
 </section></main>
}
