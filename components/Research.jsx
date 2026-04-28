"use client";

import { motion } from "framer-motion";

const researchPapers = [
  {
    id: 1,
    title: "AI-Based Language Model for Material Science",
    description: "Explored the application of Transformer-based architectures specifically fine-tuned for material science vocabulary, enabling rapid literature synthesis and hypothesis generation for novel material discoveries.",
    highlight: "Transformer Architecture",
    delay: 0.1
  },
  {
    id: 2,
    title: "AI-Based Fake News Detection Using Transformer Models",
    description: "Developed a robust NLP pipeline leveraging advanced Transformer models to accurately classify and filter misinformation in real-time streaming text data, improving context-aware detection accuracy.",
    highlight: "NLP Pipeline",
    delay: 0.3
  }
];

export default function Research() {
  return (
    <section className="bg-[#060606] py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-black text-transparent bg-clip-text animate-gradient bg-gradient-to-r from-white to-gray-500 tracking-tighter"
          >
            Academic <span className="text-[#7f1d1d]">Research</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-gray-400 text-lg md:text-xl max-w-xl"
          >
            A look into my published work pushing the boundaries of artificial intelligence in specialized domains.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {researchPapers.map((paper) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: paper.delay, ease: "easeOut" }}
              className="group relative p-[1px] rounded-3xl overflow-hidden cursor-default"
            >
              <div className="absolute inset-0 bg-white/5 transition-colors duration-700 group-hover:bg-gradient-to-br group-hover:from-[#7f1d1d]/60 group-hover:to-transparent rounded-3xl" />
              
              <div className="relative h-full bg-[#0a0a0a] rounded-3xl p-8 md:p-12 flex flex-col items-start gap-6 border border-white/5 transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:shadow-[0_20px_50px_-15px_rgba(127,29,29,0.5)]">
                
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-[#7f1d1d]/10 to-transparent rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-white transition-colors duration-500 mb-2">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-gray-200 group-hover:text-white transition-colors duration-500 leading-tight">
                  {paper.title}
                </h3>
                
                <p className="text-gray-400 text-lg leading-relaxed flex-grow">
                  {paper.description}
                </p>

                <div className="mt-4 pt-6 border-t border-white/10 w-full flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest uppercase text-[#7f1d1d]">
                    {paper.highlight}
                  </span>
                  
                  <span className="text-gray-500 group-hover:text-white transition-colors duration-300">
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
