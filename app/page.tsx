import { AboutTherapist } from "./components/clinic/AboutTherapist";
import { Benefits } from "./components/clinic/Benefits";
import { ClinicFooter } from "./components/clinic/ClinicFooter";
import { ClinicHero } from "./components/clinic/ClinicHero";
import { ClinicNavbar } from "./components/clinic/ClinicNavbar";
import { ContactSection } from "./components/clinic/ContactSection";
import { FAQ } from "./components/clinic/FAQ";
import { LuxuryAmbient } from "./components/clinic/LuxuryAmbient";
import { PremiumExperience } from "./components/clinic/PremiumExperience";
import { Services } from "./components/clinic/Services";
import { SoundWaveSection } from "./components/clinic/SoundWaveSection";
import { StickyBottomNav } from "./components/clinic/StickyBottomNav";
import { Testimonials } from "./components/clinic/Testimonials";

export default function Home() {
  return (
    <div className="relative min-h-full overflow-x-hidden pb-28 sm:pb-32">
      <LuxuryAmbient />
      <PremiumExperience />
      <ClinicNavbar />
      <main className="relative z-10">
        <ClinicHero />
        <SoundWaveSection />
        <AboutTherapist />
        <Benefits />
        <SoundWaveSection />
        <Services />
        <Testimonials />
        <FAQ />
        <ContactSection />
      </main>
      <ClinicFooter />
      <StickyBottomNav />
    </div>
  );
}
