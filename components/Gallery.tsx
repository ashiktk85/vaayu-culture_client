import Reveal from "./Reveal";

/**
 * Gallery tiles. Each one is a close-up crop of /images/hero.jpg for now.
 * To use a real candid photo, set `src` to e.g. "/images/candid-1.jpg" and drop the
 * file into /public/images. Leave `zoom`/`pos` out and the photo is shown full-tile.
 */
type Tile = { src: string; alt: string; caption: string; className: string; zoom?: string; pos?: string };

const tiles: Tile[] = [
  { src: "/images/hero.jpg", alt: "Ancient redwood trunks rising into the canopy", caption: "Old growth", className: "row-span-2 aspect-[3/4] md:aspect-auto", zoom: "320%", pos: "82% 32%" },
  { src: "/images/hero.jpg", alt: "A green footbridge crossing a forest stream", caption: "The crossing", className: "aspect-[4/3]", zoom: "260%", pos: "55% 62%" },
  { src: "/images/hero.jpg", alt: "Moss-draped branches arching over the trail", caption: "Moss & branches", className: "aspect-square", zoom: "340%", pos: "8% 28%" },
  { src: "/images/hero.jpg", alt: "Sword ferns carpeting the forest floor", caption: "Fern light", className: "aspect-square", zoom: "300%", pos: "55% 92%" },
  { src: "/images/hero.jpg", alt: "A quiet gravel path winding into the trees", caption: "The way in", className: "aspect-[4/3]", zoom: "300%", pos: "6% 85%" },
];

export default function Gallery() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-[auto_auto_auto]">
      {tiles.map((t, i) => (
        <Reveal as="li" key={t.caption} delay={i * 70} className={`group relative overflow-hidden rounded-2xl bg-forest ${t.className}`}>
          <div
            role="img"
            aria-label={t.alt}
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            style={{
              backgroundImage: `url(${t.src})`,
              backgroundSize: t.zoom ? `${t.zoom} auto` : "cover",
              backgroundPosition: t.pos ?? "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-2/80 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-4 text-[13px] font-medium tracking-wide text-cream">{t.caption}</p>
        </Reveal>
      ))}
    </ul>
  );
}
