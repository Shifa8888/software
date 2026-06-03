import Hero from "../components/Hero";
import Features from "../components/Features";
import DeviceShowcase from "../components/DeviceShowcase";
import HowItWorks from "../components/HowItWorks";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import DownloadCTA from "../components/DownloadCTA";
import Integrations from "../components/Integrations";
import type { Page } from "../App";

interface Props {
  onNavigate: (p: Page) => void;
}

export default function HomePage({ onNavigate }: Props) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Integrations />
      <Features />
      <DeviceShowcase />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <Pricing />
      <DownloadCTA />
    </>
  );
}
