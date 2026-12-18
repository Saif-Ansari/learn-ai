import { useState } from "react";
import { Choice } from "~/components/choice";
import { Loading } from "~/components/loading";
import { Playground } from "~/components/playground";
import { useDigits } from "~/digits/data";
import { DigitPicker, DigitPicture } from "~/digits/pictures";

const views = [
  { value: "you", name: "What you see" },
  { value: "network", name: "What the network gets" },
] as const;

export function PictureNumbers() {
  const { data, failed } = useDigits();
  const [index, setIndex] = useState(3);
  const [view, setView] = useState<"you" | "network">("you");
  const digit = data?.digits[index];

  return (
    <Playground title="One picture, two views" source="Real digits. In the file, 0 is no ink and 16 is full. We divide by 16.">
      {data && digit ? (
        <>
          <DigitPicker digits={data.digits} value={index} onChange={setIndex} />
          <div className="my-5">
            <Choice label="Show" options={views} value={view} onChange={setView} />
          </div>
          {view === "you" ? (
            <DigitPicture pixels={digit.pixels} label={`A written ${digit.label}`} className="w-full max-w-80" />
          ) : (
            <p className="grid max-w-96 grid-cols-8 rounded-lg bg-raised py-2 text-center text-[15px] leading-8 tabular-nums">
              {digit.pixels.map((ink, i) => (
                <span key={i} className={ink === 0 ? "text-quiet" : "font-bold"}>{ink === 0 || ink === 1 ? ink : ink.toFixed(1).replace("0.", ".")}</span>
              ))}
            </p>
          )}
        </>
      ) : (
        <Loading failed={failed} />
      )}
    </Playground>
  );
}
