import LOCN from "../assets/Logos/LOCN.jpg";
// import PITAHC from "../assets/Logos/PITAHC.png";
import SEC from "../assets/Logos/SEC.png";
import { Reveal, StaggerGrid, StaggerItem } from "../motion";

const items = [
  // {
  //   eyebrow: "Accreditation",
  //   title:
  //     "Philippine Institute of Traditional and Alternative Health Care (PITAHC)",
  //   body: "Recognized for adherence to national standards in traditional and complementary medicine.",
  //   image: PITAHC,
  // },
  {
    eyebrow: "Registered Organization",
    title: "Securities and Exchange Commission Registration",
    body: "Compliant with health and safety standards set by the Securities and Exchange Commission Registration.",
    image: SEC,
  },
  {
    eyebrow: "Certification",
    title: "League of Certified Naturopaths of the Philippines",
    body: "Our team includes practitioners certified in naturopathic and holistic health modalities.",
    image: LOCN,
  },
];

export default function Accreditation() {
  return (
    <section id="membership" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            ACCREDITATION &amp; CERTIFICATION
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-lime-500" />
        </Reveal>

        <StaggerGrid className="mt-14 grid gap-8 md:grid-cols-2 *: justify-center">
          {items.map((it) => (
            <StaggerItem key={it.title} className="group flex w-full flex-col">
              <img
                src={it.image}
                alt={`${it.eyebrow} logo`}
                className="aspect-square w-full max-w-[300px] self-center object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="mt-6 flex-1 rounded-2xl bg-forest-700 p-6 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-wide text-lime-500">
                  {it.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug">
                  {it.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-white/75">
                  {it.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
