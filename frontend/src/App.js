import { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import "@/App.css";
import { ErrorBoundary } from "@/components/LogoMark";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EditorialMarquee from "@/components/Marquee";
import InterfaceSection from "@/components/InterfaceSection";
import AEMSection from "@/components/AEMSection";
import ResearchPillars from "@/components/ResearchPillars";
import Team from "@/components/Team";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (href && (href === "#" || document.querySelector(href))) {
        e.preventDefault();
        if (href === "#") lenis.scrollTo(0, { duration: 1.5 });
        else lenis.scrollTo(href, { offset: -80, duration: 1.4 });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-deep font-sans text-slate-100 antialiased">
        <Navbar />
        <main>
          <Hero />
          <EditorialMarquee />
          <InterfaceSection />
          <AEMSection />
          <ResearchPillars />
          <Team />
          <Publications />
          <Contact />
        </main>
        <Footer />
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(11,21,40,0.94)",
              border: "1px solid rgba(6,182,212,0.3)",
              color: "#F8FAFC",
            },
          }}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
