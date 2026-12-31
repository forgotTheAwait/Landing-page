export default function Hero() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="mx-auto w-[90%] max-w-5xl pt-10 md:pt-14">
      <div className="rule-double" />

      <h1 className="font-headline py-6 text-center text-6xl font-black leading-none tracking-tight sm:text-8xl md:text-9xl">
        Alireza
      </h1>

      <div className="rule-thin" />
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 text-sm text-[color:var(--ink-soft)]">
        <span>{today}</span>
        <span>Computer Science student</span>
        <span>Building things until they feel right</span>
      </div>
      <div className="rule-thin" />

      <nav className="flex justify-center gap-8 pt-4 font-headline text-lg font-bold">
        {["About", "Projects", "Contact"].map((name) => (
          <a key={name} href={`#${name.toLowerCase()}`} className="underline-offset-4 hover:underline">
            {name}
          </a>
        ))}
      </nav>

      <p className="font-headline mx-auto mt-14 max-w-3xl text-center text-3xl font-bold leading-snug md:text-5xl">
        Modern, fast, and thoughtfully designed web experiences.
      </p>

      <p className="mx-auto mt-6 max-w-xl text-center text-lg leading-8 text-[color:var(--ink-soft)]">
        I'm a Computer Science student who likes turning ideas into things that
        work and look right. Projects and internships will land here soon.
      </p>
    </header>
  );
}