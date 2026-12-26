const strengths = [
  "React, Next.js and TypeScript",
  "Node.js, Express and MongoDB",
  "REST APIs and GraphQL",
  "Real-time systems with WebSockets",
  "Micro-frontend architectures",
  "Web3 and blockchain integration",
];

const About = () => (
  <section id="about" className="border-t border-border py-16 sm:py-20">
    <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <h2 className="section-title">About me</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          I&apos;m a full-stack developer who takes applications from the first
          commit to production. Over 5 years at WhizHack, Antier Solutions,
          ImmuneBytes and Staple Logic, I&apos;ve built real-time dashboards,
          REST APIs, micro-frontend architectures and complete web apps.
        </p>
      </div>
      <div>
        <h3 className="text-xl font-bold">What I bring to your team</h3>
        <ul className="mt-4">
          {strengths.map((s) => (
            <li key={s} className="border-t border-border py-3">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
