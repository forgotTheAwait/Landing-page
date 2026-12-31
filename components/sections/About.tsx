import Sheet from "@/components/ui/Sheet";

export default function About() {
  return (
    <section id="about" className="mx-auto w-[90%] max-w-5xl py-12">
      <Sheet>
      <div className="rule-thin" />
      <h2 className="font-headline py-5 text-4xl font-black md:text-5xl">
        About
      </h2>
      <div className="rule-thin mb-10" />

      <div className="grid gap-10 md:grid-cols-2">
        <p className="text-lg leading-8">
          I'm Alireza, a Computer Science student who enjoys creating modern
          interfaces, experimenting with technology, and turning ideas into
          polished digital experiences.
        </p>

        <dl className="space-y-5 text-lg">
          <div>
            <dt className="font-headline font-bold">Frontend</dt>
            <dd className="text-[color:var(--ink-soft)]">
              Next.js, React, TypeScript, Tailwind CSS
            </dd>
          </div>
          <div>
            <dt className="font-headline font-bold">Backend</dt>
            <dd className="text-[color:var(--ink-soft)]">
              Python, APIs, databases, system design
            </dd>
          </div>
        </dl>
      </div>
      </Sheet>
    </section>
  );
}