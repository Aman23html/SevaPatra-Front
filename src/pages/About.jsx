import React from "react";
import HeroSection from "../components/About/HeroSection";
import WhoWeAreSection from "../components/About/WhoWeAreSection";

import TeamSection from "../components/About/TeamSection";


export default function AboutUsPage() {
  return (
    <div className="relative bg-slate-50 font-sans selection:bg-[#1591b3] selection:text-white antialiased overflow-x-hidden">
      <HeroSection />
      <WhoWeAreSection />
      <TeamSection />
    </div>
  );
}
