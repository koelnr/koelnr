import { Closing } from "@/components/home/Closing";
import { FirstJob } from "@/components/home/FirstJob";
import { HomeMotion } from "@/components/home/HomeMotion";
import { Opening } from "@/components/home/Opening";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { TakesATest } from "@/components/home/TakesATest";

export default function HomePage() {
  return (
    <HomeMotion>
      <Opening />
      <Services />
      <TakesATest />
      <Projects />
      <FirstJob />
      <Closing />
    </HomeMotion>
  );
}
