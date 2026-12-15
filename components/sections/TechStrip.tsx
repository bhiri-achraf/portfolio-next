"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { stack } from "@/data/stack";

const SPEED = 40; // px per second at full speed
const HOVER_SPEED = 8; // px per second while hovered
const EASING = 4; // how fast speed changes (higher = snappier)

export default function TechStrip() {
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const wrapper = track?.parentElement;
    if (!track || !wrapper) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let offset = 0;
    let speed = SPEED;
    let last = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      // Ease the speed toward its target so slowing down/speeding up is smooth
      const target = wrapper.matches(":hover") ? HOVER_SPEED : SPEED;
      speed += (target - speed) * Math.min(1, dt * EASING);

      // The list is rendered twice: once we've moved by one copy, jump back seamlessly
      const half = track.scrollWidth / 2;
      offset = (offset + speed * dt) % half;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="skills" className="flex flex-col items-center gap-6 py-6">
      <p className="text-sm text-zinc-500">Tech I work with:</p>

      <div
        className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <ul ref={trackRef} className="flex w-max will-change-transform">
          {[...stack, ...stack].map(({ name, icon: Icon, color }, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= stack.length}
              // Brand color goes through a CSS variable: Tailwind can't build class names at runtime
              style={{ "--brand": color } as CSSProperties}
              className="group flex w-32 shrink-0 cursor-default flex-col items-center gap-2"
            >
              <Icon className="size-9 text-zinc-400 transition-all duration-300 group-hover:scale-110 group-hover:text-(--brand)" />
              <span className="text-xs text-zinc-500 transition-colors group-hover:text-zinc-800">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
