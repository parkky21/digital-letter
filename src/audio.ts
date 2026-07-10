// Web Audio API procedural sound synthesizer for high-quality immersive effects
// This operates completely on-device, resolving CORS issues with external music hosting.

import { MUSIC_TRACKS } from "./data";
import { MusicTrackId } from "./types";

let audioCtx: AudioContext | null = null;
let activeInterval: any = null;
let activeOscillators: OscillatorNode[] = [];
let gainNode: GainNode | null = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. Procedural Paper Rustle Sound Effect (White Noise filtered to simulate paper)
export function playPaperRustle() {
  try {
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 0.4; // 0.4 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Fill buffer with random noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // Create noise source
    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;

    // Filter to sound like soft rustling paper
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, ctx.currentTime);
    filter.Q.setValueAtTime(1.5, ctx.currentTime);

    // Envelope for volume
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);

    // Connect nodes
    noiseNode.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noiseNode.start();
  } catch (err) {
    console.warn("Audio Context blocked or not supported:", err);
  }
}

// 2. Procedural Wax Seal Pop & Break (Deep low click & short crinkle)
export function playWaxSealPop() {
  try {
    const ctx = getAudioContext();
    
    // low frequency pop pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.12);
    
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15);

    // accompany with a tiny papery crinkle
    setTimeout(() => {
      playPaperRustle();
    }, 40);
  } catch (err) {
    console.warn(err);
  }
}

// 3. Magical Chime Reveal (Ascending beautiful notes)
export function playMagicalRevealChime() {
  try {
    const ctx = getAudioContext();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Ascending C major arpeggio
    
    notes.forEach((freq, idx) => {
      const delay = idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      
      gain.gain.setValueAtTime(0, ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.4);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.5);
    });
  } catch (err) {
    console.warn(err);
  }
}

// 4. Procedural Melody Generator for Background Tracks (Runs a gentle looping sequence)
export function stopAmbientTrack() {
  if (activeInterval) {
    clearInterval(activeInterval);
    activeInterval = null;
  }
  activeOscillators.forEach(osc => {
    try { osc.stop(); } catch(e){}
  });
  activeOscillators = [];
  if (gainNode) {
    try { gainNode.disconnect(); } catch(e){}
    gainNode = null;
  }
}

export function playAmbientTrack(trackId: MusicTrackId) {
  stopAmbientTrack();
  if (trackId === 'silence') return;

  const config = MUSIC_TRACKS.find(t => t.id === trackId);
  if (!config || !config.notes || config.notes.length === 0) return;

  try {
    const ctx = getAudioContext();
    gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.04, ctx.currentTime); // Soft background volume
    gainNode.connect(ctx.destination);

    const notes = config.notes;
    let step = 0;

    const playStep = () => {
      if (!gainNode) return;
      const freq = notes[step % notes.length];
      
      // Lead melody chime
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      
      // Let's vary the oscillator type to match the vibe!
      if (trackId === 'dreamy-synthwave') {
        osc.type = 'sine';
      } else if (trackId === 'acoustic-guitar') {
        osc.type = 'triangle';
      } else {
        osc.type = 'sine';
      }

      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      noteGain.gain.setValueAtTime(0, ctx.currentTime);
      noteGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
      
      osc.connect(noteGain);
      noteGain.connect(gainNode);
      
      osc.start();
      osc.stop(ctx.currentTime + 1.3);
      
      activeOscillators.push(osc);
      
      // Cleanup finished oscillators
      if (activeOscillators.length > 20) {
        const discarded = activeOscillators.shift();
        try { discarded?.stop(); } catch(e){}
      }

      // Play soft warm harmonic chord underneath every 4 steps
      if (step % 4 === 0) {
        const root = notes[0] / 2; // Bass note
        const third = notes[2 % notes.length] / 2;
        const fifth = notes[4 % notes.length] / 2;
        
        [root, third, fifth].forEach(f => {
          const chordOsc = ctx.createOscillator();
          const chordGain = ctx.createGain();
          chordOsc.type = 'sine';
          chordOsc.frequency.setValueAtTime(f, ctx.currentTime);
          
          chordGain.gain.setValueAtTime(0, ctx.currentTime);
          chordGain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1);
          chordGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
          
          chordOsc.connect(chordGain);
          chordGain.connect(gainNode!);
          
          chordOsc.start();
          chordOsc.stop(ctx.currentTime + 2.6);
          activeOscillators.push(chordOsc);
        });
      }

      step++;
    };

    // Play first step immediately
    playStep();
    activeInterval = setInterval(playStep, 600); // 100 bpm arpeggio
  } catch (err) {
    console.warn("Failed to play ambient procedural synth:", err);
  }
}
