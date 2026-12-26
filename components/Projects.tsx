"use client";

import { useState } from "react";
import { Download, ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/lib/data/projects-data";
import { LINKS } from "@/lib/data/links";
import ProjectDialog from "@/components/ProjectDialog";

const [spotlight, ...rest] = projects;

export const ProjectLinks = ({ project }: { project: Project }) => {
  const DemoIcon = project.demoLabel ? Download : ExternalLink;
  return (
    <>
      {project.demoLink && (
        <a
          href={project.demoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary">
          <DemoIcon className="h-4 w-4" />
          {project.demoLabel ?? "Live demo"}
        </a>
      )}
      {project.githubLink && (
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline">
          <Github className="h-4 w-4" />
          View code
        </a>
      )}
    </>
  );
};

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="border-t border-border py-16 sm:py-20">
      <div className="wrap">
        <h2 className="section-title">Projects</h2>

        {/* Newest project, shown large */}
        <article className="mt-8 overflow-hidden rounded-2xl bg-[#12171a] text-[#f1f4f5]">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="min-w-0 p-6 sm:p-10">
              <p className="text-sm font-semibold text-[#ff8087]">
                New · {spotlight.highlights.join(" · ")}
              </p>
              <h3 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                {spotlight.title}
              </h3>
              <p className="mt-4 max-w-md leading-relaxed text-[#b9c3c8]">
                {spotlight.description}
              </p>
              <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-[#dce2e5] sm:grid-cols-2">
                {spotlight.features.slice(0, 6).map((f) => (
                  <li key={f} className="border-t border-white/20 pt-2">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-[#b9c3c8]">
                {spotlight.technologies.slice(0, 6).join(" · ")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => setSelected(spotlight)}
                  className="btn bg-[#f1f4f5] text-[#12171a] hover:bg-white">
                  Case study
                </button>
                <a
                  href={spotlight.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/30 hover:border-white">
                  <Download className="h-4 w-4" />
                  {spotlight.demoLabel}
                </a>
                <a
                  href={spotlight.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/30 hover:border-white">
                  <Github className="h-4 w-4" />
                  Code
                </a>
              </div>
            </div>

            <div className="flex max-h-[420px] items-start justify-center gap-3 overflow-hidden bg-[#c9202e] px-5 pt-8 sm:gap-5 sm:px-8 lg:h-full lg:max-h-none lg:items-center lg:py-8">
              {[
                ["work-accounts", "Work accounts with paid and due amounts", "mt-10"],
                ["home", "Home screen with total cost and an overpayment warning", ""],
                ["slab-calculator", "Slab concrete calculator", "mt-10"],
              ].map(([file, alt, cls]) => (
                <img
                  key={file}
                  src={`/projects/buildledger/${file}.webp`}
                  alt={`BuildLedger: ${alt}`}
                  width={540}
                  height={1206}
                  loading="lazy"
                  className={`h-auto w-1/3 min-w-0 max-w-[210px] rounded-xl border-2 border-black sm:rounded-2xl ${cls}`}
                />
              ))}
            </div>
          </div>
        </article>

        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {rest.map((project) => (
            <li key={project.id} className="group relative min-w-0">
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src={project.image}
                  alt=""
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <h3 className="mt-4 text-xl font-bold">
                {/* The button's overlay makes the whole card clickable */}
                <button
                  onClick={() => setSelected(project)}
                  className="text-left transition-colors after:absolute after:inset-0 group-hover:text-primary">
                  {project.title}
                </button>
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-3 flex items-center justify-between gap-4 text-sm">
                <p className="font-medium">
                  {project.technologies.slice(0, 4).join(" · ")}
                </p>
                <div className="relative z-10 flex shrink-0">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title}: live demo`}
                      className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-primary">
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title}: code on GitHub`}
                      className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-primary">
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline mt-12">
          <Github className="h-4 w-4" />
          More on GitHub
        </a>
      </div>

      {selected && (
        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
};

export default Projects;
