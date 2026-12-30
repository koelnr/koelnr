import type { Metadata } from "next";
import { AboutMe } from "@/components/home/AboutMe";
import { Closing } from "@/components/home/Closing";
import { FirstJob } from "@/components/home/FirstJob";
import { HomeMotion } from "@/components/home/HomeMotion";
import { Opening } from "@/components/home/Opening";
import { Projects } from "@/components/home/Projects";
import { Rules } from "@/components/home/Rules";
import { Services } from "@/components/home/Services";
import { TakesATest } from "@/components/home/TakesATest";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <HomeMotion>
      <Opening />
      <Services />
      <TakesATest />
      <Projects />
      <FirstJob />
      <Rules />
      <AboutMe />
      <Closing />
    </HomeMotion>
  );
}
