"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import profilePhoto from "@/img/foto-martin.jpg";

function ProfilePhoto({ placement }: { placement: "mobile" | "desktop" }) {
  return (
    <div className={`avatar-wrap avatar-${placement}`}>
      <div className="avatar">
        <Image
          src={profilePhoto}
          alt="Foto de perfil de Martín Pérez Tovar"
          className="avatar-photo"
          fill
          sizes={placement === "mobile" ? "140px" : "200px"}
          priority
        />
      </div>
      <div className="avatar-ring" />
    </div>
  );
}

export default function Hero() {
  const targetRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = targetRef.current;
    const cursor = cursorRef.current;
    const text = "Full Stack Developer";
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!target || !cursor) return;
    const typeTarget = target;
    const typeCursor = cursor;

    function type() {
      if (index <= text.length) {
        typeTarget.textContent = text.slice(0, index);
        index += 1;
        timeoutId = setTimeout(
          type,
          index === 1 ? 600 : 65 + Math.random() * 30,
        );
      } else {
        timeoutId = setTimeout(() => {
          typeCursor.style.opacity = "0";
        }, 1800);
      }
    }

    timeoutId = setTimeout(type, 800);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="wrapper">
      <section className="hero" id="home">
        <div>
          <div className="hero-eyebrow">
            <span ref={targetRef} />
            <span ref={cursorRef} className="typewriter-cursor" />
          </div>

          <ProfilePhoto placement="mobile" />

          <h1 className="hero-name">
            Martín
            <br />
            <span className="accent">Pérez</span>
            <br />
            Tovar
          </h1>
          <p className="hero-title">I build products that solve real problems.</p>
          <p className="hero-desc">
            From <strong>SaaS platforms</strong> to{" "}
            <strong>e-commerce solutions</strong> — I design, develop and ship
            full-stack applications for clients who need things done right.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">
              View my work →
            </a>
            <a href="#contact" className="btn-ghost">
              Get in touch
            </a>
          </div>
        </div>

        <ProfilePhoto placement="desktop" />
      </section>
    </div>
  );
}
