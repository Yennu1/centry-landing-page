import Link from "next/link";
import { ArrowRight, HandCoins, UserPlus } from "lucide-react";
import HeroPhotos from "./HeroPhotos";

// Relative bar heights for the attendance card. Illustrative, not real data.
const ATTENDANCE = [46, 54, 50, 63, 70, 84];

export default function Hero({ photosBehindMenu = false }: { photosBehindMenu?: boolean }) {
  // Entrances are CSS, so the hero is visible before any JavaScript loads
  return (
    <section className="hero relative overflow-hidden rounded-b-[2rem] md:rounded-b-[2.75rem]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pt-32 pb-10 md:px-8 lg:h-[min(100svh,880px)] lg:min-h-[640px] lg:grid-cols-[1.02fr_1fr] lg:gap-20 lg:py-0">
        {/* Copy */}
        <div className="relative z-10 lg:pt-14">
          <h1
            className="hero-rise text-[clamp(3.1rem,7.2vw,5.9rem)] leading-[0.98] tracking-[-0.02em] text-balance"
            style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, animationDelay: "0.1s" }}
          >
            Shepherd your church with <span className="hero-mark">clarity</span>
          </h1>

          <p
            className="hero-rise mt-7 max-w-[29rem] text-[1.06rem] leading-[1.7] text-[#4A5273] md:text-[1.15rem]"
            style={{ animationDelay: "0.25s" }}
          >
            See your members, finances and growth in one trusted place, so you
            can spend less time on records and more time with your people.
          </p>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.4s" }}>
            <Link
              href="https://app.centrycms.com"
              className="group inline-flex items-center gap-3 rounded-full bg-[#4563EA] py-2 pr-2 pl-6 text-[0.98rem] font-semibold text-white transition-colors duration-200 hover:bg-[#3450CF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4563EA]"
            >
              Get Started
              <span className="grid size-9 place-items-center rounded-full bg-white text-[#3450CF] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" strokeWidth={2.2} />
              </span>
            </Link>
            <Link
              href="#features"
              className="inline-flex h-[3.25rem] items-center rounded-full border border-[#121A3E]/15 bg-white/60 px-6 text-[0.98rem] font-semibold text-[#121A3E] transition-colors duration-200 hover:border-[#121A3E]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4563EA]"
            >
              See the features
            </Link>
          </div>
        </div>

        {/* Moving photos with Centry cards in front */}
        <div className="relative h-[500px] lg:h-full">
          <div className="absolute inset-0 lg:top-[72px]">
            {/* A frosted menu needs something moving behind it, so the photos run to the top */}
            <div className={`absolute inset-0 ${photosBehindMenu ? "hero-photos-tall lg:-top-[72px]" : ""}`}>
              <HeroPhotos />
            </div>
            <p className="absolute right-0 -bottom-7 z-10 text-[0.68rem] text-[#5A6180] lg:right-auto lg:bottom-6 lg:-left-36">
              Cards show sample data
            </p>

            <div className="hero-rise absolute top-[17%] left-2 z-10 lg:-left-14" style={{ animationDelay: "1.3s" }}>
              <div className="hero-float hero-card flex items-center gap-3 py-3 pr-5 pl-3" style={{ animationDuration: "6s" }}>
                <span className="grid size-10 place-items-center rounded-xl bg-[#E3E9FF] text-[#3F59D6]">
                  <UserPlus className="size-[1.15rem]" />
                </span>
                <span>
                  <span className="block text-[0.88rem] font-bold">New member added</span>
                  <span className="block text-[0.76rem] text-[#5A6180]">Member ID GH-00058</span>
                </span>
              </div>
            </div>

            <div className="hero-rise absolute top-[43%] right-2 z-10 hidden sm:block lg:-right-6" style={{ animationDelay: "1.5s" }}>
              <div className="hero-float hero-card flex items-center gap-3 py-3 pr-5 pl-3" style={{ animationDuration: "7s" }}>
                <span className="grid size-10 place-items-center rounded-xl bg-[#FDEFD9] text-[#9A5B0B]">
                  <HandCoins className="size-[1.15rem]" />
                </span>
                <span>
                  <span className="block text-[0.76rem] text-[#5A6180]">Tithe recorded</span>
                  <span className="hero-num block text-[1.1rem] leading-tight">₵250</span>
                </span>
              </div>
            </div>

            <div className="hero-rise absolute bottom-[14%] left-2 z-10 lg:-left-20" style={{ animationDelay: "1.7s" }}>
              <div className="hero-float hero-card w-[13.5rem] p-4" style={{ animationDuration: "8s" }}>
                <span className="block text-[0.8rem] font-semibold text-[#5A6180]">Sunday attendance</span>
                <span className="mt-1 flex items-end justify-between">
                  <span className="hero-num text-[2.1rem] leading-none">312</span>
                  <span className="flex h-11 items-end gap-1" aria-hidden>
                    {ATTENDANCE.map((h, i) => (
                      <span
                        key={i}
                        className="hero-bar block w-2 rounded-full"
                        style={{
                          height: `${h}%`,
                          background: i === ATTENDANCE.length - 1 ? "#4F6BED" : "#CFD9FF",
                          animationDelay: `${1.9 + i * 0.07}s`,
                        }}
                      />
                    ))}
                  </span>
                </span>
                <span className="mt-2 block text-[0.76rem] font-semibold text-[#3F59D6]">Up from last Sunday</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
