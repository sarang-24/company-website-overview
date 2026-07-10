import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router';
import { ThemeToggle } from '../components/ThemeToggle';
import { 
  ArrowRight, CheckCircle, Star, X, Calendar, Users, Code, TrendingUp,
  ChevronRight, Sparkles, ArrowUpRight, Layers, Clock, Zap, Globe, Bot, Brain, BarChart3
} from 'lucide-react';
import { ReactLenis } from 'lenis/react';

gsap.registerPlugin(ScrollTrigger);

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
                  label === 'Portfolio' 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white'
                }`}
              >
                {label === 'Portfolio' && (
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

// Portfolio Data
const portfolioProjects = [
  {
    id: 'authentix',
    name: 'Authentix',
    tag: 'Blockchain + AI',
    category: 'Web3',
    shortDesc: 'Decentralized skill verification platform with Soulbound Tokens on BNB Smart Chain.',
    fullDesc: 'Authentix revolutionizes professional credentialing by creating a decentralized network for skill verification. Using Soulbound Tokens (SBTs), professionals can showcase verified skills that cannot be transferred or faked.',
    challenge: 'Traditional certificates are easily forged and hard to verify. Companies struggle to validate candidate skills efficiently.',
    solution: 'Built a blockchain-based verification system using Soulbound Tokens on BNB Smart Chain, integrated with AI-powered skill assessment.',
    tech: ['Next.js', 'Solidity', 'MongoDB', 'Web3.js', 'OpenAI API'],
    stats: [
      { label: 'Users Verified', value: '50K+' },
      { label: 'Partner Companies', value: '200+' },
      { label: 'Time Saved', value: '80%' }
    ],
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200',
    color: 'currentColor',
    year: '2024',
    client: 'TechStart Inc.',
    duration: '6 months'
  },
  {
    id: 'gs-gold',
    name: 'GS Gold',
    tag: 'Luxury E-Commerce',
    category: 'E-Commerce',
    shortDesc: 'Premium jewellery website with live gold rates and interactive product showcases.',
    fullDesc: 'GS Gold represents the pinnacle of luxury e-commerce, offering a seamless shopping experience for high-end jewellery with real-time gold pricing and immersive product visualization.',
    challenge: 'Luxury customers expect premium digital experiences that match the quality of physical stores.',
    solution: 'Created an immersive shopping experience with 360° product views, AR try-on, and real-time gold rate integration.',
    tech: ['React', 'Node.js', 'Three.js', 'Stripe', 'AWS'],
    stats: [
      { label: 'Conversion Rate', value: '+300%' },
      { label: 'Average Order Value', value: '$2,500' },
      { label: 'Customer Retention', value: '85%' }
    ],
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200',
    color: '#d97706',
    year: '2024',
    client: 'GS Gold Pvt. Ltd.',
    duration: '4 months'
  },
  {
    id: 'satvika-organic',
    name: 'Satvika Organic',
    tag: 'Regional E-Commerce',
    category: 'Mobile App',
    shortDesc: 'Multi-lingual e-commerce app supporting English and Marathi with full shopping flow.',
    fullDesc: 'Satvika Organic brings traditional organic products to modern consumers through a localized, multi-lingual shopping experience that respects cultural preferences.',
    challenge: 'Rural farmers needed a digital platform to reach urban customers while maintaining cultural authenticity.',
    solution: 'Developed a bilingual app with voice navigation, simple UI for non-tech users, and direct farmer-to-customer connection.',
    tech: ['React Native', 'Firebase', 'Node.js', 'i18n', 'Payment SDKs'],
    stats: [
      { label: 'Farmer Partners', value: '500+' },
      { label: 'Monthly Orders', value: '10K+' },
      { label: 'App Rating', value: '4.8★' }
    ],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200',
    color: '#059669',
    year: '2023',
    client: 'Satvika Organic Farms',
    duration: '5 months'
  },
  {
    id: 'codex-blocks',
    name: 'CodeX Blocks',
    tag: 'EdTech Platform',
    category: 'Education',
    shortDesc: 'Visual programming environment for kids inspired by Scratch, built with Google Blockly.',
    fullDesc: 'CodeX Blocks makes coding fun and accessible for children aged 6-14 through a visual, block-based programming interface that teaches computational thinking.',
    challenge: 'Kids find traditional coding intimidating and lose interest quickly.',
    solution: 'Created a gamified learning platform with drag-drop blocks, instant visual feedback, and progress-based achievements.',
    tech: ['React', 'Blockly', 'Web Audio API', 'Canvas API', 'Firebase'],
    stats: [
      { label: 'Active Students', value: '25K+' },
      { label: 'Projects Created', value: '100K+' },
      { label: 'School Partners', value: '150+' }
    ],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200',
    color: '#0891b2',
    year: '2023',
    client: 'CodeX Academy',
    duration: '8 months'
  },
  {
    id: 'healthsync',
    name: 'HealthSync',
    tag: 'Healthcare App',
    category: 'Healthcare',
    shortDesc: 'Patient management system with telemedicine and AI-powered health insights.',
    fullDesc: 'HealthSync bridges the gap between patients and healthcare providers with an integrated platform for appointments, consultations, and health monitoring.',
    challenge: 'Patients struggle to manage multiple doctors, appointments, and health records across different platforms.',
    solution: 'Built an all-in-one platform with telemedicine, EHR integration, and AI health recommendations.',
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'WebRTC', 'TensorFlow'],
    stats: [
      { label: 'Patients Served', value: '100K+' },
      { label: 'Doctor Partners', value: '2,000+' },
      { label: 'Consultations', value: '500K+' }
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200',
    color: '#ef4444',
    year: '2024',
    client: 'MediCorp Healthcare',
    duration: '7 months'
  },
  {
    id: 'fintrack',
    name: 'FinTrack Pro',
    tag: 'FinTech Dashboard',
    category: 'FinTech',
    shortDesc: 'Advanced financial analytics dashboard for investment tracking and portfolio management.',
    fullDesc: 'FinTrack Pro empowers investors with real-time market data, portfolio analytics, and AI-driven investment recommendations.',
    challenge: 'Investors needed a unified platform to track diverse investments across stocks, crypto, and real estate.',
    solution: 'Created a comprehensive dashboard with real-time data feeds, predictive analytics, and tax optimization tools.',
    tech: ['Vue.js', 'Django', 'Redis', 'WebSockets', 'Chart.js'],
    stats: [
      { label: 'Assets Managed', value: '$500M+' },
      { label: 'Active Traders', value: '50K+' },
      { label: 'Prediction Accuracy', value: '92%' }
    ],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200',
    color: '#8b5cf6',
    year: '2024',
    client: 'FinTrack Solutions',
    duration: '5 months'
  }
];

// AI Project Insights Component
function AIProjectInsights() {
  const insights = [
    { 
      project: 'Authentix', 
      metric: 'AI Detection Accuracy', 
      value: '99.2%', 
      desc: 'Machine learning model verified 50K+ credentials with near-perfect accuracy',
      icon: Brain,
      color: '#2563eb'
    },
    { 
      project: 'GS Gold', 
      metric: 'Conversion Prediction', 
      value: '94%', 
      desc: 'AI predicted customer behavior resulting in 300% conversion increase',
      icon: BarChart3,
      color: '#d97706'
    },
    { 
      project: 'HealthSync', 
      metric: 'Diagnosis Assistance', 
      value: '87%', 
      desc: 'AI-powered symptom checker helped doctors make faster diagnoses',
      icon: Bot,
      color: '#ef4444'
    },
  ];

  return (
    <section className="py-32 bg-slate-50 dark:bg-slate-900/80 border-y border-white/20 dark:border-slate-800/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"
            />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Performance Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            AI-Driven Impact Analysis
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Discover the quantitative advantages of integrating artificial intelligence into enterprise-level digital ecosystems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {insights.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-10">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg"
                  style={{ background: `${insight.color}15`, border: `1px solid ${insight.color}30` }}
                >
                  <insight.icon size={28} style={{ color: insight.color }} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{insight.project}</span>
              </div>
              <div className="text-6xl font-bold text-slate-900 dark:text-white mb-4 tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {insight.value}
              </div>
              <div className="text-sm font-bold text-blue-600 uppercase tracking-[0.1em] mb-6">{insight.metric}</div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{insight.desc}</p>
              
              {/* Subtle background glow */}
              <div 
                className="absolute inset-x-0 bottom-0 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                style={{ background: insight.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// AI Chat Widget
function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hi! I can tell you about our portfolio projects. Which industry interests you?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const mockResponses = [
    "Our FinTrack Pro project used AI to achieve 92% prediction accuracy for investment trends.",
    "HealthSync leverages TensorFlow for real-time health monitoring and diagnosis assistance.",
    "GS Gold used AI-powered recommendation engines to increase customer retention by 85%.",
    "Would you like to see a demo of our AI capabilities? Book a call with our team!"
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-10 right-10 z-[70] w-16 h-16 rounded-2xl bg-blue-600 text-white shadow-[0_20px_40px_rgba(37,99,235,0.3)] flex items-center justify-center group"
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
              <Bot size={28} />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500" />
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.9, x: 20 }}
            className="fixed bottom-32 right-10 z-[70] w-[400px] max-w-[calc(100vw-40px)] bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-[0_30px_100px_rgba(0,0,0,0.2)] overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Bot size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">CodeXa AI</h3>
                  <div className="flex items-center gap-1.5 text-blue-100/80 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Always active
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[400px] overflow-y-auto p-8 space-y-6 no-scrollbar" data-lenis-prevent="true">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-5 rounded-3xl text-sm font-medium leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-none shadow-lg' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-none border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 p-5 rounded-3xl rounded-tl-none border border-slate-200 dark:border-slate-700">
                    <div className="flex gap-1.5">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.6, repeat: Infinity }} className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our process..."
                  className="w-full pl-6 pr-14 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-medium pr-16"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center transition-all hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Project Modal Component
function ProjectModal({ project, onClose }: { project: typeof portfolioProjects[0]; onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xl overflow-y-auto overscroll-contain flex items-center justify-center p-4 md:p-10"
      data-lenis-prevent="true"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        className="relative w-full max-w-6xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[3rem] border border-white dark:border-slate-800 shadow-[0_50px_100px_rgba(0,0,0,0.3)] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 z-[110] p-4 bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all text-white border border-white/20"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Visual Presentation Side */}
          <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-[800px] overflow-hidden bg-slate-900">
            <img 
              src={project.image} 
              alt={project.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
            
            <div className="absolute bottom-12 left-12 right-12">
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest"
               >
                 {project.category} Case Study
               </motion.div>
               <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                 {project.name}
               </h2>
               <p className="text-xl text-blue-100/90 font-medium leading-relaxed">
                 {project.tag}
               </p>
            </div>
          </div>

          {/* Deep Content Side */}
          <div className="lg:w-1/2 p-8 md:p-16 overflow-y-auto max-h-[800px] no-scrollbar">
             {/* Stats Highlight Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {project.stats.map((stat, i) => (
                  <div key={i} className="p-6 rounded-3xl bg-blue-600/5 dark:bg-blue-500/10 border border-blue-600/10 dark:border-blue-500/20">
                     <div className="text-3xl font-bold text-blue-600 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</div>
                     <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
             </div>

             {/* Description sections */}
             <div className="space-y-12 mb-16">
                <section>
                   <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900">
                         <Layers size={20} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Objective</h3>
                   </div>
                   <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                     {project.challenge}
                   </p>
                </section>

                <section>
                   <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                         <Zap size={20} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Innovation</h3>
                   </div>
                   <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                     {project.solution}
                   </p>
                </section>
             </div>

             {/* Tech Stack Chips */}
             <div className="mb-16">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 border-l-4 border-blue-600 pl-4">Engineering Depth</h4>
                <div className="flex flex-wrap gap-3">
                   {project.tech.map((tech) => (
                     <span key={tech} className="px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-sm border border-slate-100 dark:border-slate-700">
                        {tech}
                     </span>
                   ))}
                </div>
             </div>

             {/* Meta Details Grid */}
             <div className="grid grid-cols-2 gap-8 p-10 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent" />
                <div className="relative z-10 flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Client Ecosystem</span>
                   <span className="font-bold">{project.client}</span>
                </div>
                <div className="relative z-10 flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Delivery Cycle</span>
                   <span className="font-bold">{project.duration}</span>
                </div>
                <div className="relative z-10 flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Release Year</span>
                   <span className="font-bold">{project.year}</span>
                </div>
                <div className="relative z-10 flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Vertical</span>
                   <span className="font-bold">{project.category}</span>
                </div>
             </div>

             {/* Action Bar */}
             <div className="mt-16 flex flex-col sm:flex-row gap-6">
                <Link 
                  to="/contact" 
                  className="flex-1 px-10 py-5 rounded-2xl bg-blue-600 text-white font-bold text-center shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all"
                  onClick={onClose}
                >
                  Initiate Analogous Concept
                </Link>
                <button 
                  onClick={onClose}
                  className="px-10 py-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Dismiss Insight
                </button>
             </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Main Portfolio Page
export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<typeof portfolioProjects[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const heroRef = useRef<HTMLDivElement>(null);

  const filters = ['All', 'Web3', 'E-Commerce', 'Mobile App', 'Healthcare', 'FinTech', 'Education'];
  
  const filteredProjects = activeFilter === 'All' 
    ? portfolioProjects 
    : portfolioProjects.filter(p => p.category === activeFilter);

  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <div className="min-h-screen bg-background dark:bg-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
        <ScrollProgress />
        <Navbar />
        
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
          {/* Enhanced Liquid Background */}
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
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Curated Masterpieces</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }} 
                className="text-6xl md:text-8xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight" 
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Digital Works<br />
                <span className="text-blue-600 italic">That Inspire.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.7, delay: 0.2 }} 
                className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-16 leading-relaxed font-medium"
              >
                A visual journey through our most impactful digital transformations across specialized industries.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.4 }} 
                className="flex flex-wrap justify-center gap-16 md:gap-24"
              >
                {[
                  { value: '50+', label: 'Digital Assets' },
                  { value: '98%', label: 'Retention Rate' },
                  { value: '12+', label: 'Award Submissions' },
                ].map((stat) => (
                  <div key={stat.label} className="relative group">
                    <div className="text-5xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mt-2">{stat.label}</div>
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-blue-600/10 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Filter Section - Premium Sticky Glass */}
        <section className="sticky top-24 z-[40] px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl px-6 py-4 rounded-[2rem] border border-white/60 dark:border-slate-800/50 shadow-2xl overflow-x-auto no-scrollbar">
              <div className="flex items-center justify-center gap-3 min-w-max">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                      activeFilter === filter
                        ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.3)]'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid - Premium Glass Layout */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 30 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                  >
                    <TiltCard color={project.color}>
                      <div 
                        onClick={() => setSelectedProject(project)}
                        className="group relative bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 hover:shadow-blue-500/10"
                      >
                        {/* Image aspect ratio container */}
                        <div className="relative h-64 overflow-hidden">
                          <motion.img 
                            src={project.image} 
                            alt={project.name}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.8 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                          
                          {/* Inner content overlay on image */}
                          <div className="absolute bottom-6 left-6 right-6">
                             <div className="flex items-center gap-2 mb-3">
                                <span className={`w-2 h-2 rounded-full animate-pulse`} style={{ background: project.color }} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">{project.category}</span>
                             </div>
                             <h3 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                               {project.name}
                             </h3>
                          </div>
                        </div>

                        {/* Card details */}
                        <div className="p-8">
                          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium leading-relaxed mb-8 line-clamp-2">
                            {project.shortDesc}
                          </p>
                          
                          <div className="flex flex-wrap gap-2 mb-8">
                            {project.tech.slice(0, 3).map((tech) => (
                              <span key={tech} className="text-[10px] px-3.5 py-1.5 rounded-xl bg-white/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider border border-white/60 dark:border-slate-700 shadow-sm">
                                {tech}
                              </span>
                            ))}
                          </div>
                          
                          <div className="flex items-center justify-between pt-6 border-t border-white/40 dark:border-slate-800">
                             <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Year</span>
                                <span className="font-bold text-slate-900 dark:text-white">{project.year}</span>
                             </div>
                             <motion.div 
                               className="flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400"
                               whileHover={{ x: 5 }}
                             >
                               Explored Case <ArrowUpRight size={18} />
                             </motion.div>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* AI Project Insights */}
        <AIProjectInsights />

        {/* Testimonial Section - Premium Glass Design */}
        <section className="py-32 relative bg-white dark:bg-slate-900 border-y border-white/20 dark:border-slate-800/50 overflow-hidden">
          {/* Animated Background blobs */}
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Voices of Satisfaction
              </h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto mt-6 rounded-full" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Rajesh Kumar', role: 'CEO, GS Gold', quote: 'CodeXa transformed our entire digital infrastructure. Their premium aesthetic and engineering depth resulted in 300% growth.', rating: 5 },
                { name: 'Priya Sharma', role: 'Founder, Satvika Organic', quote: 'The multi-lingual app exceeded our expectations. Connecting 500+ farmers to urban markets was a milestone.', rating: 5 },
                { name: 'Dr. Amit Patel', role: 'Director, MediCorp', quote: 'HealthSync has truly revolutionized our care delivery. Their focus on the premium user experience is world-class.', rating: 5 },
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-10 rounded-[2.5rem] bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-xl group hover:-translate-y-2 transition-all duration-500"
                >
                  <div className="flex gap-1.5 mb-8">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} size={18} className="text-blue-500 fill-blue-500 transition-all duration-500 group-hover:scale-125" />
                    ))}
                  </div>
                  <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 italic leading-relaxed font-medium">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                    <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center font-bold text-blue-600">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{testimonial.name}</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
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
                    Partner with Excellence
                  </motion.div>
                  
                  <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Have a Visionary<br />Project in Mind?
                  </h2>
                  
                  <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 font-medium opacity-80 leading-relaxed">
                    Let's collaborate to build the high-end digital future your brand deserves. 
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link 
                      to="/contact" 
                      className="group relative px-10 py-5 rounded-2xl bg-white text-slate-900 font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        Start Exploration <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                    
                    <a 
                      href="mailto:hello@codexa.in" 
                      className="px-10 py-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all active:scale-95"
                    >
                      Electronic Mail
                    </a>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          )}
        </AnimatePresence>

        {/* AI Chat Widget */}
        <AIChatWidget />
      </div>
    </ReactLenis>
  );
}
