/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowDown, 
  ArrowUpRight, 
  Mail, 
  Menu, 
  X, 
  Github, 
  Linkedin, 
  Dribbble, 
  Terminal, 
  Layout,
  Sparkles,
  Code,
  Compass,
  MapPin,
  Zap,
  Layers,
  MessageCircle,
  Instagram
} from 'lucide-react';

// Custom Icons to match Material Symbols
const ArrowForward = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const NorthEast = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- Utility Components ---

const SplitText = ({ text, className, delay = 0, trigger = "animate", type = "chars" }: { text: string, className?: string, delay?: number, trigger?: "whileInView" | "animate", type?: "words" | "chars" }) => {
  const items = type === "words" ? text.split(" ") : text.split("");
  
  const animation = { y: 0, opacity: 1 };

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {items.map((item, i) => (
        <span key={i} className={`inline-block overflow-hidden ${type === "words" ? "mr-[0.2em] last:mr-0" : ""}`}>
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            {...(trigger === "whileInView" ? { whileInView: animation } : { animate: animation })}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.8, 
              delay: delay + (i * (type === "words" ? 0.05 : 0.015)), 
              ease: [0.215, 0.61, 0.355, 1] 
            }}
            className="inline-block will-change-transform"
          >
            {item === " " ? "\u00A0" : item}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

const RevealText = ({ children, delay = 0, trigger = "whileInView" }: { children: React.ReactNode, delay?: number, trigger?: "whileInView" | "animate" }) => {
  const animation = { y: 0, opacity: 1 };
  
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "40%", opacity: 0 }}
        {...(trigger === "whileInView" ? { whileInView: animation } : { animate: animation })}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: [0.215, 0.61, 0.355, 1] }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, .cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      animate={{
        x: position.x - 8,
        y: position.y - 8,
        scale: isHovering ? 4 : 1,
      }}
      transition={{ type: "spring", stiffness: 250, damping: 25, mass: 0.5 }}
    />
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}
      >
        <div className="max-w-full px-8 md:px-12 flex justify-between items-center">
          <div className="flex flex-col">
            <div className="text-lg md:text-xl font-display uppercase leading-none tracking-tighter">
              Jahangir Nasirwala
            </div>
            <div className="micro-label mt-1 opacity-50 hidden md:block">Digital Architect</div>
          </div>
          
          <div className="hidden md:flex items-center gap-12 lg:gap-16">
            {navLinks.map((link, i) => (
              <motion.a 
                key={link.name}
                href={link.href}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="micro-label hover:text-accent transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
              </motion.a>
            ))}
            <motion.a 
              href="https://wa.me/917778876166"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="micro-label border border-white/40 px-6 py-2.5 rounded-full hover:bg-accent hover:border-accent hover:text-black transition-all shadow-lg shadow-white/5"
            >
              WhatsApp
            </motion.a>
          </div>

          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-black flex flex-col p-12"
          >
            <div className="flex justify-between items-center mb-24">
              <div className="text-xl font-black tracking-tighter uppercase">JN</div>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-6xl uppercase"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto">
              <div className="micro-label opacity-30 mb-4">Socials</div>
              <div className="flex gap-8">
                <a href="https://wa.me/917778876166" target="_blank" rel="noopener noreferrer" className="micro-label hover:text-accent">WA</a>
                <a href="https://www.instagram.com/zayywastaken/" target="_blank" rel="noopener noreferrer" className="micro-label hover:text-accent">IG</a>
                <a href="#" className="micro-label hover:text-accent">GH</a>
                <a href="#" className="micro-label hover:text-accent">LI</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-32 lg:pt-24 hero-grid relative overflow-hidden px-8 md:px-12">
      <div className="absolute top-40 left-12 micro-label opacity-30 hidden lg:block">
        Portfolio v2.0 / 2026
      </div>
      <div className="absolute top-40 right-12 micro-label opacity-50 hidden lg:flex items-center gap-2 text-right">
        <MapPin size={14} className="text-accent" />
        <span>Surat, Gujarat</span>
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="max-w-full relative z-10"
      >
        <div className="flex flex-col">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-huge uppercase mb-12 leading-none flex flex-col break-words">
            <SplitText text="Jahangir" trigger="animate" type="chars" />
            <SplitText text="Nasirwala" className="text-stroke" delay={0.2} trigger="animate" type="chars" />
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-5">
              <RevealText delay={0.8} trigger="animate">
                <p className="text-xl md:text-2xl text-secondary leading-relaxed font-light">
                  Crafting high-performance digital experiences with editorial precision and structural integrity.
                </p>
              </RevealText>
            </div>
            
            <div className="lg:col-span-7 flex justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 1, ease: [0.215, 0.61, 0.355, 1] }}
                className="flex items-center gap-8"
              >
                <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center animate-spin-slow">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                </div>
                <div className="micro-label opacity-50 max-w-[140px]">
                  Based in Surat, Gujarat, working with global brands.
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="micro-label opacity-30 uppercase tracking-widest text-[10px]">Scroll to explore</div>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
};

const ProjectCard = ({ project, index }: { project: any, index: number, key?: string | number }) => {
  const isEven = index % 2 === 0;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Video autoplay failed:", error);
      });
    }
  }, [project.video]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center group`}
    >
      <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'} relative overflow-hidden rounded-sm bg-surface-container aspect-[16/10] cursor-pointer`}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
        >
          {project.video ? (
            <video 
              ref={videoRef}
              autoPlay 
              muted 
              loop 
              playsInline 
              poster={project.image}
              className="w-full h-full object-cover"
            >
              <source src={project.video} type="video/mp4" />
            </video>
          ) : (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          )}
        </motion.div>
        
        <div className="absolute top-6 left-6 micro-label bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
          Project 0{index + 1}
        </div>
      </div>

      <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'} flex flex-col space-y-8`}>
        <div className="flex items-center gap-4">
          <div className="w-8 h-px bg-accent" />
          <div className="micro-label text-accent">{project.category}</div>
        </div>
        
        <h2 className="font-display text-5xl md:text-7xl uppercase leading-none tracking-tighter">
          <SplitText text={project.title} type="chars" trigger="whileInView" />
        </h2>
        
        <p className="text-lg md:text-xl font-light text-secondary leading-relaxed max-w-md">
          {project.description}
        </p>

        <div className="pt-8 flex flex-wrap items-center gap-8">
          <motion.a 
            href="#" 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="micro-label px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-accent transition-all duration-500 shadow-xl shadow-white/5 border border-black/10"
          >
            View Project
          </motion.a>
          <a href="#" className="micro-label flex items-center gap-4 group/link opacity-50 hover:opacity-100 transition-opacity">
            <span className="relative">
              Case Study
              <span className="absolute -bottom-1 left-0 w-full h-px bg-white/20 group-hover/link:bg-accent transition-colors" />
            </span>
            <ArrowUpRight size={14} />
          </a>
          <div className="micro-label opacity-30 ml-auto">{project.year}</div>
        </div>
      </div>
    </motion.div>
  );
};

const ArchiveItem = ({ item, index }: { item: any, index: number, key?: string | number }) => {
  return (
    <motion.a 
      href="#"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group flex items-center justify-between py-8 border-b border-white/5 hover:bg-white/[0.02] transition-all px-4"
    >
      <div className="flex items-center gap-4 md:gap-12">
        <div className="micro-label opacity-30 w-8">0{index + 1}</div>
        <div>
          <h3 className="text-xl md:text-3xl font-display uppercase tracking-tight group-hover:text-accent transition-colors">
            {item.title}
          </h3>
          <div className="md:hidden micro-label opacity-50 mt-2">{item.category}</div>
        </div>
      </div>
      <div className="flex items-center gap-12">
        <div className="hidden md:block micro-label opacity-50">{item.category}</div>
        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all shrink-0">
          <ArrowUpRight size={16} />
        </div>
      </div>
    </motion.a>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Vanguard Neural-OS",
      category: "Web Architecture",
      year: "2024",
      description: "A complete reimagining of operating system interfaces, focusing on spatial navigation and high-contrast typography for technical users.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
      video: "https://v1.coverr.co/azure/coverr-digital-world-1583561918452.mp4"
    },
    {
      title: "Artisan Bakery Co.",
      category: "Small Business",
      year: "2024",
      description: "A bespoke digital storefront for a local bakery, focusing on warm aesthetics, seamless ordering, and local SEO optimization.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200",
      video: "https://v1.coverr.co/azure/coverr-baking-bread-1572342938446.mp4"
    },
    {
      title: "Kinetic Ledger",
      category: "Fintech / Web3",
      year: "2023",
      description: "Visual identity and dashboard design for a decentralized liquidity protocol using editorial-style data visualization.",
      image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1200",
      video: "https://v1.coverr.co/azure/coverr-abstract-blue-lines-1572342938446.mp4"
    },
    {
      title: "Lumina Studio",
      category: "Small Business",
      year: "2023",
      description: "A minimalist portfolio for a boutique photography studio, emphasizing high-resolution imagery and elegant white space.",
      image: "https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?auto=format&fit=crop&q=80&w=1200",
      video: "https://v1.coverr.co/azure/coverr-photographer-taking-photos-1572342938446.mp4"
    }
  ];

  const archive = [
    { title: "Aether Brand Labs", category: "Identity Design" },
    { title: "Monolith CMS", category: "Backend UI" },
    { title: "Zenith Interface", category: "Mobile App" }
  ];

  return (
    <section id="projects" className="px-8 md:px-12 space-y-24 lg:space-y-32 py-24 lg:py-40">
      <div className="flex flex-col gap-6 mb-24">
        <div className="flex items-center gap-4">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            className="h-[1px] bg-accent"
          />
          <h2 className="micro-label text-accent uppercase tracking-[0.4em]">
            Selected Works
          </h2>
        </div>
        <h3 className="font-display text-7xl md:text-[10rem] uppercase leading-none tracking-tighter">
          <SplitText text="Projects" trigger="whileInView" type="chars" />
        </h3>
      </div>

      <div className="space-y-40">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-32 border-t border-white/5 pt-20">
        <h4 className="micro-label opacity-30 uppercase mb-12">Archive / Experiments</h4>
        <div className="space-y-0">
          {archive.map((item, i) => (
            <ArchiveItem key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const expertise = [
    { title: "Creative Direction", desc: "Defining visual languages and brand systems." },
    { title: "Digital Architecture", desc: "Building scalable, high-performance web systems." },
    { title: "Motion Design", desc: "Creating fluid, purposeful interface transitions." },
    { title: "Editorial Design", desc: "Precision-focused layout and typography systems." }
  ];

  return (
    <section id="about" className="py-24 lg:py-40 px-8 md:px-12 bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-40">
          <div className="micro-label text-accent mb-8">About Me</div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase leading-none mb-12 flex flex-col break-words">
            <SplitText text="Organic" trigger="whileInView" type="chars" />
            <SplitText text="Brutalism" className="text-stroke" delay={0.2} trigger="whileInView" type="chars" />
          </h2>
          <div className="space-y-8 text-lg md:text-xl text-secondary font-light leading-relaxed max-w-md">
            <p>My journey started in classical architecture, where I learned the importance of structural integrity and spatial rhythm. Today, I apply those same principles to the digital canvas.</p>
            <p>I believe that every pixel should serve a purpose. My process is deeply rooted in editorial precision—stripping away the unnecessary until only the essential remains.</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-24 lg:space-y-32">
          <div className="aspect-[4/5] overflow-hidden rounded-sm bg-surface-container relative group">
            <motion.img 
              initial={{ scale: 1.2 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.5, ease: [0.215, 0.61, 0.355, 1] }}
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=1200" 
              alt="Jahangir Nasirwala"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 will-change-transform"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 right-8 bg-black/40 backdrop-blur-md p-8 border border-white/10 rounded-sm">
              <div className="text-5xl font-display text-accent">10+</div>
              <div className="micro-label opacity-50">Years of Experience</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {expertise.map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-t border-white/10 pt-8"
              >
                <div className="micro-label text-accent mb-4">0{i + 1}</div>
                <h3 className="font-display text-2xl md:text-3xl uppercase mb-4">{item.title}</h3>
                <p className="text-secondary font-light leading-relaxed text-sm md:text-base">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Marquee = () => {
  const skills = ["Figma", "React", "Tailwind CSS", "PostgreSQL", "Next.js", "Adobe CC", "Motion", "Typescript"];
  
  return (
    <section className="py-24 lg:py-32 overflow-hidden border-y border-white/5 bg-surface-lowest">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-16 items-center will-change-transform"
        >
          {[...skills, ...skills, ...skills, ...skills].map((skill, i) => (
            <div key={i} className="flex items-center gap-16">
              <span className={`font-display text-7xl md:text-[12rem] uppercase tracking-tighter ${i % 2 === 0 ? 'text-stroke opacity-10' : 'text-white/80'}`}>
                {skill}
              </span>
              <div className="w-3 h-3 rounded-full bg-accent/40" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('submitted');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormState('idle'), 5000);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: "hello@jahangir.dev",
      href: "mailto:hello@jahangir.dev"
    },
    {
      icon: <MessageCircle size={20} />,
      label: "WhatsApp",
      value: "+91 77788 76166",
      href: "https://wa.me/917778876166"
    },
    {
      icon: <Instagram size={20} />,
      label: "Instagram",
      value: "@zayywastaken",
      href: "https://www.instagram.com/zayywastaken/"
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: "Surat, Gujarat",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-24 md:py-40 lg:py-60 px-6 md:px-12 bg-black relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] left-[5%] w-[30vw] h-[30vw] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-5 flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-accent" />
                <span className="micro-label text-accent uppercase tracking-[0.4em]">Get in touch</span>
              </div>
              
              <h2 className="font-display text-6xl md:text-8xl lg:text-[10rem] uppercase leading-[0.85] mb-12">
                <SplitText text="Let's" trigger="whileInView" type="chars" />
                <br />
                <SplitText text="Connect" className="text-stroke" delay={0.2} trigger="whileInView" type="chars" />
              </h2>

              <p className="text-xl md:text-2xl text-secondary font-light max-w-md leading-relaxed mb-16">
                Ready to elevate your digital presence? I'm available for new projects and architectural consultations.
              </p>
            </motion.div>

            <div className="mt-auto space-y-4 md:space-y-6">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={method.label}
                  href={method.href || '#'}
                  target={method.href?.startsWith('http') ? "_blank" : undefined}
                  rel={method.href?.startsWith('http') ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className={`group flex items-center gap-6 p-4 -ml-4 rounded-xl transition-all duration-500 hover:bg-white/[0.03] ${!method.href ? 'pointer-events-none' : ''}`}
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-black transition-all duration-500 shadow-lg group-hover:shadow-accent/20">
                    {method.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="micro-label opacity-40 mb-0.5">{method.label}</span>
                    <span className="text-lg font-light tracking-wide group-hover:text-accent transition-colors">{method.value}</span>
                  </div>
                  {method.href && (
                    <div className="ml-auto opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 hidden md:block">
                      <ArrowUpRight size={18} className="text-accent" />
                    </div>
                  )}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
              className="bg-surface-container border border-white/5 p-8 md:p-12 rounded-2xl relative overflow-hidden group shadow-2xl"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 -mr-16 -mt-16 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-700" />
              
              <AnimatePresence mode="wait">
                {formState === 'submitted' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mb-8 border border-accent/20">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                      >
                        <Zap size={40} className="text-accent" />
                      </motion.div>
                    </div>
                    <h3 className="font-display text-4xl uppercase mb-4">Transmission Received</h3>
                    <p className="text-secondary font-light text-xl max-w-sm">
                      Your message has been successfully broadcast. I will return your signal shortly.
                    </p>
                    <button 
                      onClick={() => setFormState('idle')}
                      className="mt-12 micro-label text-accent hover:text-white transition-colors border-b border-accent/30 hover:border-white"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-10"
                    onSubmit={handleSubmit}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="relative group">
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-all text-lg font-light peer placeholder-transparent"
                          id="name"
                          placeholder="Name"
                        />
                        <label 
                          htmlFor="name"
                          className="absolute left-0 top-0 micro-label opacity-40 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-lg peer-placeholder-shown:opacity-20 peer-placeholder-shown:font-light peer-focus:top-0 peer-focus:text-[10px] peer-focus:opacity-40 peer-focus:text-accent"
                        >
                          Full Name
                        </label>
                      </div>
                      <div className="relative group">
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-all text-lg font-light peer placeholder-transparent"
                          id="email"
                          placeholder="Email"
                        />
                        <label 
                          htmlFor="email"
                          className="absolute left-0 top-0 micro-label opacity-40 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-lg peer-placeholder-shown:opacity-20 peer-placeholder-shown:font-light peer-focus:top-0 peer-focus:text-[10px] peer-focus:opacity-40 peer-focus:text-accent"
                        >
                          Email Address
                        </label>
                      </div>
                    </div>
                    <div className="relative group">
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-all text-lg font-light peer placeholder-transparent resize-none"
                        id="message"
                        placeholder="Message"
                      />
                      <label 
                        htmlFor="message"
                        className="absolute left-0 top-0 micro-label opacity-40 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-lg peer-placeholder-shown:opacity-20 peer-placeholder-shown:font-light peer-focus:top-0 peer-focus:text-[10px] peer-focus:opacity-40 peer-focus:text-accent"
                      >
                        Project Brief / Message
                      </label>
                    </div>
                    
                    <div className="pt-8">
                      <motion.button 
                        type="submit"
                        disabled={formState === 'submitting'}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full relative py-6 bg-white text-black overflow-hidden group/btn rounded-full transition-all duration-500 hover:shadow-[0_0_30px_rgba(242,125,38,0.3)] border border-black/5"
                      >
                        <motion.div 
                          className="absolute inset-0 bg-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-expo"
                        />
                        <span className="relative z-10 micro-label uppercase font-black tracking-[0.4em] text-xs flex items-center justify-center gap-3">
                          {formState === 'submitting' ? (
                            <>
                              <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                              Transmitting...
                            </>
                          ) : (
                            <>
                              Send Message
                              <ArrowForward />
                            </>
                          )}
                        </span>
                      </motion.button>
                    </div>
                    
                    <p className="micro-label text-center opacity-20">
                      Response time typically within 24 hours.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="micro-label">System Active</span>
              </div>
              <div className="flex items-center gap-6">
                <Github size={18} className="hover:text-white cursor-pointer transition-colors" />
                <Linkedin size={18} className="hover:text-white cursor-pointer transition-colors" />
                <Dribbble size={18} className="hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 lg:py-20 px-8 md:px-12 border-t border-white/5 bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start">
          <div className="text-xl font-display uppercase tracking-tighter">Jahangir Nasirwala</div>
          <div className="micro-label opacity-30 mt-2">© 2026 Digital Architect. All rights reserved.</div>
        </div>
        
        <div className="flex gap-8 md:gap-12 flex-wrap justify-center md:justify-end">
          <a href="https://wa.me/917778876166" target="_blank" rel="noopener noreferrer" className="micro-label hover:text-accent transition-colors relative group">
            WhatsApp
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
          </a>
          <a href="https://www.instagram.com/zayywastaken/" target="_blank" rel="noopener noreferrer" className="micro-label hover:text-accent transition-colors relative group">
            Instagram
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
          </a>
          {['LinkedIn', 'GitHub'].map((social) => (
            <a key={social} href="#" className="micro-label hover:text-accent transition-colors relative group">
              {social}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
            </a>
          ))}
        </div>
        
        <div className="micro-label opacity-30">
          Built with React & Motion
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative selection:bg-accent selection:text-black">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Marquee />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
