import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'motion/react';
import { Link } from 'react-router';
import { ThemeToggle } from '../components/ThemeToggle';
import { 
  ArrowRight, CheckCircle, Clock, Users, Code, Sparkles, 
  MessageSquare, Lightbulb, Layout, Zap, ChevronRight,
  Search, PenTool, Server, Rocket, Shield, ArrowUpRight, Mail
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
                  label === 'Process' 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white'
                }`}
              >
                {label === 'Process' && (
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

// Process Steps Data
const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    subtitle: 'Understanding Your Vision',
    description: 'We start by deeply understanding your business, goals, and users. Through workshops, interviews, and research, we uncover insights that drive the project forward.',
    duration: '1-2 weeks',
    icon: Search,
    color: 'currentColor',
    activities: [
      'Stakeholder Interviews',
      'User Research',
      'Competitive Analysis',
      'Requirements Gathering',
      'Project Scoping'
    ],
    deliverables: ['Project Brief', 'User Personas', 'Technical Requirements']
  },
  {
    number: '02',
    title: 'Strategy',
    subtitle: 'Planning for Success',
    description: 'With insights in hand, we craft a comprehensive strategy that outlines the roadmap, architecture, and technical approach for your project.',
    duration: '1-2 weeks',
    icon: Lightbulb,
    color: 'currentColor',
    activities: [
      'Information Architecture',
      'Technology Selection',
      'UX Strategy',
      'Project Roadmap',
      'Risk Assessment'
    ],
    deliverables: ['Solution Architecture', 'Project Plan', 'Wireframes']
  },
  {
    number: '03',
    title: 'Design',
    subtitle: 'Crafting Experiences',
    description: 'Our design team creates stunning, user-centric interfaces that balance aesthetics with functionality. Every pixel is purposeful.',
    duration: '2-4 weeks',
    icon: PenTool,
    color: '#0891b2',
    activities: [
      'UI Design',
      'Interactive Prototypes',
      'Design System',
      'User Testing',
      'Accessibility Review'
    ],
    deliverables: ['High-fidelity Designs', 'Clickable Prototype', 'Style Guide']
  },
  {
    number: '04',
    title: 'Development',
    subtitle: 'Bringing Ideas to Life',
    description: 'Our engineers write clean, scalable code using modern technologies. Agile sprints ensure transparency and rapid progress.',
    duration: '4-12 weeks',
    icon: Code,
    color: '#059669',
    activities: [
      'Frontend Development',
      'Backend Development',
      'API Integration',
      'Database Design',
      'Quality Assurance'
    ],
    deliverables: ['Working Product', 'Code Repository', 'Documentation']
  },
  {
    number: '05',
    title: 'Launch',
    subtitle: 'Go Live with Confidence',
    description: 'We handle deployment, monitoring, and optimization to ensure a smooth launch. Your product is ready to make an impact.',
    duration: '1-2 weeks',
    icon: Rocket,
    color: '#d97706',
    activities: [
      'Deployment',
      'Performance Testing',
      'Security Audit',
      'Analytics Setup',
      'Launch Strategy'
    ],
    deliverables: ['Live Application', 'Analytics Dashboard', 'Launch Report']
  },
  {
    number: '06',
    title: 'Support',
    subtitle: 'Ongoing Partnership',
    description: 'Our relationship does not end at launch. We provide continuous support, updates, and improvements to keep your product thriving.',
    duration: 'Ongoing',
    icon: Shield,
    color: '#ec4899',
    activities: [
      'Bug Fixes',
      'Feature Updates',
      'Performance Monitoring',
      'Security Updates',
      'User Support'
    ],
    deliverables: ['Maintenance Plan', 'Monthly Reports', '24/7 Support']
  }
];

// Why Choose Us Data
const whyChooseUs = [
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect deadlines. Our 95% on-time delivery rate speaks for itself.',
    stat: '95%'
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'Your project gets a dedicated team focused solely on your success.',
    stat: '15+'
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication',
    description: 'Daily updates, weekly demos, and open channels throughout.',
    stat: '24/7'
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Rigorous testing ensures your product works flawlessly.',
    stat: '99.9%'
  }
];

// FAQ Data
const faqs = [
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on scope. A simple website might take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the discovery phase.'
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer both fixed-price and time-and-materials models. Fixed-price works well for defined scopes, while T&M is better for evolving projects. We\'ll recommend the best approach for your needs.'
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Absolutely! We offer various support packages including bug fixes, feature updates, security patches, and 24/7 monitoring. We recommend at least 3 months of post-launch support.'
  },
  {
    question: 'How do we communicate during the project?',
    answer: 'We use Slack for daily communication, Zoom for meetings, and project management tools like Jira or Trello. You\'ll have direct access to your dedicated team throughout.'
  },
  {
    question: 'What technologies do you work with?',
    answer: "We're technology-agnostic and choose the best stack for your needs. Our expertise includes React, Next.js, Node.js, Python, React Native, Flutter, AWS, and more."
  }
];

// FAQ Component
function FAQItem({ faq, isOpen, onClick }: { faq: typeof faqs[0]; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-border dark:border-slate-700/50 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left"
      >
        <span className="text-lg font-semibold text-foreground dark:text-white">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0"
        >
          <ChevronRight size={20} className="text-slate-600 dark:text-slate-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Main Process Page
export default function ProcessPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Battle-Tested Methodology</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }} 
                className="text-6xl md:text-8xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight" 
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Engineered for<br />
                <span className="text-blue-600 italic">Predictable Success.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.7, delay: 0.2 }} 
                className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-16 leading-relaxed font-medium"
              >
                Our 6-phase engineering lifecycle ensures your product moves from vision to market with uncompromising quality.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex justify-center">
                <Link 
                  to="/contact" 
                  className="group relative px-10 py-5 rounded-2xl bg-blue-600 text-white font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Start Your Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process Steps Section - Dark themed */}
        <section className="py-24 bg-background dark:bg-slate-900 relative">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-100 dark:from-slate-800/50 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full text-foreground dark:text-white/80 bg-white/10 border border-white/20">Step by Step</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-6 text-foreground dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Our 6-Phase Process
              </h2>
            </div>

            {/* Steps Navigation */}
            <div className="grid lg:grid-cols-12 gap-12">
              {/* Step List - Left Side Sidebar */}
              <div className="lg:col-span-4 space-y-4">
                {processSteps.map((step, i) => (
                  <motion.button
                    key={step.number}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setActiveStep(i)}
                    className={`w-full p-6 rounded-[2rem] text-left transition-all relative overflow-hidden group ${
                      activeStep === i 
                        ? 'bg-blue-600 text-white shadow-2xl shadow-blue-500/30' 
                        : 'bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800/60 border border-white/60 dark:border-slate-800/50'
                    }`}
                  >
                    {activeStep === i && (
                       <motion.div layoutId="active-bg" className="absolute inset-0 bg-blue-600 -z-10" />
                    )}
                    <div className="flex items-center gap-6">
                      <div 
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl transition-all ${
                          activeStep === i ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800 group-hover:scale-110'
                        }`}
                        style={{ color: activeStep === i ? 'white' : step.color }}
                      >
                        {step.number}
                      </div>
                      <div>
                        <div className="text-lg font-bold tracking-tight">{step.title}</div>
                        <div className={`text-xs font-bold uppercase tracking-widest leading-loose ${activeStep === i ? 'text-blue-100' : 'text-slate-400'}`}>
                          {step.duration} Phase
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Step Detail - Right Side Content */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                    className="relative bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[3rem] p-8 md:p-16 border border-white/60 dark:border-slate-800/50 shadow-2xl overflow-hidden group"
                  >
                    {/* Interior Glow */}
                    <div 
                      className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] opacity-20 transition-all duration-700 group-hover:scale-150"
                      style={{ background: processSteps[activeStep].color }}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                        <div className="flex items-center gap-6">
                          <div 
                            className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/10"
                            style={{ background: `${processSteps[activeStep].color}20` }}
                          >
                            {(() => {
                              const Icon = processSteps[activeStep].icon;
                              return <Icon size={40} style={{ color: processSteps[activeStep].color }} />;
                            })()}
                          </div>
                          <div>
                            <div className="text-sm font-bold uppercase tracking-widest mb-1" style={{ color: processSteps[activeStep].color }}>
                              Phase {processSteps[activeStep].number}
                            </div>
                            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                              {processSteps[activeStep].title}
                            </h3>
                          </div>
                        </div>
                        <div className="px-6 py-3 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 backdrop-blur-md">
                          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Duration</div>
                          <div className="font-bold text-slate-900 dark:text-white whitespace-nowrap">{processSteps[activeStep].duration}</div>
                        </div>
                      </div>

                      <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-medium">
                        {processSteps[activeStep].description}
                      </p>

                      <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-3">
                            <Zap size={20} className="text-blue-600" />
                            Key Activities
                          </h4>
                          <ul className="space-y-4">
                            {processSteps[activeStep].activities.map((activity, i) => (
                              <motion.li 
                                key={i} 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + i * 0.05 }}
                                className="flex items-start gap-4 p-4 rounded-2xl bg-white/20 dark:bg-white/5 border border-white/40 dark:border-white/5 transition-all hover:translate-x-1"
                              >
                                <div className="mt-1 w-5 h-5 rounded-full bg-blue-600/10 dark:bg-blue-600/20 flex items-center justify-center shrink-0">
                                  <CheckCircle size={12} className="text-blue-600" />
                                </div>
                                <span className="text-slate-600 dark:text-slate-400 font-medium">{activity}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-6">
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-3">
                            <Rocket size={20} className="text-blue-600" />
                            Deliverables
                          </h4>
                          <ul className="space-y-4">
                            {processSteps[activeStep].deliverables.map((deliverable, i) => (
                              <motion.li 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.05 }}
                                className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 transition-all hover:translate-x-1"
                              >
                                <div className="mt-1 w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                                  <ArrowUpRight size={10} className="text-white" />
                                </div>
                                <span className="text-slate-600 dark:text-slate-400 font-medium">{deliverable}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-32 relative overflow-hidden bg-white/30 dark:bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-20">
               <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-blue-600/10 border border-blue-600/20 backdrop-blur-md"
              >
                <Users size={14} className="text-blue-600" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">The Advantage</span>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Engineered for <span className="text-blue-600">Impact.</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((item, i) => (
                <FadeInOnScroll key={item.title} delay={i * 0.1}>
                  <TiltCard className="h-full" color="#2563eb">
                    <div className="h-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 shadow-xl transition-all group overflow-hidden relative">
                      {/* Interactive background glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-transparent transition-all duration-500" />
                      
                      <div className="relative z-10">
                        <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mb-8 shadow-xl shadow-blue-600/20 transition-transform group-hover:scale-110 group-hover:rotate-3">
                          <item.icon size={32} className="text-white" />
                        </div>
                        <div className="text-4xl font-bold text-slate-900 dark:text-white mb-4 tabular-nums" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.stat}</div>
                        <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight">{item.title}</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </TiltCard>
                </FadeInOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Visualization */}
        <section className="py-32 relative overflow-hidden bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-20">
               <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-blue-600/10 border border-blue-600/20 backdrop-blur-md"
              >
                <Clock size={14} className="text-blue-600" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">The Roadmap</span>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Project <span className="text-blue-600">Journey.</span>
              </h2>
            </div>
            
            <div className="relative">
              {/* Central Timeline Line with Glow */}
              <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-slate-200 dark:bg-slate-800" />
              <motion.div 
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-blue-600 via-indigo-600 to-purple-600 shadow-[0_0_15px_rgba(37,99,235,0.5)] z-10" 
              />
              
              {processSteps.map((step, i) => (
                <div key={step.number} className={`relative flex items-center gap-12 mb-24 last:mb-0 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Content Card */}
                  <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <FadeInOnScroll variant={i % 2 === 0 ? 'fadeRight' : 'fadeLeft'}>
                      <div className="group">
                        <div className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: step.color }}>{step.duration}</div>
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{step.title}</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{step.subtitle}</p>
                      </div>
                    </FadeInOnScroll>
                  </div>
                  
                  {/* Progress Node */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 z-20 shadow-2xl relative group"
                    style={{ background: step.color }}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-inherit animate-ping opacity-20 group-hover:opacity-40" />
                    {(() => {
                      const Icon = step.icon;
                      return <Icon size={28} className="text-white relative z-10" />;
                    })()}
                  </motion.div>
                  
                  {/* Spacer for symmetrical layout */}
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 relative bg-white/30 dark:bg-slate-900/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16">
               <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-blue-600/10 border border-blue-600/20 backdrop-blur-md"
              >
                <MessageSquare size={14} className="text-blue-600" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">Quick Answers</span>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Common <span className="text-blue-600">Questions.</span>
              </h2>
            </div>
            
            <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[3rem] p-10 md:p-16 border border-white/60 dark:border-slate-800/50 shadow-2xl">
              {faqs.map((faq, i) => (
                <FAQItem 
                  key={i}
                  faq={faq}
                  isOpen={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl border-t border-white/60 dark:border-slate-800/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-12 md:p-20 rounded-[4rem] bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-600/20 dark:to-indigo-600/20 border border-white/20 relative overflow-hidden group shadow-2xl"
            >
              {/* Decorative Blobs */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />

              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Ready to Build Your<br />
                  <span className="text-blue-200 italic">Digital Future?</span>
                </h2>
                <p className="text-xl text-blue-100 dark:text-slate-300 mb-12 max-w-2xl mx-auto font-medium">
                  Join 50+ successful businesses who have transformed their digital presence with CodeXa's battle-tested process.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link 
                    to="/contact" 
                    className="group px-10 py-5 rounded-2xl bg-white text-blue-600 font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl hover:shadow-white/20 flex items-center justify-center gap-3"
                  >
                    Get Your Quote <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a 
                    href="mailto:hello@codexa.in" 
                    className="px-10 py-5 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold text-lg transition-all hover:bg-white/20 active:scale-95 flex items-center justify-center gap-3"
                  >
                    <Mail size={20} /> Email Us
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </ReactLenis>
  );
}
