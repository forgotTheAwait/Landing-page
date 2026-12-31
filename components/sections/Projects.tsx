import Sheet from "@/components/ui/Sheet";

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
            <article key={project.title} className="clipping">
              <h3 className="font-headline text-2xl font-bold">{project.title}</h3>
              <p className="mt-3 leading-7">{project.description}</p>
              <p className="mt-3 text-sm italic text-[color:var(--ink-soft)]">
                {project.tech}
              </p>
            </article>
          ))}

          <article className="border border-dashed border-[color:var(--ink-soft)] p-6">
            <h3 className="font-headline text-2xl font-bold">Next up</h3>
            <p className="mt-3 leading-7 text-[color:var(--ink-soft)]">
              Internships and new projects will be added here.
            </p>
          </article>
        </div>
      </Sheet>
    </section>
  );
}
