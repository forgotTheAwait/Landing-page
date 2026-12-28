export default function Footer() {
  return (
    <footer className="mx-auto w-[90%] max-w-5xl pb-12">
      <div className="rule-double" />
      <div className="flex flex-col items-center justify-between gap-3 pt-6 text-sm text-[color:var(--ink-soft)] md:flex-row">
        <p>© {new Date().getFullYear()} Alireza. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="https://github.com/forgotTheAwait" className="underline-offset-4 hover:underline">GitHub</a>
          <a href="https://instagram.com/alireza.codes" className="underline-offset-4 hover:underline">Instagram</a>
          <a href="https://x.com/AkbariCodes" className="underline-offset-4 hover:underline">X</a>
        </div>
      </div>
    </footer>
  );
}