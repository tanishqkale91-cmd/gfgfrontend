"use client";
import { useState } from "react";
export default function Hero() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  return <section id="home" className="hero" onMouseMove={(e) => setCursor({ x: (e.clientX / window.innerWidth - 0.5) * 18, y: (e.clientY / window.innerHeight - 0.5) * 18 })}>
    <div className="hero-photo" style={{ transform: `scale(1.06) translate(${cursor.x * -0.3}px, ${cursor.y * -0.3}px)` }} />
    <div className="hero-content"><h1 style={{ transform: `perspective(1100px) rotateX(${cursor.y * -0.035}deg) rotateY(${cursor.x * 0.07}deg)`, color: "var(--paper)" }}>WE DON'T<br />JUST <i>CODE.</i><br /><b>WE BUILD.</b></h1></div>
  </section>;
}
