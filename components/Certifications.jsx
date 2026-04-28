"use client";

import { motion } from "framer-motion";

const certs = [
  { id: 1, title: "Introduction to Cybersecurity", category: "Cisco", color: "from-blue-500 to-cyan-400" },
  { id: 2, title: "Cybersecurity Essentials", category: "Cisco", color: "from-blue-500 to-cyan-400" },
  { id: 3, title: "Network Defense", category: "Cisco", color: "from-blue-500 to-cyan-400" },
  { id: 4, title: "Ethical Hacker", category: "Cisco", color: "from-blue-500 to-cyan-400" },
  { id: 5, title: "Python Essentials", category: "Cisco", color: "from-blue-500 to-cyan-400" },
  { id: 6, title: "AWS Certified Solutions Architect – Associate", category: "Cloud", color: "from-orange-500 to-yellow-400" },
  { id: 7, title: "Python for Data Science", category: "Data Science", color: "from-purple-500 to-pink-500" },
  { id: 8, title: "Data Analysis & Visualization", category: "Data Science", color: "from-purple-500 to-pink-500" },
  { id: 9, title: "Machine Learning Basics", category: "Data Science", color: "from-purple-500 to-pink-500" }
];

const categoryIcons = {
  "Cisco": (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  "Cloud": (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  "Data Science": (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  )
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } }
};

export default function Certifications() {
  return (
    <section className="bg-[#0a0a0a] py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-black text-transparent bg-clip-text animate-gradient bg-gradient-to-r from-white to-gray-500 tracking-tighter"
          >
            My <span className="text-[#7f1d1d]">Certifications</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-gray-400 text-lg md:text-xl max-w-xl"
          >
            A collection of professional achievements demonstrating expertise in cybersecurity, cloud infrastructure, and data science.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certs.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              className="relative group p-[1px] rounded-2xl overflow-hidden cursor-default"
            >
              {/* Animated Gradient Border on Hover */}
              <div className="absolute inset-0 bg-white/5 transition-colors duration-500 group-hover:bg-gradient-to-br group-hover:from-[#7f1d1d]/80 group-hover:to-purple-900/60 rounded-2xl" />
              
              <div className="relative h-full bg-[#0a0a0a]/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 flex flex-col items-start gap-6 transition-[transform,shadow] duration-500 ease-out group-hover:-translate-y-3 group-hover:shadow-[0_25px_50px_-12px_rgba(127,29,29,0.5)]">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${cert.color} text-white shadow-lg`}>
                  {categoryIcons[cert.category]}
                </div>
                
                <div className="mt-auto">
                  <span className="text-xs font-bold tracking-widest uppercase text-gray-500 group-hover:text-[#7f1d1d] transition-colors duration-300 mb-2 block">
                    {cert.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-300 group-hover:text-white transition-colors duration-300">
                    {cert.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
