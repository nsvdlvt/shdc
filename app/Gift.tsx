const palettes = {
  red:["#ffae57","#ff4230","#ed1118","#ba0010","#740015"],
  side:["#a00012","#690017","#95000d","#df1615"],
  gold:["#ae4500","#ffad0c","#fff59b","#ffd337","#fa8d00","#a53700"],
  silk:["#fffbb7","#ffcf32","#e66600","#ffbf0b","#fff296","#ffb500"],
  inner:["#812000","#e66500","#ffbf11","#fff182"],
  top:["#fff076","#ff6b21","#fa1912","#a40010"],
};
export function Gift(){
 return <svg viewBox="0 0 340 340" aria-hidden="true" className="box">
 <defs>
 {Object.entries(palettes).map(([id,colors])=><linearGradient key={id} id={id} x2={id==="silk"||id==="top"?"15%":"100%"} y2={id==="side"||id==="gold"?0:"95%"}>
 {colors.map((color,i)=><stop key={color+i} offset={i/(colors.length-1)} stopColor={color}/>)}
 </linearGradient>)}
 <g id="loop" stroke="#ffe177" strokeWidth="1">
 <path fill="url(#silk)" d="M172 117C150 50 99 12 74 44Q62 59 55 81Q50 116 172 117Z"/>
 <path fill="url(#inner)" d="M162 113C122 70 71 54 61 78Q53 106 162 113Z"/>
 <path fill="url(#gold)" d="M159 112Q105 76 78 99Q104 112 159 112Z"/>
 <path fill="none" d="M57 78Q83 25 166 113M74 46Q109 14 155 89"/>
 </g>
 </defs>
 <g className="base">
 <path fill="url(#side)" d="M47 144L292 130V268Q292 272 287 274L211 311Z"/>
 <path fill="url(#red)" d="M47 144L212 163V306Q212 312 205 311L54 287Q47 286 47 279Z"/>
 <path fill="url(#gold)" d="M104 151L150 157V302L104 295ZM240 155L263 148V286L240 297Z"/>
 <path fill="none" stroke="#ffda64" strokeWidth="1.4" d="M49 271Q48 284 58 285L207 309Q211 309 211 303V180M106 179V295M148 180V301"/>
 <path fill="#600014" opacity=".52" d="M47 149L292 132V164L213 201L47 181Z"/>
 <path fill="url(#top)" stroke="#ffd85c" strokeWidth="3" d="M47 144L135 116L292 130L212 165Z"/>
 </g>
 <g className="lid">
 <path fill="url(#top)" stroke="#ffb65b" d="M36 128L132 97L301 112L215 150Z"/>
 <path fill="url(#red)" d="M36 128L216 149V193L40 171Q36 170 36 166Z"/>
 <path fill="url(#side)" d="M215 149L301 112V150Q301 154 297 156L215 193Z"/>
 <path fill="url(#gold)" d="M96 135L148 141V184L96 178ZM245 136L272 124V168L245 180Z"/>
 <path fill="url(#silk)" d="M96 135L193 102L233 106L148 141ZM245 136L94 109L119 101L272 124Z"/>
 <path fill="none" stroke="#ffdb72" strokeWidth="1.6" d="M37 129L215 150L300 113M215 150V191"/>
 <g className="bow">
 <path fill="url(#silk)" stroke="#ffe769" d="M166 103C130 111 75 96 58 151L82 144L91 165Q102 125 168 117ZM172 108C229 89 259 119 285 148L260 146L253 169Q231 122 173 118Z"/>
 <use href="#loop"/>
 <use href="#loop" transform="translate(340 -8) scale(-1 1.06)"/>
 <path fill="url(#gold)" stroke="#ffefa3" d="M147 93Q163 84 186 91Q196 106 187 123Q167 130 147 121Q141 106 147 93Z"/>
 </g></g>
 </svg>
}
export function Drum(){
 return <svg className="drum" viewBox="-200 -200 400 400" aria-hidden="true" fill="none" stroke="currentColor">
 <defs><g id="sector">
 <path d="M-12 -178L0 -193L12 -178ZM-10 -154L0 -166L10 -154Z"/>
 <circle cy="-172" r="2.3"/>
 </g></defs>
 {[150,153,168,176,195,198].map(r=><circle key={r} r={r}/>)}
 {Array.from({length:48},(_,i)=><use key={i} href="#sector" transform={`rotate(${i*7.5})`}/>)}
 </svg>
}
