"use client";

import { useRef, useState } from "react";
import Sheet from "@/components/ui/Sheet";
import Tear from "@/components/ui/Tear";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "This site, built with Next.js and Tailwind CSS.",
    tech: "Next.js, TypeScript, Tailwind",
  },
  {
    title: "Terminal Game",
    description:
      "A Python game focused on teaching you clean and productive programming.",
    tech: "Python",
  },
];

export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<(typeof projects)[number] | null>(null);

  function show(project: (typeof projects)[number]) {
    setOpen(project);
    dialog.current?.showModal();
  }

  return (
    <section id="projects" className="mx-auto w-[90%] max-w-5xl py-12">
      <Sheet>
        <div className="rule-thin" />
        <h2 className="font-headline py-5 text-4xl font-black md:text-5xl">
          Projects
        </h2>
        <div className="rule-thin mb-10" />

        <div className="grid gap-10 md:grid-cols-3">
          {projects.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => show(project)}
              className="clipping text-left cursor-pointer"
            >
              <span className="font-headline block text-2xl font-bold">
                {project.title}
              </span>
              <span className="mt-3 block leading-7">{project.description}</span>
              <span className="mt-3 block text-sm italic text-[color:var(--ink-soft)]">
                Open &rarr;
              </span>
            </button>
          ))}

          <article className="border border-dashed border-[color:var(--ink-soft)] p-6">
            <h3 className="font-headline text-2xl font-bold">Next up</h3>
            <p className="mt-3 leading-7 text-[color:var(--ink-soft)]">
              Internships and new projects will be added here.
            </p>
          </article>
        </div>
      </Sheet>

      <dialog
        ref={dialog}
        className="paper-dialog"
        aria-labelledby="project-title"
        onClose={() => setOpen(null)}
      >
        {open && (
          <>
            <Sheet>
              <h3 id="project-title" className="font-headline text-3xl font-black">
                {open.title}
              </h3>
              <div className="rule-thin my-4" />
              <p className="text-lg leading-8">{open.description}</p>
              <p className="mt-3 italic text-[color:var(--ink-soft)]">{open.tech}</p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="mt-6 cursor-pointer font-bold underline underline-offset-4"
              >
                Close
              </button>
            </Sheet>
            <div className="dialog-tear" aria-hidden="true">
              <Tear />
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
