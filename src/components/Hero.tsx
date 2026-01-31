import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glow effects */}
      <div className="section-glow w-[800px] h-[800px] -top-40 -right-40 opacity-30" />
      <div className="section-glow w-[600px] h-[600px] -bottom-20 -left-20 opacity-20" />
      
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-primary font-medium tracking-widest uppercase text-sm mb-6"
            >
              Digital Creator & AI Educator
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6"
            >
              Merging <span className="neon-text">AI</span> with Human{" "}
              <span className="neon-text">Creativity</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10"
            >
              AI Interaction Designer, Author of 'The Prompt Bible', and Lead Instructor 
              for AI Visual Masterclasses. Helping creators unlock the power of artificial intelligence.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="#portfolio" className="btn-neon flex items-center justify-center gap-2">
                View My Work
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#contact" className="btn-glass">
                Book a Lecture
              </a>
            </motion.div>
          </motion.div>
          
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full neon-glow animate-glow-pulse" />
              
              {/* Profile container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden neon-border">
                <img 
                  src={profilePhoto} 
                  alt="Do-hyun Lee" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating accent elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 glass-card flex items-center justify-center"
              >
                <span className="text-3xl">🤖</span>
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-16 h-16 glass-card flex items-center justify-center"
              >
                <span className="text-2xl">✨</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;