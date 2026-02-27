import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const statsRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = headlineRef.current.querySelectorAll("span");

      // 🔹 Intro Animation
      gsap.from(letters, {
        y: 60,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(statsRef.current.children, {
        y: 20,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
      });

      // 🔹 Premium Scroll Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=1500",
          scrub: 1.2,
          pin: true,
        },
      });

      tl.to(visualRef.current, {
        x: 700,
        y: -150,
        scale: 1.6,
        rotation: 25,
        ease: "none",
      }, 0)

      .to(headlineRef.current, {
        opacity: 0.3,
        scale: 1.05,
        ease: "none",
      }, 0)

      .to(statsRef.current, {
        opacity: 0,
        y: -50,
        ease: "none",
      }, 0);

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="hero" ref={heroRef}>
        <h1 className="headline" ref={headlineRef}>
          {"WELCOME ITZFIZZ".split("").map((char, i) => (
            <span key={i}>{char === " " ? "\u00A0" : char}</span>
          ))}
        </h1>

        <div className="stats" ref={statsRef}>
          <p>98% Client Satisfaction</p>
          <p>120+ Projects</p>
          <p>5x Growth</p>
        </div>

        <div className="visual" ref={visualRef}></div>
      </section>

      <section className="spacer">
        <h2>Building Digital Excellence</h2>
      </section>
    </>
  );
}