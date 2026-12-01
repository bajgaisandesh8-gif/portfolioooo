import Nav from "@/components/Nav";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import FieldNotes from "@/components/FieldNotes";
import NetworkGallery from "@/components/NetworkGallery";
import SignalTicker from "@/components/SignalTicker";
import GitHubPulse from "@/components/GitHubPulse";
import { Topology, About, Skills, Projects, Achievements, Journey, Contact, Footer, Quotes } from "@/components/Sections";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/sandesh.jpg`,
    description: "Computer Science student from Itahari, Nepal, working across cybersecurity, networking and software development.",
    sameAs: Object.values(profile.links).filter(Boolean),
    address: { "@type": "PostalAddress", addressLocality: "Itahari", addressCountry: "NP" },
    alumniOf: profile.college,
    knowsAbout: ["Cybersecurity", "Networking", "Software Development", "Linux"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-black focus:p-3"
      >
        Skip to content
      </a>
      <Loader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <SignalTicker />
        <Topology />
        <About />
        <Projects />
        <GitHubPulse />
        <Skills />
        <FieldNotes />
        <NetworkGallery />
        <Quotes />
        <Achievements />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
