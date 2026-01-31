import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Youtube, FileText, ArrowRight } from "lucide-react";

const links = [
  {
    label: "Instagram",
    description: "Daily AI tips & behind the scenes",
    icon: Instagram,
    href: "https://instagram.com",
    followers: "85K+",
  },
  {
    label: "YouTube",
    description: "In-depth tutorials & masterclasses",
    icon: Youtube,
    href: "https://youtube.com",
    followers: "120K+",
  },
  {
    label: "Blog",
    description: "Articles on AI creativity & productivity",
    icon: FileText,
    href: "#",
    followers: "50K+ readers",
  },
];

const LinkTree = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="links" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="section-glow w-[500px] h-[500px] bottom-0 left-0 opacity-20" />
      
      <div className="container mx-auto px-6">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Connect
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            Follow <span className="neon-text">My Journey</span>
          </h2>
        </motion.div>

        <div className="max-w-xl mx-auto space-y-4">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="link-button group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:neon-glow transition-all duration-300">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold group-hover:neon-text transition-all duration-300">
                      {link.label}
                    </h3>
                    <p className="text-sm text-muted-foreground">{link.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground hidden sm:block">
                    {link.followers}
                  </span>
                  <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LinkTree;