import Image from "next/image";
import Gallery from "./Gallery";
import Reveal from "./Reveal";

const values = [
  { n: "01", t: "Local first", d: "Every experience is built with and for the people who live there. Their homes, kitchens, trails and stories come first." },
  { n: "02", t: "Small by design", d: "Fewer guests, better moments. We favour intimate stays and small groups over crowds and checklists." },
  { n: "03", t: "Leave it better", d: "Travel should give back to a place. We choose hosts and routes that respect land, craft and community." },
  { n: "04", t: "Slow, on purpose", d: "Like wind, a good trip has no rush. Time to linger, to taste, to get a little lost." },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-forest-2 text-cream">
      <Image src="/images/hero.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_40%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-2/95 via-forest-2/80 to-forest-2" />

      <div className="wrap py-24 md:py-36">
        {/* Story */}
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-[72px]">
          <Reveal>
            <p className="eyebrow !text-mist">/ About us</p>
            <h2 className="h2 text-cream">A travel culture, not a travel&nbsp;checklist.</h2>
            <p className="mt-6 max-w-[40ch] text-lg text-mist">
              Vaayu is the Sanskrit word for wind: unseen, always moving, never in a hurry. That&apos;s the kind of travel we believe in.
            </p>
          </Reveal>

          <Reveal className="space-y-5 text-mist">
            <p>Vaayu Culture started with a simple idea: the best part of a place is rarely on the postcard. It&apos;s the family kitchen, the village festival, the path only locals walk.</p>
            <p>We&apos;re building a community that connects curious travellers with the people who make a place what it is, so stays feel like belonging, food tells a story, and adventure leaves a place better than we found it.</p>
            <p>Behind every Vaayu experience is a real host: someone who opens their home, cooks the meal, knows the trail or keeps the craft alive. We&apos;re not a marketplace of listings. We&apos;re a circle of people who care about doing travel well.</p>
            <p className="text-cream">Whether you want to share a place or simply find one, we&apos;d love to hear from you.</p>
            <a href="#join" className="btn !border-cream/40 !text-cream hover:!bg-cream hover:!text-forest-2">Be part of it</a>
          </Reveal>
        </div>

        {/* Values */}
        <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-mist/20 bg-mist/20 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal as="li" key={v.n} delay={i * 70} className="bg-forest-2/70 p-7 backdrop-blur-sm">
              <span className="text-xs tracking-[.2em] text-[#a9c7a8]">{v.n}</span>
              <h3 className="mb-2 mt-4 text-xl font-medium">{v.t}</h3>
              <p className="text-[15px] leading-relaxed text-mist">{v.d}</p>
            </Reveal>
          ))}
        </ul>

        {/* Gallery */}
        <div className="mt-24">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-[clamp(1.5rem,3vw,2.2rem)] font-light tracking-tight">Moments from the&nbsp;trail</h3>
            <p className="max-w-[36ch] text-sm text-mist">The quiet details that make a place feel like somewhere you belong.</p>
          </Reveal>
          <Gallery />
        </div>
      </div>
    </section>
  );
}
