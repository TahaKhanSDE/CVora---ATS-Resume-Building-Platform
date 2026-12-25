import { LandingFeatures } from "./LandingFeatures";
import { LandingHero } from "./LandingHero";
import { LandingWorkbenchPreview } from "./LandingWorkbenchPreview";
import { TruthGuardLab } from "./TruthGuardLab";

export function LandingAtelier() {
  return (
    <main>
      <div className="landing-shell pb-16 pt-8 sm:pt-10">
        <LandingHero />
        <LandingWorkbenchPreview />
        <TruthGuardLab />
        <LandingFeatures />
      </div>
    </main>
  );
}
