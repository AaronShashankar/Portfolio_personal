import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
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
        <Stack />
        <Work />
        <WhyMe />
      </main>
      <Footer />
    </>
  );
}
