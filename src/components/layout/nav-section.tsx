import { NavLink } from "react-router";
import {
  formatNavigationShortcut,
  utilities,
  type UtilityGroup,
} from "../../config/utilities";

export function NavSection({
  group,
  collapsed,
}: {
  group: UtilityGroup;
  collapsed: boolean;
}) {
  const links = utilities.filter((utility) => utility.group === group);

  return (
    <section className="mb-5">
      {!collapsed && (
        <h2 className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-terminal-green">
          {group}
        </h2>
      )}
      <ul className="space-y-0.5">
        {links.map(({ name, path, icon: Icon, shortcutKey }) => (
          <li key={path}>
            <NavLink
              end={path === "/"}
              to={path}
              title={collapsed ? name : undefined}
              className={({ isActive }) =>
                `flex min-h-9 items-center gap-2 border-l-2 px-3 text-xs transition-colors ${
                  isActive
                    ? "border-terminal-green bg-xinkit-raised text-xinkit-text"
                    : "border-transparent text-xinkit-muted hover:bg-xinkit-raised hover:text-xinkit-text"
                }`
              }
            >
              <Icon aria-hidden="true" className="size-4" />
              {!collapsed && (
                <span className="min-w-0 flex-1 truncate">{name}</span>
              )}
              {!collapsed && (
                <kbd
                  className="shrink-0 text-xs text-xinkit-muted"
                  title={`Go to ${name}`}
                >
                  {formatNavigationShortcut(shortcutKey)}
                </kbd>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
