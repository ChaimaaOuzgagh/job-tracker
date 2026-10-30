import CallToActionSection from "../components/callToAction/CallToActionSection";
import FeatureSection from "../components/features/FeatureSection";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import HeroSection from "../components/hero/HeroSection";
import HowItWorks from "../components/howItWorks/HowItWorks";

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeatureSection />
        <HowItWorks />
        <CallToActionSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
