/** Shown inside a playground until its data is there. */
export const Loading = ({ failed }: { failed: boolean }) => (
  <p className="min-h-40 font-semibold">{failed ? "The data could not be loaded. Check your connection and reload the page." : "Loading"}</p>
);
