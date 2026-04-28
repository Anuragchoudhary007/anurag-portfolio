"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projectsList = [
  {
    id: "endpoint-detection",
    title: "Endpoint Threat Detection",
    description: "Advanced malware and threat detection system for secured enterprise endpoints.",
    features: [
      "Real-time heuristic analysis",
      "Network behavioral monitoring",
      "Automated threat isolation",
      "Zero-day vulnerability scanning"
    ],
    tech: ["Python", "C++", "Machine Learning", "YARA"]
  },
  {
    id: "ddos-sim",
    title: "DDoS Attack Simulation",
    description: "A controlled environment simulation tool for testing network resilience against volumetric attacks.",
    features: [
      "Layer 4 / Layer 7 attack vectors",
      "Traffic amplification testing",
      "Real-time packet inspection",
      "Automated mitigation benchmarks"
    ],
    tech: ["Go", "Bash", "Docker", "Wireshark"]
  },
  {
    id: "access-control",
    title: "Access Control System",
    description: "Secure role-based authentication and facility access management infrastructure.",
    features: [
      "Biometric integration API",
      "Zero-trust architecture",
      "Audit logging and reporting",
      "Temporal access revocation"
    ],
    tech: ["Node.js", "Redis", "PostgreSQL", "React"]
  },
  {
    id: "reelsociety-web",
    title: "ReelSociety Web",
    description: "A modern social platform for cinema enthusiasts to review and curate film collections.",
    features: [
      "Real-time movie database search",
      "Social timeline and reviews",
      "Custom watchlist curation",
      "Interactive analytics dashboard"
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Prisma"]
  },
  {
    id: "reelsociety-mobile",
    title: "ReelSociety Mobile",
    description: "The mobile companion app for ReelSociety, bringing film tracking to iOS and Android.",
    features: [
      "Offline review drafting",
      "Push notifications",
      "Native animations",
      "Deep linking support"
    ],
    tech: ["React Native", "Expo", "GraphQL", "Zustand"]
  },
  {
    id: "echo-music",
    title: "Echo Music App",
    description: "A beautiful, high-performance streaming application designed for audiophiles.",
    features: [
      "Lossless audio playback",
      "Algorithmic playlists",
      "Collaborative queueing",
      "Custom equalizer"
    ],
    tech: ["React", "Web Audio API", "Express", "MongoDB"]
  },
  {
    id: "flat-rental",
    title: "Flat Rental App",
    description: "A seamless property leasing application connecting tenants with verified landlords.",
    features: [
      "Virtual 3D tours",
      "Smart contract lease signing",
      "In-app direct messaging",
      "Automated payment scheduling"
    ],
    tech: ["Vue.js", "Firebase", "Stripe", "Mapbox"]
  }
];

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 100, damping: 20 } 
  }
};

const ProjectCard = ({ project, setSelectedId }) => {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !glareRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const nx = (x / rect.width) * 2 - 1;
    const ny = (y / rect.height) * 2 - 1;

    gsap.to(cardRef.current, {
      rotateX: ny * -10,
      rotateY: nx * 10,
      duration: 0.4,
      ease: "power2.out"
    });

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    
    gsap.to(glareRef.current, {
      background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(127, 29, 29, 0.4) 0%, rgba(127, 29, 29, 0) 60%)`,
      opacity: 1,
      duration: 0.2
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || !glareRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power2.out"
    });
    gsap.to(glareRef.current, {
      opacity: 0,
      duration: 0.4
    });
  };

  return (
    <motion.div
      variants={itemVariants}
      layoutId={`card-container-${project.id}`}
      onClick={() => setSelectedId(project.id)}
      className="relative group cursor-pointer perspective-[1000px] h-full group-hover/grid:opacity-40 hover:!opacity-100 hover:scale-[1.02] transition-all duration-500 ease-out"
    >
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-8 flex flex-col justify-between overflow-hidden transition-colors duration-500 group-hover:border-[#7f1d1d]/50 group-hover:bg-[#7f1d1d]/5"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div ref={glareRef} className="absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-300 rounded-2xl" />
        
        <div className="relative z-10 flex flex-col h-full pointer-events-none">
          <div>
            <motion.h3 layoutId={`title-${project.id}`} className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-[#7f1d1d] transition-colors duration-300">
              {project.title}
            </motion.h3>
            <motion.p layoutId={`desc-${project.id}`} className="text-gray-400 text-sm leading-relaxed mb-6">
              {project.description}
            </motion.p>
          </div>
          
          <div className="mt-auto flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-300">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Ambient shadow burst on hover */}
        <div className="absolute -inset-4 bg-[#7f1d1d]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-full pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProject = projectsList.find(p => p.id === selectedId);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedId]);

  // Handle Parallax
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });

    // Parallax drifting for background shapes (moves slower relative to scroll)
    tl.to(".projects-bg-blob", {
      y: 300,
      ease: "none"
    }, 0);

    // Grid container parallax (moves faster relative to background)
    tl.fromTo(gridRef.current, {
      y: 100
    }, {
      y: -100,
      ease: "none"
    }, 0);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen bg-[#060606] py-32 relative z-10 overflow-hidden">
      {/* Soft Transition Gradient Overlay from Hero section */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-[#060606] via-[#060606]/80 to-transparent pointer-events-none z-20" />
      
      {/* Ambient background parallax elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="projects-bg-blob absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-gradient-to-bl from-[#7f1d1d]/20 to-transparent rounded-full blur-[120px]" />
        <div className="projects-bg-blob absolute bottom-[30%] left-[5%] w-[600px] h-[600px] bg-gradient-to-tr from-purple-900/10 to-transparent rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text animate-gradient bg-gradient-to-r from-white via-gray-300 to-gray-500 tracking-tighter"
          >
            Featured <span className="text-[#7f1d1d]">Work</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-gray-400 text-lg md:text-xl max-w-xl"
          >
            A selection of my recent projects ranging from security systems and network tooling to fully-fledged mobile and web applications.
          </motion.p>
        </div>

        {/* The group/grid class triggers the spotlight hover effect on the children cards */}
        <motion.div 
          ref={gridRef}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 group/grid"
        >
          {projectsList.map((project) => (
            <ProjectCard key={project.id} project={project} setSelectedId={setSelectedId} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <>
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
            />

            {/* Expanded Modal */}
            <div className="fixed inset-0 pointer-events-none z-[110] flex items-center justify-center p-4 sm:p-6 md:p-12">
              <motion.div
                layoutId={`card-container-${selectedProject.id}`}
                className="w-full max-w-3xl bg-[#0a0a0a] border border-[#7f1d1d]/30 rounded-3xl p-8 md:p-12 shadow-[0_0_80px_rgba(127,29,29,0.3)] pointer-events-auto overflow-hidden relative flex flex-col"
              >
                {/* Modal Ambient Glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#7f1d1d]/20 to-transparent rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-20 backdrop-blur-sm"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>

                <motion.h3 layoutId={`title-${selectedProject.id}`} className="text-4xl md:text-5xl font-black text-white mb-6 pr-12 relative z-10 tracking-tight">
                  {selectedProject.title}
                </motion.h3>
                
                <motion.p layoutId={`desc-${selectedProject.id}`} className="text-gray-300 text-lg leading-relaxed mb-10 relative z-10">
                  {selectedProject.description}
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
                  className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10"
                >
                  <div>
                    <h4 className="text-[#7f1d1d] font-bold text-sm tracking-widest uppercase mb-4">Key Features</h4>
                    <ul className="space-y-3">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-gray-300 text-sm">
                          <span className="text-[#7f1d1d] mr-3 mt-0.5">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[#7f1d1d] font-bold text-sm tracking-widest uppercase mb-4">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span key={t} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-auto pt-8 border-t border-white/10 relative z-10 flex justify-end"
                >
                  <button className="px-8 py-4 bg-gradient-to-tr from-[#7f1d1d] to-[#450a0a] border border-[#7f1d1d]/50 hover:bg-[#991b1b] text-white hover:text-white rounded-full font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(127,29,29,0.3)]">
                    View Case Study
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
