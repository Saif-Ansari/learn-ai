import { useEffect, useState } from "react";

/** Makes a hook that loads a data file once, after the page is shown, and shares it between playgrounds. */
export function fileHook<T>(url: string, read: (text: string) => T) {
  let loading: Promise<T> | undefined;

  return function useFile() {
    const [data, setData] = useState<T | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
      loading ??= fetch(url).then(async (response) => {
        if (!response.ok) throw new Error(`${url} could not be loaded.`);
        return read(await response.text());
      });
      loading.then(
        // A function given to a setter would be called, so wrap the data.
        (value) => setData(() => value),
        () => {
          loading = undefined;
          setFailed(true);
        },
      );
    }, []);

    return { data, failed };
  };
}
