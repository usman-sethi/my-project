import { useState, useEffect } from 'react';
import { Lock, AlertTriangle } from 'lucide-react';

class PrankAudio {
  ctx: AudioContext | null = null;
  activeNodes: any[] = [];

  init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  stopAll() {
    this.activeNodes.forEach(node => {
      try { node.stop?.(); } catch(e){}
      try { node.disconnect?.(); } catch(e){}
    });
    this.activeNodes = [];
  }

  playPanic() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    for(let i=0; i<30; i++) {
        osc.frequency.setValueAtTime(150 + Math.random() * 2000, this.ctx.currentTime + i * 0.08);
    }
    gain.gain.value = 0.1;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.activeNodes.push(osc, gain);
  }

  playFlicker() {
    this.stopAll();
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.value = 0.15;
    
    const lfo = this.ctx.createOscillator();
    lfo.type = 'square';
    lfo.frequency.value = 25;
    const stutterGain = this.ctx.createGain();
    stutterGain.gain.value = 0;
    
    const whine = this.ctx.createOscillator();
    whine.type = 'sawtooth';
    whine.frequency.value = 3500;
    const whineGain = this.ctx.createGain();
    whineGain.gain.value = 0.05;

    lfo.connect(stutterGain.gain);
    
    noise.connect(noiseGain);
    noiseGain.connect(stutterGain);
    
    whine.connect(whineGain);
    whineGain.connect(stutterGain);

    stutterGain.connect(this.ctx.destination);
    
    noise.start();
    lfo.start();
    whine.start();
    this.activeNodes.push(noise, lfo, whine, noiseGain, stutterGain, whineGain);
  }

  playThud() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, this.ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  }

  playHum() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 55;
    gain.gain.value = 0.1;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.activeNodes.push(osc, gain);
  }

  playPanic2() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    for (let i = 0; i < 40; i++) {
      const time = this.ctx.currentTime + (Math.random() * 2.5);
      osc.frequency.setValueAtTime(800 + Math.random() * 2000, time);
      gain.gain.setValueAtTime(0.2, time);
      gain.gain.setValueAtTime(0, time + 0.02);
    }
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 3);
    this.activeNodes.push(osc, gain);
  }

  playPanic3() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    for (let i = 0; i < 15; i++) {
      osc.frequency.setValueAtTime(400, this.ctx.currentTime + i * 0.2);
      osc.frequency.setValueAtTime(800, this.ctx.currentTime + i * 0.2 + 0.1);
    }
    gain.gain.value = 0.1;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.activeNodes.push(osc, gain);
  }

  playFlicker2() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(2000, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 2.5);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    const lfo = this.ctx.createOscillator();
    lfo.type = 'square';
    lfo.frequency.value = 50; 
    const lfoGain = this.ctx.createGain();
    lfo.connect(lfoGain.gain);
    osc.connect(lfoGain);
    lfoGain.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    lfo.start();
    this.activeNodes.push(osc, gain, lfo, lfoGain);
  }

  playFlicker3() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    for (let i = 0; i < 50; i++) {
      const t = this.ctx.currentTime + (i * 0.05);
      osc.frequency.setValueAtTime(i % 2 === 0 ? 600 : 1200, t);
    }
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.activeNodes.push(osc, gain);
  }

  playBSOD() {
    this.stopAll();
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc1.frequency.value = 110;
    osc2.frequency.value = 114;
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 1.5);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);
    osc1.start();
    osc2.start();
    osc1.stop(this.ctx.currentTime + 1.5);
    osc2.stop(this.ctx.currentTime + 1.5);
  }

  playOminous() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 50;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.5;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 300;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    gain.gain.value = 0.3;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    lfo.start();
    this.activeNodes.push(osc, lfo, filter, gain);
  }

  playBeep() {
    this.stopAll();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.setValueAtTime(0, this.ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.2);
  }
}

const audioSys = new PrankAudio();

export default function App() {
  const [prankState, setPrankState] = useState<'idle' | 'panic' | 'flickering_panic' | 'black' | 'update' | 'bsod' | 'ransomware' | 'bios'>('idle');
  const [updateProgress, setUpdateProgress] = useState(0);
  const [panicVariety, setPanicVariety] = useState(0);
  const [timeLeft, setTimeLeft] = useState(172800);
  const [keyboardFrozen, setKeyboardFrozen] = useState(false);

  const triggerPrank = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        // Utilize the Experimental Keyboard Lock API if available (works in Chrome/Edge in fullscreen)
        // This will aggressively intercept the ESC key and system shortcuts
        if ('keyboard' in navigator && (navigator as any).keyboard.lock) {
          try { await (navigator as any).keyboard.lock(); } catch (e) {}
        }
      }
    } catch (err) { }
    
    audioSys.init();
    
    setKeyboardFrozen(true);
    setTimeout(() => {
        setKeyboardFrozen(false);
        if ('keyboard' in navigator && (navigator as any).keyboard.unlock) {
          (navigator as any).keyboard.unlock();
        }
    }, 5000);
    
    const prankType = Math.floor(Math.random() * 3); // 3 primary prank branches
    
    if (prankType === 0) {
        const variety = Math.floor(Math.random() * 3);
        setPanicVariety(variety);
        
        setPrankState('panic');
        if (variety === 0) audioSys.playPanic();
        else if (variety === 1) audioSys.playPanic2();
        else audioSys.playPanic3();
        
        setTimeout(() => {
          setPrankState('flickering_panic');
          if (variety === 0) audioSys.playFlicker();
          else if (variety === 1) audioSys.playFlicker2();
          else audioSys.playFlicker3();
          setTimeout(() => {
            setPrankState('black');
            audioSys.playThud();
            setTimeout(() => {
              setPrankState('update');
              audioSys.playHum();
            }, 2500);
          }, 2500);
        }, 2500);
    } else if (prankType === 1) {
        setPrankState('bsod');
        audioSys.playBSOD();
        setTimeout(() => {
            setPrankState('black');
            audioSys.stopAll();
            setTimeout(() => {
                audioSys.playBeep();
                setPrankState('bios');
                setTimeout(() => {
                    setPrankState('bsod');
                    audioSys.playBSOD();
                }, 3500);
            }, 1500);
        }, 5000);
    } else {
        setPrankState('ransomware');
        audioSys.playOminous();
    }
  };

  useEffect(() => {
    if (prankState === 'update') {
      const interval = setInterval(() => {
        setUpdateProgress((prev) => {
          if (prev >= 99) return 99;
          return prev + Math.floor(Math.random() * 5) + 1;
        });
      }, 3500);
      return () => clearInterval(interval);
    } else if (prankState === 'ransomware') {
      const interval = setInterval(() => {
          setTimeLeft((prev) => prev > 0 ? prev - 1 : 0);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [prankState]);

  useEffect(() => {
    if (!keyboardFrozen) return;

    const blockEvent = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    const events = [
      'keydown', 'keyup', 'keypress', 
      'contextmenu', 'wheel',
      'mousedown', 'mouseup', 'click', 'dblclick',
      'pointerdown', 'pointerup',
      'touchstart', 'touchend'
    ];
    events.forEach(event => {
      window.addEventListener(event, blockEvent, { capture: true, passive: false });
    });

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, blockEvent, { capture: true });
      });
    };
  }, [keyboardFrozen]);

  if (prankState !== 'idle') {
    return (
      <div className="w-screen h-screen bg-black text-white font-mono overflow-hidden cursor-none select-none flex flex-col justify-center items-center relative">
        <style>{`
          @keyframes glitch-flicker {
            0% { opacity: 1; transform: translateX(0); }
            10% { opacity: 0; transform: translateX(-2px); }
            15% { opacity: 1; transform: translateX(2px); }
            30% { opacity: 0; transform: translateX(0); }
            45% { opacity: 1; transform: translateX(-1px); }
            60% { opacity: 0.1; transform: translateX(1px); }
            75% { opacity: 0.8; transform: translateX(0); }
            90% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-flicker {
            animation: glitch-flicker 0.15s infinite;
          }
          .noise-overlay {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
            opacity: 0.2;
            mix-blend-mode: screen;
            pointer-events: none;
          }
        `}</style>

        {(prankState === 'panic' || prankState === 'flickering_panic') && (
          <>
            <div className="absolute inset-0 noise-overlay z-10 w-full h-full"></div>
            {panicVariety === 2 && <div className="absolute inset-0 bg-red-900/20 mix-blend-screen animate-pulse pointer-events-none z-0"></div>}
            
            <div className={`w-full h-full p-6 flex flex-col items-start justify-start text-sm md:text-base leading-snug z-0 ${prankState === 'flickering_panic' ? 'animate-flicker' : ''} ${panicVariety === 0 ? 'text-[#00ff00]' : panicVariety === 1 ? 'text-[#44aaff]' : 'text-[#ff3333]'}`}>
              {panicVariety === 0 && (
                <>
                  <p>[    0.000000] Linux version 8.2.1-nexus-core (root@nexus) (gcc version 12.2.0 (Ubuntu 12.2.0-14ubuntu1)) #1 SMP PREEMPT_DYNAMIC</p>
                  <p>[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-8.2.1-nexus root=UUID=7b8b... ro quiet splash vt.handoff=7</p>
                  <p className="mt-4">[    2.152312] Kernel panic - not syncing: Fatal exception in interrupt</p>
                  <p>[    2.152344] Kernel Offset: 0x3f000000 from 0xffffffff81000000</p>
                  <p>[    2.152401] Hardware name: Nexus/Core, BIOS v8.2.1</p>
                  <p className="mt-4">[    2.154011] Task cleanup: 1402 critical artifacts causing memory overflow in sector 7.</p>
                  <p>[    2.154109] Dumping physical memory to disk... 100%</p>
                  <p>[    2.154210] Hardware registry dump completely corrupted.</p>
                  <p className="text-red-500 animate-pulse mt-4">[    2.154332] Rebooting system in 3 seconds...</p>
                </>
              )}
              {panicVariety === 1 && (
                <>
                  <p>[    3.141592] EXT4-fs (nvme0n1p3): mounted filesystem with ordered data mode.</p>
                  <p>[    3.142000] BUG: unable to handle kernel paging request at 0000000000001337</p>
                  <p>[    3.142010] IP: [&lt;ffffffff81000000&gt;] system_call_fastpath+0x16/0x1b</p>
                  <p>[    3.142030] Oops: 0000 [#1] SMP </p>
                  <p>[    3.142040] CPU: 4 PID: 1 Comm: init Not tainted 8.2.1-nexus-core</p>
                  <p>[    3.142080] Kernel panic - not syncing: Fatal exception</p>
                  <p className="mt-4">Dumping raw memory addresses...</p>
                  <p className="text-xs md:text-sm mt-4 break-all font-mono opacity-80 leading-relaxed">
                    0xFFFFFF81000: 01 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00<br/>
                    0xFFFFFF81010: F0 0F C7 C8 89 D0 83 E0 02 85 C0 74 13 0F AE E8<br/>
                    0xFFFFFF81020: 48 8B 05 11 11 11 11 48 85 C0 74 05 FF E0 0F 1F<br/>
                    0xFFFFFF81030: 00 48 89 E5 5D C3 66 0F 1F 84 00 00 00 00 00 55<br/>
                    0xFFFFFF81040: 48 89 E5 41 57 41 56 41 55 41 54 53 48 83 EC 18<br/>
                    0xFFFFFF81050: 89 7D E4 48 89 75 D8 48 89 55 D0 4C 89 45 C8 4C<br/>
                    0xFFFFFF81060: 89 4D C0 48 8B 45 D8 48 8B 40 48 02 44 8A C4 A2
                  </p>
                </>
              )}
              {panicVariety === 2 && (
                <>
                  <p>[  CRITICAL  ] ACPI: Thermal Zone [THRM] (85 C)</p>
                  <p>[  CRITICAL  ] ACPI: Thermal Zone [THRM] (95 C)</p>
                  <p>[  CRITICAL  ] ACPI: Thermal Zone [THRM] (105 C)</p>
                  <p>[    4.000000] thermal_sys: Critical temperature reached (115 C), shutting down</p>
                  <p className="mt-4 text-xl md:text-2xl font-bold animate-pulse text-[#ffffff] bg-red-600 p-2">[    4.050000] Kernel panic: THERMAL OVERRIDE - HARDWARE DAMAGE IMMINENT</p>
                  <p className="mt-4">[    4.060000] Disabling IRQs...</p>
                  <p>[    4.070000] Halting CPU 0...</p>
                  <p>[    4.080000] Halting CPU 1...</p>
                  <p>[    4.090000] Halting CPU 2...</p>
                  <p>[    4.100000] Halting CPU 3...</p>
                  <p className="mt-8 text-2xl md:text-4xl font-black text-white animate-bounce" style={{ textShadow: '0 0 15px red' }}>SYSTEM MELTDOWN IN PROGRESS</p>
                </>
              )}
            </div>
          </>
        )}
        {prankState === 'black' && (
          <div className="w-full h-full bg-black"></div>
        )}
        {prankState === 'update' && (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-8 font-sans cursor-none text-gray-200">
            {/* Spinning loader */}
            <div className="w-16 h-16 border-4 border-[#0078d7]/20 border-t-[#0078d7] rounded-full animate-spin"></div>
            <div className="text-center text-xl md:text-2xl font-light tracking-wide space-y-2">
              <p>Working on updates</p>
              <p>{updateProgress}% complete</p>
              <p className="text-gray-400 text-lg mt-4">Don't turn off your PC. This will take a while.</p>
            </div>
          </div>
        )}
        
        {prankState === 'bsod' && (
          <div className="w-full h-full bg-[#0000aa] text-white p-8 md:p-16 flex flex-col items-start justify-start font-mono cursor-none">
            <div className="bg-white text-[#0000aa] px-2 py-1 mb-6 font-bold tracking-widest inline-block">Windows</div>
            <p className="mb-4">A problem has been detected and Windows has been shut down to prevent damage</p>
            <p className="mb-4">to your computer.</p>
            <p className="mb-6">PAGE_FAULT_IN_NONPAGED_AREA</p>
            <p className="mb-4">If this is the first time you've seen this stop error screen,</p>
            <p className="mb-4">restart your computer. If this screen appears again, follow</p>
            <p className="mb-4">these steps:</p>
            <p className="mb-4">Check to make sure any new hardware or software is properly installed.</p>
            <p className="mb-4">If this is a new installation, ask your hardware or software manufacturer</p>
            <p className="mb-6">for any Windows updates you might need.</p>
            <p className="mb-4">If problems continue, disable or remove any newly installed hardware</p>
            <p className="mb-4">or software. Disable BIOS memory options such as caching or shadowing.</p>
            <p className="mb-4">If you need to use Safe Mode to remove or disable components, restart</p>
            <p className="mb-6">your computer, press F8 to select Advanced Startup Options, and then</p>
            <p className="mb-6">select Safe Mode.</p>
            <p className="mb-4">Technical information:</p>
            <p>*** STOP: 0x00000050 (0xFD3094C2, 0x00000001, 0xFBFE7617, 0x00000000)</p>
          </div>
        )}

        {prankState === 'bios' && (
          <div className="w-full h-full bg-black text-[#aaaaaa] p-6 text-sm md:text-base font-mono cursor-none">
            <div className="flex justify-between items-start mb-8">
               <div>
                  <p className="text-xl md:text-2xl font-bold mb-4">AMIBIOS (C) 2006 American Megatrends, Inc.</p>
                  <p>ASUS P5K DELUXE ACPI BIOS Revision 0812</p>
                  <p>CPU : Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz</p>
                  <p>Speed : 2.40 GHz</p>
               </div>
               <div className="w-24 h-24 border border-gray-600 flex items-center justify-center text-xs text-center p-2">
                 <span className="opacity-50">Energy<br/>Star<br/>EPA</span>
               </div>
            </div>
            <div className="space-y-2">
              <p>Press DEL to run Setup</p>
              <p>Press F8 for BBS POPUP</p>
              <p>DDR2-800 in Dual-Channel Mode</p>
              <p>Initializing USB Controllers .. Done.</p>
              <p>8192MB OK</p>
              <p className="mt-8 animate-pulse text-white">Auto-Detecting Pri Master..IDE Hard Disk</p>
            </div>
          </div>
        )}

        {prankState === 'ransomware' && (
          <div className="w-full h-full bg-[#5a0000] text-white p-4 md:p-8 flex flex-col items-center justify-center font-sans tracking-wide relative">
            <div className="absolute inset-0 bg-black/40 mix-blend-overlay"></div>
            <div className="relative z-10 w-full max-w-4xl bg-[#800000] border-4 border-red-500 shadow-[0_0_50px_rgba(255,0,0,0.5)] p-8">
               <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                 <div className="text-center">
                   <Lock className="w-32 h-32 mx-auto text-yellow-400 mb-4 animate-pulse" />
                   <div className="bg-black/50 p-4 border border-red-500">
                     <p className="text-red-400 uppercase text-xs font-bold mb-2">Time Remaining</p>
                     <p className="text-4xl font-mono text-white">
                        {Math.floor(timeLeft / 3600).toString().padStart(2, '0')}:
                        {Math.floor((timeLeft % 3600) / 60).toString().padStart(2, '0')}:
                        {(timeLeft % 60).toString().padStart(2, '0')}
                     </p>
                   </div>
                 </div>
                 <div className="flex-1 text-center md:text-left">
                   <h1 className="text-3xl md:text-5xl font-black text-white mb-4 items-center gap-4 flex justify-center md:justify-start">
                     <AlertTriangle className="text-yellow-400" size={48} />
                     YOUR FILES ARE ENCRYPTED!
                   </h1>
                   <p className="text-slate-200 mb-4 leading-relaxed">
                     Many of your documents, photos, databases and other important files have been encrypted with the strongest military-grade encryption algorithm.
                   </p>
                   <p className="text-slate-200 leading-relaxed font-bold">
                     The private decryption key is stored on a secret Internet server and nobody can decrypt your files until you pay and obtain the private key.
                   </p>
                 </div>
               </div>
               
               <div className="bg-black/60 p-6 border-l-4 border-yellow-400">
                  <p className="text-lg mb-4">To decrypt your files, you must send <strong>0.85 BTC</strong> to the following Bitcoin address:</p>
                  <div className="bg-white text-black font-mono p-4 text-xl md:text-2xl text-center font-bold tracking-widest break-all select-all">
                     bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                  </div>
               </div>
               
               <p className="mt-6 text-center text-red-300 font-bold animate-pulse">If payment is not received within the time limit, all files will be permanently deleted.</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-[#020617] text-cyan-50 overflow-hidden font-sans relative flex flex-col select-none">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      {/* Top Navigation Bar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-6 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <div className="w-4 h-4 bg-black -rotate-45"></div>
          </div>
          <span className="font-bold tracking-[0.2em] text-sm uppercase text-cyan-400">Nexus Core</span>
        </div>
        <div className="flex items-center space-x-8 text-[10px] tracking-[0.15em] font-medium text-cyan-200/60 uppercase">
          <span className="text-cyan-400 hidden sm:inline">System Diagnostics</span>
          <span className="hidden md:inline">Thermal Registry</span>
          <span className="hidden md:inline">Kernel Logs</span>
          <div className="px-3 py-1 border border-cyan-500/30 rounded-full bg-cyan-500/5">v8.2.1 Stable</div>
        </div>
      </nav>

      {/* Main Interface */}
      <main className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-10 overflow-hidden">
        {/* Left Panel: Stats - hidden on small screens intentionally to focus on center */}
        <div className="hidden lg:flex col-span-12 lg:col-span-3 flex-col space-y-4">
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
            <h3 className="text-[10px] uppercase text-cyan-500/80 mb-3 tracking-widest">Hardware Load</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[11px] mb-1 font-mono"><span>CPU</span><span>84%</span></div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="w-[84%] h-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1 font-mono"><span>MEM</span><span>12.4 GB</span></div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="w-[62%] h-full bg-blue-500"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1 font-mono"><span>TEMP</span><span>72°C</span></div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="w-[72%] h-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div></div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm relative overflow-hidden">
            <h3 className="text-[10px] uppercase text-cyan-500/80 mb-3 tracking-widest">Kernel Stream</h3>
            <div className="font-mono text-[9px] text-cyan-200/40 space-y-1">
              <p>&gt; mounting /dev/nvme0n1p3...</p>
              <p>&gt; checking sector integrity... [OK]</p>
              <p>&gt; flushing cache buffers...</p>
              <p>&gt; optimizing scheduler...</p>
              <p className="text-cyan-400">&gt; ready for deployment.</p>
            </div>
          </div>
        </div>

        {/* Center Panel: The Trigger */}
        <div className="col-span-12 lg:col-span-6 flex flex-col items-center justify-center space-y-8">
          <div className="relative flex items-center justify-center mt-10 lg:mt-0">
            {/* Decorative Rings */}
            <div className="absolute w-[420px] h-[420px] border border-cyan-500/10 rounded-full animate-pulse pointer-events-none hidden md:block"></div>
            <div className="absolute w-[340px] h-[340px] border border-cyan-500/20 rounded-full pointer-events-none hidden md:block"></div>
            <div className="absolute w-[340px] h-[340px] border-t-2 border-cyan-500/40 rounded-full pointer-events-none hidden md:block"></div>
            
            {/* The Prank Button Container */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <button 
                onClick={triggerPrank}
                className="relative cursor-pointer w-64 h-64 bg-black border-2 border-cyan-500/50 rounded-full flex flex-col items-center justify-center space-y-2 shadow-2xl transition-all active:scale-95 active:shadow-[0_0_50px_rgba(6,182,212,0.6)]"
              >
                <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin [animation-duration:3s]"></div>
                <span className="text-sm font-bold tracking-[0.3em] uppercase mt-4">Initialize</span>
                <span className="text-[10px] text-cyan-400/70 tracking-widest uppercase">Deep Cleanup</span>
              </button>
            </div>
          </div>

          <div className="text-center space-y-2 relative z-20">
            <h2 className="text-xl md:text-2xl font-light tracking-[0.4em] uppercase text-white">System Optimization</h2>
            <p className="text-xs md:text-sm text-cyan-200/50 max-w-sm mx-auto font-light leading-relaxed">
              Execute a low-level hardware purge to refresh system registers and clear kernel artifacts.
            </p>
          </div>
        </div>

        {/* Right Panel: Data Viz - hidden on small screens */}
        <div className="hidden lg:flex col-span-12 lg:col-span-3 flex-col space-y-4">
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
            <h3 className="text-[10px] uppercase text-cyan-500/80 mb-4 tracking-widest">Registry Health</h3>
            <div className="grid grid-cols-4 gap-2">
              <div className="h-8 bg-cyan-500/40 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/10 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/60 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/20 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/10 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/40 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/80 border border-cyan-500/30"></div>
              <div className="h-8 bg-cyan-500/10 border border-cyan-500/30"></div>
            </div>
          </div>

          <div className="flex-1 p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-xl backdrop-blur-sm flex flex-col justify-between">
            <div>
              <div className="text-4xl font-light tracking-tighter text-cyan-400">1,402</div>
              <div className="text-[10px] uppercase text-cyan-200/40 tracking-widest">Artifacts Found</div>
            </div>
            <div className="space-y-4 mt-8 lg:mt-0">
              <div className="p-3 border border-red-500/30 bg-red-500/5 rounded text-[10px] uppercase tracking-wider text-red-400 flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_5px_#f00] animate-pulse"></div>
                <span>Critical Overload Risk</span>
              </div>
              <p className="text-[11px] text-cyan-200/60 leading-relaxed italic">
                Immediate cleanup recommended to prevent recursive kernel panic.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="relative z-10 px-10 py-4 border-t border-white/10 bg-black/40 flex justify-between items-center text-[9px] tracking-widest text-cyan-500/50 uppercase">
        <div className="flex space-x-6">
          <span className="hidden md:inline">Connection: Encrypted [AES-256]</span>
          <span>Node: US-WEST-2</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>Session: 4m 12s</span>
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
        </div>
      </footer>
    </div>
  );
}
