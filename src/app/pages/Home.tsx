import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router';
import {
  motion, useScroll, useTransform, useSpring, useInView,
  AnimatePresence, useMotionValue, useMotionTemplate
} from 'motion/react';
import { ReactLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Code2, Smartphone, TrendingUp, Brain, Camera, Globe,
  ArrowRight, CheckCircle, Menu, X,
  Mail, Phone, MapPin, Star, Zap, Shield, Cpu, ChevronDown,
  ChevronRight, Sparkles, BarChart3, Users, ArrowUpRight, Play, Layers,
  Search, MessageCircle, Target, Wallet, Building2, Briefcase, Clock, Send,
  Twitter, Github, Linkedin
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ThemeToggle } from '../components/ThemeToggle';
import VanillaTilt from 'vanilla-tilt';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const LOGO_ICON = '/CODEXFINITY/4.png';
const LOGO_TEXT = '/CODEXFINITY/5.png';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Preloader Splash Screen
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Preloader({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: '-100vh', opacity: 0 }}
      transition={{ duration: 1.2, delay: 1.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[99999] bg-background flex items-center justify-center origin-bottom"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, filter: 'blur(10px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <img src={LOGO_ICON} alt="CodeXa" className="w-24 h-24 mb-6 object-contain" />
        </motion.div>

        <div className="w-48 h-1 bg-muted rounded-full overflow-hidden relative">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 via-primary-500 to-cyan-500"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-4 text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase"
        >
          Loading Experience
        </motion.div>
      </div>
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Magnetic Wrapper for Interactive Buttons
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function MagneticWrapper({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Scroll Progress
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left" style={{ scaleX, background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4)' }} />;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Custom Cursor Follower (desktop only)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function CursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window;
    if (isTouchDevice) return;
    const move = (e: MouseEvent) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave); };
  }, []);
  if (!visible) return null;
  return (
    <motion.div className="fixed pointer-events-none z-[9999]" animate={{ x: pos.x - 16, y: pos.y - 16 }} transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.5 }}
      style={{ width: 32, height: 32, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.25), transparent 70%)', boxShadow: '0 0 20px rgba(79,70,229,0.15)' }} />
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3D Tilt Card wrapper
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TiltCard({ children, className = '', style = {}, options = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; options?: any }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, { max: 8, speed: 400, glare: true, 'max-glare': 0.15, ...options });
    }
    return () => (tiltRef.current as any)?.vanillaTilt?.destroy();
  }, [options]);
  return (
    <div ref={tiltRef} className={className} style={{ transformStyle: 'preserve-3d', ...style }}>
      {children}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Ratating Text Effect
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function RotatingText({ words, interval = 2500 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  useEffect(() => { const t = setInterval(() => setIndex(i => (i + 1) % words.length), interval); return () => clearInterval(t); }, [words.length, interval]);
  return (
    <span className="relative inline-block" style={{ minWidth: '10ch' }}>
      <AnimatePresence mode="wait">
        <motion.span key={words[index]} initial={{ y: 30, opacity: 0, filter: 'blur(4px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }} exit={{ y: -30, opacity: 0, filter: 'blur(4px)' }} transition={{ duration: 0.45, ease: [0.25, 0.4, 0.25, 1] }}
          className="inline-block" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Mouse Glow Card wrapper
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function GlowCard({ children, className = '', style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const handleMouse = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }, [mouseX, mouseY]);
  const bg = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(79,70,229,0.08), transparent 80%)`;
  return (
    <motion.div onMouseMove={handleMouse} className={`relative overflow-hidden ${className}`} style={{ ...style }}>
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: bg }} />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Enhanced Scroll Animations (Webflow-style)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
type AnimationVariant = 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scale' | 'blur' | 'rotate';

interface FadeInOnScrollProps {
  children: React.ReactNode;
  className?: string;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  threshold?: number;
}

function FadeInOnScroll({
  children,
  className = '',
  variant = 'fadeUp',
  delay = 0,
  duration = 0.7,
  distance = 40,
  once = true,
  threshold = 0.2
}: FadeInOnScrollProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: threshold });

  const variants = {
    fadeUp: { initial: { opacity: 0, y: distance }, animate: { opacity: 1, y: 0 } },
    fadeDown: { initial: { opacity: 0, y: -distance }, animate: { opacity: 1, y: 0 } },
    fadeLeft: { initial: { opacity: 0, x: -distance }, animate: { opacity: 1, x: 0 } },
    fadeRight: { initial: { opacity: 0, x: distance }, animate: { opacity: 1, x: 0 } },
    scale: { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 } },
    blur: { initial: { opacity: 0, filter: 'blur(10px)' }, animate: { opacity: 1, filter: 'blur(0px)' } },
    rotate: { initial: { opacity: 0, rotate: -5, y: 20 }, animate: { opacity: 1, rotate: 0, y: 0 } },
  };

  const selected = variants[variant];

  return (
    <motion.div
      ref={ref}
      initial={selected.initial}
      animate={inView ? selected.animate : selected.initial}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.4, 0.25, 1],
        type: variant === 'scale' ? 'spring' : 'tween',
        stiffness: variant === 'scale' ? 100 : undefined
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger Container for sequential animations
interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.1,
  delayChildren = 0
}: StaggerContainerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger Item for use inside StaggerContainer
function StaggerItem({
  children,
  className = '',
  variant = 'fadeUp'
}: { children: React.ReactNode; className?: string; variant?: AnimationVariant }) {
  const variants = {
    fadeUp: { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } },
    fadeDown: { hidden: { opacity: 0, y: -30 }, visible: { opacity: 1, y: 0 } },
    fadeLeft: { hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } },
    fadeRight: { hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
    blur: { hidden: { opacity: 0, filter: 'blur(8px)' }, visible: { opacity: 1, filter: 'blur(0px)' } },
    rotate: { hidden: { opacity: 0, rotate: -3 }, visible: { opacity: 1, rotate: 0 } },
  };

  return (
    <motion.div
      variants={variants[variant]}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Parallax wrapper for scroll-based movement
function ParallaxWrapper({
  children,
  className = '',
  speed = 0.5,
  direction = 'up'
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const distance = 100 * speed;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'up' ? [distance, -distance] : [-distance, distance]
  );
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? [distance, -distance] : [-distance, distance]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y: direction === 'up' || direction === 'down' ? y : undefined, x: direction === 'left' || direction === 'right' ? x : undefined }}>
        {children}
      </motion.div>
    </div>
  );
}

// Text Split Animation - reveals text word by word
function TextSplitReveal({
  text,
  className = '',
  delay = 0,
  staggerDelay = 0.05
}: {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const words = text.split(' ');

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.5,
              delay: delay + i * staggerDelay,
              ease: [0.25, 0.4, 0.25, 1]
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Fade-in wrapper (original - keep for compatibility)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function FadeIn({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Apple-style Word-by-word Text Reveal
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TextReveal({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.3'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className} style={{ lineHeight: 1.8 }}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return <TextRevealWord key={`${word}-${i}`} word={word} range={[start, end]} progress={scrollYProgress} />;
      })}
    </p>
  );
}

function TextRevealWord({ word, range, progress }: { word: string; range: [number, number]; progress: any }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const blur = useTransform(progress, range, [2, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return (
    <motion.span style={{ opacity, filter, display: 'inline-block', marginRight: '0.3em', color: '#334155' }}>
      {word}
    </motion.span>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Scale on Scroll — element scales up as it enters viewport
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ScaleOnScroll({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.4, 0.25, 1], type: 'spring', stiffness: 100 }}
      className={className}>
      {children}
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Shimmer Card — sweep shine effect on entry
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ShimmerCard({ children, className = '', style = {}, delay = 0 }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={`relative overflow-hidden ${className}`} style={style}>
      {children}
      {inView && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 1.2, delay: delay + 0.3, ease: 'easeInOut' }}
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)', width: '50%' }}
        />
      )}
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Slide In — directional slide with optional rotation
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function SlideIn({ children, className = '', from = 'left', delay = 0, rotate = 0 }: { children: React.ReactNode; className?: string; from?: 'left' | 'right'; delay?: number; rotate?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const xStart = from === 'left' ? -60 : 60;
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: xStart, rotate }}
      animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NAVBAR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 30); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn); }, []);
  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" style={{
      background: scrolled ? 'var(--color-background)' : 'transparent',
      backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.05)' : 'none',
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={LOGO_ICON} alt="CXI" className="h-9 w-auto" />
          <span className="text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.2rem' }}>
            CodeXa<span style={{ color: 'currentColor' }}>.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="text-[0.85rem] font-medium transition-colors hover:text-blue-600 dark:text-blue-400 text-muted-foreground">{l.label}</a>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle size="sm" />
          <Link to="/crm/login" className="text-[0.85rem] font-medium px-4 py-2 rounded-lg border transition-all hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 text-blue-600 dark:text-blue-400 border-indigo-100 dark:border-indigo-900/50">CRM Login</Link>
          <a href="#contact" className="text-[0.85rem] font-semibold px-5 py-2.5 rounded-lg text-white transition-all hover:shadow-lg" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', boxShadow: '0 2px 10px rgba(79,70,229,0.3)' }}>Get Quote</a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-foreground">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>

      {/* Mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden border-t" style={{ background: 'rgba(255,255,255,0.98)', borderColor: '#f1f5f9' }}>
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="py-2.5 text-sm font-medium border-b" style={{ color: '#374151', borderColor: '#f8fafc' }}>{l.label}</a>
              ))}
              <a href="#contact" className="mt-3 text-sm font-semibold text-center py-2.5 rounded-lg text-white bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600">Get a Quote</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  // Multi-speed parallax for blobs
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  // Logo shrinks on scroll
  const logoScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.6]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  // Scroll indicator fades out
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-background dark:bg-slate-900" style={{ minHeight: '100vh' }}>
      {/* Subtle animated gradient overlay */}
      <div className="absolute inset-0 opacity-10 dark:opacity-40">
        <div className="absolute inset-0 hidden dark:block" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1e293b 0%, #0f172a 50%, #020617 100%)' }} />
        <div className="absolute inset-0 block dark:hidden" style={{ background: 'radial-gradient(ellipse at 50% 0%, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)' }} />
        <motion.div
          style={{ y: blob1Y }}
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-1/4 w-[450px] h-[450px] rounded-full blur-3xl opacity-60 dark:opacity-100"
        >
          <div className="w-full h-full rounded-full bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600" />
        </motion.div>
        <motion.div
          style={{ y: blob2Y }}
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-60 dark:opacity-100"
        >
          <div className="w-full h-full rounded-full bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600" />
        </motion.div>
        <motion.div
          style={{ y: blob3Y }}
          className="absolute top-[40%] right-[30%] w-[300px] h-[300px] rounded-full blur-3xl opacity-40 dark:opacity-30"
        >
          <div className="w-full h-full rounded-full" style={{ background: 'radial-gradient(circle, #818cf820, transparent 70%)' }} />
        </motion.div>
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      <motion.div style={{ y, opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 sm:pt-36 pb-20">
        {/* Logo with scroll-driven scale-down */}
        <motion.div style={{ scale: logoScale, opacity: logoOpacity }} className="text-center mb-10">
          <motion.img src={LOGO_ICON} alt="CXI Logo" className="mx-auto" style={{ height: '160px', width: 'auto' }}
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text Content */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-slate-200 dark:border-white/20 bg-slate-100/50 dark:bg-white/5">
              <Sparkles size={14} className="text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400">CodeXa Infotech LLP</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              We Craft Digital{' '}
              <span className="text-blue-600 dark:text-blue-400 dark:from-indigo-400 dark:to-primary-400">Solutions</span>{' '}
              That Drive Growth
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="mt-5 max-w-lg text-slate-600 dark:text-slate-400" style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
              From enterprise-grade web apps to AI-powered solutions — we help ambitious businesses ship faster, scale smarter, and grow beyond limits.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <motion.a href="#contact" whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(79,70,229,0.45)' }} whileTap={{ scale: 0.97 }} className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-colors" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', boxShadow: '0 4px 20px rgba(79,70,229,0.35)' }}>
                  Start Your Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </MagneticWrapper>
              <MagneticWrapper>
                <motion.a href="#portfolio" whileHover={{ scale: 1.05, background: 'rgba(79,70,229,0.1)' }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border border-border text-foreground hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
                  <Play size={14} className="text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400" /> View Our Work
                </motion.a>
              </MagneticWrapper>
            </motion.div>

            {/* Mini stats */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 flex gap-8">
              {[{ n: '50+', l: 'Projects' }, { n: '30+', l: 'Clients' }, { n: '100%', l: 'Satisfaction' }].map((s) => (
                <div key={s.l}>
                  <div className="text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem' }}>{s.n}</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 dark:text-slate-400">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Staggered Bento Grid with fly-in */}
          <div className="hidden lg:grid grid-cols-2 gap-3">
            {[
              { icon: Code2, title: 'Web Apps', color: '#2563eb', bg: 'bg-blue-500/10', desc: 'React & Next.js' },
              { icon: Smartphone, title: 'Mobile', color: '#059669', bg: 'bg-emerald-500/10', desc: 'iOS & Android' },
              { icon: Brain, title: 'AI / ML', color: '#9333ea', bg: 'bg-purple-500/10', desc: 'Automation' },
              { icon: Globe, title: 'Enterprise', color: '#0891b2', bg: 'bg-cyan-500/10', desc: 'Scalable CRM' },
            ].map((item, i) => (
              <motion.div key={item.title}
                initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -5 : 5, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.25, 0.4, 0.25, 1] }}>
                <GlowCard className="rounded-[2rem] bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl border border-white/50 dark:border-slate-700/30 shadow-xl overflow-hidden group">
                  <motion.div whileHover={{ scale: 1.02 }} className="p-7 rounded-[2rem]">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.bg} shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      <item.icon size={24} style={{ color: item.color }} />
                    </div>
                    <h4 className="text-base font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h4>
                    <p className="text-xs mt-2 text-slate-600 dark:text-slate-400 font-medium">{item.desc}</p>
                  </motion.div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div style={{ opacity: indicatorOpacity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="text-[0.65rem] font-medium uppercase tracking-widest" style={{ color: '#475569' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={20} style={{ color: '#475569' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TRUSTED BY (social proof strip)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TrustedBy() {
  const clients = ['GS Gold', 'Satvika Organic', 'Authentix', 'CodeX Blocks', 'GS Gold', 'Satvika Organic', 'Authentix', 'CodeX Blocks'];
  return (
    <section className="py-6 border-y overflow-hidden border-border bg-background dark:border-slate-800 dark:bg-slate-900 w-full">
      <div className="flex items-center gap-6 mb-4 justify-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">Trusted by businesses across India</span>
      </div>
      <div className="relative w-full overflow-hidden flex" style={{ maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
        <motion.div
          className="flex gap-16 items-center px-8"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          {/* Double the list to make seamless loop */}
          {[...clients, ...clients, ...clients].map((name, i) => (
            <span key={`${name}-${i}`} className="text-xl font-bold whitespace-nowrap text-slate-400 dark:text-slate-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{name}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SERVICES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const services = [
  { icon: Code2, title: 'Web & Software Development', desc: 'Custom websites, SaaS platforms, and web applications built with React, Next.js, Node.js, and modern tech stacks.', color: 'currentColor', bg: '#eef2ff', features: ['React / Next.js', 'Node.js', 'APIs'] },
  { icon: Smartphone, title: 'App Development', desc: 'Cross-platform iOS & Android mobile apps with React Native and Flutter delivering smooth, native experiences.', color: 'currentColor', bg: '#f5f3ff', features: ['React Native', 'Flutter', 'PWA'] },
  { icon: TrendingUp, title: 'Digital Marketing', desc: 'SEO, social media marketing, paid ads, and content strategy that drives traffic, leads, and revenue.', color: '#0891b2', bg: '#ecfeff', features: ['SEO & SEM', 'Social', 'Ads'] },
  { icon: Brain, title: 'AI Solutions', desc: 'Intelligent chatbots, ML integrations, and automation tools that supercharge your business operations.', color: '#9333ea', bg: '#faf5ff', features: ['Chatbots', 'ML', 'Automation'] },
  { icon: Camera, title: 'Digital Creation', desc: 'Professional photography, videography, and post-production for events, weddings, and brand campaigns.', color: '#d97706', bg: '#fffbeb', features: ['Photo', 'Video', 'Editing'] },
  { icon: Globe, title: 'Enterprise Solutions', desc: 'Scalable CRM, ERP, and custom enterprise systems that streamline operations and boost productivity.', color: '#059669', bg: '#ecfdf5', features: ['CRM', 'ERP', 'Cloud'] },
];

function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  // Map vertical scroll progress to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-80%']);

  return (
    <section id="services" ref={containerRef} className="relative h-[400vh] bg-slate-50 dark:bg-slate-950">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-50 dark:opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)', backgroundSize: '24px 24px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full mb-10 mt-16">
          <FadeIn>
            <div className="text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-blue-600 dark:text-blue-400 bg-indigo-50 border border-indigo-100 dark:text-blue-600 dark:text-blue-400 dark:bg-indigo-900/30 dark:border-indigo-800/50">Our Services</span>
              <h2 className="mt-5 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>What We Do Best</h2>
              <p className="mt-2 max-w-xl text-slate-700 dark:text-slate-400" style={{ fontSize: '1rem', lineHeight: 1.7 }}>End-to-end digital solutions tailored to elevate your business.</p>
            </div>
          </FadeIn>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-4 sm:px-6 md:px-20 -mx-[20%] w-[250vw] sm:w-[200vw] lg:w-[150vw]">
          {services.map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} index={i} progress={scrollYProgress} total={services.length} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Sub-component for individual horizontal scroll cards to calculate their own local progress
function ServiceCard({ svc, index, progress, total }: { svc: any, index: number, progress: any, total: number }) {
  // Calculate when this specific card should be centered
  const centerPoint = index / (total - 1);
  const cardScale = useTransform(progress, [centerPoint - 0.2, centerPoint, centerPoint + 0.2], [0.85, 1, 0.85]);
  const cardOpacity = useTransform(progress, [centerPoint - 0.2, centerPoint, centerPoint + 0.2], [0.4, 1, 0.4]);
  const cardShadow = useTransform(progress, [centerPoint - 0.1, centerPoint, centerPoint + 0.1], ['0 10px 30px rgba(0,0,0,0.0)', '0 20px 50px rgba(0,0,0,0.06)', '0 10px 30px rgba(0,0,0,0.0)']);

  return (
    <motion.div style={{ scale: cardScale, opacity: cardOpacity, boxShadow: cardShadow }} className="bg-card rounded-3xl overflow-hidden border border-border relative flex-shrink-0 w-[320px] sm:w-[400px] lg:w-[500px]">
      <div className="h-1.5 w-full" />
      <div className="p-8 sm:p-10">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 relative z-10" style={{ background: svc.bg }}>
          <svc.icon size={28} style={{ color: svc.color }} />
        </div>
        <h3 className="text-2xl font-bold mb-3 relative z-10 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{svc.title}</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 relative z-10">{svc.desc}</p>

        <div className="grid sm:grid-cols-2 gap-3 mb-6 relative z-10">
          {[...svc.features, 'Dedicated Support', 'Custom Architecture'].map(f => (
            <div key={f} className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-card dark:bg-slate-800/50">
              <CheckCircle size={16} className="shrink-0" style={{ color: svc.color }} />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{f}</span>
            </div>
          ))}
        </div>

        <motion.a href="#contact" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold relative z-10 mt-auto" style={{ background: `linear-gradient(135deg, ${svc.color}, ${svc.color}cc)`, boxShadow: `0 4px 15px ${svc.color}33` }}>
          Get Started <ArrowRight size={15} />
        </motion.a>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-[0.07] -mr-20 -mt-20 pointer-events-none" style={{ background: svc.color }}></div>
    </motion.div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PORTFOLIO
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const projects = [
  { name: 'Authentix', tag: 'Blockchain + AI', desc: 'Decentralized skill verification platform with Soulbound Tokens on BNB Smart Chain.', tech: ['Next.js', 'Solidity', 'MongoDB'], image: 'https://images.unsplash.com/photo-1660836814985-8523a0d713b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwY3J5cHRvY3VycmVuY3klMjB3ZWIzJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzM0ODAzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080', color: 'currentColor' },
  { name: 'GS Gold', tag: 'Luxury Website', desc: 'Premium jewellery website with live gold rates and interactive product showcases.', tech: ['React', 'Node.js', 'TypeScript'], image: 'https://images.unsplash.com/photo-1758995116121-60090f17ae20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwamV3ZWxyeSUyMGVsZWdhbnR8ZW58MXx8fHwxNzczNDIzNTExfDA&ixlib=rb-4.1.0&q=80&w=1080', color: '#d97706' },
  { name: 'Satvika Organic', tag: 'E-Commerce', desc: 'Multi-lingual e-commerce app supporting English and Marathi with full shopping flow.', tech: ['React', 'Vite', 'i18n'], image: 'https://images.unsplash.com/photo-1768987439370-bd60d3d0b28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBvbmxpbmUlMjBzaG9wcGluZyUyMG1vYmlsZSUyMGFwcHxlbnwxfHx8fDE3NzM0ODAzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080', color: '#059669' },
  { name: 'CodeX Blocks', tag: 'EdTech', desc: 'Visual programming environment for kids inspired by Scratch, built with Google Blockly.', tech: ['React', 'Blockly', 'Web Audio'], image: 'https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwY29kaW5nJTIwZWR1Y2F0aW9uJTIwcHJvZ3JhbW1pbmd8ZW58MXx8fHwxNzczNDgwMzAzfDA&ixlib=rb-4.1.0&q=80&w=1080', color: '#0891b2' },
];

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  return (
    <section id="portfolio" className="py-20 bg-background dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-blue-600 dark:text-blue-400 bg-indigo-50 border border-indigo-100 dark:text-blue-600 dark:text-blue-400 dark:bg-indigo-900/30 dark:border-indigo-800/50">Portfolio</span>
            <h2 className="mt-5 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>Featured Projects</h2>
            <p className="mt-3 max-w-2xl mx-auto text-slate-600 dark:text-slate-400" style={{ fontSize: '1rem', lineHeight: 1.7 }}>Real results for real clients — here's a selection of our recent work.</p>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ScaleOnScroll key={p.name} delay={i * 0.12 + (i % 2 === 1 ? 0.08 : 0)}>
              <TiltCard>
                <motion.div onClick={() => setSelectedProject(p)} whileHover={{ y: -5, boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }} className="group rounded-2xl overflow-hidden h-full cursor-pointer bg-card dark:bg-slate-800/50 border border-border dark:border-slate-700/50 hover:shadow-xl transition-all" style={{ transform: 'translateZ(20px)' }}>
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    {/* Ken Burns slow zoom */}
                    <motion.div className="w-full h-full" whileInView={{ scale: 1.08 }} initial={{ scale: 1 }} transition={{ duration: 8, ease: 'linear' }} viewport={{ once: true }}>
                      <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    <span className="absolute top-3 left-3 text-[0.7rem] font-semibold px-2.5 py-1 rounded-full text-white" style={{ background: p.color }}>{p.tag}</span>
                    <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out p-4" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.4))' }}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Layers size={12} className="text-white/70" />
                        <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-white/80">View Case Study</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="font-bold text-lg text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{p.name}</h3>
                      <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: p.color }} />
                    </div>
                    <p className="text-sm leading-relaxed mb-3 text-slate-600 dark:text-slate-400">{p.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => <span key={t} className="text-[0.7rem] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </ScaleOnScroll>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md" onClick={() => setSelectedProject(null)}>
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} onClick={e => e.stopPropagation()} className="bg-card rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto overscroll-contain shadow-2xl relative" data-lenis-prevent="true">
              <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 z-10 p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-sm rounded-full hover:bg-white dark:hover:bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white transition-colors"><X size={20} /></button>
              <div className="relative h-64 sm:h-80 bg-slate-100 dark:bg-card dark:bg-slate-800">
                <ImageWithFallback src={selectedProject.image} alt={selectedProject.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[0.7rem] font-semibold px-2.5 py-1 rounded-full text-white mb-3 inline-block" style={{ background: selectedProject.color }}>{selectedProject.tag}</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>{selectedProject.name}</h2>
                </div>
              </div>
              <div className="p-6 md:p-10">
                <h3 className="text-lg font-bold mb-3 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>The Challenge</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">Building {selectedProject.name} required overcoming significant technical and design challenges to deliver a seamless, high-performance experience that met all client requirements. {selectedProject.desc}</p>
                <h3 className="text-lg font-bold mb-3 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>The Solution</h3>
                <ul className="space-y-3 mb-8 text-slate-600 dark:text-slate-400">
                  <li className="flex gap-3"><CheckCircle size={20} className="text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" /> High-performance custom architecture built with {selectedProject.tech.join(', ')}</li>
                  <li className="flex gap-3"><CheckCircle size={20} className="text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" /> Responsive, mobile-first design system with premium micro-interactions</li>
                  <li className="flex gap-3"><CheckCircle size={20} className="text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" /> Optimized for speed, automated SEO, and maximum conversion rates</li>
                </ul>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 flex flex-wrap justify-center sm:justify-between items-center gap-6 mb-8 border border-indigo-100 dark:border-indigo-800/50">
                  {[{ n: '50+', l: 'Projects' }, { n: '30+', l: 'Clients' }, { n: '100%', l: 'Satisfaction' }].map(s => (
                    <div key={s.l} className="text-center sm:text-left">
                      <div className="text-2xl font-black text-indigo-900 dark:text-indigo-300" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.n}</div>
                      <div className="text-[0.65rem] font-bold text-blue-600 dark:text-blue-400 dark:text-blue-600 dark:text-blue-400 uppercase tracking-widest">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <a href="#contact" onClick={() => setSelectedProject(null)} className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-semibold transition-all hover:shadow-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600">Start A Similar Project <ArrowRight size={18} /></a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ABOUT / STATS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function CountUp({ to, duration = 2 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => { if (!inView) return; const s = Date.now(); const step = () => { const p = Math.min((Date.now() - s) / 1000 / duration, 1); setCount(Math.round(p * to)); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, [inView, to, duration]);
  return <span ref={ref}>{count}</span>;
}

function About() {
  const aboutRef = useRef(null);
  const { scrollYProgress: aboutScroll } = useScroll({ target: aboutRef, offset: ['start end', 'end start'] });
  const bgBlur = useTransform(aboutScroll, [0, 0.3], [0, 6]);
  const bgBlurFilter = useMotionTemplate`blur(${bgBlur}px)`;

  return (
    <section id="about" ref={aboutRef} className="py-20 relative overflow-hidden bg-slate-50 dark:bg-background dark:bg-slate-900 text-foreground">
      <motion.div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(79,70,229,0.06) 1px, transparent 0)', backgroundSize: '24px 24px', filter: bgBlurFilter }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left — About text slides in from left */}
          <SlideIn from="left">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-blue-600 dark:text-blue-400 bg-indigo-50 border border-indigo-100 dark:text-blue-600 dark:text-blue-400 dark:bg-indigo-900/30 dark:border-indigo-800/50">About CodeXa</span>
              <h2 className="mt-5 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>Built in Pune. Trusted Globally.</h2>
              <TextReveal text="CodeXa Infotech LLP is a full-service digital agency based in Pune, Maharashtra. We combine cutting-edge technology with creative design to deliver solutions that help businesses grow." className="mt-4 text-slate-600 dark:text-slate-400" />
              <TextReveal text="Whether it's a startup MVP, enterprise CRM, or a complete digital transformation — our team of engineers, designers, and marketers work together to bring your vision to life." className="mt-3 text-slate-600 dark:text-slate-400" />
              <div className="mt-6 flex flex-wrap gap-3">
                {['ISO Certified', 'NDA Protected', '24/7 Support', 'Agile Process'].map((b, i) => (
                  <motion.div key={b} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-card border border-border text-foreground">
                    <CheckCircle size={12} style={{ color: '#059669' }} /> {b}
                  </motion.div>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Right — Stats grid slides in from right */}
          <SlideIn from="right" delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: 50, suffix: '+', label: 'Projects Delivered', icon: BarChart3, color: 'currentColor', bg: '#eef2ff' },
                { value: 30, suffix: '+', label: 'Happy Clients', icon: Users, color: 'currentColor', bg: '#f5f3ff' },
                { value: 3, suffix: '+', label: 'Years Experience', icon: Star, color: '#0891b2', bg: '#ecfeff' },
                { value: 100, suffix: '%', label: 'Client Satisfaction', icon: CheckCircle, color: '#059669', bg: '#ecfdf5' },
              ].map((s, i) => (
                <ScaleOnScroll key={s.label} delay={i * 0.1}>
                  <GlowCard className="rounded-2xl bg-white dark:bg-card dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50" style={{ backdropFilter: 'blur(8px)', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                    <motion.div whileHover={{ y: -4 }} className="p-5 text-center">
                      <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5 }} className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: s.bg }}>
                        <s.icon size={20} style={{ color: s.color }} />
                      </motion.div>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '2rem', color: s.color }}><CountUp to={s.value} />{s.suffix}</div>
                      <div className="text-xs font-medium mt-1 text-slate-600 dark:text-slate-400">{s.label}</div>
                    </motion.div>
                  </GlowCard>
                </ScaleOnScroll>
              ))}
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PROCESS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const steps = [
  { n: '01', title: 'Discover', desc: 'We dive deep into your goals, audience, and requirements.', icon: Cpu, color: 'currentColor', bg: '#eef2ff' },
  { n: '02', title: 'Design', desc: 'Pixel-perfect wireframes and interactive prototypes.', icon: Sparkles, color: 'currentColor', bg: '#f5f3ff' },
  { n: '03', title: 'Develop', desc: 'Production-grade code with rigorous testing.', icon: Code2, color: '#0891b2', bg: '#ecfeff' },
  { n: '04', title: 'Deploy', desc: 'Launch and ongoing support for continuous growth.', icon: TrendingUp, color: '#059669', bg: '#ecfdf5' },
];

function Process() {
  const processRef = useRef(null);
  const { scrollYProgress: processProgress } = useScroll({ target: processRef, offset: ['start 0.8', 'end 0.5'] });
  const lineHeight = useTransform(processProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" ref={processRef} className="py-20 bg-slate-50 dark:bg-background dark:bg-slate-900 relative">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 dark:from-slate-800/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-blue-600 dark:text-blue-400 bg-indigo-50 border border-indigo-100 dark:text-blue-600 dark:text-blue-400 dark:bg-indigo-900/30 dark:border-indigo-800/50">Process</span>
            <h2 className="mt-5 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>How We Work</h2>
            <p className="mt-3 max-w-xl mx-auto text-slate-600 dark:text-slate-400" style={{ fontSize: '1rem', lineHeight: 1.7 }}>A proven 4-step process from idea to launch.</p>
          </div>
        </FadeIn>
        <div className="relative">
          {/* Scroll-driven vertical progress line (desktop only) */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-slate-300 dark:bg-slate-100 dark:bg-slate-700">
            <motion.div className="w-full origin-top" style={{ height: lineHeight, background: 'linear-gradient(180deg, #4f46e5, #7c3aed, #06b6d4, #059669)' }} />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScaleOnScroll key={s.n} delay={i * 0.15}>
                <motion.div whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} transition={{ type: 'spring', stiffness: 300 }} className="relative p-6 rounded-2xl h-full bg-card backdrop-blur-sm border border-border" style={{ borderTop: `3px solid ${s.color}` }}>
                  <div className="text-3xl font-black mb-3 text-slate-700 dark:text-slate-300 dark:text-slate-600" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.n}</div>
                  <motion.div whileInView={{ boxShadow: [`0 0 0 0 ${s.color}00`, `0 0 0 8px ${s.color}22`, `0 0 0 0 ${s.color}00`] }} viewport={{ once: true }} transition={{ duration: 2, repeat: 1, delay: i * 0.3 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-[.dark]:hidden" style={{ background: s.bg }}>
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <s.icon size={20} style={{ color: s.color }} />
                    </motion.div>
                  </motion.div>
                  <motion.div whileInView={{ boxShadow: [`0 0 0 0 ${s.color}00`, `0 0 0 8px ${s.color}22`, `0 0 0 0 ${s.color}00`] }} viewport={{ once: true }} transition={{ duration: 2, repeat: 1, delay: i * 0.3 }}
                    className="hidden w-10 h-10 rounded-xl items-center justify-center mb-3 group-[.dark]:flex" style={{ background: `${s.color}15` }}>
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <s.icon size={20} style={{ color: s.color }} />
                    </motion.div>
                  </motion.div>
                  <h3 className="font-bold mb-2 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400" style={{ lineHeight: 1.6 }}>{s.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                      <motion.div animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                        <ChevronRight size={16} style={{ color: s.color }} />
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              </ScaleOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CLIENT SUCCESS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ClientSuccess() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-background dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 dark:from-slate-800/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <FadeIn>
          <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-slate-700/80 dark:text-white/80 bg-slate-200/50 dark:bg-white/10 border border-slate-300/50 dark:border-white/20">Client Success</span>
          <h2 className="mt-5 mb-14 text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>Driving Real Business Results</h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          {[
            { label: 'Platform Uptime', stat: '99.99%', desc: 'Ensuring zero disruption to business operations.', color: 'currentColor' },
            { label: 'Revenue Growth', stat: '3x', desc: 'Average client growth post-launch.', color: 'currentColor' },
            { label: 'Time to Market', stat: '-40%', desc: 'Faster delivery using our optimized frameworks.', color: '#06b6d4' }
          ].map((s, i) => (
            <ShimmerCard key={s.label} delay={i * 0.15} className="rounded-2xl h-full bg-white dark:bg-card dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50">
              <motion.div whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} transition={{ type: 'spring', stiffness: 300 }} className="p-8 rounded-2xl h-full">
                <motion.div initial={{ scale: 0.5, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 + 0.2 }} className="text-4xl font-black mb-3" style={{ color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>{s.stat}</motion.div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">{s.label}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">{s.desc}</p>
              </motion.div>
            </ShimmerCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTACT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', projectType: '', budget: '', message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); setForm({ name: '', company: '', email: '', projectType: '', budget: '', message: '' }); };
  const inp: React.CSSProperties = { background: 'rgba(255,255,255,0.5)', color: '#0f172a', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', borderRadius: '0.75rem', padding: '0.7rem 0.9rem', fontSize: '0.875rem', width: '100%', fontFamily: "'Inter', sans-serif" };

  return (
    <section id="contact" className="py-20 overflow-hidden bg-slate-50 dark:bg-background dark:bg-slate-900 relative">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 dark:from-slate-800/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-slate-700/80 dark:text-white/80 bg-slate-200/50 dark:bg-white/10 border border-slate-300/50 dark:border-white/20">Contact</span>
            <h2 className="mt-5 text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>Let's Build Something Great</h2>
            <p className="mt-3 max-w-xl mx-auto text-slate-600 dark:text-slate-400" style={{ fontSize: '1rem', lineHeight: 1.7 }}>Have a project in mind? Drop us a message and we'll get back within 24 hours.</p>
          </div>
        </FadeIn>
        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Info cards slide in from left */}
          <SlideIn from="left" className="lg:col-span-2">
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'hello@codexa.in', color: 'currentColor' },
                { icon: Phone, label: 'Phone', value: '+91 98765 43210', color: 'currentColor' },
                { icon: MapPin, label: 'Office', value: 'Pune, Maharashtra, India', color: '#0891b2' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-card dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}15` }}><c.icon size={16} style={{ color: c.color }} /></div>
                  <div>
                    <div className="text-[0.7rem] font-medium text-slate-600 dark:text-slate-400">{c.label}</div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{c.value}</div>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {['ISO Certified', 'NDA Protected', '24/7 Support'].map((b) => (
                  <span key={b} className="flex items-center gap-1 text-[0.7rem] font-medium px-2 py-1 rounded-md bg-white dark:bg-card dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/50">
                    <Shield size={10} className="text-blue-600 dark:text-blue-400" /> {b}
                  </span>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Form slides in from right with a slight 3D rotation fold */}
          <SlideIn from="right" delay={0.15} rotate={2} className="lg:col-span-3">
            <div className="p-6 rounded-2xl relative overflow-hidden bg-white dark:bg-card dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 dark:bg-white/10 rounded-full blur-3xl opacity-50 -mr-20 -mt-20 pointer-events-none" />
              {sent ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12 relative z-10">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 bg-green-500/20"><CheckCircle size={28} className="text-green-400" /></div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Message Sent!</h3>
                  <p className="text-sm mt-1 text-slate-600 dark:text-slate-400">We'll reply within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-4 relative z-10">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-slate-600 dark:text-slate-400">Name</label>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" style={inp} onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-slate-600 dark:text-slate-400">Company</label>
                      <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company Name" style={inp} onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-slate-600 dark:text-slate-400">Email</label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" style={inp} onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5 text-slate-600 dark:text-slate-400">Project Type</label>
                      <select required value={form.projectType} onChange={(e) => setForm({ ...form, projectType: e.target.value })} style={{ ...inp, appearance: 'none' as const }} onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}>
                        <option value="">Select an option</option>
                        {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5 text-slate-600 dark:text-slate-400">Budget</label>
                    <select required value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} style={{ ...inp, appearance: 'none' as const }} onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}>
                      <option value="">Select a range</option>
                      <option value="< $5k">Under $5k</option>
                      <option value="$5k - $10k">$5k - $10k</option>
                      <option value="$10k - $25k">$10k - $25k</option>
                      <option value="$25k+">$25k+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5 text-slate-600 dark:text-slate-400">Message</label>
                    <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your project..." style={{ ...inp, resize: 'none' }} onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'} />
                  </div>
                  <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(79,70,229,0.45)' }} whileTap={{ scale: 0.97 }} className="w-full py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', boxShadow: '0 2px 10px rgba(79,70,229,0.3)' }}>
                    Send Message <ArrowRight size={15} />
                  </motion.button>
                </form>
              )}
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DIGITAL MARKETING EDUCATION & QUIZ SECTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function DigitalMarketingSection() {
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz'>('learn');
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<typeof marketingResults[0] | null>(null);

  const dmComponents = [
    {
      icon: TrendingUp,
      title: 'SEO (Search Engine Optimization)',
      desc: 'Optimize your website to rank higher on Google and attract organic traffic without paying for ads.',
      color: '#10b981'
    },
    {
      icon: Globe,
      title: 'Content Marketing',
      desc: 'Create valuable blogs, videos, and guides that educate your audience and build trust.',
      color: '#3b82f6'
    },
    {
      icon: Smartphone,
      title: 'Social Media Marketing',
      desc: 'Engage with customers on Instagram, LinkedIn, Facebook, and build a community around your brand.',
      color: '#ec4899'
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      desc: 'Nurture leads with personalized email campaigns that convert subscribers into customers.',
      color: '#f59e0b'
    },
    {
      icon: BarChart3,
      title: 'PPC Advertising',
      desc: 'Pay-per-click ads on Google and social platforms to get immediate visibility and targeted traffic.',
      color: '#8b5cf6'
    },
    {
      icon: Star,
      title: 'Influencer Marketing',
      desc: 'Partner with industry influencers to reach new audiences and build credibility.',
      color: '#ef4444'
    },
  ];

  const quizQuestions = [
    {
      question: "What's your primary business goal?",
      options: [
        { id: 'awareness', text: 'Increase brand awareness', icon: Globe },
        { id: 'leads', text: 'Generate more leads', icon: Users },
        { id: 'sales', text: 'Boost sales quickly', icon: TrendingUp },
        { id: 'loyalty', text: 'Build customer loyalty', icon: Star },
      ]
    },
    {
      question: "What's your current biggest challenge?",
      options: [
        { id: 'visibility', text: 'Not enough people know us', icon: Search },
        { id: 'engagement', text: 'Low social media engagement', icon: MessageCircle },
        { id: 'conversion', text: 'Visitors not converting', icon: Target },
        { id: 'budget', text: 'Limited marketing budget', icon: Wallet },
      ]
    },
    {
      question: "How would you describe your target audience?",
      options: [
        { id: 'b2b', text: 'Other businesses (B2B)', icon: Building2 },
        { id: 'young', text: 'Young consumers (18-34)', icon: Sparkles },
        { id: 'professional', text: 'Working professionals', icon: Briefcase },
        { id: 'local', text: 'Local community', icon: MapPin },
      ]
    },
  ];

  const marketingResults = [
    {
      title: 'SEO & Content Strategy',
      description: 'Focus on long-term organic growth through valuable content and search optimization.',
      tactics: ['Blog weekly', 'Optimize for keywords', 'Build backlinks', 'Create video content'],
      timeline: '3-6 months for significant results',
      icon: TrendingUp,
      color: '#10b981'
    },
    {
      title: 'Social Media & Influencer',
      description: 'Build brand awareness and community through engaging social content and partnerships.',
      tactics: ['Daily Instagram posts', 'Influencer collaborations', 'User-generated content', 'Live sessions'],
      timeline: '1-3 months for engagement growth',
      icon: Smartphone,
      color: '#ec4899'
    },
    {
      title: 'PPC & Performance Marketing',
      description: 'Drive immediate results with targeted paid advertising across Google and social platforms.',
      tactics: ['Google Ads campaigns', 'Retargeting ads', 'Landing page optimization', 'A/B testing'],
      timeline: 'Immediate results, optimize continuously',
      icon: BarChart3,
      color: '#8b5cf6'
    },
    {
      title: 'Email & CRM Marketing',
      description: 'Nurture relationships and maximize customer lifetime value through personalized communication.',
      tactics: ['Weekly newsletters', 'Automation sequences', 'Segmentation', 'Loyalty programs'],
      timeline: 'Builds momentum over 2-4 months',
      icon: Mail,
      color: '#f59e0b'
    },
  ];

  const handleQuizAnswer = (answer: string) => {
    const newAnswers = [...quizAnswers, answer];
    setQuizAnswers(newAnswers);

    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Calculate result
      const resultIndex = Math.floor(Math.random() * marketingResults.length);
      setQuizResult(marketingResults[resultIndex]);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  return (
    <section id="digital-marketing" className="py-20 bg-slate-50 dark:bg-background dark:bg-slate-900 relative">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 dark:from-slate-800/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-slate-700/80 dark:text-white/80 bg-slate-200/50 dark:bg-white/10 border border-slate-300/50 dark:border-white/20">
              Digital Marketing Mastery
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              What is Digital Marketing?
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Digital marketing is the art and science of promoting your business online.
              Unlike traditional marketing, it allows you to reach your exact audience,
              measure every result, and optimize in real-time for maximum ROI.
            </p>
          </div>
        </FadeIn>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-xl bg-white dark:bg-card dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50">
            <button
              onClick={() => setActiveTab('learn')}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'learn'
                ? 'bg-slate-100 dark:bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              Learn the Basics
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'quiz'
                ? 'bg-slate-100 dark:bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              Find Your Strategy
            </button>
          </div>
        </div>

        {/* Learn Tab Content */}
        {activeTab === 'learn' && (
          <div className="space-y-16">
            {/* Importance Section */}
            <SlideIn from="left">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Why Digital Marketing Matters in 2025
                  </h3>
                  <div className="space-y-4">
                    {[
                      { stat: '5.3 Billion', label: 'People online daily', desc: 'Your customers are already there. Are you?' },
                      { stat: '73%', label: 'Higher ROI than traditional', desc: 'Digital campaigns deliver measurable results' },
                      { stat: '24/7', label: 'Always working', desc: 'Your website and content never sleep' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-card dark:bg-slate-800/50 border border-border dark:border-slate-700/50">
                        <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{item.stat}</div>
                        <div>
                          <div className="font-semibold text-foreground">{item.label}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-8 flex items-center justify-center border border-border dark:border-slate-700/50">
                    <div className="text-white text-center">
                      <Globe size={80} className="mx-auto mb-4 text-cyan-400" />
                      <div className="text-4xl font-bold">Global Reach</div>
                      <div className="text-slate-600 dark:text-slate-400 mt-2">Local Impact</div>
                    </div>
                  </div>
                </div>
              </div>
            </SlideIn>

            {/* Components Grid */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                The Complete Digital Marketing Toolkit
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dmComponents.map((comp, i) => (
                  <ScaleOnScroll key={i} delay={i * 0.1}>
                    <div className="h-full p-6 rounded-2xl bg-card dark:bg-slate-800/50 border border-border dark:border-slate-700/50 hover:border-cyan-500/30 transition-all">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-[.dark]:hidden"
                        style={{ background: `${comp.color}15` }}
                      >
                        <comp.icon size={24} style={{ color: comp.color }} />
                      </div>
                      <div
                        className="hidden w-12 h-12 rounded-xl items-center justify-center mb-4 group-[.dark]:flex"
                        style={{ background: `${comp.color}15` }}
                      >
                        <comp.icon size={24} style={{ color: comp.color }} />
                      </div>
                      <h4 className="font-bold text-lg mb-2 text-foreground">{comp.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{comp.desc}</p>
                    </div>
                  </ScaleOnScroll>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="max-w-2xl mx-auto">
            {!quizResult ? (
              <div className="bg-card dark:bg-slate-800/50 rounded-3xl p-8 md:p-12 border border-border dark:border-slate-700/50">
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 mb-2">
                    <span>Question {quizStep + 1} of {quizQuestions.length}</span>
                    <span>{Math.round(((quizStep) / quizQuestions.length) * 100)}% complete</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Question */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={quizStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="text-xl md:text-2xl font-bold mb-8 text-foreground">
                      {quizQuestions[quizStep].question}
                    </h3>
                    <div className="grid gap-4">
                      {quizQuestions[quizStep].options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleQuizAnswer(option.id)}
                          className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-cyan-500 hover:bg-slate-50 dark:hover:bg-slate-100 dark:bg-slate-700/50 transition-all text-left group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-100 dark:bg-slate-700 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-500/20 flex items-center justify-center transition-colors">
                            <option.icon size={20} className="text-slate-500 dark:text-slate-400 dark:text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
                          </div>
                          <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-foreground">{option.text}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card dark:bg-slate-800/50 rounded-3xl p-8 md:p-12 border border-border dark:border-slate-700/50 text-center"
              >
                <div
                  className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center group-[.dark]:hidden"
                  style={{ background: `${quizResult.color}15` }}
                >
                  <quizResult.icon size={40} style={{ color: quizResult.color }} />
                </div>
                <div
                  className="hidden w-20 h-20 rounded-full mx-auto mb-6 items-center justify-center group-[.dark]:flex"
                  style={{ background: `${quizResult.color}15` }}
                >
                  <quizResult.icon size={40} style={{ color: quizResult.color }} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                  Your Strategy: {quizResult.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8">{quizResult.description}</p>

                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-2xl p-6 mb-8 text-left border border-slate-100 dark:border-transparent">
                  <h4 className="font-semibold text-foreground mb-4">Recommended Tactics:</h4>
                  <ul className="space-y-2">
                    {quizResult.tactics.map((tactic, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle size={16} style={{ color: quizResult.color }} />
                        {tactic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-sm text-slate-500 dark:text-slate-400 mb-8">
                  <Clock size={16} className="inline mr-2" />
                  Expected timeline: {quizResult.timeline}
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={resetQuiz}
                    className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-100 dark:bg-slate-700 transition-colors"
                  >
                    Retake Quiz
                  </button>
                  <a
                    href="#contact"
                    className="px-6 py-3 rounded-xl text-white font-semibold transition-all hover:shadow-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
                  >
                    Get Started
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// GSAP SCROLLTRIGGER CINEMATIC SECTION
// Apple-style pinned scroll with scrub animations
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function CinematicScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const sections = [section1Ref.current, section2Ref.current, section3Ref.current];

    // Create ScrollTrigger for each pinned section
    sections.forEach((section, index) => {
      if (!section) return;

      const textEl = textRefs.current[index];
      const imageEl = imageRefs.current[index];

      // Create timeline for each section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 1,
          snap: {
            snapTo: (progress) => {
              if (progress < 0.33) return 0;
              if (progress < 0.66) return 0.5;
              return 1;
            },
            duration: { min: 0.2, max: 0.5 },
            ease: 'power2.inOut'
          },
          onUpdate: (self) => {
            // Progress indicator
            const progress = self.progress;
            gsap.to(textEl, {
              opacity: progress > 0.2 && progress < 0.8 ? 1 : 0,
              y: (1 - progress) * 50,
              duration: 0.3
            });
            gsap.to(imageEl, {
              scale: 1 + progress * 0.1,
              rotation: progress * 5,
              duration: 0.3
            });
          }
        }
      });

      // Entrance animation
      tl.fromTo(textEl,
        { opacity: 0, y: 100, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.5 }
      )
        .fromTo(imageEl,
          { opacity: 0, x: 200, rotateY: 45 },
          { opacity: 1, x: 0, rotateY: 0, ease: 'power2.out', duration: 0.5 },
          '<'
        )
        // Hold
        .to({}, { duration: 0.5 })
        // Exit animation
        .to(textEl, { opacity: 0, y: -100, scale: 1.1, ease: 'power2.in', duration: 0.5 })
        .to(imageEl, { opacity: 0, x: -200, rotateY: -45, ease: 'power2.in', duration: 0.5 }, '<');
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, { scope: containerRef, dependencies: [] });

  const scrollData = [
    {
      title: 'Precision Engineering',
      subtitle: 'Every pixel matters',
      description: 'We craft digital experiences with the same precision as Apple products. Clean code, intuitive design, and flawless execution.',
      gradient: 'from-indigo-600 via-primary-600 to-cyan-600',
      icon: Cpu,
      color: '#6366f1'
    },
    {
      title: 'Seamless Integration',
      subtitle: 'It just works',
      description: 'Our solutions integrate effortlessly with your existing systems. No friction, no headaches — just smooth workflows.',
      gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
      icon: Layers,
      color: '#06b6d4'
    },
    {
      title: 'Future Ready',
      subtitle: 'Built for tomorrow',
      description: 'AI-powered, scalable architecture that grows with your business. Stay ahead of the curve with cutting-edge technology.',
      gradient: 'from-primary-600 via-pink-600 to-rose-600',
      icon: Zap,
      color: '#a855f7'
    }
  ];

  return (
    <div ref={containerRef} className="relative bg-background dark:bg-black overflow-hidden">
      {/* Progress indicator */}
      <div className="fixed top-1/2 right-8 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
        {scrollData.map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-slate-400/20 dark:bg-white/20 overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{
                transform: `scaleY(${0})`,
                transformOrigin: 'top'
              }}
            />
          </div>
        ))}
      </div>

      {scrollData.map((data, index) => (
        <div
          key={index}
          ref={index === 0 ? section1Ref : index === 1 ? section2Ref : section3Ref}
          className="h-screen w-full flex items-center justify-center relative overflow-hidden"
        >
          {/* Dynamic gradient background */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${data.gradient} opacity-20`}
          />

          {/* Animated grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px'
            }}
          />

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: data.color,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Text content */}
            <div
              ref={el => { textRefs.current[index] = el; }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-white/20"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <data.icon size={16} style={{ color: data.color }} />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: data.color }}>
                  {data.subtitle}
                </span>
              </motion.div>

              <h2
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground dark:text-white mb-6"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {data.title}
              </h2>

              <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
                {data.description}
              </p>

              <motion.div
                className="mt-8 flex items-center gap-4 justify-center lg:justify-start"
              >
                <div className="h-px flex-1 max-w-20 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/30 to-transparent" />
                <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">Scroll to explore</span>
                <div className="h-px flex-1 max-w-20 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/30 to-transparent" />
              </motion.div>
            </div>

            {/* Visual element */}
            <div
              ref={el => { imageRefs.current[index] = el; }}
              className="relative flex items-center justify-center"
            >
              <div
                className="relative w-64 h-64 md:w-80 md:h-80"
                style={{ perspective: '1000px' }}
              >
                {/* Outer ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-dashed"
                  style={{ borderColor: `${data.color}30` }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                {/* Middle ring */}
                <motion.div
                  className="absolute inset-4 rounded-full border"
                  style={{ borderColor: `${data.color}50` }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                />

                {/* Inner content */}
                <div
                  className="absolute inset-8 rounded-3xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${data.color}20, transparent)`,
                    border: `1px solid ${data.color}40`,
                    boxShadow: `0 0 60px ${data.color}20, inset 0 0 60px ${data.color}10`
                  }}
                >
                  <data.icon size={80} style={{ color: data.color }} strokeWidth={1} />
                </div>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 rounded-full blur-3xl -z-10"

                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FOOTER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Footer() {
  return (
    <footer className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border-t border-white/60 dark:border-slate-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="p-2 rounded-xl bg-blue-600 dark:bg-blue-500 group-hover:rotate-6 transition-transform">
                <img src={LOGO_ICON} alt="CXI" className="h-6 w-auto brightness-0 invert" />
              </div>
              <span className="text-2xl font-bold text-foreground tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>CodeXa<span className="text-blue-600">.</span></span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-6">
              Precision digital engineering and creative design at the intersection of innovation and human-centric experiences.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/60 dark:bg-slate-800 shadow-sm flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-all hover:-translate-y-1">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-foreground">Services</h4>
            <ul className="space-y-4">
              {['Web Design', 'Mobile Apps', 'AI Automation', 'SEO Strategy', 'Brand Identity'].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-foreground">Company</h4>
            <ul className="space-y-4">
              {['Our Work', 'Our Team', 'Our Process', 'Career', 'Contact'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-foreground">Connect</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Email</div>
                  <a href="mailto:hello@codexa.in" className="text-sm font-semibold text-foreground hover:text-blue-600 transition-colors">hello@codexa.in</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Phone</div>
                  <div className="text-sm font-semibold text-foreground">+91 98765 43210</div>
                </div>
              </div>
              <Link to="/crm/login" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-xl">
                <Shield size={14} /> CRM Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">
            © 2026 CodeXa Infotech LLP • All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[11px] font-medium text-slate-500 uppercase tracking-widest hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="text-[11px] font-medium text-slate-500 uppercase tracking-widest hover:text-blue-600 transition-colors">Terms</a>
          </div>
          <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">
            Crafted with passion in Pune, IN
          </p>
        </div>
      </div>
    </footer>
  );
}

// 
// AI CHAT WIDGET - Floating AI Assistant
// 
const mockAIResponses = [
  "I can help you with web development, mobile apps, or AI solutions. What are you looking for?",
  "Our team specializes in React, Next.js, Node.js, and AI/ML integrations. Would you like a quote?",
  "We typically deliver projects in 4-12 weeks depending on complexity. What's your timeline?",
  "You can schedule a free consultation at calendly.com/codexa. Would you like the link?",
  "Our AI-powered solutions can automate your business processes. Interested in learning more?"
];

const mockSuggestions = [
  "Tell me about your services",
  "Get a quote",
  "View portfolio",
  "Book a call",
  "AI solutions"
];

function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Welcome to CodeXa! I'm your AI assistant. How can I help you transform your business today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const randomResponse = mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)];
      setMessages(prev => [...prev, { role: 'ai', text: randomResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 rounded-3xl shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] flex items-center justify-center bg-blue-600 text-white overflow-hidden group"
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
          {isOpen ? <X size={28} /> : <Brain size={28} />}
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 40, filter: 'blur(10px)' }}
            className="fixed bottom-28 right-8 z-[100] w-[400px] max-w-[calc(100vw-4rem)] h-[600px] max-h-[calc(100vh-12rem)] bg-white/60 dark:bg-slate-900/60 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/60 dark:border-slate-700/50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Brain size={24} />
                </div>
                <div>
                  <div className="font-bold text-lg leading-none mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>CodeXa AI</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Online now</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6" data-lenis-prevent="true">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-5 py-4 rounded-[1.5rem] text-sm leading-relaxed ${msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none shadow-lg'
                    : 'bg-white/80 dark:bg-slate-800/80 backdrop-blur-md text-foreground rounded-bl-none shadow-sm border border-white/60 dark:border-slate-700/50'
                    }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md px-5 py-4 rounded-[1.5rem] rounded-bl-none shadow-sm border border-white/60 dark:border-slate-700/50">
                    <div className="flex gap-1.5">
                      {[0, 0.2, 0.4].map((d) => (
                        <motion.div key={d} animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d }} className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            <div className="px-6 py-4 bg-white/20 backdrop-blur-md flex flex-wrap gap-2">
              {mockSuggestions.slice(0, 3).map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSend(suggestion)}
                  className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full bg-white/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border-t border-white/60 dark:border-slate-700/50 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-5 py-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-white/60 dark:border-slate-700/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
              />
              <motion.button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 rounded-2xl bg-blue-600 text-white shadow-lg disabled:opacity-50"
              >
                <Send size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// 
// AI POWERED BADGE - Shows on cards/sections
// 
function AIPoweredBadge({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${className}`}
      style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', color: 'white' }}
      animate={{ opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <Zap size={12} className="fill-white" />
      AI Powered
    </motion.div>
  );
}

// 
// AI ANALYTICS DASHBOARD - Mock real-time data
// 
function AIAnalyticsTeaser() {
  const [metrics, setMetrics] = useState([
    { label: 'Projects Analyzed', value: 1247, change: '+12%', icon: BarChart3, color: '#2563eb' },
    { label: 'AI Predictions', value: 8934, change: '+89%', icon: Brain, color: '#9333ea' },
    { label: 'Efficiency Gain', value: 67, change: '+23%', suffix: '%', icon: Zap, color: '#059669' },
    { label: 'Client Satisfaction', value: 98, change: '+5%', suffix: '%', icon: Star, color: '#d97706' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(m => ({
        ...m,
        value: m.value + Math.floor(Math.random() * 2)
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-background dark:bg-slate-900 border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 blur-3xl pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <FadeInOnScroll variant="fadeUp" className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 mb-6">
            <AIPoweredBadge />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Live Analytics</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            AI-Driven Insights
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Our proprietary AI engine monitors project performance in real-time to guarantee delivery excellence.
          </p>
        </FadeInOnScroll>

        <StaggerContainer className="grid md:grid-cols-4 gap-8 mb-16" staggerDelay={0.1}>
          {metrics.map((metric) => (
            <StaggerItem key={metric.label} variant="scale">
              <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-700/30 shadow-xl group hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/60 dark:bg-slate-800 shadow-inner group-hover:scale-110 transition-transform">
                    <metric.icon size={24} style={{ color: metric.color }} />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg">{metric.change}</span>
                </div>
                <div className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {metric.value.toLocaleString()}{metric.suffix || ''}
                </div>
                <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{metric.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Live Activity Feed */}
        <FadeInOnScroll variant="fadeUp" delay={0.4}>
          <div className="bg-slate-900/95 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 border border-white/10 shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />

            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]"
                />
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-white">Advanced Engine Activity</span>
              </div>
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-white/50 tracking-widest">REAL-TIME SYNC</div>
            </div>

            <div className="space-y-4 font-mono text-[13px]">
              {[
                { time: '14:32:05', action: 'Engine optimized project requirements for Fintech SaaS', type: 'CORE' },
                { time: '14:31:42', action: 'Predicted milestone success rate: 99.4%', type: 'CALC' },
                { time: '14:30:18', action: 'Load balancing across cloud clusters complete', type: 'SYS' },
                { time: '14:29:55', action: 'Security scan identified 0 vulnerabilities in latest push', type: 'SEC' },
              ].map((log, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-slate-300 py-3 border-b border-white/5 last:border-0">
                  <span className="text-white/30 shrink-0 tracking-tighter">[{log.time}]</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-[0.1em] text-center sm:w-16">
                    {log.type}
                  </span>
                  <span className="flex-1 text-slate-200">{log.action}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}

function SmartRecommendation() {
  const [recommendation] = useState({
    title: 'Precision Recommendation Active',
    desc: 'Based on your browsing patterns, our AI suggests exploring our E-Commerce excellence.',
    service: 'E-Commerce Solutions',
    confidence: 96
  });

  return (
    <section className="py-20 bg-background dark:bg-slate-900 border-y border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-3xl p-8 md:p-10 rounded-[3rem] border border-white/60 dark:border-slate-700/50 shadow-2xl flex flex-col md:flex-row items-center gap-8 group"
        >
          <div className="w-20 h-20 rounded-3xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 flex items-center justify-center shrink-0 shadow-[0_15px_30px_-5px_rgba(37,99,235,0.4)] transition-transform group-hover:scale-110 group-hover:rotate-6">
            <Brain size={32} className="text-white" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-3">
              <AIPoweredBadge className="px-4 py-1 text-[10px] tracking-widest" />
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-24 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${recommendation.confidence}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-blue-500"
                  />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">{recommendation.confidence}% Precision</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{recommendation.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-lg">{recommendation.desc}</p>
          </div>
          <Link
            to="/services"
            className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold transition-all hover:shadow-xl hover:scale-105 active:scale-95 group/btn"
          >
            Explore Now <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Update Home page to include AI components
export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [loading]);

  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className={`min-h-screen bg-white dark:bg-background dark:bg-slate-900 text-slate-900 dark:text-white transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
        <CursorFollower />
        <ScrollProgress />
        <Navbar />
        <Hero />
        <TrustedBy />
        <SmartRecommendation />
        <ServicesTeaser />
        <AIAnalyticsTeaser />
        <PortfolioTeaser />
        <AboutTeaser />
        <ContactCTA />
        <Footer />
        <AIChatWidget />
      </div>
    </ReactLenis>
  );
}
// SERVICES TEASER - 3 cards with enhanced scroll animations
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ServicesTeaser() {
  const services = [
    { icon: Code2, title: 'Web Development', desc: 'Custom websites, SaaS platforms, and web applications built with modern tech stacks.', color: '#2563eb', bg: 'bg-blue-500/10' },
    { icon: Smartphone, title: 'Mobile Apps', desc: 'Cross-platform iOS & Android mobile apps delivering smooth, native experiences.', color: '#059669', bg: 'bg-emerald-500/10' },
    { icon: Brain, title: 'AI Solutions', desc: 'Intelligent chatbots, ML integrations, and automation tools that supercharge your business.', color: '#9333ea', bg: 'bg-purple-500/10' },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900 relative border-y border-border">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white dark:from-slate-800/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <FadeInOnScroll variant="fadeUp" className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50">Our Expertise</span>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            What We Do
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-lg">End-to-end digital solutions tailored to elevate your business through innovation.</p>
        </FadeInOnScroll>

        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {services.map((svc) => (
            <StaggerItem key={svc.title} variant="scale">
              <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/50 dark:border-slate-700/30 hover:border-primary/50 transition-all duration-500 group h-full shadow-xl hover:shadow-2xl hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${svc.bg} transition-transform duration-500 group-hover:scale-110 shadow-inner`}>
                  <svc.icon size={32} style={{ color: svc.color }} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{svc.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeInOnScroll variant="fadeUp" delay={0.4} className="text-center mt-14">
          <Link to="/services" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold transition-all hover:shadow-2xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 hover:scale-105 active:scale-95">
            View All Services <ArrowRight size={20} />
          </Link>
        </FadeInOnScroll>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PORTFOLIO TEASER - 4 projects with enhanced scroll animations
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function PortfolioTeaser() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const projects = [
    { name: 'Authentix', tag: 'Blockchain', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600', color: '#2563eb' },
    { name: 'GS Gold', tag: 'E-Commerce', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600', color: '#d97706' },
    { name: 'Satvika Organic', tag: 'Mobile App', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600', color: '#059669' },
    { name: 'CodeX Blocks', tag: 'EdTech', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600', color: '#0891b2' },
  ];

  return (
    <section id="portfolio" ref={containerRef} className="py-24 bg-background dark:bg-slate-900 relative" style={{ height: `${projects.length * 100 + 100}vh` }}>
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-50 dark:from-slate-800/50 to-transparent" />

      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full text-center relative z-20 mb-6 -mt-12">
          <FadeInOnScroll variant="fadeUp">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-blue-600 dark:text-blue-400 bg-indigo-50 border border-indigo-100 dark:text-blue-600 dark:text-blue-400 dark:bg-indigo-900/30 dark:border-indigo-800/50">Portfolio</span>
            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Featured Work
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-lg">Real results for real clients.</p>
          </FadeInOnScroll>
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 h-[60vh] md:h-[70vh]">
          {projects.map((p, i) => {
            // Target scale decreases heavily the deeper the card goes
            const targetScale = 1 - ((projects.length - i) * 0.05);
            // Range when this card starts scaling down (when the NEXT card enters)
            const range = [i * (1 / projects.length), 1];
            // Compute the scale effect based on scroll progress
            const scale = useTransform(scrollYProgress, range, [1, targetScale]);
            // Compute brightness to darken cards as they go back
            const filterBg = useTransform(scrollYProgress, range, ['brightness(1)', 'brightness(0.4)']);

            // Calculate how the card enters
            const yOffset = useTransform(scrollYProgress, [(i - 1) * (1 / projects.length), i * (1 / projects.length)], ['100%', '0%']);

            return (
              <motion.div
                key={p.name}
                className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
                style={{
                  scale,
                  y: i === 0 ? '0%' : yOffset,
                  zIndex: i,
                  top: `${i * 20}px`, // Subtle stagger
                  filter: filterBg
                }}
              >
                <div className="w-full h-auto aspect-[16/10] md:aspect-video max-h-full rounded-[2rem] md:rounded-[3rem] overflow-hidden cursor-pointer shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)] border border-white/20 dark:border-slate-700/50 group">
                  <div className="relative w-full h-full bg-background dark:bg-slate-800 transition-transform duration-700">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    {/* Dark gradient for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />

                    {/* Extra glass glare effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    {/* Glass Tag */}
                    <span className="absolute top-6 left-6 sm:top-8 sm:left-8 text-sm font-semibold px-5 py-2 rounded-full text-white shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl border border-white/30" style={{ background: `${p.color}cc` }}>{p.tag}</span>

                    <div className="absolute bottom-8 left-6 sm:bottom-12 sm:left-12 right-6 sm:right-12 flex justify-between items-end">
                      {/* Glass Title Container */}
                      <div className="px-6 py-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:bg-white/20 transition-colors duration-500">
                        <h3 className="text-3xl sm:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{p.name}</h3>
                        <div className="w-12 h-1.5 bg-white rounded-full opacity-80 group-hover:w-full transition-all duration-500" />
                      </div>

                      {/* Glass Arrow Button */}
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/30 text-white shadow-[0_8px_32px_rgba(0,0,0,0.3)] transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-500">
                        <ArrowRight size={24} className="-rotate-45" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 text-center z-50 pointer-events-auto"
          style={{ opacity: useTransform(scrollYProgress, [0.8, 0.9], [0, 1]) }}
        >
          <Link to="/portfolio" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl shadow-lg border border-slate-200 dark:border-slate-600 text-foreground dark:text-white font-semibold hover:bg-card dark:bg-slate-800 transition-all">
            View All Projects <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ABOUT TEASER - Brief intro with scroll animations
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function AboutTeaser() {
  return (
    <section id="about" className="py-24 bg-background dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeInOnScroll variant="fadeRight">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50">Our Story</span>
              <h2 className="mt-6 text-4xl md:text-5xl font-bold text-foreground leading-[1.1]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Built in Pune.<br />
                <span className="text-blue-600 dark:text-blue-400 dark:from-indigo-400 dark:to-primary-400">Trusted Globally.</span>
              </h2>
              <p className="mt-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                CodeXa is a full-service digital agency combining cutting-edge technology with creative design to deliver solutions that help global businesses scale and innovate.
              </p>

              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { n: '50+', l: 'Projects' },
                  { n: '30+', l: 'Clients' },
                  { n: '5+', l: 'Years' },
                ].map((s) => (
                  <div key={s.l} className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/50 dark:border-slate-700/30 shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.n}</div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link to="/about" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:gap-4 transition-all group">
                  Learn More About Us <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </FadeInOnScroll>

          <FadeInOnScroll variant="fadeLeft" delay={0.2}>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative aspect-square rounded-[3rem] bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl border border-white/50 dark:border-slate-700/30 overflow-hidden flex items-center justify-center shadow-2xl">
                <div className="text-center p-12">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <img src={LOGO_ICON} alt="CodeXa" className="w-32 h-32 mx-auto mb-6 drop-shadow-[0_10px_30px_rgba(37,99,235,0.3)]" />
                  </motion.div>
                  <div className="text-3xl font-bold text-foreground tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>CodeXa Infotech</div>
                  <div className="mt-2 text-blue-600 dark:text-blue-400 font-medium uppercase tracking-widest text-xs">Innovation Partner</div>
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-2xl rounded-[3.5rem] p-12 md:p-20 border border-white/60 dark:border-slate-700/50 shadow-2xl text-center relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />

          <FadeInOnScroll variant="fadeUp">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8 leading-[1.1]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Ready to <span className="text-blue-600 dark:text-blue-400">Transform</span><br />Your Business?
            </h2>
          </FadeInOnScroll>

          <FadeInOnScroll variant="fadeUp" delay={0.2}>
            <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-xl leading-relaxed mb-12">
              Join dozens of ambitious brands crushing their goals with CodeXa. Let's build something extraordinary together.
            </p>
          </FadeInOnScroll>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-white font-bold text-lg transition-all hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 hover:scale-105 active:scale-95"
            >
              Start Your Project <ArrowRight size={22} />
            </Link>
            <Link
              to="/process"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl border border-slate-300 dark:border-slate-700 text-foreground dark:text-white font-bold text-lg transition-all hover:bg-white/50 dark:hover:bg-white/5 backdrop-blur-sm shadow-sm"
            >
              How We Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
