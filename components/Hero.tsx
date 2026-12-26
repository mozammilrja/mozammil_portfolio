import Image from "next/image";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { LINKS } from "@/lib/data/links";
import { experienceData } from "@/lib/data/experience";
import { projects } from "@/lib/data/projects-data";

const socials = [
  { href: LINKS.github, label: "GitHub", icon: Github },
  { href: LINKS.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: LINKS.emailHref, label: "Email", icon: Mail },
];

const facts = [
  { value: "5+", label: "years of experience" },
  { value: experienceData.length, label: "companies" },
  { value: projects.length, label: "projects on this page" },
];

const Hero = () => (
  <section id="hero" className="wrap py-14 sm:py-20">
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          Open to full-stack and frontend roles, Delhi NCR or remote
        </p>
        <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Full-stack developer who ships
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          I build web applications with React, Next.js, Node.js and MongoDB,
          from real-time dashboards to multi-tenant platforms. Lately I also
          build native Android apps in Kotlin.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">
            See my projects
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline">
            Resume
          </a>
          <div className="flex">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-primary">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <Image
        src="/profile.webp"
        alt="Mozammil Raja"
        width={720}
        height={720}
        priority
        className="aspect-square w-56 rounded-3xl object-cover sm:w-72 lg:w-full"
      />
    </div>

    <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-5 border-t border-border pt-6">
      {facts.map(({ value, label }) => (
        <div key={label} className="flex items-baseline gap-2">
          <dt className="order-2 text-muted-foreground">{label}</dt>
          <dd className="text-2xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Hero;
