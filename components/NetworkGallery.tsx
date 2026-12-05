"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { Pending, Section, delay } from "./ui";

// Still served from the old GitHub Pages portfolio. Once Sandesh confirms these photos, move them into
// public/images/infrastructure/ and point `base` there to drop the external dependency.
const base = "https://bajgaisandesh8-gif.github.io/sandesh/ASSETS/IMAGES";
const images = [
  { file: "AP.jpg", title: "Ceiling access point", category: "Wireless", description: "Most Wi-Fi users never look up at the box that connects them.", alt: "Ceiling-mounted wireless access point" },
  { file: "ap-2.jpg", title: "Wall-mounted access point", category: "Wireless", description: "A wall-mounted access point, wired into the network socket below it.", alt: "Wall-mounted wireless access point above a network wall socket" },
  { file: "8-port-switch.jpg", title: "The network switch", category: "LAN", description: "A small switch linking wired devices on a local network.", alt: "Eight-port Ethernet switch with patch cables connected" },
  { file: "camera-nvr.jpg", title: "CCTV & NVR systems", category: "Systems", description: "Network video recorders: where CCTV footage ends up.", alt: "Network video recorders mounted in a rack" },
  { file: "optical%20fiber.jpg", title: "Optical fibre", category: "Transmission", description: "Data carried as light: the physical layer behind long-distance connectivity.", alt: "Coiled yellow optical fibre patch cables" },
  { file: "rack.jpg", title: "Inside the rack", category: "Infrastructure", description: "Where the switches, patch panels and cabling sit.", alt: "Network rack with patch panels and cabling" },
  { file: "switchrack.jpg", title: "Network operations", category: "Infrastructure", description: "A wall cabinet of installed switches and patch panels.", alt: "Wall-mounted network cabinet with switches and patch panels" },
];

export default function NetworkGallery() {
  const [active, setActive] = useState<(typeof images)[number] | null>(null);

  // Lightbox: Escape closes it and the page behind it stops scrolling while it is open.
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setActive(null); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  return (
    <Section id="field-gallery" index="07" label="Field photos" title="Infrastructure, beyond the screen"
      intro="The hardware side of networking: access points, switches, fibre, racks and CCTV recorders. Select a photo to see it full size."
      aside={<span className="label text-faint">{String(images.length).padStart(2, "0")} photos</span>}>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {images.map((item, index) => (
          <li key={item.file} data-reveal style={delay((index % 4) * 0.05)} className={index === 0 ? "col-span-2 row-span-2" : ""}>
            <button type="button" onClick={() => setActive(item)} aria-label={`View photo: ${item.title}`}
              className="group card relative block h-full w-full overflow-hidden text-left">
              <span className={`relative block overflow-hidden ${index === 0 ? "aspect-[3/4] h-full md:aspect-auto" : "aspect-[3/4]"}`}>
                <Image src={`${base}/${item.file}`} alt={item.alt} fill
                  sizes={index === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-md bg-black/50 text-white/80 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={14} aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <span className="label block text-accent-ink">{item.category}</span>
                  <span className="mt-1 block font-display text-sm font-semibold text-white sm:text-base">{item.title}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Pending className="mt-5" items={[
        "Confirm these are your own photos and where they were taken (for example during the Soaltee internship) so captions can say so",
        "They still load from the old GitHub Pages site; once confirmed they will be moved into this project",
      ]} />

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
            onClick={() => setActive(null)} role="presentation">
            <motion.div role="dialog" aria-modal="true" aria-label={active.title}
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-line-strong bg-raised">
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
                <div>
                  <p className="label text-accent-ink">{active.category}</p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold">{active.title}</h3>
                </div>
                <button type="button" autoFocus onClick={() => setActive(null)} aria-label="Close photo"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line text-mist transition-colors duration-200 hover:text-ink">
                  <X size={18} />
                </button>
              </div>
              <div className="relative h-[68vh] w-full bg-black">
                <Image src={`${base}/${active.file}`} alt={active.alt} fill sizes="95vw" className="object-contain" />
              </div>
              <p className="px-5 py-4 text-sm leading-6 text-mist">{active.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
