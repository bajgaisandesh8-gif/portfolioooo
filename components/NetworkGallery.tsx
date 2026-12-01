"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

const base = "https://bajgaisandesh8-gif.github.io/sandesh/ASSETS/IMAGES";
const images = [
  { file: "AP.jpg", title: "Wireless access point", category: "01 / WIRELESS", description: "A closer look at the hardware that keeps wireless devices connected.", alt: "Enterprise wireless access point" },
  { file: "ap-2.jpg", title: "Wireless infrastructure", category: "02 / CONNECTIVITY", description: "Practical exposure to access points and the physical side of Wi-Fi.", alt: "Wireless access point installation" },
  { file: "8-port-switch.jpg", title: "The network switch", category: "03 / LAN", description: "The switching layer that connects wired devices across a local network.", alt: "Eight-port Ethernet network switch" },
  { file: "camera-nvr.jpg", title: "CCTV & NVR systems", category: "04 / SYSTEMS", description: "Network-connected security systems and the infrastructure behind recorded video.", alt: "CCTV and network video recorder equipment" },
  { file: "optical%20fiber.jpg", title: "Optical fibre", category: "05 / TRANSMISSION", description: "Data carried as light: a physical layer that makes long-distance connectivity possible.", alt: "Optical fibre cable infrastructure" },
  { file: "rack.jpg", title: "Inside the rack", category: "06 / INFRASTRUCTURE", description: "The organised hardware layer behind services, connectivity and uptime.", alt: "Rack-mounted IT infrastructure" },
  { file: "switchrack.jpg", title: "Network operations", category: "07 / FIELD NOTES", description: "A wider view of installed network equipment and the details that keep it organised.", alt: "Network equipment rack installation" },
];
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-7", "lg:col-span-5"];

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
    <section id="field-gallery" className="mx-auto max-w-6xl px-5 py-24">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6 }} className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 text-[10px] font-bold tracking-[0.22em] text-emerald-300">FIELD PHOTOS / INFRASTRUCTURE ARCHIVE</p>
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Infrastructure, beyond the screen.</h2>
          <p className="mt-4 text-sm leading-7 text-mist">A visual record of the physical systems behind connectivity — access points, switching, fibre, racks and connected security equipment. Select any frame to inspect it.</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-mist/65"><span className="h-2 w-2 rounded-full bg-emerald-300" /> 07 PHOTOGRAPHS</span>
      </motion.div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {images.map((item, index) => (
          <motion.article key={item.file} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 3) * 0.07 }} className={`group ${spans[index]} min-w-0`}>
            <button type="button" onClick={() => setActive(item)} aria-label={`Open photo: ${item.title}`} className="glass block w-full overflow-hidden rounded-2xl border border-white/[.08] text-left transition duration-300 hover:-translate-y-1 hover:border-emerald-200/35 hover:shadow-[0_22px_60px_-35px_rgba(185,232,196,.45)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-white/[.03]">
                <Image src={`${base}/${item.file}`} alt={item.alt} fill sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.055]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 opacity-70 transition-opacity group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-white/85 backdrop-blur">{item.category}</span>
                <span className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition group-hover:bg-emerald-200 group-hover:text-black"><ArrowUpRight size={16} /></span>
              </div>
              <div className="flex items-center justify-between gap-4 p-5"><div><h3 className="font-display text-lg font-bold text-white sm:text-xl">{item.title}</h3><p className="mt-1 text-xs leading-5 text-mist">{item.description}</p></div><span className="hidden shrink-0 text-[9px] tracking-[.15em] text-white/30 sm:block">VIEW</span></div>
            </button>
          </motion.article>
        ))}
      </div>
      <p className="mt-6 text-[10px] leading-5 text-mist/50">Photos are from my original portfolio archive. They document areas of exposure and learning, not a claim of ownership or professional certification.</p>
      <AnimatePresence>
        {active && <motion.div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} role="presentation">
          <motion.div role="dialog" aria-modal="true" aria-label={active.title} initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.22 }} onClick={(event) => event.stopPropagation()} className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#080d0a] shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-4"><div><p className="text-[9px] font-bold tracking-[.18em] text-emerald-200">{active.category}</p><h3 className="mt-1 font-display text-lg font-bold">{active.title}</h3></div><button type="button" autoFocus onClick={() => setActive(null)} aria-label="Close photo" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10"><X size={18} /></button></div>
            <div className="relative aspect-[16/10] max-h-[72vh] w-full bg-black"><Image src={`${base}/${active.file}`} alt={active.alt} fill sizes="95vw" className="object-contain" /></div>
            <p className="px-5 py-4 text-sm leading-6 text-mist">{active.description}</p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </section>
  );
}
