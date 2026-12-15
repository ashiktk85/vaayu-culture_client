import { Icon } from "@/components/Icons";
import JoinForm from "@/components/JoinForm";
import Reveal from "@/components/Reveal";
import AboutSection from "@/components/AboutSection";
import Image from "next/image";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "");

const pillars = [
  { icon: "home", title: "Stays", text: "Homestays and retreats run by local hosts, where nature meets comfort." },
  { icon: "culture", title: "Culture", text: "Crafts, festivals, stories and traditions, experienced with the people who keep them alive." },
  { icon: "food", title: "Food", text: "Home-cooked meals and regional flavours, from kitchen tables to village markets." },
  { icon: "trail", title: "Adventure", text: "Treks, trails and outdoor days led by people who know the land." },
];

const navLink = "hidden min-h-11 items-center rounded-full px-3.5 text-sm no-underline hover:bg-cream-2 lg:inline-flex";

export default function Page() {
  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-[100] rounded-lg bg-forest px-4 py-2.5 text-white focus:left-2">Skip to content</a>

      {/* Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3.5 sm:pl-8 md:pr-8 md:pt-8">
        <a href="#top" aria-label="Vaayu Culture home" className="pointer-events-auto inline-flex min-h-11 items-center gap-2.5 rounded-full bg-cream/80 px-3.5 py-2 text-xs font-medium tracking-brand backdrop-blur-md">
          <Icon name="peak" className="h-5 w-7" />
          <span>VAAYU CULTURE</span>
        </a>
        <nav aria-label="Primary" className="pointer-events-auto flex items-center gap-1 rounded-full bg-cream/80 p-1 backdrop-blur-md">
          <a href="#about" className={navLink}>About</a>
          <a href="#pillars" className={navLink}>What we do</a>
          <a href="#hosts" className={navLink}>Hosts</a>
          <a href="#join" className="btn btn-dark btn-sm">Join us</a>
        </nav>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="grid min-h-dvh bg-cream md:grid-cols-2">
          <div className="relative order-2 flex flex-col justify-between px-5 pb-8 pt-28 sm:px-14 md:order-1 md:pb-10 md:pt-32">
            <div className="my-auto max-w-[560px]">
              <p className="eyebrow">Travel &amp; Experiences</p>
              <h1 className="text-[clamp(2.6rem,6.4vw,5.2rem)] font-light leading-[1.02] tracking-[-.035em] [text-wrap:balance]">
                Travel at the pace of&nbsp;the&nbsp;wind.
              </h1>
              <p className="mt-6 max-w-[46ch] text-ink-2">
                Vaayu means <em className="font-medium not-italic text-forest">wind</em>. We bring together local stays, living culture, honest food and quiet adventure, shaped by the people who call these places home.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#join" className="btn btn-dark">Get in touch <Icon name="arrow" /></a>
                <a href="#about" className="btn btn-ghost">Our story</a>
              </div>
            </div>
            <ul aria-label="Page sections" className="mt-12 hidden text-[13px] leading-[1.9] text-ink-2 md:block">
              <li><a href="#about" className="text-ink no-underline">/ About</a></li>
              <li><a href="#pillars" className="no-underline hover:text-ink">Stays</a></li>
              <li><a href="#pillars" className="no-underline hover:text-ink">Culture</a></li>
              <li><a href="#hosts" className="no-underline hover:text-ink">Become a host</a></li>
              <li><a href="#join" className="no-underline hover:text-ink">Contact</a></li>
            </ul>
          </div>

          <div className="order-1 flex px-4 pb-4 pt-[76px] md:order-2 md:pl-0 md:pt-4">
            <div role="img" aria-label="Misty redwood forest with a footbridge" className="relative min-h-[56vh] flex-1 overflow-hidden rounded-[28px] md:min-h-0 md:rounded-[40px]">
              <Image src="/images/hero.jpg" alt="" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-[50%_60%]" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-2/50 via-transparent to-forest-2/10" />

              {/* Bottom cut-out: Hidden Gems card, photo wraps around it */}
              <aside aria-label="For hosts" className="absolute bottom-0 right-0 flex w-[min(100%,390px)] items-center gap-4 rounded-tl-[28px] bg-cream p-3 pb-0 pr-0 md:p-4 md:pb-0 md:pr-0">
                <span aria-hidden="true" className="absolute bottom-0 right-full size-7 [background:radial-gradient(circle_at_0_0,transparent_27px,#f1ebe4_28px)]" />
                <span aria-hidden="true" className="absolute bottom-full right-0 size-7 [background:radial-gradient(circle_at_0_0,transparent_27px,#f1ebe4_28px)]" />
                <div className="mb-3 h-24 w-24 shrink-0 overflow-hidden rounded-[20px] md:mb-4" aria-hidden="true">
                  <div className="h-full w-full" style={{ backgroundImage: "url(/images/hero.jpg)", backgroundSize: "260% auto", backgroundPosition: "55% 62%" }} />
                </div>
                <div className="mb-3 pr-3 md:mb-4 md:pr-4">
                  <h2 className="text-[15px] font-semibold">Hidden Gems</h2>
                  <p className="mb-2.5 mt-1 text-[13px] leading-snug text-ink-2">Run a homestay, a kitchen or a trail? Be part of the first Vaayu hosts.</p>
                  <a href="#hosts" className="btn btn-dark btn-sm">Explore more</a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* About */}
        <AboutSection />

        {/* Pillars */}
        <section id="pillars" className="bg-cream-2 py-[72px] md:py-28">
          <div className="wrap">
            <Reveal className="mb-12">
              <p className="eyebrow">/ What we do</p>
              <h2 className="h2">Four ways to travel&nbsp;deeper.</h2>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 70} className="rounded-[20px] bg-cream p-7 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(20,32,26,.4)]">
                  <Icon name={p.icon} className="mb-6 h-8 w-8 text-forest" />
                  <h3 className="mb-2 text-xl font-medium">{p.title}</h3>
                  <p className="text-[15px] text-ink-2">{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Hosts */}
        <section id="hosts" className="bg-forest-2 py-[72px] text-cream md:py-28">
          <div className="wrap grid items-center gap-8 md:grid-cols-[1.1fr_.9fr] md:gap-[72px]">
            <Reveal>
              <p className="eyebrow !text-mist">/ For hosts</p>
              <h2 className="h2 text-cream">Have something special to share?</h2>
              <p className="mt-6 max-w-[50ch] text-mist">We&apos;re looking for the first hosts to shape Vaayu with us: homestay owners, local cooks, guides, artisans and storytellers.</p>
            </Reveal>
            <Reveal as="ul" className="grid gap-3">
              {["Share your place and craft on your own terms", "Meet travellers who value local, small-scale experiences", "Help shape the community from day one"].map((t) => (
                <li key={t} className="flex items-start gap-3.5 rounded-2xl border border-mist/25 px-5 py-[18px]">
                  <Icon name="check" className="mt-0.5 h-[22px] w-[22px] shrink-0 text-[#a9c7a8]" />{t}
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Join */}
        <section id="join" className="py-[72px] md:py-28">
          <div className="wrap grid items-start gap-12 md:grid-cols-2 md:gap-[72px]">
            <Reveal className="md:sticky md:top-28">
              <p className="eyebrow">/ Join us</p>
              <h2 className="h2">Let&apos;s stay in&nbsp;touch.</h2>
              <p className="mt-6 max-w-[44ch] text-ink-2">Leave your email or phone number and we&apos;ll reach out personally, whether you want to host or simply travel with us.</p>
              {WHATSAPP && (
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2.5 font-medium text-forest">
                  <Icon name="wa" className="h-[22px] w-[22px]" />Prefer WhatsApp? Message us
                </a>
              )}
            </Reveal>
            <Reveal><JoinForm /></Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-forest-2 py-8 text-sm text-mist">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 text-xs font-medium tracking-brand text-cream"><Icon name="peak" className="h-5 w-7" /><span>VAAYU CULTURE</span></a>
          <p>Stays · Culture · Food · Adventure</p>
          <a href="https://www.instagram.com/vaayu.culture/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">Instagram</a>
        </div>
      </footer>
    </>
  );
}
