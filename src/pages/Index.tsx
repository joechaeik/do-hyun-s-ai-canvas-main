import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Portfolio from "@/components/Portfolio";
import LinkTree from "@/components/LinkTree";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Timeline />
      <Portfolio />
      <LinkTree />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;