import { ContinueCard } from "../components/continue-card";
import { PathCards } from "../components/path-cards";
import { SiteNav } from "../components/site-nav";

const facts = [
  { title: "Try it, then read why", text: "Most topics let you change something before the text explains it." },
  { title: "One page for each topic", text: "Short pages with a clear name, so you can stop and come back." },
  { title: "No login", text: "Your place and what you marked as read stay on this device." },
];

/** Home only chooses a path. Each path has its own page, and both work the same way. */
export default function Home() {
  return (
    <>
      <title>Learn AI: understand it, then work with it</title>
      <meta name="description" content="Free, interactive lessons for developers: how LLMs work, and how to use AI well in engineering work." />
      <header className="on-header bg-header text-white">
        <SiteNav />
        <div className="page-width pt-6 pb-10 lg:pt-10 lg:pb-16">
          <h1 className="text-[40px] leading-[1.08] font-extrabold tracking-tight text-balance lg:text-[56px]">
            Understand AI, and work well with it
          </h1>
          <p className="mt-4 mb-8 max-w-[680px] text-xl leading-normal lg:mb-10 lg:text-[22px]">
            Clear, interactive lessons for developers, in two paths. They are independent, so start with either one.
          </p>
          <PathCards />
        </div>
      </header>
      <main className="page-width pb-16">
        <ContinueCard />
        <section aria-labelledby="how-title" className="pt-12 lg:pt-16">
          <h2 id="how-title" className="text-[30px] leading-tight font-extrabold tracking-tight lg:text-4xl">
            How the lessons work
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3 lg:gap-10">
            {facts.map(({ title, text }) => (
              <li key={title} className="space-y-1.5 border-t-3 border-ink pt-4">
                <h3 className="text-xl leading-tight font-extrabold">{title}</h3>
                <p className="text-[17px] text-quiet">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
