import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useDigits } from "~/digits/data";
import { WeightPicture } from "~/digits/pictures";

/** Ten neurons that look straight at the pixels. Their weights can be read as pictures. */
export function WeightPictures() {
  const { data, failed } = useDigits();
  return (
    <Playground title="The weights of ten trained neurons" source="Real weights, trained on 3,823 digits. Orange: ink here counts for this digit. Blue: ink here counts against it. Pale: it hardly matters.">
      {data ? (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {data.single.weights.map((weights, n) => (
            <li key={n} className="text-center font-semibold">
              <WeightPicture weights={weights} label={`Weights of the neuron for ${n}`} className="w-full" />
              {n}
            </li>
          ))}
        </ul>
      ) : (
        <Loading failed={failed} />
      )}
    </Playground>
  );
}
