import { experienceData } from "@/lib/data/experience";

const Experience = () => (
  <section id="experience" className="border-t border-border py-16 sm:py-20">
    <div className="wrap">
      <h2 className="section-title">Experience</h2>

      <ol className="mt-8">
        {experienceData.map((job) => (
          <li
            key={job.id}
            className="grid gap-4 border-t border-border py-8 md:grid-cols-[240px_1fr] md:gap-10">
            <div>
              <h3 className="text-xl font-bold">{job.company}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{job.duration}</p>
              <p className="text-sm text-muted-foreground">{job.location}</p>
            </div>

            <div className="min-w-0">
              <p className="text-lg font-semibold">{job.role}</p>
              {job.achievements && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {job.achievements.map((a) => (
                    <li
                      key={a}
                      className="rounded-md bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">
                      {a}
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                {job.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-medium">{job.techStack.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
