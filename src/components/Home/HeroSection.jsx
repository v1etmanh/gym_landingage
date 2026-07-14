import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText);

const MotionLink = motion.create(Link);


const MagneticLink = ({ children, className, to, shouldReduceMotion }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: (event.clientX - rect.left - rect.width / 2) * 0.12,
      y: (event.clientY - rect.top - rect.height / 2) * 0.12,
    });
  };

  return (
    <MotionLink
      to={to}
      className={className}
      animate={position}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPosition({ x: 0, y: 0 })}
    >
      {children}
    </MotionLink>
  );
};

const landscapeImages = [
  'gym-01.webp', 'gym-04.webp', 'gym-07.webp', 'gym-10.webp', 'gym-13.webp',
  'gym-16.webp', 'gym-19.webp', 'gym-22.webp', 'gym-26.webp', 'gym-30.webp'
];

const HeroSection = ({ t, shouldReduceMotion }) => {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const ctaRef = useRef(null);
  
  const frameCount = landscapeImages.length; 
  const currentFrame = (index) => `/landscape-optimized/${landscapeImages[index]}`;
  
  useGSAP(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false }); 

    if (shouldReduceMotion) {
      const img = new Image();
      img.src = currentFrame(Math.floor(frameCount / 2));
      img.onload = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        context.imageSmoothingQuality = 'medium';
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      return;
    }
    
    context.imageSmoothingQuality = 'medium'; 
    
    const sequence = { progress: 0 }; 
    const images = []; // Array of { img, bitmap }
    
    const fallbackImg = new Image();
    fallbackImg.src = currentFrame(Math.floor(frameCount * 0.7)); // use an image closer to the end as fallback

    let fallbackBitmap = null;

    let canvasW = window.innerWidth;
    let canvasH = window.innerHeight;

    // ULTIMATE PERFORMANCE: Web Worker Async Image Decoding (createImageBitmap)
    // Completely unblocks the main thread. No more freezing when loading 15MB images!
    const createCachedBitmap = async (img, w, h) => {
      try {
        const hRatio = w / img.naturalWidth;
        const vRatio = h / img.naturalHeight;
        const ratio = Math.max(hRatio, vRatio);
        
        const cropW = Math.min(img.naturalWidth, w / ratio);
        const cropH = Math.min(img.naturalHeight, h / ratio);
        const cropX = Math.max(0, (img.naturalWidth - cropW) / 2);
        const cropY = Math.max(0, (img.naturalHeight - cropH) / 2);
        
        // Let the GPU decode, crop, and scale on a background thread
        return await createImageBitmap(img, cropX, cropY, cropW, cropH, {
          resizeWidth: w,
          resizeHeight: h,
          resizeQuality: 'medium'
        });
      } catch (e) {
        console.warn('Bitmap creation failed', e);
        return null;
      }
    };

    const render = () => {
      const currIndex = Math.floor(sequence.progress);
      const nextIndex = Math.min(currIndex + 1, frameCount - 1);
      const fraction = sequence.progress - currIndex; 
      const easedFraction = fraction * fraction * (3 - 2 * fraction); // Smoothstep easing for slower, buttery transition


      const item1 = images[currIndex];
      const item2 = images[nextIndex];
      
      context.globalAlpha = 1;
      
      // Draw pre-decoded GPU bitmap (Near 0ms render time)
      if (item1 && item1.bitmap) {
        context.drawImage(item1.bitmap, 0, 0);
      } else if (fallbackBitmap) {
        context.drawImage(fallbackBitmap, 0, 0);
      } else {
        context.fillStyle = '#000';
        context.fillRect(0, 0, canvasW, canvasH);
      }
      
      // Smooth cross-fade
      if (fraction > 0 && item2 && item2.bitmap) {
        context.globalAlpha = easedFraction;
        context.drawImage(item2.bitmap, 0, 0);
      }
      context.globalAlpha = 1; 

    };

    const resizeCanvas = () => {
      const scale = window.devicePixelRatio > 1.5 ? 0.75 : 1; 
      canvasW = Math.floor(window.innerWidth * scale);
      canvasH = Math.floor(window.innerHeight * scale);
      canvas.width = canvasW;
      canvas.height = canvasH;
      
      // Re-cache asynchronously on resize
      images.forEach(async (item) => {
        if (item.img.complete && item.img.naturalWidth > 0) {
          item.bitmap = await createCachedBitmap(item.img, canvasW, canvasH);
        }
      });
      
      if (fallbackImg.complete && fallbackImg.naturalWidth > 0) {
        createCachedBitmap(fallbackImg, canvasW, canvasH).then(bmp => {
          fallbackBitmap = bmp;
          render();
        });
      }

      render();
    };

    fallbackImg.onload = async () => {
      fallbackBitmap = await createCachedBitmap(fallbackImg, canvasW, canvasH);
      render();
    };
    
    const READY_THRESHOLD = Math.min(6, frameCount);
    let loadedCount = 0;
    for (let i = 0; i < frameCount; i++) {
      const item = { img: new Image(), bitmap: null };
      item.img.src = currentFrame(i);
      item.img.onload = async () => {
        loadedCount++;
        if (canvasW > 0 && canvasH > 0) {
          item.bitmap = await createCachedBitmap(item.img, canvasW, canvasH);
        }
        if (loadedCount === READY_THRESHOLD) {
          canvas.style.opacity = '1';
        }
        if (loadedCount === 1 || i === Math.floor(sequence.progress)) {
          render();
          if (loadedCount === 1) ScrollTrigger.refresh();
        }
      };
      images.push(item);
    }
    
    resizeCanvas();
    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 200);
    };
    window.addEventListener('resize', onResize);

    let titleSplit;
    if (!shouldReduceMotion && titleRef.current) {
      titleSplit = new SplitText(titleRef.current, { type: 'words,chars' });
      
      // Initial Load Animation (Plays immediately on page load, independent of scroll)
      gsap.from(titleSplit.chars, {
        opacity: 0,
        scale: 0.5,
        y: 50,
        rotationX: 90,
        transformOrigin: "0% 50% -50",
        ease: "back.out(1.5)",
        stagger: 0.02,
        duration: 1,
        delay: 0.2
      });
    }

    // GSAP ScrollTrigger Configuration
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: 'top top',
        end: '+=400%', 
        pin: true,
        scrub: 0.5, 
      },
      onComplete: () => {
        gsap.set([canvasRef.current, ctaRef.current], { clearProps: 'willChange' });
      }
    });

    // 1. Image Sequence Scrubbing
    tl.to(sequence, {
      progress: frameCount - 1,
      ease: 'none',
      onUpdate: render,
      duration: 1
    }, 0);

    // 2. Cinematic CSS Canvas Zoom
    tl.to(canvasRef.current, {
      scale: 1.15,
      ease: 'none',
      duration: 1
    }, 0);

    // 3. Staggered 3D Text Fly-away (on scroll)
    if (!shouldReduceMotion && titleSplit) {
      tl.to(titleSplit.chars, {
        y: -100,
        scale: 1.5,
        opacity: 0,
        rotationX: -90,
        stagger: 0.01,
        duration: 0.2,
        ease: 'power2.in'
      }, 0);
    }

    // 4. CTA Button moves down and fades
    tl.to(ctaRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.15,
      ease: 'power2.in'
    }, 0);

    return () => {
      if (titleSplit) titleSplit.revert();
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, { scope: wrapperRef, dependencies: [shouldReduceMotion] });

  return (
    <div className="hero-scroll-wrapper" ref={wrapperRef} style={{ width: '100%', position: 'relative' }}>
      <section className="hero-section" style={{ minHeight: '100vh', padding: 0 }}>
        
        <div className="hero-bg" aria-hidden="true" style={{ overflow: 'hidden' }}>
          <canvas ref={canvasRef} className="hero-canvas" style={{ width: '100%', height: '100%', display: 'block', willChange: 'transform', opacity: 0, transition: 'opacity 0.3s' }} />
          <div className="hero-overlay" style={{ 
            background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(8,3,0,0.95) 100%), radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.65) 100%)' 
          }} />
        </div>

        <div className="container hero-container" style={{ padding: '0', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <motion.div
            ref={contentRef}
            className="hero-content"
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <h1 ref={titleRef} aria-label={t.home.heroLabel} style={{ 
              color: 'var(--color-ivory)', fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 600,
              letterSpacing: '0.04em', lineHeight: 1.1, textTransform: 'uppercase',
              margin: '0 0 32px 0', textAlign: 'center', willChange: 'transform, opacity'
            }}>
              {t.home.heroLabel}
            </h1>
            
            <motion.div
              ref={ctaRef}
              initial={shouldReduceMotion ? false : { y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'transform, opacity' }}
            >
              <MagneticLink to="/contact" className="vio-btn" shouldReduceMotion={shouldReduceMotion} style={{
                display: 'inline-flex', alignItems: 'center', gap: '12px',
                padding: '16px 32px', border: '1px solid rgba(197, 162, 81, 0.4)',
                background: 'rgba(16, 7, 0, 0.4)', backdropFilter: 'blur(8px)',
                color: 'var(--color-gold)', fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase',
                transition: 'all 0.4s ease'
              }}>
                <span>{t.home.book || 'BOOK NOW'}</span>
                <ArrowRight size={16} />
              </MagneticLink>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
