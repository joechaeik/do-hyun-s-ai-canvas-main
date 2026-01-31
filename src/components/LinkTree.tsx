import { motion } from "framer-motion";
import { Instagram, Youtube, BookText, Linkedin, MessageCircle, ArrowUpRight } from "lucide-react";

const snsLinks = [
  {
    name: "Instagram",
    url: "https://instagram.com/dohyun_creator",
    icon: <Instagram className="w-5 h-5" />,
    desc: "AI 아트 및 데일리 디자인 인사이트",
    color: "hover:border-pink-500/50"
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@AIDesignLab",
    icon: <Youtube className="w-5 h-5" />,
    desc: "Vibe Coding & AI 실무 튜토리얼",
    color: "hover:border-red-500/50"
  },
  {
    name: "Tech Blog",
    url: "https://dohyun.tech.blog",
    icon: <BookText className="w-5 h-5" />,
    desc: "심도 있는 기술 칼럼 및 프로젝트 아카이브",
    color: "hover:border-emerald-500/50"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/lee-dohyun",
    icon: <Linkedin className="w-5 h-5" />,
    desc: "공식 커리어 및 비즈니스 네트워크",
    color: "hover:border-blue-500/50"
  },
  {
    name: "Contact me",
    url: "https://open.kakao.com/o/example",
    icon: <MessageCircle className="w-5 h-5" />,
    desc: "강의 및 협업 제안 (오픈채팅)",
    color: "hover:border-primary/50",
    featured: true
  }
];

const LinkTree = () => {
  return (
    <section id="links" className="py-24 bg-background relative overflow-hidden">
      {/* 하단 장식용 글로우 */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[100px] rounded-full -z-10" />

      <div className="container mx-auto px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-serif font-bold text-white mb-4">
            Connect <span className="neon-text">With Me</span>
          </h2>
          <p className="text-muted-foreground">다양한 채널에서 저의 활동을 만나보세요</p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {snsLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02, x: 5 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative flex items-center p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 ${link.color} ${link.featured ? 'ring-1 ring-primary/30 bg-primary/5' : ''}`}
            >
              {/* 아이콘 영역 */}
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/5 text-primary group-hover:scale-110 transition-transform">
                {link.icon}
              </div>

              {/* 텍스트 정보 */}
              <div className="ml-4 flex-grow">
                <h3 className="font-bold text-white group-hover:text-primary transition-colors">
                  {link.name}
                </h3>
                <p className="text-xs text-muted-foreground">{link.desc}</p>
              </div>

              {/* 화살표 아이콘 */}
              <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              
              {/* 추천 마크 (Featured) */}
              {link.featured && (
                <span className="absolute -top-2 -right-2 bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                  HOT
                </span>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LinkTree;