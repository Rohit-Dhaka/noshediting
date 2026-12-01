import { lazy, Suspense, useEffect, useRef, useState } from "react";

import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import SEO from "../components/common/SEO";

const PortfolioSection = lazy(() =>
  import("../components/sections/PortfolioSection")
);
const ServicesSection = lazy(() =>
  import("../components/sections/ServicesSection")
);
const VideoGallerySection = lazy(() =>
  import("../components/sections/VideoGallerySection")
);
const PricingSection = lazy(() =>
  import("../components/sections/PricingSection")
);
const ProcessSection = lazy(() =>
  import("../components/sections/ProcessSection")
);
const Footer = lazy(() => import("../components/layout/Footer"));

function LazySection({ children, minHeight = "300px" }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "300px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} style={{ minHeight: visible ? undefined : minHeight }}>
      {visible && (
        <Suspense fallback={<div style={{ minHeight }} />}>
          {children}
        </Suspense>
      )}
    </div>
  );
}

const Home = () => {
  return (
    <>
      <SEO
        title="Professional Video Editing Agency"
        description="Nosh Infotech offers professional video editing services for Instagram Reels, YouTube videos, UGC content, brand advertisements and motion graphics."
        path="/"
        keywords={[
          "video editing agency",
          "professional video editing services",
          "reels editing services",
          "Instagram video editor",
          "YouTube video editing",
          "UGC video editing",
          "video editing for brands",
          "motion graphics services",
        ]}
      />

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />

        <LazySection minHeight="500px">
          <PortfolioSection />
        </LazySection>

        <LazySection minHeight="500px">
          <ServicesSection />
        </LazySection>

        <LazySection minHeight="500px">
          <VideoGallerySection />
        </LazySection>

        <LazySection minHeight="400px">
          <PricingSection />
        </LazySection>

        <LazySection minHeight="400px">
          <ProcessSection />
        </LazySection>
      </main>

      <LazySection minHeight="200px">
        <Footer />
      </LazySection>
    </>
  );
};

export default Home;

// import Footer from "../components/layout/Footer";
// import Navbar from "../components/layout/Navbar";
// import AboutSection from "../components/sections/AboutSection";
// import HeroSection from "../components/sections/HeroSection";
// import PortfolioSection from "../components/sections/PortfolioSection";
// import PricingSection from "../components/sections/PricingSection";
// import ProcessSection from "../components/sections/ProcessSection";
// import ServicesSection from "../components/sections/ServicesSection";
// import VideoGallerySection from "../components/sections/VideoGallerySection";
// import SEO from "../components/common/SEO";

// const Home = () => {
//   return (
//     <>
//       <SEO
//         title="Professional Video Editing Agency"
//         description="Nosh Infotech offers professional video editing services for Instagram Reels, YouTube videos, UGC content, brand advertisements and motion graphics."
//         path="/"
//         keywords={[
//           "video editing agency",
//           "professional video editing services",
//           "reels editing services",
//           "Instagram video editor",
//           "YouTube video editing",
//           "UGC video editing",
//           "video editing for brands",
//           "motion graphics services",
//         ]}
//       />
//       <Navbar />
//       <main>
//         <HeroSection />
//         <AboutSection />
//         <PortfolioSection />
//         <ServicesSection />
//         <VideoGallerySection />
//         <PricingSection />
//         <ProcessSection />
//       </main>
//       <Footer />
//     </>
//   );
// };

// export default Home;
