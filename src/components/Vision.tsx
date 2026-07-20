import UI3 from "../assets/UI/UI3.png";
import { Reveal } from "../motion";

export default function Vision() {
  return (
    <section className="bg-sage-50 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            Our Vision
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <Reveal offset={{ x: -40 }}>
            <p className="text-base leading-relaxed text-forest-900/85 md:text-lg">
              To be a{" "}
              <span className="font-semibold text-forest-900">
                globally recognized Philippine-based center of excellence
              </span>{" "}
              in preventive, sustainable, and integrative health care empowering
              present and future generations to achieve optimal well-being through{" "}
              <span className="font-semibold text-forest-900">
                ethical practice, scientific research, natural medicine, and
                innovative health technologies,
              </span>{" "}
              aligned with global health standards.
            </p>
          </Reveal>

          <Reveal offset={{ x: 40 }} delay={0.1}>
            <img src={UI3} alt="UI3" className="rounded-lg shadow-2xl scale-110" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
