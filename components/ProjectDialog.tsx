"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "@/lib/data/projects-data";
import { ProjectLinks } from "@/components/Projects";

type Props = { project: Project; onClose: () => void };

const ProjectDialog = ({ project, onClose }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const images = project.images ?? [project.image];

  useEffect(() => {
    // The native dialog traps focus, handles Escape, and returns focus on close().
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const slide = (direction: number) => {
    const el = gallery.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (el && first)
      el.scrollBy({ left: direction * (first.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      aria-labelledby="project-title"
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl bg-card p-0 text-card-foreground">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-card px-5 py-3 sm:px-8">
        <h2 id="project-title" className="text-xl font-bold sm:text-2xl">
          {project.title}
        </h2>
        <button
          onClick={() => dialog.current?.close()}
          aria-label="Close project details"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-muted">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-5 py-6 sm:px-8">
        <p className="max-w-prose text-lg leading-relaxed">{project.description}</p>

        <div
          ref={gallery}
          tabIndex={0}
          role="group"
          aria-label="Screenshots"
          className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${project.title}, screenshot ${i + 1} of ${images.length}`}
              width={project.mobile ? 540 : 1280}
              height={project.mobile ? 1206 : 800}
              loading={i < 3 ? "eager" : "lazy"}
              className={`h-auto shrink-0 snap-start rounded-lg border border-border ${
                project.mobile ? "w-[62%] sm:w-[31%]" : "w-full"
              }`}
            />
          ))}
        </div>
        {images.length > 1 && (
          <div className="mt-2 flex justify-end gap-2">
            {[
              { d: -1, label: "Previous screenshot", Icon: ChevronLeft },
              { d: 1, label: "Next screenshot", Icon: ChevronRight },
            ].map(({ d, label, Icon }) => (
              <button
                key={label}
                onClick={() => slide(d)}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary">
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold">Why I built it</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">How I built it</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{project.solution}</p>
          </div>
        </div>

        <h3 className="mt-8 text-lg font-bold">Key features</h3>
        <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="border-t border-border py-2 text-muted-foreground">
              {f}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-bold">Technologies</h3>
        <p className="mt-2 text-muted-foreground">{project.technologies.join(" · ")}</p>

        <h3 className="mt-8 text-lg font-bold">My role</h3>
        <p className="mt-2 text-muted-foreground">{project.role}</p>

        {(project.demoLink || project.githubLink) && (
          <div className="mt-8 flex flex-wrap gap-3">
            <ProjectLinks project={project} />
          </div>
        )}
      </div>
    </dialog>
  );
};

export default ProjectDialog;
