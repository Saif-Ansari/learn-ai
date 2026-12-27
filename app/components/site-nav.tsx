import { Link, NavLink } from "react-router";
import { learningPaths } from "../curriculum";
import { ThemeButton } from "./theme-button";
import { Logo } from "./tokens";

const link = "min-h-11 items-center rounded-lg px-3 text-[17px] font-semibold";
// The open page is marked with a filled shape, so color is not the only signal.
const pathLink = `${link} underline underline-offset-4 aria-[current]:bg-white aria-[current]:text-[#1f2328] aria-[current]:no-underline`;

/** The top row of Home and of a learning path's page, on the blue header. */
export function SiteNav() {
  return (
    <nav aria-label="Main" className="page-width flex items-center justify-between py-2">
      <Link to="/" className="flex min-h-11 items-center gap-3 text-lg font-extrabold">
        <Logo onBlue />
        Learn AI
      </Link>
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Two long names do not fit beside the logo on a phone. */}
        <NavLink to="/" end className={`flex lg:hidden ${pathLink}`}>
          Paths
        </NavLink>
        {learningPaths.map((path) => (
          <NavLink key={path.id} to={path.home} className={`hidden lg:flex ${pathLink}`}>
            {path.title}
          </NavLink>
        ))}
        <ThemeButton />
      </div>
    </nav>
  );
}
