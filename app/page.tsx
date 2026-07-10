import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MissionAreas from "@/components/MissionAreas";
import WhyItMatters from "@/components/WhyItMatters";
import Programs from "@/components/Programs";
import Impact from "@/components/Impact";
import VolunteerForm from "@/components/VolunteerForm";
import Partners from "@/components/Partners";
import BlogPreview from "@/components/BlogPreview";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <MissionAreas />
        <WhyItMatters />
        <Programs />
        <Impact />
        <VolunteerForm />
        <Partners />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
