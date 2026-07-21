import Ronald from "../assets/Team/Ronald.png";
import Glen from "../assets/Team/glen.jpg";
import Ronniel from "../assets/Team/Roniel.jpg";
import Altair from "../assets/Team/Altair.jpg";
import Leah from "../assets/Team/Leah.jpg";
import { Reveal, StaggerGrid, StaggerItem } from "../motion";

const team = [
  {
    name: "Engr. Ronald V. Laurel",
    role: "President",
    image: Ronald,
    position: "object-[50%_20%]",
  },
  {
    name: "Glen Sanico, CNP",
    role: "Vice President",
    image: Glen,
    position: "object-center",
  },
  {
    name: "Ronniel A. Seramines, CNP",
    role: "Secretary",
    image: Ronniel,
    position: "object-center",
  },
  {
    name: "Altair Laurel",
    role: "Auditor",
    image: Altair,
    position: "object-[50%_20%]",
  },
  {
    name: "Lea B. Bayoy, CNP",
    role: "Treasurer",
    image: Leah,
    position: "object-[50%_10%]",
  },
];

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-forest-800 md:text-4xl">
            OUR TEAM
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-lime-500" />
        </Reveal>

        <StaggerGrid className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <StaggerItem
              key={i}
              className="flex flex-col items-center text-center"
            >
              <div className="group h-72 w-60 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl transition-shadow duration-300 hover:shadow-2xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${member.position}`}
                />
              </div>

              <h3 className="mt-5 font-display text-base font-semibold text-forest-800">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-forest-900/70">{member.role}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
