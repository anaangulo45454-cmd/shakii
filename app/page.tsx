import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-black text-white">
      <Hero />

      <Reveal className="mx-auto max-w-6xl px-6 py-32">
        <p className="max-w-3xl text-4xl font-semibold leading-tight text-zinc-500 md:text-6xl">
          1111 warriors. One world built for discovery, progression and battle.
        </p>
      </Reveal>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-32 md:grid-cols-3">
        {["Warriors", "Evolution", "Quests"].map((item, index) => (
          <Reveal key={item} delay={index * 0.08} className="rounded-2xl bg-[#181818] p-6">
            <p className="text-sm text-zinc-500">0{index + 1}</p>
            <h2 className="mt-8 text-2xl font-semibold">{item}</h2>
            <p className="mt-3 text-base leading-6 text-zinc-400">
              Placeholder content for the next design pass.
            </p>
          </Reveal>
        ))}
      </section>
    </main>
  );
}