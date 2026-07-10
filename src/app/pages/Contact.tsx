import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Link } from 'react-router';
import { ThemeToggle } from '../components/ThemeToggle';
import { 
  ArrowRight, CheckCircle, Mail, Phone, MapPin, Clock, 
  Send, MessageSquare, Sparkles, ChevronRight, Globe,
  Calendar, Users, Shield, Zap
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
                  label === 'Contact' 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white'
                }`}
              >
                {label === 'Contact' && (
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

// Contact Info Data
const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'hello@codexa.in',
    description: 'For general inquiries and project discussions',
    action: 'mailto:hello@codexa.in',
    color: 'currentColor'
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '+91 98765 43210',
    description: 'Mon-Fri, 9am-6pm IST',
    action: 'tel:+919876543210',
    color: 'currentColor'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    value: 'Pune, India',
    description: 'Kharadi, Pune, Maharashtra 411014',
    action: '#',
    color: '#0891b2'
  },
  {
    icon: Clock,
    title: 'Response Time',
    value: '24 Hours',
    description: 'We respond to all inquiries within one business day',
    action: null,
    color: '#059669'
  }
];

// Why Contact Us Data
const whyContactUs = [
  { icon: Zap, title: 'Fast Response', desc: 'Get reply within 24 hours' },
  { icon: Shield, title: 'Free Consultation', desc: 'No obligation quote' },
  { icon: Users, title: 'Expert Team', desc: 'Work with industry veterans' },
  { icon: Calendar, title: 'Flexible Schedule', desc: 'Meetings at your convenience' }
];

// Main Contact Page
export default function ContactPage() {
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    company: '', 
    phone: '', 
    service: '', 
    budget: '', 
    message: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setForm({ name: '', email: '', company: '', phone: '', service: '', budget: '', message: '' });
    
    // Reset after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <div className="min-h-screen bg-background dark:bg-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20 bg-background dark:bg-slate-900">
          {/* Enhanced Liquid Background blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
             <motion.div 
               animate={{ 
                 x: [0, 100, 0], 
                 y: [0, 50, 0],
                 scale: [1, 1.2, 1]
               }}
               transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
               className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 dark:bg-blue-500/15 rounded-full blur-[150px]" 
             />
             <motion.div 
               animate={{ 
                 x: [0, -100, 0], 
                 y: [0, -50, 0],
                 scale: [1.2, 1, 1.2]
               }}
               transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: 2 }}
               className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/10 dark:bg-indigo-500/15 rounded-full blur-[150px]" 
             />
          </div>

          {/* Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-5xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 0.6 }} 
                className="inline-flex items-center gap-3 px-6 py-2 rounded-full mb-10 bg-blue-600/10 border border-blue-600/20 backdrop-blur-xl shadow-xl hover:bg-blue-600/20 transition-colors"
              >
                <Sparkles size={16} className="text-blue-600 dark:text-blue-400 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Exclusive Partnership</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }} 
                className="text-7xl md:text-9xl font-bold text-slate-900 dark:text-white mb-10 tracking-tighter leading-[0.9]" 
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Design Your<br />
                <span className="text-blue-600 italic">Global Legacy.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.7, delay: 0.2 }} 
                className="text-2xl md:text-3xl max-w-3xl mx-auto text-slate-600 dark:text-slate-400 leading-relaxed font-medium"
              >
                Reach out to the team behind high-performance digital experiences. We respond to all inquiries with precision and speed.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-20 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, i) => (
                <FadeInOnScroll key={info.title} delay={i * 0.1}>
                  <TiltCard className="h-full" color="#2563eb">
                    <div className="h-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 shadow-xl transition-all group overflow-hidden relative">
                      {/* Interactive background glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-transparent transition-all duration-500" />
                      
                      <div className="relative z-10">
                        <div 
                          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-600/10 group-hover:scale-110 group-hover:rotate-3 transition-transform"
                          style={{ background: `${info.color}20` }}
                        >
                          <info.icon size={28} style={{ color: info.color }} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-tight">{info.title}</h3>
                        {info.action ? (
                          <a href={info.action} className="text-xl font-bold block mb-3 hover:text-blue-600 transition-colors" style={{ color: info.color }}>
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-xl font-bold block mb-3" style={{ color: info.color }}>
                            {info.value}
                          </div>
                        )}
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{info.description}</p>
                      </div>
                    </div>
                  </TiltCard>
                </FadeInOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Main Contact Section - Dark themed */}
        <section className="py-16 bg-background dark:bg-slate-900 relative">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-100 dark:from-slate-800/50 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Left Column - Info */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Why Work <span className="text-blue-600">With Us?</span>
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    We're more than just a development agency. We're your partners in digital transformation, committed to your success from day one.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {whyContactUs.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-[2rem] bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/60 dark:border-slate-800/50 shadow-lg hover:shadow-xl transition-all group"
                    >
                      <item.icon size={32} className="text-blue-600 mb-4 transition-transform group-hover:scale-110" />
                      <h4 className="font-bold text-slate-900 dark:text-white mb-2">{item.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="p-10 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                  <MessageSquare size={48} className="mb-6 opacity-30 relative z-10" />
                  <p className="text-xl mb-8 italic font-medium relative z-10">"CodeXa transformed our vision into reality. Their team was professional, responsive, and delivered beyond our expectations."</p>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">R</div>
                    <div>
                      <div className="font-bold text-lg">Rajesh Kumar</div>
                      <div className="text-blue-100/80">CEO, GS Gold</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Form */}
              <div className="lg:col-span-3">
                <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl rounded-[4rem] p-10 md:p-20 border border-white/60 dark:border-slate-800/50 shadow-3xl relative overflow-hidden group">
                  {/* Decorative corner glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-blue-600/20 transition-all duration-700" />
                  
                  <AnimatePresence mode="wait">
                    {isSubmitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -20 }}
                        className="text-center py-20"
                      >
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', damping: 12 }}
                          className="w-32 h-32 rounded-[2.5rem] bg-green-500/10 flex items-center justify-center mx-auto mb-10 shadow-3xl shadow-green-500/10 border border-green-500/20"
                        >
                          <CheckCircle size={64} className="text-green-500" />
                        </motion.div>
                        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Transmission Received</h3>
                        <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-md mx-auto font-medium leading-relaxed">Your project brief has been successfully calibrated and sent to our strategy team. Expect a response shortly.</p>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setIsSubmitted(false)}
                          className="px-10 py-5 rounded-2xl bg-blue-600 text-white font-bold text-lg transition-all shadow-2xl shadow-blue-600/20"
                        >
                          Send Another Transmission
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-10"
                      >
                        <div className="grid md:grid-cols-2 gap-10">
                          <div className="space-y-4">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Full Name</label>
                            <div className="relative group/input">
                              <input
                                required
                                type="text"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="E.g. Alexander Walker"
                                className="w-full px-8 py-5 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white placeholder-slate-400/50 focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium"
                              />
                              <div className="absolute inset-0 rounded-3xl bg-blue-600/5 opacity-0 group-hover/input:opacity-100 transition-opacity pointer-events-none" />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Email Protocol</label>
                            <div className="relative group/input">
                              <input
                                required
                                type="email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                placeholder="name@company.com"
                                className="w-full px-8 py-5 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white placeholder-slate-400/50 focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-10">
                          <div className="space-y-4">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Organization</label>
                            <input
                              type="text"
                              value={form.company}
                              onChange={(e) => setForm({ ...form, company: e.target.value })}
                              placeholder="Your Company Name"
                              className="w-full px-8 py-5 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white placeholder-slate-400/50 focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium"
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Secure Phone</label>
                            <input
                              type="tel"
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="+91 00000 00000"
                              className="w-full px-8 py-5 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white placeholder-slate-400/50 focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-10">
                          <div className="space-y-4">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Core Service</label>
                            <select
                              required
                              value={form.service}
                              onChange={(e) => setForm({ ...form, service: e.target.value })}
                              className="w-full px-8 py-5 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium appearance-none cursor-pointer"
                              style={{ 
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%233b82f6' stroke-width='3'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 2rem center',
                                backgroundSize: '1.2rem'
                              }}
                            >
                              <option value="" className="bg-white dark:bg-slate-900">Choose Service Type</option>
                              <option value="web" className="bg-white dark:bg-slate-900">Web Engineering</option>
                              <option value="app" className="bg-white dark:bg-slate-900">Mobile Ecosystems</option>
                              <option value="ai" className="bg-white dark:bg-slate-900">AI Frameworks</option>
                              <option value="marketing" className="bg-white dark:bg-slate-900">Market Intelligence</option>
                              <option value="enterprise" className="bg-white dark:bg-slate-900">Enterprise Solutions</option>
                            </select>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Budget Allocation</label>
                            <select
                              value={form.budget}
                              onChange={(e) => setForm({ ...form, budget: e.target.value })}
                              className="w-full px-8 py-5 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium appearance-none cursor-pointer"
                              style={{ 
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%233b82f6' stroke-width='3'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7' /%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 2rem center',
                                backgroundSize: '1.2rem'
                              }}
                            >
                              <option value="" className="bg-white dark:bg-slate-900">Set Budget Range</option>
                              <option value="<5k" className="bg-white dark:bg-slate-900">Emerging ($5k - $15k)</option>
                              <option value="15k-50k" className="bg-white dark:bg-slate-900">Strategic ($15k - $50k)</option>
                              <option value="50k+" className="bg-white dark:bg-slate-900">Enterprise ($50k+)</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 ml-2 uppercase tracking-[0.3em]">Project Vector & Vision</label>
                          <textarea
                            required
                            rows={5}
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder="Describe your project goals, technical requirements, and target timeline..."
                            className="w-full px-8 py-6 rounded-3xl border border-white/60 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white placeholder-slate-400/50 focus:border-blue-600 focus:ring-8 focus:ring-blue-600/5 outline-none transition-all shadow-xl font-medium resize-none"
                          />
                        </div>

                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className="w-full py-6 rounded-3xl bg-blue-600 text-white font-bold text-2xl transition-all shadow-3xl shadow-blue-600/30 disabled:opacity-70 flex items-center justify-center gap-4 relative overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                          {isSubmitting ? (
                            <>
                              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full" />
                              <span>Authenticating...</span>
                            </>
                          ) : (
                            <>
                              <span className="relative z-10">Initiate Collaboration</span>
                              <Send size={24} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </>
                          )}
                        </motion.button>

                        <div className="flex items-center justify-center gap-6 opacity-60">
                          <div className="flex items-center gap-2">
                             <Shield size={14} className="text-green-500" />
                             <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encryption</span>
                          </div>
                          <div className="w-[1px] h-3 bg-slate-400" />
                          <div className="flex items-center gap-2">
                             <Clock size={14} className="text-blue-500" />
                             <span className="text-[10px] font-bold uppercase tracking-widest">Response in 12h</span>
                          </div>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 bg-background dark:bg-slate-900 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-slate-100 dark:from-slate-800/30 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <FadeInOnScroll variant="blur">
              <div className="rounded-[4rem] overflow-hidden h-[500px] bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl border border-white/60 dark:border-slate-800/50 shadow-3xl relative group">
                {/* Decorative background for map placeholder */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#2563eb 1.5px, transparent 1.5px), linear-gradient(90deg, #2563eb 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }} />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-12 max-w-2xl">
                    <motion.div 
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      className="w-32 h-32 rounded-full bg-blue-600/10 flex items-center justify-center mx-auto mb-10 shadow-3xl shadow-blue-600/10 group-hover:bg-blue-600/20 transition-all duration-500 border border-blue-600/20"
                    >
                      <Globe size={56} className="text-blue-600" />
                    </motion.div>
                    
                    <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Global Operations HQ</h3>
                    <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-10">
                      Strategy and engineering hub located in the heart of Pune's tech corridor. Serving elite partners across 12+ timezones.
                    </p>
                    
                    <motion.a 
                      href="https://maps.google.com/?q=Pune+India" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold shadow-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all group/link"
                    >
                      Initialize Navigation <ChevronRight size={24} className="group-hover/link:translate-x-1 transition-transform" />
                    </motion.a>
                  </div>
                </div>
                
                {/* Floating tags */}
                <div className="absolute top-12 left-12 p-3 rounded-xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/40 text-[10px] font-bold uppercase tracking-widest opacity-40">18.5204° N, 73.8567° E</div>
                <div className="absolute bottom-12 right-12 p-3 rounded-xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/40 text-[10px] font-bold uppercase tracking-widest opacity-40">Pune // India</div>
              </div>
            </FadeInOnScroll>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-32 bg-background dark:bg-slate-900 relative overflow-hidden">
          {/* Background Blobs */}
          <div className="absolute inset-0 -z-10">
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px]" 
            />
            <motion.div 
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 12, repeat: Infinity, delay: 1 }}
              className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[120px]" 
            />
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <FadeInOnScroll>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="inline-block px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-8"
              >
                No-Obligation Protocol
              </motion.div>
              
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-8 tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Prefer a <span className="text-blue-600 italic">Direct Dialogue?</span>
              </h2>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-16 font-medium leading-relaxed max-w-3xl mx-auto">
                Schedule an exclusive strategy session with our technical leads. Let's map out your project architecture in real-time.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                <motion.a 
                  href="https://calendly.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-4 px-12 py-6 rounded-[2rem] bg-blue-600 text-white font-bold text-xl shadow-[0_25px_60px_-15px_rgba(37,99,235,0.4)] hover:bg-blue-700 transition-all group"
                >
                  <Calendar size={24} className="group-hover:rotate-12 transition-transform" /> Book Session
                </motion.a>
                
                <div className="hidden sm:block w-px h-12 bg-slate-200 dark:bg-slate-700/50" />
                
                <motion.a 
                  href="tel:+919876543210" 
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-4 px-12 py-6 rounded-[2rem] bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl border border-white/60 dark:border-slate-800/50 text-slate-900 dark:text-white font-bold text-xl shadow-2xl hover:shadow-indigo-500/10 transition-all group"
                >
                  <Phone size={24} className="group-hover:rotate-12 transition-transform" /> Call Now
                </motion.a>
              </div>
            </FadeInOnScroll>
          </div>
        </section>
      </div>
    </ReactLenis>
  );
}
