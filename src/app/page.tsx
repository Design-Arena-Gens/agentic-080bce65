export default function Home() {
  return (
    <div className="bg-white text-zinc-900 dark:bg-black dark:text-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-black/5 dark:border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-semibold text-xl tracking-tight">
            Agentic
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:opacity-80">Features</a>
            <a href="#how-it-works" className="hover:opacity-80">How it works</a>
            <a href="#faq" className="hover:opacity-80">FAQ</a>
          </nav>
          <a
            href="#cta"
            className="inline-flex items-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Get started
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-black" />
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <div className="grid items-center gap-14 md:grid-cols-2">
              <div>
                <p className="mb-3 inline-flex items-center rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-white/15 dark:text-zinc-300">
                  New ? Launch faster with confidence
                </p>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  Ship a beautiful landing page in minutes.
                </h1>
                <p className="mt-4 text-lg leading-7 text-zinc-600 dark:text-zinc-400">
                  Agentic gives you a clean, conversion?focused template with modern design
                  and zero bloat. Built on Next.js and Tailwind CSS.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#cta"
                    className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                  >
                    Start free
                  </a>
                  <a
                    href="#features"
                    className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium hover:bg-zinc-50 dark:border-white/15 dark:hover:bg-zinc-900"
                  >
                    See features
                  </a>
                </div>
                <div className="mt-6 text-xs text-zinc-500 dark:text-zinc-400">
                  No sign?up required. Deploy to Vercel in one click.
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] w-full rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-white/15 dark:bg-zinc-950">
                  <div className="h-full w-full grid place-items-center text-sm text-zinc-500 dark:text-zinc-400">
                    Live preview
                  </div>
                </div>
                <div className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 rounded-full bg-gradient-to-tr from-zinc-200 to-white opacity-70 blur-3xl dark:from-zinc-800 dark:to-black" />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-black/5 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything you need to launch
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
              Clean components, thoughtful defaults, and accessible patterns so you can focus on your message.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <Feature
                title="Responsive by default"
                description="Looks great on every device with fluid spacing and modern typography."
              />
              <Feature
                title="Fast and SEO?ready"
                description="Built with Next.js for performance, routing, and metadata."
              />
              <Feature
                title="Tailwind CSS v4"
                description="Utility?first styling with a tiny footprint and theme variables."
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-t border-black/5 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Launch in three simple steps
            </h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              <Step number="1" title="Customize">
                Edit copy and brand colors to match your product.
              </Step>
              <Step number="2" title="Build">
                Ship a production build with one command.
              </Step>
              <Step number="3" title="Deploy">
                Publish globally on Vercel with a single click.
              </Step>
            </ol>
          </div>
        </section>

        {/* Call to action */}
        <section id="cta" className="border-t border-black/5 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-10 dark:border-white/15 dark:from-zinc-950 dark:to-black">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    Ready to launch?
                  </h3>
                  <p className="mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">
                    Get a polished landing page you can deploy today.
                  </p>
                </div>
                <a
                  href="https://vercel.com/new"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                  Deploy to Vercel
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-black/5 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">FAQs</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Faq q="Can I use this commercially?">
                Yes. This template is MIT?licensed, so you can use and modify it freely.
              </Faq>
              <Faq q="Does it support dark mode?">
                Absolutely. It adapts to the user?s system preference out of the box.
              </Faq>
              <Faq q="Is this optimized for performance?">
                It?s built with Next.js best practices and ships minimal styles.
              </Faq>
              <Faq q="Can I add analytics or forms?">
                Yes?drop in your provider of choice or add an API route.
              </Faq>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/5 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">? {new Date().getFullYear()} Agentic</span>
          <div className="flex gap-5 text-sm">
            <a className="hover:opacity-80" href="#features">Features</a>
            <a className="hover:opacity-80" href="#how-it-works">How it works</a>
            <a className="hover:opacity-80" href="#faq">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature(props: { title: string; description: string }) {
  const { title, description } = props;
  return (
    <div className="rounded-xl border border-zinc-200 p-6 dark:border-white/15">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
    </div>
  );
}

function Step(props: { number: string; title: string; children: React.ReactNode }) {
  const { number, title, children } = props;
  return (
    <li className="rounded-xl border border-zinc-200 p-6 dark:border-white/15">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black">
          {number}
        </span>
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {children}
          </p>
        </div>
      </div>
    </li>
  );
}

function Faq(props: { q: string; children: React.ReactNode }) {
  const { q, children } = props;
  return (
    <div className="rounded-xl border border-zinc-200 p-6 dark:border-white/15">
      <h3 className="text-base font-semibold">{q}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{children}</p>
    </div>
  );
}
