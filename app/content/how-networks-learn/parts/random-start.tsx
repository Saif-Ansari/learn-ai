import { useState } from "react";
import { Bars } from "~/components/bars";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useTrainingDigits } from "~/digits/data";
import { measure, newNetwork, randomFrom } from "~/digits/network";

/** Random weights, tried again and again. Search without direction hardly helps. */
export function RandomStart() {
  const { data, failed } = useTrainingDigits();
  const [tries, setTries] = useState({ count: 0, last: 0, best: 0 });

  function tryMore(count: number) {
    if (!data) return;
    let { best, last } = tries;
    for (let i = 0; i < count; i++) {
      const network = newNetwork(16, randomFrom(1000 + tries.count + i));
      last = measure(network, data.validation).right;
      best = Math.max(best, last);
    }
    setTries({ count: tries.count + count, last, best });
  }

  return (
    <Playground title="Try random weights" source="Runs in your browser. Each try is a new network with random weights (1,210 parameters in all), tested on 823 digits.">
      {data ? (
        <>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="button-main" onClick={() => tryMore(1)}>Try 1 network</button>
            <button type="button" className="button-line" onClick={() => tryMore(100)}>Try 100 more</button>
          </div>
          <div className="mt-5" aria-live="polite">
            {tries.count === 0 ? (
              <p className="text-lg">No tries yet.</p>
            ) : (
              <>
                <p className="mb-3 text-lg">{tries.count.toLocaleString("en-US")} {tries.count === 1 ? "network" : "networks"} tried.</p>
                <Bars
                  items={[
                    { name: "Last try", show: `${tries.last} of 823`, size: tries.last / 823 },
                    { name: "Best so far", show: `${tries.best} of 823`, size: tries.best / 823, strong: true },
                    { name: "After 20 epochs of training", show: "806 of 823", size: 806 / 823 },
                  ]}
                />
              </>
            )}
          </div>
        </>
      ) : (
        <Loading failed={failed} />
      )}
    </Playground>
  );
}
