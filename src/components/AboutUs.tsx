import { Reveal, StaggerGrid, StaggerItem } from "../motion";

const cards = [
  {
    title: "Who We Are",
    body: "Preventive is a non-governmental organization dedicated to promoting naturopathic medicine and sustainable healthcare practices. We believe in the power of nature to heal and maintain wellness.",
  },
  {
    title: "Our Approach",
    body: "We focus on prevention rather than just cure. By educating communities and providing access to natural remedies, we aim to build a healthier future for everyone.",
  },
  {
    title: "Sustainability",
    body: "Our practices are rooted in environmental stewardship. We ensure that our healthcare solutions are not only effective but also sustainable for the planet.",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="scroll-mt-24 bg-sage-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold tracking-wide text-forest-800 md:text-4xl">
            ABOUT US
          </h2>
        </Reveal>

        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <StaggerItem
              key={c.title}
              className="rounded-3xl bg-card-fade p-8 text-white shadow-lg transition-transform duration-300 will-change-transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <h3 className="font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/85">{c.body}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
