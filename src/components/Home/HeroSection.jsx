import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const MotionLink = motion.create(Link);

const wordVariants = {
  hidden: { y: '50%', opacity: 0 },
  visible: (index) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 1, delay: 0.1 + index * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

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
  'Bản sao của KSP02404-HDR-Edit.jpg',
  'Bản sao của KSP02409-HDR-Edit.jpg',
  'Bản sao của KSP02414-HDR-Edit.jpg',
  'Bản sao của KSP02428-HDR-Edit.jpg',
  'Bản sao của KSP02429-HDR-Edit.jpg',
  'Bản sao của KSP02434-HDR-Edit.jpg',
  'Bản sao của KSP02444-HDR-Edit.jpg',
  'Bản sao của KSP02449-HDR-Edit.jpg',
  'Bản sao của KSP02459-HDR-Edit.jpg',
  'Bản sao của KSP02464-HDR-Edit.jpg',
  'Bản sao của KSP02469-HDR-Edit.jpg',
  'Bản sao của KSP02474-HDR-Edit.jpg',
  'Bản sao của KSP02479-HDR-Edit.jpg',
  'Bản sao của KSP02489-HDR-Edit.jpg',
  'Bản sao của KSP02494-HDR-Edit.jpg',
  'Bản sao của KSP02499-HDR-Edit.jpg',
  'Bản sao của KSP02514-HDR-Edit.jpg',
  'Bản sao của KSP02519-HDR-Edit.jpg',
  'Bản sao của KSP02529-HDR-Edit.jpg',
  'Bản sao của KSP02539-HDR-Edit.jpg',
  'Bản sao của KSP02549-HDR-Edit.jpg',
  'Bản sao của KSP02559-HDR-Edit.jpg',
  'Bản sao của KSP02564-HDR-Edit.jpg',
  'Bản sao của KSP02574-Edit.jpg',
  'Bản sao của KSP02594-HDR-Edit.jpg',
  'Bản sao của KSP02604-HDR-Edit.jpg',
  'Bản sao của KSP02609-HDR-Edit.jpg',
  'Bản sao của KSP02614-HDR-Edit.jpg',
  'Bản sao của KSP02619-HDR-Edit.jpg',
  'Bản sao của KSP02624-HDR-Edit.jpg'
];

const HeroSection = ({ t, shouldReduceMotion }) => {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const contentRef = useRef(null);
  const titleWordsRef = useRef([]);
  const ctaRef = useRef(null);
  
  const frameCount = landscapeImages.length; 
  const currentFrame = (index) => `/landscape/${landscapeImages[index]}`;
  
  useGSAP(() => {
    if (shouldReduceMotion) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false }); 
    context.imageSmoothingQuality = 'low'; 
    
    const sequence = { progress: 0 }; 
    const images = []; // Array of { img, bitmap }
    
    const fallbackImg = new Image();
    fallbackImg.src = '/landscape/Bản sao của KSP02574-Edit.jpg';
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
          resizeQuality: 'low'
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
        context.globalAlpha = fraction;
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
    
    let loadedCount = 0;
    for (let i = 0; i < frameCount; i++) {
      const item = { img: new Image(), bitmap: null };
      item.img.src = currentFrame(i);
      item.img.onload = async () => {
        loadedCount++;
        if (canvasW > 0 && canvasH > 0) {
          item.bitmap = await createCachedBitmap(item.img, canvasW, canvasH);
        }
        if (loadedCount === 1 || i === Math.floor(sequence.progress)) render();
      };
      images.push(item);
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // GSAP ScrollTrigger Configuration
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: 'top top',
        end: '+=400%', 
        pin: true,
        scrub: true, // Immediate scrub for 1:1 scroll feel, no rubber-banding lag
      }
    });

    // 1. Image Sequence Scrubbing
    tl.to(sequence, {
      progress: frameCount - 1,
      ease: 'none',
      onUpdate: render
    }, 0);

    // 2. Cinematic CSS Canvas Zoom (Hardware Accelerated)
    // Makes the entire image sequence feel like you are flying forward into it
    tl.to(canvasRef.current, {
      scale: 1.15,
      ease: 'none'
    }, 0);

    // 3. Staggered 3D Text Fly-away (Eye-catching choreography)
    tl.to(titleWordsRef.current, {
      y: -100,
      scale: 1.2,
      opacity: 0,
      stagger: 0.02,
      duration: 0.3,
      ease: 'power2.in'
    }, 0);

    // 4. CTA Button moves down and fades
    tl.to(ctaRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in'
    }, 0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, { scope: wrapperRef, dependencies: [shouldReduceMotion] });

  return (
    <div className="hero-scroll-wrapper" ref={wrapperRef} style={{ width: '100%', position: 'relative' }}>
      <section className="hero-section" style={{ minHeight: '100vh', padding: 0 }}>
        
        <div className="hero-bg" aria-hidden="true" style={{ overflow: 'hidden' }}>
          <canvas ref={canvasRef} className="hero-canvas" style={{ width: '100%', height: '100%', display: 'block', willChange: 'transform' }} />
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
            <h1 aria-label={t.home.heroLabel} style={{ 
              display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
              color: 'var(--color-ivory)', fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 600,
              letterSpacing: '0.04em', lineHeight: 1.1, textTransform: 'uppercase',
              margin: '0 0 32px 0'
            }}>
              {t.home.heroWords.map((word, index) => (
                <span className="hero-word-shell" key={`${word}-${index}`} style={{ display: 'inline-block', paddingRight: '0.25em', willChange: 'transform, opacity' }}>
                  <motion.span 
                    custom={index} 
                    variants={wordVariants} 
                    style={{ display: 'inline-block' }}
                    ref={el => titleWordsRef.current[index] = el}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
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
