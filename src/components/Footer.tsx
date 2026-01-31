import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-glass-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <a href="#" className="text-2xl font-serif font-bold neon-text">
              Do-hyun Lee
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              Digital Creator & AI Educator
            </p>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground"
          >
            © 2025 Do-hyun Lee. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;