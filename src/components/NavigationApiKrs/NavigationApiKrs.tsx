import { NavLink } from "react-router";
import scss from "./NavigationApiKrs.module.scss";

export function NavigationApiKrs() {
  return (
    <nav className={scss["nav-navigation"]}>
      <NavLink
        to="/krs-api-page"
        className={({ isActive }) => (isActive ? scss.active : "")}
      >
        API KRS
      </NavLink>
      <NavLink
        to="/krs-api-child-page"
        className={({ isActive }) => (isActive ? scss.active : "")}
      >
        Podstrona KRS
      </NavLink>
    </nav>
  );
}
