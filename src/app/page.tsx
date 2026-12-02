import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import { StackHeader, Spiral } from "@/components/Stack";
import LaserStage from "@/components/LaserStage";
import Work from "@/components/Work";
import WhyMe from "@/components/WhyMe";
import GitHubActivity from "@/components/GitHubActivity";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <StackHeader />
        <LaserStage>
          <Spiral />
          <Work />
        </LaserStage>
        <WhyMe />
        <GitHubActivity />
      </main>
      <Footer />
    </>
  );
}
