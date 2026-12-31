import Sheet from "@/components/ui/Sheet";
const links = [
  { name: "Email", note: "alireza@akbaridev.ir", href: "mailto:alireza@akbaridev.ir", tilt: "-1.5deg" },
  { name: "GitHub", note: "forgotTheAwait", href: "https://github.com/forgotTheAwait", tilt: "1deg" },
  { name: "Instagram", note: "alireza.codes", href: "https://instagram.com/alireza.codes", tilt: "-0.8deg" },
  { name: "TikTok", note: "alireza.codes", href: "https://tiktok.com/@alireza.codes", tilt: "1.6deg" },
  { name: "X", note: "AkbariCodes", href: "https://x.com/AkbariCodes", tilt: "-1.1deg" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-[90%] max-w-5xl py-12">
      <Sheet>
      <div className="rule-thin" />
      <h2 className="font-headline py-5 text-4xl font-black md:text-5xl">
        Get in touch
      </h2>
      <div className="rule-thin mb-12" />

      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className="clipping tape"
              style={{ ["--tilt" as string]: item.tilt }}
            >
              <span className="font-headline block text-2xl font-bold">
                {item.name}
              </span>
              <span className="mt-1 block text-sm text-[color:var(--ink-soft)]">
                {item.note}
              </span>
            </a>
          </li>
        ))}
      </ul>
      </Sheet>
    </section>
  );
}