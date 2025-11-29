import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, ArrowRight } from 'lucide-react';

const TypewriterEffect = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blink cursor
  useEffect(() => {
    const timeout = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  // Typing logic
  useEffect(() => {
    if (index >= words.length) {
       setIndex(0);
       return;
    }

    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000); // Wait before deleting
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100); // Typing speed

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="font-mono text-brand-gold text-xl md:text-2xl font-semibold">
      {words[index].substring(0, subIndex)}
      <span className={`${blink ? 'opacity-100' : 'opacity-0'}`}>|</span>
    </span>
  );
};

const Home: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/70 z-10"></div> {/* Overlay */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://i.imgur.com/pJjI1gD.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 z-10 pt-16 md:pt-0">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-4 max-w-7xl mx-auto h-full">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-2xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {/* Title with Underline Animation */}
              <div className="inline-flex flex-col items-center lg:items-start mb-3">
                <h2 className="text-gray-200 font-bold uppercase tracking-[0.2em] text-base md:text-lg relative z-10">
                  Portfólio Profissional
                </h2>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                  className="h-[2px] bg-brand-gold mt-1"
                />
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
                Gerson <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-amber-700">Bhrener</span>
              </h1>
              
              {/* Typewriter */}
              <div className="h-10 mb-8">
                 <TypewriterEffect words={["Analista de Dados", "Analista de Business Intelligence"]} />
              </div>

              {/* Social & CTA */}
              <div className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-6">
                <Link 
                  to="/sobre-mim" 
                  className="group relative px-8 py-3 bg-transparent border border-brand-gold text-brand-gold font-semibold overflow-hidden rounded transition-all hover:text-black hover:bg-brand-gold"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Sobre mim <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>

                <div className="flex items-center gap-4 border-l border-gray-700 pl-6 h-10">
                   <a 
                     href="mailto:gersonbhrener@outlook.com" 
                     className="text-gray-400 hover:text-white hover:scale-110 transition-all"
                     title="Email"
                   >
                     <Mail size={24} />
                   </a>
                   <a 
                     href="https://www.linkedin.com/in/gersonbhrener" 
                     target="_blank" 
                     rel="noreferrer" 
                     className="text-gray-400 hover:text-[#0077b5] hover:scale-110 transition-all"
                     title="LinkedIn"
                   >
                     <Linkedin size={24} />
                   </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="relative flex-shrink-0 flex justify-center"
          >
             {/* Size reduced to align with text block (Title top to Button bottom) */}
             <div className="relative w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border-2 border-white/10 shadow-2xl shadow-black/50 overflow-hidden bg-gray-800">
               <img 
                 src="https://i.imgur.com/U6FOIAT.jpeg" 
                 alt="Gerson Bhrener"
                 referrerPolicy="no-referrer"
                 className="w-full h-full object-cover grayscale contrast-110 brightness-90 hover:scale-105 transition-transform duration-700 ease-out"
                 style={{ objectPosition: 'center 25%' }}
               />
               {/* Overlay gradient for better integration */}
               <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-transparent pointer-events-none rounded-full"></div>
             </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default Home;