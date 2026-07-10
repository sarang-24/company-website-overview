import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router';
import { ThemeToggle } from '../components/ThemeToggle';
import { 
  Code2, Smartphone, TrendingUp, Brain, Camera, Globe,
  ArrowRight, CheckCircle, Star, Zap, Shield, Cpu,
  ChevronRight, Sparkles, BarChart3, Users, Layers,
  Clock, DollarSign, MessageCircle, Send, X, Bot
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
                  label === 'Services' 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white'
                }`}
              >
                {label === 'Services' && (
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
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div className="fixed top-0 left-0 right-0 z-[100] h-1 origin-left bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600" style={{ scaleX }} />;
}

// Services Data
const servicesData = [
  {
    id: 'web-development',
    icon: Code2,
    title: 'Web & Software Development',
    shortDesc: 'Custom websites, SaaS platforms, and web applications built with modern tech stacks.',
    fullDesc: 'We build scalable, high-performance web applications using React, Next.js, Node.js, and cutting-edge technologies. From simple landing pages to complex enterprise systems, we deliver solutions that drive business growth.',
    features: [
      'React / Next.js / Vue.js',
      'Node.js / Python / Go Backend',
      'REST & GraphQL APIs',
      'Database Architecture',
      'Cloud Deployment (AWS/GCP/Azure)',
      'CI/CD Pipelines',
      'Performance Optimization',
      'Security Best Practices'
    ],
    benefits: [
      { icon: Clock, text: '2-4x Faster Development', desc: 'With modern frameworks and reusable components' },
      { icon: DollarSign, text: '40% Cost Reduction', desc: 'Efficient architecture reduces maintenance costs' },
      { icon: Shield, text: 'Enterprise Security', desc: 'Built-in security from day one' }
    ],
    pricing: 'Starting from $5,000',
    timeline: '4-12 weeks',
    color: 'currentColor',
    bg: '#eef2ff',
    techStack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    caseStudy: {
      client: 'E-commerce Platform',
      result: '300% increase in conversion rate',
      tech: 'Next.js + Stripe + Sanity CMS'
    }
  },
  {
    id: 'app-development',
    icon: Smartphone,
    title: 'Mobile App Development',
    shortDesc: 'Cross-platform iOS & Android apps with React Native and Flutter.',
    fullDesc: 'Native-like performance with cross-platform efficiency. We build iOS and Android apps that users love, using React Native and Flutter for rapid development without compromising quality.',
    features: [
      'React Native / Flutter',
      'iOS & Android Native',
      'Offline-First Architecture',
      'Push Notifications',
      'In-App Purchases',
      'Biometric Authentication',
      'Real-time Sync',
      'App Store Optimization'
    ],
    benefits: [
      { icon: Clock, text: '50% Faster Time-to-Market', desc: 'Cross-platform = single codebase' },
      { icon: Users, text: 'Wider Reach', desc: 'iOS + Android from one build' },
      { icon: Star, text: '4.8+ App Store Rating', desc: 'Focus on user experience' }
    ],
    pricing: 'Starting from $8,000',
    timeline: '6-16 weeks',
    color: 'currentColor',
    bg: '#f5f3ff',
    techStack: ['React Native', 'Flutter', 'Firebase', 'Redux', 'Node.js'],
    caseStudy: {
      client: 'Fitness App',
      result: '100K+ downloads in first month',
      tech: 'React Native + HealthKit'
    }
  },
  {
    id: 'ai-solutions',
    icon: Brain,
    title: 'AI & Machine Learning Solutions',
    shortDesc: 'Intelligent chatbots, ML integrations, and automation tools.',
    fullDesc: 'Transform your business with AI-powered solutions. From intelligent chatbots to predictive analytics, we help you leverage cutting-edge AI to automate processes and gain competitive advantage.',
    features: [
      'Custom LLM Integrations',
      'Chatbots & Virtual Assistants',
      'Predictive Analytics',
      'Computer Vision',
      'Natural Language Processing',
      'Recommendation Engines',
      'Process Automation',
      'AI Consulting'
    ],
    benefits: [
      { icon: Clock, text: '60% Time Savings', desc: 'Automate repetitive tasks' },
      { icon: BarChart3, text: 'Data-Driven Decisions', desc: 'AI-powered insights' },
      { icon: Zap, text: '24/7 Availability', desc: 'AI never sleeps' }
    ],
    pricing: 'Starting from $10,000',
    timeline: '4-12 weeks',
    color: '#0891b2',
    bg: '#ecfeff',
    techStack: ['Python', 'TensorFlow', 'OpenAI', 'LangChain', 'Vector DBs'],
    caseStudy: {
      client: 'Customer Support AI',
      result: '80% reduction in response time',
      tech: 'GPT-4 + RAG Pipeline'
    }
  },
  {
    id: 'digital-marketing',
    icon: TrendingUp,
    title: 'Digital Marketing',
    shortDesc: 'SEO, social media, paid ads, and content strategy that drives results.',
    fullDesc: 'Data-driven digital marketing strategies that deliver measurable ROI. We combine SEO, content marketing, social media, and paid advertising to create comprehensive campaigns that grow your business.',
    features: [
      'SEO & Technical Optimization',
      'Content Strategy & Creation',
      'Social Media Management',
      'PPC Campaign Management',
      'Email Marketing',
      'Influencer Partnerships',
      'Analytics & Reporting',
      'Conversion Optimization'
    ],
    benefits: [
      { icon: BarChart3, text: '3x ROI Average', desc: 'Data-driven campaigns' },
      { icon: Users, text: 'Targeted Reach', desc: 'Find your ideal customers' },
      { icon: TrendingUp, text: 'Measurable Growth', desc: 'Track every metric' }
    ],
    pricing: 'Starting from $2,000/mo',
    timeline: 'Ongoing',
    color: '#ec4899',
    bg: '#fdf2f8',
    techStack: ['Google Ads', 'Meta Ads', 'SEMrush', 'HubSpot', 'Analytics'],
    caseStudy: {
      client: 'B2B SaaS Company',
      result: '250% increase in qualified leads',
      tech: 'LinkedIn Ads + Content Marketing'
    }
  },
  {
    id: 'enterprise-solutions',
    icon: Globe,
    title: 'Enterprise Solutions',
    shortDesc: 'Scalable CRM, ERP, and custom enterprise systems.',
    fullDesc: 'End-to-end enterprise software solutions that streamline operations. From custom CRM systems to ERP integrations, we build systems that scale with your business and integrate seamlessly with your existing infrastructure.',
    features: [
      'Custom CRM Development',
      'ERP Integration',
      'Workflow Automation',
      'Business Intelligence',
      'Multi-tenant Architecture',
      'SSO & IAM',
      'Compliance (GDPR/SOC2)',
      '24/7 Support'
    ],
    benefits: [
      { icon: Shield, text: 'Enterprise Security', desc: 'SOC2, GDPR compliant' },
      { icon: Layers, text: 'Seamless Integration', desc: 'Works with existing tools' },
      { icon: Clock, text: '99.9% Uptime', desc: 'Reliable infrastructure' }
    ],
    pricing: 'Starting from $25,000',
    timeline: '8-24 weeks',
    color: '#059669',
    bg: '#ecfdf5',
    techStack: ['Salesforce', 'SAP', 'Node.js', 'PostgreSQL', 'Kubernetes'],
    caseStudy: {
      client: 'Manufacturing Company',
      result: '50% efficiency improvement',
      tech: 'Custom ERP + IoT Integration'
    }
  },
  {
    id: 'digital-creation',
    icon: Camera,
    title: 'Digital Creation',
    shortDesc: 'Professional photography, videography, and post-production.',
    fullDesc: 'High-quality visual content that tells your brand story. From product photography to corporate videos, we create compelling visual assets that engage your audience and elevate your brand.',
    features: [
      'Product Photography',
      'Corporate Video Production',
      'Event Coverage',
      'Drone Videography',
      'Motion Graphics',
      'Video Editing',
      '3D Animation',
      'Brand Photography'
    ],
    benefits: [
      { icon: Star, text: 'Premium Quality', desc: '4K/8K resolution' },
      { icon: Zap, text: 'Fast Turnaround', desc: 'Quick delivery without compromise' },
      { icon: MessageCircle, text: 'Story-Driven', desc: 'Content that connects' }
    ],
    pricing: 'Starting from $1,500',
    timeline: '1-4 weeks',
    color: '#d97706',
    bg: '#fffbeb',
    techStack: ['Adobe CC', 'DaVinci Resolve', 'Cinema 4D', 'DJI Drones'],
    caseStudy: {
      client: 'Fashion Brand',
      result: '2M+ social media engagement',
      tech: 'Product + Lifestyle Shoot'
    }
  }
];

// Animated Counter with enhanced effects
function CountUp({ to, suffix = '', label }: { to: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 2000;
          const start = Date.now();
          const step = () => {
            const progress = Math.min((Date.now() - start) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(easeOut * to));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);

  return (
    <motion.div 
      ref={ref}
      className="text-center relative cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <motion.div 
        className="text-5xl md:text-6xl font-bold text-blue-600 dark:text-blue-400"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        animate={{ 
          backgroundPosition: isHovered ? ['0%', '100%', '0%'] : '0%',
        }}
        transition={{ duration: 0.5 }}
      >
        {count}{suffix}
      </motion.div>
      <motion.div 
        className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {label}
      </motion.div>
      <motion.div
        className="absolute inset-0 -z-10 rounded-2xl"
        animate={{ 
          boxShadow: isHovered 
            ? '0 20px 40px rgba(79,70,229,0.3)' 
            : '0 0 0 rgba(79,70,229,0)'
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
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

// Enhanced Service Card with glow effect
function ServiceCard({ service, index, onClick }: { service: typeof servicesData[0]; index: number; onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <TiltCard color={service.color}>
        <div
          className="group relative h-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[3rem] border border-white/60 dark:border-slate-800/50 overflow-hidden cursor-pointer shadow-2xl transition-all duration-500"
          onClick={onClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Animated Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-transparent to-transparent group-hover:from-blue-600/5 transition-all duration-500" />
          
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="p-12">
            {/* Icon with glow effect */}
            <motion.div 
              className="w-24 h-24 rounded-[2rem] flex items-center justify-center mb-10 bg-white/60 dark:bg-slate-800/60 shadow-xl relative border border-white/40 dark:border-white/10"
              animate={{ 
                scale: isHovered ? 1.1 : 1,
                rotate: isHovered ? 5 : 0,
                boxShadow: isHovered ? `0 20px 50px ${service.color}30` : '0 10px 30px rgba(0,0,0,0.05)'
              }}
              transition={{ duration: 0.4, type: 'spring' }}
            >
              <service.icon size={44} style={{ color: service.color }} />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-[2rem]" />
            </motion.div>
            
            <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white leading-tight tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {service.title}
            </h3>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium line-clamp-3">{service.shortDesc}</p>
            
            {/* Tech stack tags */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {service.techStack.slice(0, 4).map((tech, i) => (
                <motion.span 
                  key={tech} 
                  className="text-[11px] px-4 py-2 rounded-xl bg-white/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider border border-white/60 dark:border-slate-700/50 shadow-sm"
                  animate={{ 
                    y: isHovered ? -5 : 0,
                    transition: { delay: i * 0.05, type: 'spring' }
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
            
            {/* Pricing and CTA */}
            <div className="flex items-center justify-between pt-10 border-t border-white/40 dark:border-slate-800/30">
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-1.5">Investment</span>
                <motion.span 
                  className="font-bold text-2xl text-slate-900 dark:text-white tracking-tight"
                  animate={{ scale: isHovered ? 1.05 : 1 }}
                >
                  {service.pricing}
                </motion.span>
              </div>
              <motion.div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xl"
                style={{ 
                  color: isHovered ? 'white' : service.color,
                  background: isHovered ? service.color : 'rgba(255,255,255,0.05)',
                  boxShadow: isHovered ? `0 15px 30px ${service.color}40` : 'none'
                }}
                animate={{ x: isHovered ? 5 : 0 }}
              >
                <ArrowRight size={24} />
              </motion.div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

// Main Services Page
export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      pin: true,
      pinSpacing: false
    });
  }, { scope: heroRef });

  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <div className="min-h-screen bg-background dark:bg-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
        <ScrollProgress />
        <Navbar />
        
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-background dark:bg-slate-900">
          {/* Enhanced animated background blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              animate={{ 
                x: [0, 150, 0], 
                y: [0, 80, 0],
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-[15%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[150px] bg-blue-600/15 dark:bg-blue-500/15"
            />
            <motion.div 
              animate={{ 
                x: [0, -150, 0], 
                y: [0, -80, 0],
                scale: [1.3, 1, 1.3]
              }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-[15%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[150px] bg-indigo-600/15 dark:bg-indigo-500/15"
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
                className="inline-flex items-center gap-3 px-6 py-2 rounded-full mb-10 bg-blue-600/10 border border-blue-600/20 backdrop-blur-xl shadow-xl"
              >
                <Sparkles size={16} className="text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">Transforming Businesses</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }} 
                className="text-7xl md:text-9xl font-bold mb-10 tracking-tight text-slate-900 dark:text-white leading-[0.9]" 
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Solutions That<br />
                <span className="text-blue-600 italic">Drive Growth.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.7, delay: 0.2 }} 
                className="text-2xl md:text-3xl max-w-3xl mx-auto mb-16 text-slate-600 dark:text-slate-400 leading-relaxed font-medium"
              >
                From concept to mass adoption, we provide premium digital solutions tailored to high-growth companies.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.5 }} 
                className="flex flex-wrap justify-center gap-16 md:gap-24"
              >
                {[
                  { value: 50, suffix: '+', label: 'Global Launches' },
                  { value: 30, suffix: '+', label: 'Strategic Partners' },
                  { value: 100, suffix: '%', label: 'Commitment Ratio' },
                ].map((stat) => (
                  <CountUp key={stat.label} to={stat.value} suffix={stat.suffix} label={stat.label} />
                ))}
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, 15, 0] }} 
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} 
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Discover More</span>
            <div className="w-[1.5px] h-16 rounded-full bg-gradient-to-b from-blue-600 via-blue-400 to-transparent" />
          </motion.div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-background dark:bg-slate-900 relative">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-100 dark:from-slate-800/50 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-foreground dark:text-white/80 bg-white/10 border border-white/20">What We Offer</span>
              <h2 className="mt-5 text-4xl md:text-5xl font-bold text-foreground dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Comprehensive Services
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Explore our range of expert solutions designed to accelerate your business growth</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicesData.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={i}
                  onClick={() => setSelectedService(service.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Service Detail Modal */}
        <AnimatePresence>
          {selectedService && (
            <ServiceModal 
              service={servicesData.find(s => s.id === selectedService)!} 
              onClose={() => setSelectedService(null)} 
            />
          )}
        </AnimatePresence>
        
        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden bg-white dark:bg-slate-900">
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
                    Start Your Transformation
                  </motion.div>
                  
                  <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Ready to Build the<br />Future Together?
                  </h2>
                  
                  <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 font-medium opacity-80 leading-relaxed">
                    Join hundreds of forward-thinking businesses leveraging CodeXa's premium digital solutions.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link 
                      to="/contact" 
                      className="group relative px-10 py-5 rounded-2xl bg-white text-slate-900 font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        Launch Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                    
                    <Link 
                      to="/portfolio" 
                      className="px-10 py-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all active:scale-95"
                    >
                      Browse Success Stories
                    </Link>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* AI Chat Widget */}
        <AIChatWidget />
      </div>
    </ReactLenis>
  );
}

// AI Recommender Component
function AIRecommender() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [recommendation, setRecommendation] = useState<typeof servicesData[0] | null>(null);

  const questions = [
    {
      question: "What type of project do you need?",
      options: [
        { id: 'web', label: 'Website/Web App', icon: Code2 },
        { id: 'mobile', label: 'Mobile App', icon: Smartphone },
        { id: 'ai', label: 'AI/ML Solution', icon: Brain },
        { id: 'marketing', label: 'Marketing', icon: TrendingUp },
      ]
    },
    {
      question: "What's your budget range?",
      options: [
        { id: 'small', label: 'Under $5k', icon: DollarSign },
        { id: 'medium', label: '$5k - $25k', icon: DollarSign },
        { id: 'large', label: '$25k+', icon: DollarSign },
      ]
    }
  ];

  const getRecommendation = () => {
    const [projectType] = answers;
    if (projectType === 'ai') return servicesData[2]; // AI Solutions
    if (projectType === 'mobile') return servicesData[1]; // Mobile
    if (projectType === 'marketing') return servicesData[3]; // Marketing
    return servicesData[0]; // Web Development
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setRecommendation(getRecommendation());
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setRecommendation(null);
  };

  return (
    <section className="py-32 bg-background dark:bg-slate-900 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl rounded-[4rem] p-12 md:p-24 border border-white/60 dark:border-slate-800/50 relative overflow-hidden shadow-2xl">
          {/* Animated corner glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="flex gap-1.5 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2.5 h-2.5 bg-green-500 rounded-full"
                  />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">AI Recommender</span>
                </div>
              </motion.div>
              
              <h2 className="text-5xl md:text-7xl font-bold mb-10 text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Find Your <span className="text-blue-600 italic">Core Match.</span>
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-medium">
                Our advanced AI engine analyzes your business goals to recommend the perfect digital service for your specific growth targets.
              </p>
              
              <div className="grid gap-6">
                {[
                  { label: 'Smart Goal Analysis', icon: Brain, desc: 'Advanced logic mapping' },
                  { label: 'Real-time Processing', icon: Zap, desc: 'Instant response engine' },
                  { label: 'Expert Calibration', icon: Clock, desc: 'Industry-standard benchmarks' }
                ].map((item, i) => (
                  <motion.div 
                    key={item.label} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-5 p-5 rounded-3xl bg-white/40 dark:bg-slate-800/20 border border-white/60 dark:border-slate-700/50 shadow-sm group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <item.icon size={26} className="text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <span className="block font-bold text-slate-900 dark:text-white text-lg">{item.label}</span>
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{item.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-3xl rounded-[3.5rem] p-10 md:p-16 border border-white/80 dark:border-white/10 shadow-3xl relative">
              {!recommendation ? (
                <div>
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-2xl transform shadow-blue-600/20">
                        <Bot size={32} />
                      </div>
                      <div>
                        <span className="block font-bold text-slate-900 dark:text-white text-lg tracking-tight">CodeXa AI</span>
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Ready to assist</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Step {step + 1} / {questions.length}</span>
                    </div>
                  </div>
                  
                  <motion.h3 
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold mb-10 text-slate-900 dark:text-white tracking-tight"
                  >
                    {questions[step].question}
                  </motion.h3>
                  
                  <div className="grid gap-5">
                    {questions[step].options.map((option) => (
                      <motion.button
                        key={option.id}
                        whileHover={{ scale: 1.03, x: 10 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleAnswer(option.id)}
                        className="flex items-center gap-6 p-7 rounded-[2rem] border-2 border-slate-100 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-600/5 transition-all text-left bg-white/60 dark:bg-slate-800/40 group shadow-sm hover:shadow-xl"
                      >
                        <div className="w-16 h-16 rounded-[1.25rem] bg-slate-50 dark:bg-slate-800 flex items-center justify-center shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                          <option.icon size={30} />
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white text-xl tracking-tight">{option.label}</span>
                        <div className="ml-auto w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">
                          <ChevronRight size={20} />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <motion.div 
                    initial={{ scale: 0, opacity: 0, rotate: -45 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-32 h-32 rounded-[3.5rem] mx-auto mb-10 flex items-center justify-center shadow-3xl relative overflow-hidden"
                    style={{ background: recommendation.color }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />
                    <recommendation.icon size={64} className="text-white relative z-10" />
                  </motion.div>
                  
                  <div className="space-y-4 mb-10">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-600">Our Recommendation</span>
                    <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">
                      {recommendation.title}
                    </h3>
                  </div>
                  
                  <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-medium max-w-sm mx-auto">
                    {recommendation.shortDesc}
                  </p>
                  
                  <div className="flex flex-col gap-5">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/contact"
                        className="block w-full py-5 rounded-2xl text-white font-bold text-xl transition-all shadow-2xl shadow-blue-600/20"
                        style={{ background: recommendation.color }}
                      >
                        Start Your Project
                      </Link>
                    </motion.div>
                    <button
                      onClick={reset}
                      className="w-full py-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-lg"
                    >
                      Restart Discovery
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// AI Chat Widget
function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hi! I'm CodeXa's AI assistant. I can help you choose the right digital service and answer any technical questions. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const mockResponses = [
    "Based on your requirements, I'd strongly suggest our Web Development service. We specialize in high-performance React architectures and premium liquid glass designs.",
    "For rapid growth, our Digital Marketing strategy combined with AI Analytics is usually the best approach to find your ideal audience.",
    "Our AI & Machine Learning solutions can help automate that process entirely using advanced LLMs and RAG pipelines.",
    "That sounds like a great project for our Enterprise Solutions team. We can build a custom, scalable CRM/ERP system for your business."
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
        className="fixed bottom-10 right-10 z-[70] w-20 h-20 rounded-[2.5rem] shadow-[0_20px_60px_rgba(37,99,235,0.4)] flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 group overflow-hidden"
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
              <X size={32} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.5 }} className="relative">
              <Bot size={32} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-blue-600 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 100, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 100, x: 20 }}
            className="fixed bottom-36 right-10 z-[70] w-[420px] bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl rounded-[3.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.3)] overflow-hidden border border-white/60 dark:border-slate-800/50 flex flex-col"
          >
            {/* Header */}
            <div className="p-8 bg-blue-600 text-white flex items-center gap-5 relative overflow-hidden">
              {/* Decorative Circle */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl animate-pulse" />
              
              <div className="w-16 h-16 rounded-[1.25rem] bg-white/20 backdrop-blur-md flex items-center justify-center shadow-xl relative border border-white/20">
                <Bot size={32} />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-[3px] border-blue-600 shadow-lg" />
              </div>
              
              <div className="relative z-10">
                <h3 className="font-bold text-2xl tracking-tight leading-none mb-2">CodeXa AI</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Premium Assistant</span>
                  <div className="h-[3px] w-[3px] rounded-full bg-white/50" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-green-300">Active Now</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="ml-auto w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Chat Body */}
            <div className="h-[450px] overflow-y-auto p-8 space-y-6 font-inter bg-slate-50/30 dark:bg-slate-900/30" data-lenis-prevent="true">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-5 rounded-[1.5rem] text-[15px] leading-relaxed shadow-sm relative ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-md font-medium shadow-blue-600/20' 
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-md border border-slate-100 dark:border-slate-700 shadow-xl'
                  }`}>
                    {msg.text}
                    {/* Small arrow/tail */}
                    <div className={`absolute bottom-0 w-4 h-4 ${msg.role === 'user' ? '-right-1 bg-blue-600 rounded-full' : '-left-1 bg-white dark:bg-slate-800 rounded-full'} -z-10`} />
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl rounded-bl-md border border-slate-100 dark:border-slate-700 shadow-xl">
                    <div className="flex gap-2">
                      <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }} className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }} className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-3xl border-t border-white/60 dark:border-slate-800/50 flex gap-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask our AI assistant..."
                className="flex-1 px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-600/5 outline-none text-[15px] font-medium text-slate-900 dark:text-white transition-all shadow-inner"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend} 
                disabled={!input.trim()} 
                className="w-14 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-xl shadow-blue-600/30 disabled:opacity-50 transition-all"
              >
                <Send size={24} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Service Detail Modal
function ServiceModal({ service, onClose }: { service: typeof servicesData[0]; onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-3xl rounded-[3rem] max-w-5xl w-full max-h-[85vh] overflow-y-auto border border-white/60 dark:border-slate-800/50 shadow-2xl relative"
        onClick={e => e.stopPropagation()}
        data-lenis-prevent="true"
      >
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 z-20 w-12 h-12 rounded-full bg-white/20 dark:bg-slate-800/20 backdrop-blur-md flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-lg border border-white/20"
        >
          <X size={24} />
        </button>

        <div className="relative">
          {/* Header */}
          <div className="relative h-[400px] overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10`} />
            <div className="absolute inset-0 flex items-center justify-center opacity-10 scale-150 rotate-12">
               <service.icon size={300} />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-12 md:p-16 bg-gradient-to-t from-white dark:from-slate-900 via-white/80 dark:via-slate-900/80 to-transparent">
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="flex items-center gap-4 mb-6"
               >
                 <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-xl flex items-center justify-center border border-white/40 dark:border-white/10">
                    <service.icon size={32} style={{ color: service.color }} />
                 </div>
                 <div className="h-px w-20 bg-slate-300 dark:bg-slate-700" />
                 <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Service Profile</span>
               </motion.div>

               <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="text-4xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white"
                 style={{ fontFamily: "'Space Grotesk', sans-serif" }}
               >
                 {service.title}
               </motion.h2>
            </div>
          </div>
          
          {/* Content Body */}
          <div className="p-12 md:p-16 grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7 space-y-12">
              <section>
                 <h3 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-4">The Vision</h3>
                 <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 leading-relaxed font-inter">
                   {service.fullDesc}
                 </p>
              </section>

              <section>
                 <h3 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-6">Capabilities</h3>
                 <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((feature, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={i} 
                        className="flex items-center gap-4 p-5 rounded-2xl bg-white/50 dark:bg-slate-800/40 border border-white/40 dark:border-slate-700/50 shadow-sm group hover:border-blue-500 transition-colors"
                      >
                         <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                            <CheckCircle size={18} />
                         </div>
                         <span className="font-bold text-slate-800 dark:text-slate-200">{feature}</span>
                      </motion.div>
                    ))}
                 </div>
              </section>

              {/* Case Study Integration */}
              <section className="p-10 rounded-3xl bg-blue-600 text-white relative overflow-hidden shadow-2xl">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                 <Star className="mb-6 opacity-50" size={40} />
                 <h3 className="text-2xl font-bold mb-4">{service.caseStudy.client} Success</h3>
                 <p className="text-xl mb-8 text-blue-100 font-medium">"{service.caseStudy.result}"</p>
                 <div className="flex items-center gap-3 text-sm font-bold opacity-80 uppercase tracking-widest">
                    <Zap size={16} /> Built with {service.caseStudy.tech}
                 </div>
              </section>
            </div>

            <div className="lg:col-span-5 space-y-8">
               {/* Impact Metrics */}
               <div className="p-8 rounded-3xl bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">Business Impact</h3>
                  <div className="space-y-8">
                     {service.benefits.map((benefit, i) => (
                       <div key={i} className="flex gap-5">
                          <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm shrink-0">
                             <benefit.icon size={22} style={{ color: service.color }} />
                          </div>
                          <div>
                             <div className="font-bold text-slate-900 dark:text-white text-lg">{benefit.text}</div>
                             <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{benefit.desc}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Project Scope */}
               <div className="p-8 rounded-3xl bg-blue-600/5 dark:bg-blue-600/10 border border-blue-600/20">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-blue-600/10">
                     <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Market Estimate</span>
                     <Sparkles size={16} className="text-blue-600" />
                  </div>
                  <div className="space-y-6">
                     <div className="flex justify-between items-end">
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Investment</span>
                        <span className="text-3xl font-bold text-slate-900 dark:text-white leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{service.pricing}</span>
                     </div>
                     <div className="flex justify-between items-end">
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Delivery Lifecycle</span>
                        <span className="text-2xl font-bold text-blue-600">{service.timeline}</span>
                     </div>
                  </div>
               </div>

               {/* CTA */}
               <Link 
                 to="/contact" 
                 className="block w-full py-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl text-center shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 active:scale-95"
                 onClick={onClose}
               >
                 Start This Project
               </Link>
               <p className="text-center text-xs font-medium text-slate-400 tracking-tight">
                  No obligation consultation. Response within 24 hours.
               </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
