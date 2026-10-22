import { lazy, Suspense } from "react";
import { CursorFollower } from "@/components/Interactions";
import Fit from "@/components/Fit";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Scene3D = lazy(() => import("@/components/Scene3D"));

const Index = () => (
  <div className="noise min-h-screen">
    <div className="aurora" aria-hidden="true" />
    <Suspense fallback={null}><Scene3D /></Suspense>
    <CursorFollower />
    <Navigation />
    <main>
      <Hero />
      <Projects />
      <Fit />
      <Experience />
      <About />
      <Skills />
      <Background />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
