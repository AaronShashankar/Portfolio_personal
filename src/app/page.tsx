import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import { StackHeader, Spiral } from "@/components/Stack";
import LaserStage from "@/components/LaserStage";
import Work from "@/components/Work";
import WhyMe from "@/components/WhyMe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <StackHeader />
        <LaserStage>
          <Spiral />
          <Work />
        </LaserStage>
        <WhyMe />
      </main>
      <Footer />
    </>
  );
}
