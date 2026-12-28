import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'framer-motion';

const h = React.createElement;

const TOTAL_HERO_FRAMES = 192;
const FRAME_WIDTH = 720;
const FRAME_HEIGHT = 1280;

function getHeroFramePath(index) {
  const num = String(Math.max(1, Math.min(TOTAL_HERO_FRAMES, index + 1))).padStart(3, '0');
  return `images/hero-frames/frame-${num}.webp`;
}

const HERO_STRIP_PHOTOS = [
  {
    src: 'images/portfolio-jewels-bridal.jpg',
    title: 'Royal Heritage & Bridal Details',
    categoryLabel: 'Editorial Bridal',
  },
  {
    src: 'images/portfolio-beach-couple.jpg',
    title: 'Coastal Sunset Romance',
    categoryLabel: 'Outdoor Couple',
  },
  {
    src: 'images/portfolio-pink-lehenga.jpg',
    title: 'Bridal Elegance & Radiance',
    categoryLabel: 'Bridal Portrait',
  },
  {
    src: 'images/portfolio-pool-couple.jpg',
    title: 'Reflections of Love',
    categoryLabel: 'Pre-Wedding',
  },
  {
    src: 'images/portfolio-purple-saree-door.jpg',
    title: 'Traditional Grace & Warmth',
    categoryLabel: 'Classic Bridal',
  },
  {
    src: 'images/portfolio-beach-intimate.jpg',
    title: 'Golden Hour Intimacy',
    categoryLabel: 'Couple Story',
  },
  {
    src: 'images/portfolio-fashion-red.jpg',
    title: 'Editorial Couture Portrait',
    categoryLabel: 'Editorial',
  },
];

const FOUNDER_CARDS = [
  {
    id: 'wedding-photography',
    slot: 'top-left',
    badge: '01 · Heritage & Vows',
    title: 'Wedding Photography',
    desc: 'Capturing sacred ceremonies, candid emotions & royal celebrations with editorial finesse.',
    href: '#portfolio',
    floatY: [-7, 7, -7],
    floatRotate: [-0.8, 0.8, -0.8],
    floatDuration: 4.8,
    delay: 0.08,
    enterFrom: { x: -48, y: -24, rotateY: 16 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' }),
      h('circle', { cx: 12, cy: 13, r: 4 })
    ),
  },
  {
    id: 'cinematic-storytelling',
    slot: 'top-right',
    badge: '02 · 4K Cinema',
    title: 'Cinematic Storytelling',
    desc: 'Turning fleeting glances and heartfelt vows into timeless, theater-grade wedding films.',
    href: '#highlights',
    floatY: [6, -8, 6],
    floatRotate: [0.9, -0.7, 0.9],
    floatDuration: 5.4,
    delay: 0.18,
    enterFrom: { x: 48, y: -24, rotateY: -16 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('polygon', { points: '23 7 16 12 23 17 23 7' }),
      h('rect', { x: 1, y: 5, width: 15, height: 14, rx: 2, ry: 2 })
    ),
  },
  {
    id: 'professional-editing',
    slot: 'bottom-left',
    badge: '03 · Color Craft',
    title: 'Professional Editing',
    desc: 'Calibrated color grading, true-to-life skin tones & artisanal retouching in every frame.',
    href: '#behind-the-lens',
    floatY: [7, -6, 7],
    floatRotate: [-0.6, 0.9, -0.6],
    floatDuration: 5.1,
    delay: 0.28,
    enterFrom: { x: -48, y: 24, rotateY: 14 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('circle', { cx: 12, cy: 12, r: 3 }),
      h('path', { d: 'M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41' })
    ),
  },
  {
    id: 'pre-wedding-photography',
    slot: 'bottom-right',
    badge: '04 · Destination',
    title: 'Pre-Wedding Photography',
    desc: 'Intimate couple portraits styled around natural light, architecture & authentic chemistry.',
    href: '#packages',
    floatY: [-8, 6, -8],
    floatRotate: [0.7, -0.8, 0.7],
    floatDuration: 5.8,
    delay: 0.36,
    enterFrom: { x: 48, y: 24, rotateY: -14 },
    icon: h(
      'svg',
      { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
      h('path', { d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' })
    ),
  },
];

function useIsCoarsePointer() {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse), (max-width: 768px)');
    const update = () => setCoarse(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return coarse;
}

/* ============================================================================
   ANIMATION 1: GSAP SCROLLTRIGGER + HTML CANVAS 192-FRAME SCRUBBING HERO
   ============================================================================ */
function HeroPhotographerStage() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressBarRef = useRef(null);
  const frameCacheRef = useRef(new Array(TOTAL_HERO_FRAMES).fill(null));
  const frameLoadedRef = useRef(new Array(TOTAL_HERO_FRAMES).fill(false));
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const [activeStripIdx, setActiveStripIdx] = useState(0);
  const [studioName, setStudioName] = useState('Jeeva');
  const [studioSub, setStudioSub] = useState('Photography');
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  // Sync studio display text with JeevaDB if customized in Admin
  useEffect(() => {
    const syncBrand = () => {
      if (typeof window.JeevaDB !== 'undefined' && typeof window.JeevaDB.getHome === 'function') {
        const home = window.JeevaDB.getHome();
        if (home) {
          if (home.studioNameScript) setStudioName(home.studioNameScript);
          if (home.studioNameSerif) setStudioSub(home.studioNameSerif);
        }
      }
    };
    syncBrand();
    window.addEventListener('jeeva:homeUpdated', syncBrand);
    window.addEventListener('storage', syncBrand);
    return () => {
      window.removeEventListener('jeeva:homeUpdated', syncBrand);
      window.removeEventListener('storage', syncBrand);
    };
  }, []);

  // Preload 192 transparent WebP frames and bind GSAP ScrollTrigger Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = document.getElementById('hero');
    if (!canvas || !heroEl) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    let rafId = null;
    let stInstance = null;

    // Expose frame diagnostics safely on canvas dataset for verification
    const drawFrame = (requestedIdx, force = false) => {
      if (cancelled) return;
      const clamped = Math.max(0, Math.min(TOTAL_HERO_FRAMES - 1, requestedIdx));

      let drawIdx = clamped;
      if (!frameLoadedRef.current[drawIdx]) {
        // Fallback to nearest loaded frame so canvas never blanks or flickers
        let found = -1;
        for (let offset = 1; offset < TOTAL_HERO_FRAMES; offset++) {
          if (clamped - offset >= 0 && frameLoadedRef.current[clamped - offset]) {
            found = clamped - offset;
            break;
          }
          if (clamped + offset < TOTAL_HERO_FRAMES && frameLoadedRef.current[clamped + offset]) {
            found = clamped + offset;
            break;
          }
        }
        if (found === -1) return;
        drawIdx = found;
      }

      if (!force && lastDrawnRef.current === drawIdx) return;

      const img = frameCacheRef.current[drawIdx];
      if (!img) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnRef.current = drawIdx;
      canvas.dataset.currentFrame = String(drawIdx + 1);
      canvas.dataset.totalFrames = String(TOTAL_HERO_FRAMES);
    };

    const scheduleDraw = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          drawFrame(currentFrameRef.current);
        });
      }
    };

    const loadSingleFrame = (idx) =>
      new Promise((resolve) => {
        if (cancelled || frameLoadedRef.current[idx] || frameCacheRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          frameCacheRef.current[idx] = img;
          frameLoadedRef.current[idx] = true;
          const loadedCount = frameLoadedRef.current.filter(Boolean).length;
          canvas.dataset.loadedCount = String(loadedCount);

          // Draw frame 0 immediately on load, or refresh current target frame if it just arrived
          if (idx === 0 || Math.abs(idx - currentFrameRef.current) <= 2) {
            drawFrame(currentFrameRef.current, idx === currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getHeroFramePath(idx);
      });

    // Priority preload: frame 0 first, key checkpoints next, then batched sequential preload
    const preloadSequence = async () => {
      await loadSingleFrame(0);
      if (cancelled) return;

      const anchors = [31, 63, 95, 127, 159, 191];
      await Promise.all(anchors.map((a) => loadSingleFrame(a)));
      if (cancelled) return;

      const batchSize = 8;
      for (let start = 1; start < TOTAL_HERO_FRAMES; start += batchSize) {
        if (cancelled) break;
        const batch = [];
        for (let j = start; j < Math.min(TOTAL_HERO_FRAMES, start + batchSize); j++) {
          if (!frameLoadedRef.current[j]) {
            batch.push(loadSingleFrame(j));
          }
        }
        if (batch.length) {
          await Promise.all(batch);
        }
      }
    };

    preloadSequence();

    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return () => {
        cancelled = true;
      };
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const scrollDistance = isMobileOrCoarse ? '+=1500' : '+=2200';

    const gsapCtx = gsap.context(() => {
      stInstance = ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          const frameIdx = Math.round(p * (TOTAL_HERO_FRAMES - 1));
          currentFrameRef.current = frameIdx;

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
          }

          const nextStrip = Math.min(
            HERO_STRIP_PHOTOS.length - 1,
            Math.floor(p * HERO_STRIP_PHOTOS.length)
          );
          setActiveStripIdx((prev) => (prev !== nextStrip ? nextStrip : prev));

          // Subtle camera flash glint during eye-level capture phase (~0.28..0.46)
          const lensFlash = document.getElementById('jpHeroLensFlash');
          if (lensFlash) {
            if (p > 0.28 && p < 0.46) {
              const wave = Math.sin(((p - 0.28) / 0.18) * Math.PI);
              lensFlash.style.opacity = String((wave * 0.9).toFixed(3));
              lensFlash.style.transform = `translate(-50%, -50%) scale(${(0.55 + wave * 0.8).toFixed(3)})`;
            } else {
              lensFlash.style.opacity = '0';
            }
          }

          scheduleDraw();
        },
      });
    }, heroEl);

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (stInstance) stInstance.kill();
      gsapCtx.revert();
    };
  }, [prefersReduced, isMobileOrCoarse]);

  const openPhotoLightbox = (idx) => {
    setActiveStripIdx(idx);
    if (window.LightboxInstance && typeof window.LightboxInstance.open === 'function') {
      const items = HERO_STRIP_PHOTOS.map((p) => ({
        title: p.title,
        categoryLabel: p.categoryLabel,
        fullImage: p.src,
        image: p.src,
      }));
      window.LightboxInstance.open(items, idx);
    }
  };

  return h(
    'div',
    { ref: stageRef, className: 'jp-hero-stage' },

    // Subtle champagne gold studio aura behind photographer
    h('div', { className: 'jp-hero-studio-aura', 'aria-hidden': 'true' }),

    // Layer 1: Large Gold JEEVA Typography Behind Photographer
    h(
      'div',
      {
        className: 'jp-hero-backdrop-type',
        'aria-hidden': 'true',
      },
      h(
        'div',
        { className: 'jp-hero-wordmark-wrap' },
        h('span', { className: 'jp-hero-wordmark-sub' }, studioSub.toUpperCase()),
        h('span', { className: 'jp-hero-wordmark-main' }, studioName.toLowerCase())
      )
    ),

    // Layer 2: HTML Canvas Rendering 192-Frame Scroll-Controlled Photographer Sequence
    h(
      'div',
      { className: 'jp-hero-cutout-wrap' },
      h(
        'div',
        {
          id: 'heroMainCharacterLayer',
          className: 'jp-hero-cutout-float',
        },
        h('canvas', {
          ref: canvasRef,
          id: 'heroSequenceCanvas',
          width: FRAME_WIDTH,
          height: FRAME_HEIGHT,
          className: 'jp-hero-canvas',
          'aria-label': 'Jeeva — Scroll-Controlled Fine-Art Photographer Animation',
        }),
        h('div', { id: 'jpHeroLensFlash', className: 'jp-hero-lens-flash', 'aria-hidden': 'true' })
      )
    ),

    // Layer 3: Horizontal Photography Thumbnail Strip Below Character
    h(
      'div',
      { className: 'jp-hero-strip-wrap' },
      h(
        'div',
        { className: 'jp-hero-strip-track', role: 'list', 'aria-label': 'Featured Wedding Photography Strip' },
        HERO_STRIP_PHOTOS.map((photo, idx) => {
          const isActive = idx === activeStripIdx;
          return h(
            'button',
            {
              key: photo.src,
              type: 'button',
              role: 'listitem',
              className: `jp-strip-card ${isActive ? 'is-active' : ''}`,
              onClick: () => openPhotoLightbox(idx),
              onMouseEnter: () => setActiveStripIdx(idx),
              'aria-label': `Preview ${photo.title}`,
            },
            h('img', {
              src: photo.src,
              alt: photo.title,
              className: 'jp-strip-img',
              loading: 'eager',
              draggable: false,
            }),
            h('span', { className: 'jp-strip-caption' }, photo.categoryLabel)
          );
        })
      )
    ),

    // Scroll Scrub Progress Bar
    h(
      'div',
      { className: 'jp-hero-scroll-progress-track', 'aria-hidden': 'true' },
      h('div', { ref: progressBarRef, className: 'jp-hero-scroll-progress-fill' })
    )
  );
}

/* ============================================================================
   ANIMATION 2: ABOUT SECTION — FLOATING FOUNDER 3D STAGE
   ============================================================================ */
function AboutFloatingFounder() {
  const stageRef = useRef(null);
  const [founderName, setFounderName] = useState('Jeeva');
  const [founderRole, setFounderRole] = useState('Founder & Lead Artist');
  const prefersReduced = useReducedMotion();
  const isMobileOrCoarse = useIsCoarsePointer();

  // Sync founder identity with JeevaDB if updated via Admin
  useEffect(() => {
    const syncAbout = () => {
      if (typeof window.JeevaDB !== 'undefined' && typeof window.JeevaDB.getAbout === 'function') {
        const ab = window.JeevaDB.getAbout();
        if (ab) {
          if (ab.founderName) setFounderName(ab.founderName);
          if (ab.founderRole) setFounderRole(ab.founderRole);
        }
      }
    };
    syncAbout();
    window.addEventListener('jeeva:aboutUpdated', syncAbout);
    window.addEventListener('storage', syncAbout);
    return () => {
      window.removeEventListener('jeeva:aboutUpdated', syncAbout);
      window.removeEventListener('storage', syncAbout);
    };
  }, []);

  // Refresh ScrollTrigger once About stage renders so Hero pin spacing is respected
  useEffect(() => {
    if (typeof window.ScrollTrigger !== 'undefined') {
      const id = setTimeout(() => window.ScrollTrigger.refresh(), 150);
      return () => clearTimeout(id);
    }
  }, []);

  const handleCardClick = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return h(
    'div',
    { ref: stageRef, className: 'jp-founder-3d-stage' },
    h('div', { className: 'jp-founder-arch-glow', 'aria-hidden': 'true' }),
    h('div', { className: 'jp-founder-3d-ring', 'aria-hidden': 'true' }),

    h(
      'div',
      { className: 'jp-founder-scene' },
      // Center Full-Body Founder Cutout
      h(
        motion.div,
        {
          className: 'jp-founder-center-wrap',
          initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.96 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
        },
        h(
          'div',
          { className: 'jp-founder-float-inner' },
          h('img', {
            src: 'images/founder-fullbody.png',
            alt: 'Jeeva — Founder & Lead Wedding Photographer (Full Body)',
            className: 'jp-founder-fullbody-img',
            loading: 'eager',
            draggable: false,
          })
        ),
        h('div', { className: 'jp-founder-ground-shadow', 'aria-hidden': 'true' }),
        h(
          'div',
          { className: 'jp-founder-nameplate' },
          h('span', { className: 'jp-founder-badge-name' }, founderName),
          h('span', { className: 'jp-founder-badge-role' }, founderRole)
        )
      ),

      // 4 Surrounding Floating 3D Information Cards
      h(
        motion.div,
        {
          className: 'jp-floating-cards-layer',
          initial: 'hidden',
          whileInView: 'visible',
          viewport: { once: true, amount: 0.1 },
        },
        FOUNDER_CARDS.map((card) =>
          h(
            motion.div,
            {
              key: card.id,
              className: `jp-founder-float-card jp-slot-${card.slot}`,
              variants: {
                hidden: prefersReduced
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      x: isMobileOrCoarse ? 0 : card.enterFrom.x,
                      y: isMobileOrCoarse ? 24 : card.enterFrom.y,
                      scale: 0.9,
                      rotateY: isMobileOrCoarse ? 0 : card.enterFrom.rotateY,
                    },
                visible: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotateY: 0,
                  transition: {
                    duration: 0.85,
                    delay: card.delay,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              },
              onClick: () => handleCardClick(card.href),
              role: 'button',
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(card.href);
                }
              },
            },
            h(
              motion.div,
              {
                className: 'jp-float-card-inner',
                animate:
                  prefersReduced || isMobileOrCoarse
                    ? {}
                    : {
                        y: card.floatY,
                        rotateZ: card.floatRotate,
                      },
                whileHover: prefersReduced
                  ? {}
                  : {
                      scale: 1.045,
                      y: -6,
                      rotateX: 3,
                      rotateY: card.slot.includes('left') ? 4 : -4,
                    },
                transition: {
                  y: {
                    duration: card.floatDuration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotateZ: {
                    duration: card.floatDuration * 1.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  scale: { type: 'spring', stiffness: 280, damping: 20 },
                },
              },
              h(
                'div',
                { className: 'jp-float-card-top' },
                h('span', { className: 'jp-float-card-icon' }, card.icon),
                h('span', { className: 'jp-float-card-badge' }, card.badge)
              ),
              h('h4', { className: 'jp-float-card-title' }, card.title),
              h('p', { className: 'jp-float-card-desc' }, card.desc)
            )
          )
        )
      )
    ),

    // Filmstrip Timecode Ruler Baseline
    h(
      'div',
      { className: 'jp-filmstrip-ruler', 'aria-hidden': 'true' },
      ['01', '02', '03', '04', '05', '06', '07', '08', '09'].map((num) =>
        h(
          'div',
          { key: num, className: 'jp-ruler-tick-group' },
          h('span', { className: 'jp-ruler-num' }, num),
          h('span', { className: 'jp-ruler-ticks' })
        )
      )
    )
  );
}

/* ============================================================================
   MOUNT REACT ROOTS CLEANLY
   ============================================================================ */
function mountMotionSections() {
  const heroMount = document.getElementById('heroPhotographerStage');
  if (heroMount) {
    createRoot(heroMount).render(h(HeroPhotographerStage));
  }

  const aboutMount = document.getElementById('aboutFloatingFounderMount');
  if (aboutMount) {
    createRoot(aboutMount).render(h(AboutFloatingFounder));
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountMotionSections);
} else {
  mountMotionSections();
}
