"use client";

import Image from "next/image";

const legacyAssetBase = "https://bajgaisandesh8-gif.github.io/sandesh/ASSETS/IMAGES";

const images = [
  { file: "AP.jpg", title: "Wireless access point", category: "WIRELESS INFRASTRUCTURE", description: "A field photo from the original portfolio documenting exposure to enterprise Wi-Fi equipment.", alt: "Wireless access point equipment" },
  { file: "8-port-switch.jpg", title: "Network switch", category: "LAN INFRASTRUCTURE", description: "A compact Ethernet switch, part of the networking hardware documented in the earlier portfolio.", alt: "Eight-port Ethernet network switch" },
  { file: "camera-nvr.jpg", title: "CCTV and NVR", category: "SECURITY SYSTEMS", description: "A look at camera and network video recorder infrastructure.", alt: "CCTV camera and network video recorder equipment" },
  { file: "optical%20fiber.jpg", title: "Optical fibre", category: "CABLING", description: "Fibre-optic infrastructure used to carry data over light.", alt: "Optical fibre cable infrastructure" },
  { file: "rack.jpg", title: "Equipment rack", category: "IT INFRASTRUCTURE", description: "Rack-mounted equipment and the physical layer behind network services.", alt: "IT equipment rack" },
  { file: "switchrack.jpg", title: "Network rack", category: "NETWORK OPERATIONS", description: "A second view of installed network equipment and rack organisation.", alt: "Network switch rack installation" },
];

export default function NetworkGallery() {
  return (
    <section id="field-gallery" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-[10px] font-bold tracking-[0.22em] text-emerald-300">FIELD PHOTOS / ARCHIVE</p>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Infrastructure, beyond the screen.</h2>
        <p className="mt-4 text-sm leading-7 text-mist">
          Selected equipment photos carried forward from my earlier portfolio. They document the kinds of networking and IT infrastructure I have explored; they are not presented as proof of ownership, installation responsibility or professional certification.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((item, index) => (
          <article key={item.file} className="glass group overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] overflow-hidden bg-white/[.03]">
              <Image src={`${legacyAssetBase}/${item.file}`} alt={item.alt} fill unoptimized sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[9px] font-semibold tracking-[0.16em] text-white/80">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="p-5">
              <p className="text-[9px] font-bold tracking-[0.18em] text-emerald-300">{item.category}</p>
              <h3 className="mt-2 font-display text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-mist">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-[11px] text-mist/55">Image source: my original GitHub Pages portfolio archive.</p>
    </section>
  );
}
