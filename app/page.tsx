import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RevealObserver from "@/components/RevealObserver";
import FieldNotes from "@/components/FieldNotes";
import NetworkGallery from "@/components/NetworkGallery";
import GitHubPulse from "@/components/GitHubPulse";
import { About, Contact, Experience, Journey, Principles, Projects, Skills, Topology } from "@/components/Sections";
import { Footer } from "@/components/ui";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/sandesh.jpg`,
    description: profile.headline,
    sameAs: Object.values(profile.links).filter(Boolean),
    address: { "@type": "PostalAddress", addressLocality: "Itahari", addressCountry: "NP" },
    alumniOf: { "@type": "EducationalOrganization", name: profile.college },
    knowsAbout: ["Cybersecurity", "Computer networking", "Software development", "Linux"],
    award: ["1st place, KITC Skill Hunt (website development)", "3rd place, SOS Hackathon 2026"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-raised focus:px-4 focus:py-3">
        Skip to content
      </a>
      <RevealObserver />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Topology />
        <FieldNotes />
        <NetworkGallery />
        <GitHubPulse />
        <Journey />
        <Principles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
