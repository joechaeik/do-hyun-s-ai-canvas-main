import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play, BookOpen, ExternalLink } from "lucide-react";

const portfolioItems = [
  {
    type: "lecture",
    title: "AI Visual Masterclass",
    subtitle: "12-Week Program",
    description: "Comprehensive training on AI image generation, from basics to advanced techniques.",
    icon: Play,
    span: "col-span-1 md:col-span-2",
  },
  {
    type: "book",
    title: "The Prompt Bible",
    subtitle: "Bestselling Book",
    description: "The definitive guide to prompt engineering for creative professionals.",
    icon: BookOpen,
    span: "col-span-1",
  },
  {
    type: "lecture",
    title: "Corporate AI Workshop",
    subtitle: "Enterprise Training",
    description: "Tailored AI integration strategies for business teams.",
    icon: Play,
    span: "col-span-1",
  },
  {
    type: "lecture",
    title: "Prompt Engineering 101",
    subtitle: "Online Course",
    description: "Master the art of communicating with AI systems effectively.",
    icon: Play,
    span: "col-span-1 md:col-span-2",
  },
  {
    type: "book",
    title: "AI for Creators",
    subtitle: "Coming 2025",
    description: "A practical handbook for artists, designers, and content creators.",
    icon: BookOpen,
    span: "col-span-1",
  },
];

const PortfolioCard = ({ item, index }: { item: typeof portfolioItems[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group ${item.span}`}
    >
      <div className="h-full p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 
                    hover:bg-white/10 hover:border-primary/50 transition-all duration-500
                    shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] cursor-pointer group-hover:translate-y-[-4px]">
        {/* Icon badge */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 mb-6 group-hover:neon-glow transition-all duration-500">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        
        {/* Content */}
        <div className="mb-4">
          <span className="text-xs font-medium text-primary tracking-wider uppercase">
            {item.subtitle}
          </span>
          <h3 className="text-2xl font-serif font-semibold mt-1 mb-3 group-hover:neon-text transition-all duration-300">
            {item.title}
          </h3>
          <p className="text-muted-foreground">{item.description}</p>
        </div>
        
        {/* Link indicator */}
        <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm font-medium">Learn more</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="section-glow w-[800px] h-[800px] top-0 right-0 opacity-15" />
      
      <div className="container mx-auto px-6">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Featured Work
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            Lectures & <span className="neon-text">Publications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {portfolioItems.map((item, index) => (
            <PortfolioCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;