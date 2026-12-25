"use client";

import { useEffect, useRef, useState } from "react";

export default function FauxeeyahBirthday() {
  const [opened, setOpened] = useState(false);
  const [letter, setLetter] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const timers = useRef<number[]>([]);

  function stopSong() {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    audioRef.current?.close();
    audioRef.current = null;
    setPlaying(false);
  }

  function playSong() {
    if (playing) { stopSong(); return; }
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioRef.current = ctx;
    setPlaying(true);
    const notes = [
      [523.25,0,.32],[523.25,.38,.32],[587.33,.78,.62],[523.25,1.48,.62],
      [698.46,2.18,.62],[659.25,2.88,1.05],[523.25,4.02,.32],[523.25,4.4,.32],
      [587.33,4.8,.62],[523.25,5.5,.62],[783.99,6.2,.62],[698.46,6.9,1.05],
      [523.25,8.05,.32],[523.25,8.43,.32],[1046.5,8.83,.62],[880,9.53,.62],
      [698.46,10.23,.62],[659.25,10.93,.62],[587.33,11.63,.62]
    ];
    notes.forEach(([frequency, start, duration]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const shimmer = ctx.createOscillator();
      const shimmerGain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = frequency;
      shimmer.type = "sine"; shimmer.frequency.value = frequency * 2.005;
      gain.gain.setValueAtTime(.0001, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(.13, ctx.currentTime + start + .035);
      gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + start + duration);
      shimmerGain.gain.setValueAtTime(.0001, ctx.currentTime + start);
      shimmerGain.gain.exponentialRampToValueAtTime(.018, ctx.currentTime + start + .04);
      shimmerGain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + start + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      shimmer.connect(shimmerGain); shimmerGain.connect(ctx.destination);
      osc.start(ctx.currentTime + start); shimmer.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration + .03);
      shimmer.stop(ctx.currentTime + start + duration + .03);
    });
    const finish = window.setTimeout(() => { setPlaying(false); audioRef.current?.close(); audioRef.current = null; }, 13200);
    timers.current.push(finish);
  }

  useEffect(() => () => {
    timers.current.forEach(window.clearTimeout);
    audioRef.current?.close();
  }, []);

  return (
    <div className="fauxeeyah-experience fauxeeyah-original">
      <div className="fauxeeyah-stars" aria-hidden="true">
        {Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,top:`${(i*61)%100}%`,animationDelay:`${(i%7)*.55}s`}} />)}
      </div>
      <header className="fauxeeyah-original-top">
        <span>SMALL PIKIN <b>✦</b> A LITTLE WORLD FOR YOU</span>
        <button onClick={playSong}>{playing ? "Ⅱ Pause song" : "♫ Play birthday song"}</button>
      </header>
      {!opened ? (
        <section className="fauxeeyah-original-welcome">
          <div className="fauxeeyah-orbit">✧　♡　✧</div>
          <div className="fauxeeyah-kicker">A little surprise, made with love</div>
          <h1>For you,<br/><em>Fauxeeyah</em></h1>
          <p className="fauxeeyah-intro">Some people make the world brighter just by being in it. Today, this little corner of the universe belongs to you.</p>
          <button className="fauxeeyah-open-letter" onClick={()=>setOpened(true)}>Open your birthday surprise <span>✦</span></button>
          <div className="fauxeeyah-sealed-envelope"><span>♡</span><small>SEALED WITH LOVE</small></div>
        </section>
      ) : (
        <section className="fauxeeyah-original-memory">
          <div className="fauxeeyah-memory-copy">
            <div className="fauxeeyah-kicker">A day to celebrate you</div>
            <h1>Happy Birthday,<br/><em>beautiful soul.</em></h1>
            <p>May your days be filled with peace, laughter, answered prayers and beautiful surprises. May every new chapter bring you closer to everything your heart wishes for.</p>
            <div className="fauxeeyah-memory-actions">
              <button onClick={()=>setLetter(true)}>Read your letter ♡</button>
              <button className="fauxeeyah-song-secondary" onClick={playSong}>{playing ? "Pause music" : "♫ Play your song"}</button>
            </div>
            <div className="fauxeeyah-signoff">With love, always <span>♡</span></div>
          </div>
          <figure className="fauxeeyah-portrait-frame">
            <div className="fauxeeyah-photo-glow" />
            <img src="/fauxeeyah-birthday.webp" alt="Fauxeeyah in her beautiful red floral outfit" />
            <figcaption>One of a kind · Always beautiful</figcaption>
          </figure>
          <div className="fauxeeyah-floating-hearts" aria-hidden="true">♡　✦　♡　✧　♡</div>
        </section>
      )}
      {letter && <div className="fauxeeyah-letter-backdrop" onClick={()=>setLetter(false)}>
        <section className="fauxeeyah-letter" onClick={e=>e.stopPropagation()}>
          <button className="fauxeeyah-close" onClick={()=>setLetter(false)}>×</button>
          <div>♡ A LETTER JUST FOR YOU ♡</div>
          <h2>Dear Fauxeeyah,</h2>
          <p>Happy birthday, my small pikin. I pray this new year of your life brings you endless happiness, good health, peace of mind and beautiful opportunities. May your smile never fade, may your dreams find their way to you, and may you always feel loved, cherished and appreciated. Keep shining in your own special way.</p>
          <strong>With love, always. ♡</strong>
        </section>
      </div>}
      <div className="fauxeeyah-original-foot">MADE WITH LOVE · JUST FOR YOU</div>
    </div>
  );
}
