import { Link } from "react-router";
import { isReady, learningPaths, lessonsIn, type PathInfo } from "../curriculum";
import { Tokens } from "./tokens";

/** Both learning paths, side by side, as the main choice on Home. Neither one needs the other. */
export function PathCards() {
  return (
    <ul aria-label="Learning paths" className="off-header grid gap-4 text-ink md:grid-cols-2 lg:gap-6">
      {learningPaths.map((path, i) => (
        <li key={path.id} className="flex">
          <PathCard path={path} number={i + 1} />
        </li>
      ))}
    </ul>
  );
}

function PathCard({ path, number }: { path: PathInfo; number: number }) {
  const lessons = lessonsIn(path);
  const ready = lessons.filter(isReady).length;
  return (
    <article className="flex w-full flex-col items-start gap-3 rounded-[20px] bg-page p-5 lg:p-7">
      <p className="font-semibold text-quiet">Path {number}</p>
      <h2 className="text-[28px] leading-tight font-extrabold tracking-tight lg:text-[34px]">{path.title}</h2>
      <div className="text-[17px]">
        <Tokens tokens={path.tokens} />
      </div>
      <p className="text-lg">{path.about}</p>
      <p className="text-quiet">
        {lessons.length + path.laterLessons} lessons. {ready} {ready === 1 ? "is" : "are"} ready.
      </p>
      <Link to={path.home} className="button-main mt-auto">
        Open this path<span className="sr-only">: {path.title}</span>
      </Link>
    </article>
  );
}
