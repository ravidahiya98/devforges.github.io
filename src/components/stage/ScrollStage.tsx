import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import InkDefs from '../ink/InkDefs';
import { Roller, Tassel } from '../ink/Roller';
import { StageContext } from './StageContext';
import { MOTION_MQ, SCROLL_MQ, SECTIONS, isScrollMode, type SectionId } from './scrollMode';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

const prefersReducedMotion = () => !window.matchMedia(MOTION_MQ).matches;

/**
 * Frames the site as a handscroll laid on a desk.
 *
 * Scroll mode (desktop, motion allowed): the stage is pinned and vertical scrolling
 * slides the track of panels sideways. Elsewhere the panels simply stack.
 *
 * Animations are declared in markup and wired up here:
 *   data-intro            fades up after the paper unrolls (hero)
 *   data-intro-wipe       brush wipe left→right on load
 *   data-intro-ink        ink bleeds in from blur on load
 *   data-intro-sun        scales in first, before the portrait
 *   data-intro-pop        scales in on load
 *   data-sway             gentle idle sway after the intro
 *   data-reveal="up|ink|wipe|stamp|bar|draw|count"   on entering view
 *   data-delay            extra delay (s) for a reveal
 */
const ScrollStage: React.FC<{ header: React.ReactNode; children: React.ReactNode }> = ({
  header,
  children,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rightRollerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const rafRef = useRef(0);

  const [active, setActive] = useState<SectionId>('hero');

  // Which panel is "current": the last one whose leading edge passed ~40% of the screen.
  const measureActive = useCallback(() => {
    rafRef.current = 0;
    const horizontal = isScrollMode();
    const limit = horizontal ? window.innerWidth * 0.45 : window.innerHeight * 0.4;
    let current: SectionId = 'hero';
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if ((horizontal ? rect.left : rect.top) <= limit) current = id;
    }
    setActive(current);
  }, []);

  const scheduleMeasure = useCallback(() => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(measureActive);
  }, [measureActive]);

  useEffect(() => {
    // The unroll intro always starts at the beginning of the scroll.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure);
    scheduleMeasure();

    // Late-loading fonts and images change panel widths.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('load', refresh);
      cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleMeasure]);

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = prefersReducedMotion();
    const tween = tweenRef.current;

    if (tween?.scrollTrigger && isScrollMode()) {
      // One pixel of vertical scroll moves the track one pixel sideways.
      const st = tween.scrollTrigger;
      const target = st.start + Math.min(el.offsetLeft, st.end - st.start);
      gsap.to(window, { scrollTo: target, duration: 1.4, ease: 'power3.inOut' });
      return;
    }
    if (reduced) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64 });
    } else {
      gsap.to(window, { scrollTo: { y: el, offsetY: 64 }, duration: 1, ease: 'power3.inOut' });
    }
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ scroll: SCROLL_MQ, motion: MOTION_MQ }, (ctx) => {
        const { scroll, motion } = ctx.conditions as { scroll: boolean; motion: boolean };
        const track = trackRef.current!;
        const viewport = viewportRef.current!;
        let tween: gsap.core.Tween | undefined;
        const cleanups: Array<() => void> = [];

        if (scroll) {
          const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
          tween = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            onUpdate: scheduleMeasure,
            scrollTrigger: {
              trigger: stageRef.current,
              pin: true,
              start: 'top top',
              end: () => `+=${distance()}`,
              scrub: 0.9,
              invalidateOnRefresh: true,
              onUpdate: (self) => gsap.set(progressRef.current, { scaleX: self.progress }),
            },
          });
          tweenRef.current = tween;

          // Trackpads: let a sideways swipe move the scroll too.
          const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) window.scrollBy(0, e.deltaX);
          };
          window.addEventListener('wheel', onWheel, { passive: true });
          cleanups.push(() => window.removeEventListener('wheel', onWheel));
        }

        if (!motion) {
          return () => cleanups.forEach((fn) => fn());
        }

        // ---- Intro: unroll the paper, then ink in the hero ----
        const intro = gsap.timeline({ delay: 0.2 });
        const heroAt = scroll ? 1.15 : 0.05;
        if (scroll) {
          intro
            .fromTo(
              paperRef.current,
              { clipPath: 'inset(-4% 100% -4% 0%)' },
              { clipPath: 'inset(-4% 0% -4% 0%)', duration: 1.7, ease: 'power3.inOut' },
              0,
            )
            .from(
              rightRollerRef.current,
              { x: () => -(paperRef.current?.offsetWidth ?? 0), duration: 1.7, ease: 'power3.inOut' },
              0,
            );
        }
        // The sun is painted first; the portrait inks in over it once it has landed.
        intro
          .from('[data-intro-sun]', { scale: 0, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.8)' }, heroAt)
          .from('[data-intro-pop]', { scale: 0, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(2.2)' }, heroAt + 0.35)
          .fromTo(
            '[data-intro-ink]',
            { autoAlpha: 0, filter: 'blur(14px)', clipPath: 'inset(100% 0% 0% 0%)' },
            {
              autoAlpha: 1,
              filter: 'blur(0px)',
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.3,
              ease: 'power2.out',
              clearProps: 'filter',
            },
            heroAt + 0.6,
          )
          .from('[data-intro]', { autoAlpha: 0, y: 26, duration: 0.8, stagger: 0.09, ease: 'power3.out' }, heroAt + 0.15)
          .fromTo(
            '[data-intro-wipe]',
            { clipPath: 'inset(-20% 100% -20% 0%)' },
            { clipPath: 'inset(-20% 0% -20% 0%)', duration: 0.9, stagger: 0.28, ease: 'power2.inOut' },
            heroAt + 0.35,
          )
          .add(() => {
            gsap.to('[data-sway]', {
              rotate: 1.3,
              y: -4,
              duration: 3.2,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          });

        // ---- Reveals as panels slide (or scroll) into view ----
        const trigger = (el: Element, extra: ScrollTrigger.Vars = {}): ScrollTrigger.Vars => ({
          trigger: el,
          containerAnimation: tween,
          start: scroll ? 'left 88%' : 'top 88%',
          toggleActions: 'play none none none',
          ...extra,
        });

        gsap.utils.toArray<HTMLElement | SVGElement>('[data-reveal]').forEach((el) => {
          const kind = el.dataset.reveal;
          const delay = Number(el.dataset.delay ?? 0);
          switch (kind) {
            case 'up':
              // clearProps hands transform back to CSS so hover effects keep working.
              gsap.from(el, { autoAlpha: 0, y: 30, duration: 0.8, delay, ease: 'power3.out', clearProps: 'transform', scrollTrigger: trigger(el) });
              break;
            case 'ink':
              gsap.fromTo(
                el,
                { autoAlpha: 0, filter: 'blur(8px)', scale: 0.97 },
                { autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: 1, delay, ease: 'power2.out', clearProps: 'filter,transform', scrollTrigger: trigger(el) },
              );
              break;
            case 'wipe':
              gsap.fromTo(
                el,
                { clipPath: 'inset(-20% 100% -20% 0%)' },
                { clipPath: 'inset(-20% 0% -20% 0%)', duration: 0.9, delay, ease: 'power2.inOut', scrollTrigger: trigger(el) },
              );
              break;
            case 'stamp':
              gsap.fromTo(
                el,
                { autoAlpha: 0, scale: 1.9, rotate: -16 },
                {
                  autoAlpha: 1,
                  scale: 1,
                  rotate: Number(el.dataset.rotate ?? -4),
                  duration: 0.5,
                  delay,
                  ease: 'back.out(1.7)',
                  scrollTrigger: trigger(el),
                },
              );
              break;
            case 'bar':
              gsap.fromTo(
                el,
                { clipPath: 'inset(0% 100% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, delay, ease: 'power2.out', scrollTrigger: trigger(el) },
              );
              break;
            case 'draw':
              // Paths use pathLength=1 and dasharray "1 2": offset 1.5 hides the stroke with no stray end-cap dot.
              gsap.fromTo(
                el,
                { strokeDashoffset: 1.5 },
                {
                  strokeDashoffset: 0,
                  ease: 'none',
                  scrollTrigger: el.dataset.scrub
                    ? trigger(el, { start: scroll ? 'left 90%' : 'top 90%', end: scroll ? 'right 60%' : 'bottom 60%', scrub: true })
                    : trigger(el),
                  duration: 0.8,
                  delay,
                },
              );
              break;
            case 'count': {
              const end = Number(el.dataset.count ?? 0);
              const decimals = (el.dataset.count ?? '').split('.')[1]?.length ?? 0;
              const suffix = el.dataset.suffix ?? '';
              const state = { v: 0 };
              el.textContent = `0${suffix}`;
              gsap.to(state, {
                v: end,
                duration: 1.6,
                delay,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${state.v.toFixed(decimals)}${suffix}`;
                },
                scrollTrigger: trigger(el),
              });
              break;
            }
          }
        });

        return () => {
          cleanups.forEach((fn) => fn());
          tweenRef.current = null;
        };
      });
    },
    { scope: stageRef },
  );

  const api = useMemo(() => ({ active, scrollToSection }), [active, scrollToSection]);

  return (
    <StageContext.Provider value={api}>
      <InkDefs />
      <div
        ref={stageRef}
        className="relative scroll:h-screen scroll:overflow-hidden scroll:wood-desk"
      >
        <Roller className="absolute z-30 hidden scroll:flex scroll:left-[calc(var(--frame-x)_-_27px)] scroll:top-[calc(var(--frame-y)_-_22px)] scroll:bottom-[calc(var(--frame-y)_-_22px)]" />

        <div
          ref={paperRef}
          className="relative scroll:absolute scroll:z-20 scroll:inset-x-[var(--frame-x)] scroll:inset-y-[var(--frame-y)]"
        >
          {/* paper body + deckled edge (static layer, so the filter renders once) */}
          <div className="paper-sheet absolute inset-0 hidden scroll:block" style={{ filter: 'url(#paper-edge)' }} />
          <div className="paper-texture absolute inset-[6px] hidden opacity-90 scroll:block" />
          <div className="cloud-band absolute inset-x-0 top-[14px] hidden scroll:block" />
          <div className="cloud-band absolute inset-x-0 bottom-[14px] hidden scroll:block">
            <div
              ref={progressRef}
              className="absolute bottom-[-1px] left-0 h-[3px] w-full origin-left scale-x-0 bg-vermilion/80"
            />
          </div>

          {header}

          <div
            ref={viewportRef}
            className="relative scroll:absolute scroll:inset-x-0 scroll:top-[calc(14px_+_var(--band-h))] scroll:bottom-[calc(14px_+_var(--band-h))] scroll:overflow-hidden"
          >
            <div ref={trackRef} className="relative scroll:flex scroll:h-full scroll:w-max">
              {children}
            </div>
          </div>
        </div>

        <Roller
          ref={rightRollerRef}
          className="absolute z-30 hidden scroll:flex scroll:right-[calc(var(--frame-x)_-_27px)] scroll:top-[calc(var(--frame-y)_-_22px)] scroll:bottom-[calc(var(--frame-y)_-_22px)]"
        >
          <Tassel className="absolute -bottom-[150px] -right-[52px] w-[110px]" />
        </Roller>
      </div>
    </StageContext.Provider>
  );
};

export default ScrollStage;
