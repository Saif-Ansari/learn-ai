import SetupCheck from "../content/setup-check.mdx";

export default function Home() {
  return (
    <>
      <title>Learn AI</title>
      <meta name="description" content="Understand AI from the inside out, then build with it." />
      <main className="mx-auto max-w-2xl space-y-5 px-5 py-12 text-lg">
        <h1 className="text-4xl font-extrabold">Learn AI</h1>
        <SetupCheck />
      </main>
    </>
  );
}
