import { Reveal, StaggerGrid, StaggerItem } from "../motion";

const goals = [
  {
    title: "Preventive Health Empowerment",
    body: "Promote disease prevention, wellness, and healthy lifestyles as the foundation of sustainable health care for Filipinos and future generations.",
  },
  {
    title: "Education and Professional Development",
    body: "Serve as a bridge for health care and integrative practitioners to access proper training, CPD/CEU-accredited learning pathways, and public safety.",
  },
  {
    title: "Research and Innovation",
    body: "Encourage and support research in integrative, naturopathic, and traditional medicine, combining indigenous knowledge with validation and evidence from global exchanges.",
  },
  {
    title: "Ethical and Standardized Practice",
    body: "Uphold the highest ethical standards, professional accountability, and evidence-informed practice across all programs and collaborations.",
  },
  {
    title: "Global Alignment and Collaboration",
    body: "Align Philippine integrative health practices with WHO frameworks, DOH-PITAHC regulations, and international best practices, fostering global cooperation.",
  },
];

export default function CoreGoals() {
  return (
    <section className="bg-sage-50 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            Core Goals
          </h2>
        </Reveal>

        <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
          {goals.map((g) => (
            <StaggerItem
              key={g.title}
              className="rounded-2xl bg-card-fade p-6 text-white transition-transform duration-300 will-change-transform hover:-translate-y-2 hover:shadow-xl"
            >
              <h3 className="font-display text-base font-semibold leading-snug">
                {g.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/80">{g.body}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
