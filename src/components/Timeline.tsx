import { motion } from "framer-motion";

const timelineData = [
  { year: "2025", title: "AI & Art 컨퍼런스 메인 스피커", desc: "글로벌 테크 컨퍼런스 초청 강연" },
  { year: "2024", title: "Digital Frontier 대상", desc: "웹 디자인 어워드 최고 영예 수상" },
  { year: "2023", title: "《프롬프트로 그리는 미래》 출간", desc: "생성형 AI 분야 베스트셀러 작가" },
  { year: "2022", title: "IT 기업 시니어 UX 디자이너", desc: "사용자 중심의 인터페이스 설계 주도" },
  { year: "2021", title: "미디어 아트 그룹 'Anti-Gravity' 창립", desc: "기술과 예술의 결합 시도" },
];

const Timeline = () => {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-white"
        >
          My Journey
        </motion.h2>

        <div className="relative border-l-2 border-primary/30 ml-4 md:mx-auto md:max-w-3xl">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-12 ml-8 relative"
            >
              {/* 타임라인 점 */}
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-primary shadow-[0_0_10px_rgba(0,191,255,0.8)]" />
              
              <span className="text-primary font-bold text-lg">{item.year}</span>
              <h3 className="text-2xl font-semibold mt-1 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;