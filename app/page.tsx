import Nav from "@/components/Nav";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import { About, Skills, Projects, Achievements, Journey, Contact, Footer } from "@/components/Sections";
import { profile } from "@/lib/data";
export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "Person", name: profile.name, address: { "@type": "PostalAddress", addressLocality: "Itahari", addressCountry: "NP" }, alumniOf: "Kasturi College", knowsAbout: ["Cybersecurity", "Ethical Hacking", "Software Engineering"] };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-black focus:p-3">Skip to content</a>
    <Loader /><Cursor /><Nav />
    <main><Hero /><About /><Skills /><Projects /><Journey /><Achievements /><Contact /></main>
    <Footer />
  </>);
}
