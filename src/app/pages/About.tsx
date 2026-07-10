import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'motion/react';
import { Link } from 'react-router';
import { ThemeToggle } from '../components/ThemeToggle';
import { 
  ArrowRight, CheckCircle, Star, Users, Award, Globe, 
  Sparkles, Zap, Shield, Clock, MapPin, Phone, Mail,
  ChevronRight, Target, Heart, Lightbulb, TrendingUp
} from 'lucide-react';
import { ReactLenis } from 'lenis/react';

const LOGO_ICON = '/CODEXFINITY/4.png';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Scroll Animation Components
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
type AnimationVariant = 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scale' | 'blur';

function FadeInOnScroll({ 
  children, 
  className = '', 
  variant = 'fadeUp', 
  delay = 0, 
  duration = 0.7
}: { 
  children: React.ReactNode; 
  className?: string; 
  variant?: AnimationVariant; 
  delay?: number;
  duration?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  const variants = {
    fadeUp: { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } },
    fadeDown: { initial: { opacity: 0, y: -40 }, animate: { opacity: 1, y: 0 } },
    fadeLeft: { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } },
    fadeRight: { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } },
    scale: { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 } },
    blur: { initial: { opacity: 0, filter: 'blur(10px)' }, animate: { opacity: 1, filter: 'blur(0px)' } },
  };
  
  const selected = variants[variant];
  
  return (
    <motion.div
      ref={ref}
      initial={selected.initial}
      animate={inView ? selected.animate : selected.initial}
      transition={{ duration, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerContainer({ 
  children, 
  className = '', 
  staggerDelay = 0.1,
  delayChildren = 0 
}: { 
  children: React.ReactNode; 
  className?: string; 
  staggerDelay?: number;
  delayChildren?: number;
}) {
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

function StaggerItem({ 
  children, 
  className = '',
  variant = 'fadeUp'
}: { 
  children: React.ReactNode; 
  className?: string; 
  variant?: AnimationVariant;
}) {
  const variants = {
    fadeUp: { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } },
    fadeDown: { hidden: { opacity: 0, y: -30 }, visible: { opacity: 1, y: 0 } },
    fadeLeft: { hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } },
    fadeRight: { hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
    blur: { hidden: { opacity: 0, filter: 'blur(8px)' }, visible: { opacity: 1, filter: 'blur(0px)' } },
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

function TextSplitReveal({ 
  text, 
  className = '', 
  delay = 0
}: { 
  text: string; 
  className?: string;
  delay?: number;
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
            transition={{ duration: 0.5, delay: delay + i * 0.05, ease: [0.25, 0.4, 0.25, 1] }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// 3D Tilt Card Component
function TiltCard({ children, className = '', color = '#4f46e5' }: { children: React.ReactNode; className?: string; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -15;
    const rotateY = (x - 0.5) * 15;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setIsHovered(false);
  };

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ 
        transform,
        transition: 'transform 0.15s ease-out',
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
      <motion.div
        className="absolute inset-0 -z-10 rounded-3xl opacity-0"
        animate={{ 
          opacity: isHovered ? 0.4 : 0,
          boxShadow: isHovered ? `0 25px 80px -12px ${color}60` : '0 0 0 0 transparent'
        }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { 
    const fn = () => setScrolled(window.scrollY > 20); 
    window.addEventListener('scroll', fn, { passive: true }); 
    return () => window.removeEventListener('scroll', fn); 
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`relative flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 overflow-hidden ${
          scrolled 
            ? 'bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl border border-white/60 dark:border-slate-800/50 shadow-2xl' 
            : 'bg-transparent border border-transparent'
        }`}>
          {/* Animated background for scrolled state */}
          <AnimatePresence>
            {scrolled && (
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-600/5 via-indigo-600/5 to-purple-600/5 dark:from-blue-500/10 dark:via-indigo-500/10 dark:to-purple-500/10"
              />
            )}
          </AnimatePresence>

          <Link to="/" className="flex items-center gap-3 group relative z-10">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20"
            >
              <img src={LOGO_ICON} alt="CXI" className="h-6 w-auto brightness-0 invert" />
            </motion.div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              CodeXa<span className="text-blue-600">.</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50">
            {['Services', 'Portfolio', 'About', 'Process', 'Contact'].map((label) => (
              <Link 
                key={label} 
                to={`/${label.toLowerCase()}`} 
                className={`px-5 py-2 rounded-lg text-sm font-bold transition-all duration-300 relative group overflow-hidden ${
                  label === 'About' 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white'
                }`}
              >
                {label === 'About' && (
                  <motion.div layoutId="nav-active" className="absolute inset-0 bg-blue-600 dark:bg-blue-500 shadow-lg shadow-blue-500/20" />
                )}
                <span className="relative z-10">{label}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 relative z-10">
            <ThemeToggle size="sm" />
            <Link 
              to="/contact" 
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-xl hover:shadow-blue-500/25"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Scroll Progress
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <motion.div className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left" style={{ scaleX, background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4)' }} />;
}

// Team Data
const teamMembers = [
  {
    name: 'Sarang Gole',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
    bio: 'Visionary leader with 10+ years in tech industry',
    social: { linkedin: '#', twitter: '#' }
  },
  {
    name: 'Priya Sharma',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    bio: 'Award-winning designer passionate about UX',
    social: { linkedin: '#', twitter: '#' }
  },
  {
    name: 'Rahul Patel',
    role: 'Lead Developer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    bio: 'Full-stack expert & open source contributor',
    social: { linkedin: '#', twitter: '#' }
  },
  {
    name: 'Ananya Desai',
    role: 'Marketing Head',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    bio: 'Digital marketing strategist with proven results',
    social: { linkedin: '#', twitter: '#' }
  }
];

// Values Data
const companyValues = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.',
    color: '#f59e0b'
  },
  {
    icon: Heart,
    title: 'Client Success',
    description: 'Your success is our success. We measure our achievements by the growth of our clients.',
    color: '#ef4444'
  },
  {
    icon: Shield,
    title: 'Integrity Always',
    description: 'Transparency and honesty in every interaction. We build trust through consistent delivery.',
    color: '#10b981'
  },
  {
    icon: Target,
    title: 'Excellence Driven',
    description: 'Good enough is never enough. We strive for perfection in every pixel and line of code.',
    color: '#3b82f6'
  }
];

// Milestones Data
const milestones = [
  { year: '2020', title: 'Company Founded', desc: 'Started with a vision to transform digital experiences' },
  { year: '2021', title: 'First 10 Clients', desc: 'Delivered successful projects across multiple industries' },
  { year: '2022', title: 'Team Expansion', desc: 'Grew to 15+ talented professionals' },
  { year: '2023', title: 'AI Division Launch', desc: 'Introduced cutting-edge AI solutions' },
  { year: '2024', title: '50+ Projects', desc: 'Celebrated delivering 50 successful projects' },
  { year: '2025', title: 'Global Reach', desc: 'Serving clients across 5 countries' }
];

// Animated Counter
function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const start = Date.now();
      const step = () => {
        const progress = Math.min((Date.now() - start) / duration, 1);
        setCount(Math.round(progress * to));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [isInView, to]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Main About Page
export default function AboutPage() {
  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <div className="min-h-screen bg-background dark:bg-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
        <ScrollProgress />
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-32 pb-20 bg-background dark:bg-slate-900">
          {/* Enhanced Liquid Background blobs */}
          <div className="absolute inset-0">
             <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 dark:bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />
             <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 dark:bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          {/* Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-4xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 0.6 }} 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 bg-blue-600/10 border border-blue-600/20 backdrop-blur-md"
              >
                <Sparkles size={14} className="text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Architecting Innovation</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }} 
                className="text-6xl md:text-8xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight" 
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Who We Are &<br />
                <span className="text-blue-600 italic">Why We Build.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.7, delay: 0.2 }} 
                className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-16 leading-relaxed font-medium"
              >
                CodeXa is a premium digital agency focused on high-end engineering, refined aesthetics, and enterprise-grade scalability.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Stats Section - Premium Glass Layout */}
        <section className="py-24 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
              {[
                { value: 50, suffix: '+', label: 'Masterpieces Delivered', icon: Shield, color: '#3b82f6' },
                { value: 30, suffix: '+', label: 'Enterprise Partners', icon: Users, color: '#8b5cf6' },
                { value: 15, suffix: '+', label: 'Expert Engineers', icon: Target, color: '#10b981' },
                { value: 5, suffix: '', label: 'Years of Legacy', icon: Award, color: '#f59e0b' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 shadow-xl hover:shadow-2xl transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6 shadow-lg" style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}>
                    <stat.icon size={24} style={{ color: stat.color }} />
                  </div>
                  <div className="text-5xl md:text-6xl font-bold mb-4 text-slate-900 dark:text-white tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section - Premium Layout */}
        <section className="py-32 relative overflow-hidden bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="inline-block px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-8">
                  The Genesis
                </div>
                <h2 className="text-5xl md:text-7xl font-bold mb-10 text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  From Ambition<br />
                  <span className="text-blue-600 italic">to Global Impact.</span>
                </h2>
                <div className="space-y-8 text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  <p>
                    Founded in 2020, CodeXa Infotech LLP emerged with a singular focus: to redefine the standards of digital execution. We believed that the market was saturated with mediocrity, and there was a desperate need for an agency that prioritized <span className="text-slate-900 dark:text-white font-bold underline decoration-blue-500/30">engineering precision</span> and <span className="text-slate-900 dark:text-white font-bold underline decoration-blue-500/30">aesthetic perfection</span>.
                  </p>
                  <p>
                    What began as a boutique studio in Pune has rapidly evolved into a global powerhouse. We don't just "build" products; we architect digital legacies for brands that refuse to settle.
                  </p>
                </div>

                <div className="mt-12 flex items-center gap-8">
                   <div className="flex -space-x-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-14 h-14 rounded-full border-4 border-white dark:border-slate-900 bg-slate-200 overflow-hidden shadow-lg">
                           <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Client" className="w-full h-full object-cover" />
                        </div>
                      ))}
                   </div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-widest leading-tight">
                      Trusted by <span className="text-blue-600">30+</span> <br /> Fortune 500 Partners
                   </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Decorative blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[100px] -z-10" />
                
                <TiltCard className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl relative border border-white dark:border-slate-800">
                   <img 
                     src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000" 
                     alt="Team Collaboration" 
                     className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                   
                   <div className="absolute bottom-12 left-12 right-12 text-white">
                      <div className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">Our Core</div>
                      <div className="text-3xl font-bold tracking-tight">Innovation is never an accident; it's the result of relentless pursuit.</div>
                   </div>
                </TiltCard>

                {/* Floating Insight Card */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-10 -right-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl p-8 rounded-3xl border border-white dark:border-slate-800 shadow-2xl z-20 max-w-[240px]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-4 shadow-lg">
                     <TrendingUp size={24} />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">92%</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-loose">Average Client Revenue Growth Post-Migration</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section - Premium Tilt Cards */}
        <section className="py-32 relative overflow-hidden bg-slate-50 dark:bg-slate-800/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-24 max-w-3xl mx-auto">
              <div className="inline-block px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                 Our Philosophy
              </div>
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                What Drives<br />Our <span className="text-blue-600">Dedication.</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyValues.map((value, i) => (
                <TiltCard key={value.title} color={value.color}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="h-full p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl group cursor-default"
                  >
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                      style={{ background: `${value.color}15`, border: `1px solid ${value.color}30` }}
                    >
                      <value.icon size={32} style={{ color: value.color }} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{value.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium opacity-80">{value.description}</p>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section - High-End Member Cards */}
        <section className="py-32 relative overflow-hidden bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
               <div className="max-w-2xl">
                  <div className="inline-block px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                    Our Pantheon
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    The Minds Behind <br />
                    <span className="text-blue-600 italic">The Code.</span>
                  </h2>
               </div>
               <div className="hidden md:block">
                  <Link to="/contact" className="group flex items-center gap-4 text-slate-900 dark:text-white font-bold group">
                     Join our engineering elite <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:scale-110 transition-all"><ArrowRight size={20} /></div>
                  </Link>
               </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden mb-8 border border-slate-100 dark:border-slate-800 shadow-2xl">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    {/* Hover reveal content */}
                    <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100 text-white">
                       <p className="text-sm font-medium leading-relaxed mb-6 italic opacity-90">
                         "{member.bio}"
                       </p>
                       <div className="flex gap-4">
                          <a href="#" className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white text-white hover:text-blue-600 transition-all"><Globe size={18} /></a>
                          <a href="#" className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white text-white hover:text-blue-600 transition-all"><Users size={18} /></a>
                       </div>
                    </div>
                  </div>
                  
                  <div className="text-center group-hover:translate-y-[-10px] transition-transform duration-500">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{member.name}</h3>
                    <div className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">{member.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section - Premium Glass Timeline */}
        <section className="py-32 relative overflow-hidden bg-slate-50 dark:bg-slate-800/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-24 max-w-2xl mx-auto">
              <div className="inline-block px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                 Historical Trajectory
              </div>
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Our Major<br /><span className="text-blue-600 italic">Milestones.</span>
              </h2>
            </div>
            
            <div className="relative">
              {/* Central vertical line with glow */}
              <div className="absolute left-[31px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-600/50 via-blue-600 to-blue-600/50 hidden md:block" />
              <div className="absolute left-[31px] top-0 bottom-0 w-[2px] bg-blue-600 md:hidden" />
              
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-center mb-24 md:mb-32 last:mb-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                   {/* Date Node */}
                   <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full bg-slate-900 border-4 border-white dark:border-slate-800 flex items-center justify-center text-white z-20 shadow-xl shadow-blue-500/20">
                      <span className="text-xs font-bold tracking-tight">{milestone.year}</span>
                   </div>

                   {/* Content Card */}
                   <div className="w-full md:w-[45%] ml-20 md:ml-0">
                      <div className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                         
                         <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{milestone.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">{milestone.desc}</p>
                         </div>
                      </div>
                   </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Office Section - Premium Glass Office Layout */}
        <section className="py-32 relative overflow-hidden bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div>
                <div className="inline-block px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                   Our Sanctuary
                </div>
                <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  The CodeXa<br /><span className="text-blue-600 italic">Command Center.</span>
                </h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium mb-12">
                  Located in the vibrant tech ecosystem of Pune, our headquarters is engineered for high-bandwidth collaboration and uninhibited creativity.
                </p>
                
                <div className="space-y-6">
                  {[
                    { icon: MapPin, title: 'Tactical HQ', value: 'Kharadi IT Park, Pune, MS' },
                    { icon: Phone, title: 'Direct Link', value: '+91 98765 43210' },
                    { icon: Mail, title: 'Correspondence', value: 'visionary@codexa.in' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 group hover:border-blue-500/30 transition-all">
                       <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 shadow-lg flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                          <item.icon size={24} />
                       </div>
                       <div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-loose">{item.title}</div>
                          <div className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">{item.value}</div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                 <div className="absolute -inset-10 bg-blue-600/10 rounded-full blur-[100px] -z-10" />
                 <TiltCard className="aspect-video rounded-[3.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-[0_50px_100px_rgba(0,0,0,0.15)] relative">
                    <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200" 
                      alt="CodeXa HQ" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                 </TiltCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section - Matching Liquid Glass Luxury */}
        <section className="py-32 relative overflow-hidden bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="bg-slate-900 dark:bg-blue-600/10 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl border border-white/10">
               {/* Background pattern */}
               <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-transparent" />
               
               <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-[0.3em] mb-10"
                  >
                    Partner with the Elite
                  </motion.div>
                  
                  <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Ready to Architect<br />Your Brand's Future?
                  </h2>
                  
                  <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 font-medium opacity-80 leading-relaxed">
                    Deciding on your digital partner is a strategic pivot. Let's make it the right one.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link 
                      to="/contact" 
                      className="group relative px-10 py-5 rounded-2xl bg-white text-slate-900 font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        Initiate Voyage <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                    
                    <Link 
                      to="/services" 
                      className="px-10 py-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all active:scale-95"
                    >
                      Audit Capabilities
                    </Link>
                  </div>
               </div>
            </div>
          </div>
        </section>
      </div>
    </ReactLenis>
  );
}
