import { useEffect, useState } from "react";
import type { Message } from "./filter";

/** 1,000 messages are kept apart for testing. The filter never learns from them. */
export type Messages = { test: Message[]; training: Message[] };

let loading: Promise<Messages> | undefined;

async function load(): Promise<Messages> {
  const response = await fetch("/data/sms.json");
  if (!response.ok) throw new Error("The messages could not be loaded.");
  const { list, messages }: { list: string[]; messages: number[][] } = await response.json();
  const all = messages.map(([spam, ...words]) => ({ spam: spam === 1, words: words.map((i) => list[i] ?? "") }));
  return { test: all.slice(0, 1000), training: all.slice(1000) };
}

/** Loads the real messages once, after the page is shown. */
export function useMessages() {
  const [messages, setMessages] = useState<Messages | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loading ??= load();
    loading.then(setMessages, () => {
      loading = undefined;
      setFailed(true);
    });
  }, []);

  return { messages, failed };
}
