export function score(ctx:AudioContext, out:GainNode){
 const start=ctx.currentTime;
 function note(t:number,hz:number,end:number,length:number,type:OscillatorType="sine",volume=.085){
   const osc=ctx.createOscillator(),gain=ctx.createGain(),at=start+t;
   osc.type=type;
   osc.frequency.setValueAtTime(hz,at);
   osc.frequency.exponentialRampToValueAtTime(end,at+length);
   gain.gain.setValueAtTime(0,at);
   gain.gain.linearRampToValueAtTime(volume,at+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,at+length);
   osc.connect(gain).connect(out);
   osc.start(at);osc.stop(at+length);
 }
 for(let i=0;i<11;i++) note(.79*(1-(1-i/11)**2),120+i*20,60,.11,"triangle");
 note(.8,800,75,.29,"sine",.22);
 [523,659,784,1047,1319,1568].forEach((f,i)=>note(.81+i*.056,f,f,.57));
 [523,659,784,1047].forEach((f,i)=>note(1.49+i*.12,f,f,.42,"triangle",.14));
 // A short, rough pitch sweep in both directions
 for(let i=0;i<4;i++) {
   note(2.3+i*.077,i%2?180:1150,i%2?1350:110,.11,"sawtooth",.055);
 }
 [470,375,290,195].forEach((f,i)=>note(2.65+i*.17,f,f*.68,i===3?.6:.22,"triangle",.19));
}
