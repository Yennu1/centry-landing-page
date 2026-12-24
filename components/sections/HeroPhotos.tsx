"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

// PLACEHOLDERS: free Unsplash photos of Nigerian churches, to be replaced with
// Centry's own photos. The people shown have no connection to Centry, so never
// place a name, quote or church next to them.
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=800&fit=crop&crop=faces,entropy&auto=format&q=75`;

const COLUMN_LEFT = [
  // unsplash.com/photos/cG9_h00XfGo
  { src: unsplash("1613567228903-77bb6341641c"), alt: "A smiling preacher holding a microphone" },
  // unsplash.com/photos/ezn6cTucwRU
  { src: unsplash("1725245943265-87f48e6c3ce3"), alt: "A woman praying during a church service" },
  // unsplash.com/photos/dB593G-rUUs
  { src: unsplash("1681936490173-92b7bf63f264"), alt: "A family with a baby in front of a stained glass window" },
];

const COLUMN_RIGHT = [
  // unsplash.com/photos/MsVfcHU9d_c
  { src: unsplash("1634334867692-bc2ad0e164f2"), alt: "People singing joyfully in church" },
  // unsplash.com/photos/K5yNGK2Jw4w
  { src: unsplash("1647957902647-0337913440fc"), alt: "A worship leader singing" },
  // unsplash.com/photos/XI9bFEqinHI
  { src: unsplash("1725245997898-a2c6c707ed23"), alt: "A woman in a yellow headwrap worshipping" },
];

type Photo = (typeof COLUMN_LEFT)[number];

const DRIFT = 26; // resting speed, px per second
const RUSH = 1500; // extra speed on load, which eases away

function Track({ photos, trackRef }: { photos: Photo[]; trackRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div className="flex-1 min-w-0">
      <div ref={trackRef} className="will-change-transform">
        {/* Rendered twice so the loop has no seam */}
        {[...photos, ...photos].map((p, i) => (
          <div key={i} className="pb-3 md:pb-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-[#E3E9FF]">
              <Image
                src={p.src}
                alt={i < photos.length ? p.alt : ""}
                fill
                unoptimized // Unsplash already resizes these
                loading="eager"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroPhotos() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Both columns share one clock: they rush in, then settle into a slow drift,
  // the left one downwards and the right one upwards.
  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    if (!left || !right) return;

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    let travelled = 0;

    const place = () => {
      const l = left.offsetHeight / 2;
      const r = right.offsetHeight / 2;
      if (l) left.style.transform = `translate3d(0, ${(travelled % l) - l}px, 0)`;
      if (r) right.style.transform = `translate3d(0, ${-((travelled + r * 0.45) % r)}px, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!pausedRef.current) {
        elapsed += dt;
        travelled += (DRIFT + RUSH * Math.exp(-elapsed * 3.2)) * dt;
        place();
      }
      raf = requestAnimationFrame(tick);
    };

    place();
    if (!reduceMotion) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  return (
    <>
      <div className="hero-photos absolute inset-0 flex gap-3 md:gap-4 overflow-hidden">
        <Track photos={COLUMN_LEFT} trackRef={leftRef} />
        <Track photos={COLUMN_RIGHT} trackRef={rightRef} />
      </div>
      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play moving photos" : "Pause moving photos"}
          className="hero-card absolute right-3 bottom-[11%] z-20 grid size-9 cursor-pointer place-items-center !rounded-full text-[#121A3E]"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      )}
    </>
  );
}
