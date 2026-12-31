export class AudioManager {
  constructor() { this.context=null; this.enabled=false; }
  start() {
    if(this.enabled) return;
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextClass) return;
    this.context=new AudioContextClass();
    this.enabled=true;
  }
  // Simple synthesized discovery chime. Replace/add licensed sound assets later.
  playDiscovery() {
    if(!this.context) return;
    const now=this.context.currentTime;
    [523.25,659.25,783.99].forEach((frequency,index)=>{
      const oscillator=this.context.createOscillator();
      const gain=this.context.createGain();
      oscillator.type="sine"; oscillator.frequency.value=frequency;
      gain.gain.setValueAtTime(.0001,now+index*.08);
      gain.gain.exponentialRampToValueAtTime(.08,now+index*.08+.02);
      gain.gain.exponentialRampToValueAtTime(.0001,now+index*.08+.35);
      oscillator.connect(gain); gain.connect(this.context.destination);
      oscillator.start(now+index*.08); oscillator.stop(now+index*.08+.4);
    });
  }
}