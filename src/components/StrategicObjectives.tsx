import { Reveal, StaggerGrid, StaggerItem } from "../motion";

const groups = [
  {
    title: "Education & Capacity Building",
    points: [
      "Develop and support CPD- and CEU-aligned educational programs for health care, integrative, and naturopathic practitioners",
      "Partner with DOH-PITAHC-accredited training centers and recognized institutions locally and internationally",
      "Provide community-based health education focused on prevention, nutrition, lifestyle medicine, and natural therapies",
    ],
  },
  {
    title: "Research & Knowledge Development",
    points: [
      "Promote ethical research in integrative and natural medicine, including herbal medicine, lifestyle interventions, and preventive care",
      "Support data-driven studies that contribute to policy development, clinical practice, and global health discussions",
      "Encourage collaboration between researchers, clinicians, educators, and technologists",
    ],
  },
  {
    title: "Technology & Innovation",
    points: [
      "Integrate digital health platforms, tele-education, and health information systems to expand access to learning and care",
      "Utilize technology to improve documentation, compliance, monitoring, and outcomes assessment",
      "Support innovation that bridges traditional wisdom with modern medical science",
    ],
  },
  {
    title: "Governance, Ethics & Compliance",
    points: [
      "Ensure full government compliance, transparency, and accountability in all programs and operations",
      "Establish clear ethical guidelines aligned with national laws and international health standards",
      "Advocate for responsible practice, patient safety, and professional integrity",
    ],
  },
  {
    title: "Accessibility & Sustainability",
    points: [
      "Promote inclusive and accessible health education and services, especially for underserved communities",
      "Encourage sustainable use of natural resources and environmentally responsible health practices",
      "Build systems that support long-term impact for future generations",
    ],
  },
];

export default function StrategicObjectives() {
  return (
    <section id="programs" className="scroll-mt-24 bg-sage-50 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            Strategic Objectives
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 rounded-3xl bg-forest-700 p-8 md:p-12">
          <StaggerGrid className="flex flex-col divide-y divide-white/10">
            {groups.map((g) => (
              <StaggerItem key={g.title} className="py-8 first:pt-0 last:pb-0">
                <h3 className="text-center font-display text-xl font-semibold text-lime-500 md:text-2xl">
                  {g.title}
                </h3>
                <ul className="mx-auto mt-5 flex max-w-3xl flex-col gap-3">
                  {g.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full border border-lime-500 text-lime-500">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <p className="text-sm leading-relaxed text-white/85">{p}</p>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Reveal>
      </div>
    </section>
  );
}
