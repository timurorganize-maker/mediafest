import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { About } from "@/components/sections/About";
import { Directions } from "@/components/sections/Directions";
import { Program } from "@/components/sections/Program";
import { Location } from "@/components/sections/Location";
import { RegistrationForm } from "@/components/sections/RegistrationForm";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MarqueeStrip />
        <About />
        <Directions />
        <Program />
        <Location />
        <RegistrationForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
