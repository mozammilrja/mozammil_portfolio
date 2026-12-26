import { technologies } from "@/lib/data/technologies";

const groups = [
  { name: "Languages", categories: ["Language"] },
  { name: "Frontend", categories: ["Frontend", "Styling"] },
  { name: "Backend and APIs", categories: ["Backend", "Database", "API"] },
  { name: "Android", categories: ["Mobile"] },
  { name: "DevOps and tools", categories: ["DevOps", "Cloud", "Version Control", "Web"] },
  { name: "Testing", categories: ["Testing"] },
];

const TechStack = () => (
  <section id="techstack" className="border-t border-border py-16 sm:py-20">
    <div className="wrap">
      <h2 className="section-title">Skills</h2>
      <dl className="mt-8">
        {groups.map(({ name, categories }) => (
          <div
            key={name}
            className="grid gap-2 border-t border-border py-4 md:grid-cols-[240px_1fr] md:gap-10">
            <dt className="font-semibold">{name}</dt>
            <dd className="text-muted-foreground">
              {technologies
                .filter((t) => categories.includes(t.category))
                .map((t) => t.name)
                .join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default TechStack;
