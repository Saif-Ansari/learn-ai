import { Bars } from "~/components/bars";

/** Next tokens with their chances. A leading space is shown as a dot, because it is part of the token. */
export const show = (token: string) => (token.startsWith(" ") ? `·${token.slice(1)}` : token);

export const GuessBars = ({ items, highlight }: { items: [string, number][]; highlight?: string }) => (
  <Bars items={items.map(([token, percent]) => ({ name: show(token), show: `${percent}%`, size: percent / Math.max(...items.map((i) => i[1])), strong: token === highlight }))} />
);
