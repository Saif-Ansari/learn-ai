type Props = { number: number; question: string; covers: string[]; weak: string };

/** An open question to answer aloud. The reader opens the notes after trying. Nothing is checked or saved. */
export function InterviewQuestion({ number, question, covers, weak }: Props) {
  return (
    <section className="playground !my-6">
      <h3 className="text-xl leading-snug font-extrabold">
        {number}. {question}
      </h3>
      <p className="mt-2 text-quiet">Answer aloud first, then compare.</p>
      <details className="mt-4 rounded-xl bg-raised ring-2 ring-line ring-inset open:ring-ink">
        <summary className="flex min-h-13 cursor-pointer items-center px-4 py-3 text-lg leading-snug font-semibold">
          What a strong answer covers
        </summary>
        <div className="space-y-3 px-4 pb-4">
          <ul className="list-disc space-y-1.5 pl-5">
            {covers.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>
            <strong>A weak answer:</strong> {weak}
          </p>
        </div>
      </details>
    </section>
  );
}
