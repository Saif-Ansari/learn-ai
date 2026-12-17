import { useState } from "react";
import { Playground } from "~/components/playground";

const kinds = ["Rules", "Machine learning", "Deep learning", "LLM"] as const;
type Kind = (typeof kinds)[number];

const products: { name: string; about: string; kind: Kind; why: string }[] = [
  {
    name: "A credit limit check",
    about: "A shop's checkout stops an order above the customer's limit.",
    kind: "Rules",
    why: "One comparison does the whole job, and it must be exact. Few people would even call this AI.",
  },
  {
    name: "Deep Blue, 1997",
    about: "The computer that beat the world chess champion.",
    kind: "Rules",
    why: "It searched about 200 million positions a second and scored them with a formula that its team designed. Some values in the formula were tuned on games by chess masters, so there was a little learning, but people wrote the logic.",
  },
  {
    name: "Paul Graham's spam filter, 2002",
    about: "Counts words in about 4,000 spam and 4,000 good emails, and turns the counts into probabilities.",
    kind: "Machine learning",
    why: "The numbers come from examples, but a person chose the clue: which words are in the email. There is no neural network.",
  },
  {
    name: "AlphaGo, 2016",
    about: "Learned the game of Go from expert games, then by playing against itself.",
    kind: "Deep learning",
    why: "It used deep neural networks to choose moves and to predict the winner, together with search. It does not work with text, so it is not an LLM.",
  },
  {
    name: "Stable Diffusion",
    about: "Makes an image from a short description.",
    kind: "Deep learning",
    why: "It is generative AI, and it is built from neural networks. But it makes images, not text. Generative AI is wider than LLMs.",
  },
  {
    name: "ChatGPT",
    about: "Answers questions and writes text and code.",
    kind: "LLM",
    why: "The app is built around large language models. LLM is the most exact name, although deep learning and machine learning are also true.",
  },
];

/** The reader places six real products. Every answer explains why. */
export function PlaceProducts() {
  const [answers, setAnswers] = useState<Record<string, Kind>>({});
  const right = products.filter((p) => answers[p.name] === p.kind).length;
  const done = Object.keys(answers).length === products.length;

  return (
    <Playground title="Choose the most exact group">
      <ol className="space-y-3">
        {products.map(({ name, about, kind, why }) => {
          const answer = answers[name];
          return (
            <li key={name} className="rounded-xl bg-raised p-4">
              <p className="text-lg leading-snug font-extrabold">{name}</p>
              <p className="mb-3">{about}</p>
              <div role="group" aria-label={`Group for ${name}`} className="flex flex-wrap gap-2">
                {kinds.map((k) => {
                  const style = !answer
                    ? "cursor-pointer ring-line"
                    : k === kind
                      ? "bg-given text-on-given ring-given"
                      : k === answer
                        ? "ring-ink line-through"
                        : "text-quiet ring-line";
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-disabled={answer !== undefined}
                      aria-pressed={k === answer}
                      onClick={() => !answer && setAnswers({ ...answers, [name]: k })}
                      className={`min-h-11 rounded-lg px-3.5 font-semibold ring-2 ring-inset ${style}`}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
              <div aria-live="polite">
                {answer && (
                  <p className="mt-3">
                    <strong>{answer === kind ? "Right." : `The best answer is ${kind}.`}</strong> {why}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {done && (
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <p className="text-lg font-semibold">You placed {right} of {products.length} on the first try.</p>
          <button type="button" className="button-line" onClick={() => setAnswers({})}>
            Start again
          </button>
        </div>
      )}
    </Playground>
  );
}
