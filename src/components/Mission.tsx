import UI1 from "../assets/UI/Ui1.png";
import UI2 from "../assets/UI/Ui2.png";
import { Reveal, StaggerGrid, StaggerItem } from "../motion";

const items = [
  {
    lead: "Educating and empowering individuals and communities",
    rest: " to achieve lifelong health through preventive, natural, and sustainable healthcare approaches",
  },
  {
    lead: "Advancing integrative and naturopathic practices",
    rest: " through structured education, research, and ethical professional development",
  },
  {
    lead: "Supporting health care practitioners",
    rest: " by providing pathways for Continuing Professional Development (CPD) and Continuing Education Units (CEU), in collaboration with accredited institutions",
  },
  {
    lead: "Promoting safe, evidence-informed, and culturally relevant health solutions",
    rest: " utilizing the Philippines' rich natural resources while embracing modern science and technology",
  },
  {
    lead: "Ensuring alignment and compliance",
    rest: " with national and international health standards, including WHO, DOH-PITAHC, and global integrative health organizations",
  },
];

export default function Mission() {
  return (
    <section className="bg-sage-50 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            Our Mission
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-forest-900/70">
            The Preventive and Sustainable Health Care Center of the Philippines,
            Inc. is committed to:
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <Reveal offset={{ x: -40 }} className="relative">
            <img
              src={UI1}
              alt="UI1"
              className="rounded-lg shadow-2xl invert-0 -scale-x-100 scale-110"
            />
            <div className="absolute -bottom-6 -right-4 w-2/3 max-w-[220px] sm:-right-8">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg shadow-2xl">
                <img
                  src={UI2}
                  alt="UI2"
                  className="h-full w-full object-cover object-[75%_45%] -scale-x-100 scale-100"
                />
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="flex flex-col gap-5 pt-6 md:pt-0">
            {items.map((it) => (
              <StaggerItem key={it.lead} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md bg-forest-700 text-white">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-sm leading-relaxed text-forest-900/85">
                  <span className="font-semibold text-forest-900">
                    {it.lead}
                  </span>
                  {it.rest}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
