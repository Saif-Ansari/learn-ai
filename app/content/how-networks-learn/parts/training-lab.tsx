import { useEffect, useRef, useState } from "react";
import { Choice } from "~/components/choice";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { Key, Plot } from "~/components/plot";
import { useDigits, useTrainingDigits } from "~/digits/data";
import { measure } from "~/digits/network";
import { train, type Epoch, type Settings } from "~/digits/training";

const options = {
  examples: [30, 100, 300, 1000, 3000].map((n) => ({ value: n, name: n.toLocaleString("en-US") })),
  neurons: [2, 4, 8, 16, 32].map((n) => ({ value: n, name: String(n) })),
  batch: [1, 16, 128, 3000].map((n) => ({ value: n, name: n === 3000 ? "All of them" : String(n) })),
  rate: [0.001, 0.01, 0.1, 1, 3].map((n) => ({ value: n, name: String(n) })),
  epochs: [1, 5, 20, 100].map((n) => ({ value: n, name: String(n) })),
};
const labels: Record<keyof Settings, string> = {
  examples: "Training digits",
  neurons: "Hidden neurons",
  batch: "Batch size",
  rate: "Learning rate",
  epochs: "Epochs",
};

type Props = { title: string; start: Settings; choices: (keyof Settings)[]; withTest?: boolean };

const percent = ({ right, total }: { right: number; total: number }) => `${((right / total) * 100).toFixed(1)}%`;

/** Trains a real network in the browser, one epoch at a time, and draws the loss. */
export function TrainingLab({ title, start, choices, withTest = false }: Props) {
  const { data, failed } = useTrainingDigits();
  const { data: test } = useDigits();
  const [settings, setSettings] = useState(start);
  const [history, setHistory] = useState<Epoch[]>([]);
  const [running, setRunning] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function stop() {
    window.clearTimeout(timer.current);
    setRunning(false);
  }

  function run() {
    if (!data) return;
    stop();
    setTestResult(null);
    const steps = train(settings, data.training, data.validation);
    const done: Epoch[] = [];
    setRunning(true);
    // One epoch at a time, with a pause between them, so the page stays usable.
    const next = () => {
      const started = performance.now();
      while (performance.now() - started < 40) {
        const step = steps.next();
        if (step.done) {
          setHistory([...done]);
          setRunning(false);
          return;
        }
        done.push(step.value);
      }
      setHistory([...done]);
      timer.current = window.setTimeout(next, 0);
    };
    next();
  }

  function change(key: keyof Settings, value: number) {
    stop();
    setHistory([]);
    setTestResult(null);
    setSettings({ ...settings, [key]: value });
  }

  const last = history.at(-1);
  const highest = Math.max(2.5, ...history.map((h) => Math.min(h.training.loss, 4)));
  const finished = !running && last?.epoch === settings.epochs;

  return (
    <Playground title={title} source="Trains in your browser, on real digits. The same settings always give the same result.">
      {!data ? (
        <Loading failed={failed} />
      ) : (
        <>
          <div className="space-y-4">
            {choices.map((key) => (
              <Choice key={key} label={labels[key]} options={options[key]} value={settings[key]} onChange={(v) => change(key, v)} />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {running ? (
              <button type="button" className="button-line" onClick={stop}>Stop</button>
            ) : (
              <button type="button" className="button-main" onClick={run}>{history.length ? "Train again" : "Train"}</button>
            )}
          </div>
          <div className="mt-5">
            <Plot
              label={last ? `Loss after epoch ${last.epoch}: ${last.training.loss.toFixed(2)} on the training digits and ${last.validation.loss.toFixed(2)} on the validation digits.` : "No training yet."}
              x={{ min: 0, max: settings.epochs, name: "epoch" }}
              y={{ min: 0, max: highest, name: "Loss (lower is better)" }}
              lines={[
                { points: history.map((h) => [h.epoch, Math.min(h.training.loss, highest)]), kind: "blue" },
                { points: history.map((h) => [h.epoch, Math.min(h.validation.loss, highest)]), kind: "orange" },
              ]}
            />
            <Key blue="Training digits" orange="Validation digits" />
          </div>
          <div aria-live="polite" className="mt-4 min-h-14 text-lg">
            {last ? (
              <p>
                {running ? `Epoch ${last.epoch} of ${settings.epochs}. ` : `After ${last.epoch} ${last.epoch === 1 ? "epoch" : "epochs"}: `}
                <strong>{percent(last.training)}</strong> right on the {last.training.total.toLocaleString("en-US")} training digits, <strong>{percent(last.validation)}</strong> on the 823 validation digits.
              </p>
            ) : (
              <p>Press Train to start with random weights.</p>
            )}
          </div>
          {withTest && finished && last && test && (
            <div className="mt-4 rounded-xl bg-raised p-4">
              {testResult ? (
                <p className="text-lg" aria-live="polite">{testResult}</p>
              ) : (
                <button
                  type="button"
                  className="button-main"
                  onClick={() => {
                    const result = measure(last.network, test.digits);
                    setTestResult(`On 1,797 test digits by 13 new writers: ${result.right.toLocaleString("en-US")} right, ${percent(result)}.`);
                  }}
                >
                  Check on the test digits
                </button>
              )}
            </div>
          )}
        </>
      )}
    </Playground>
  );
}
