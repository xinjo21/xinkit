import { Link } from "react-router";
import { navigationGroups } from "../../config/utilities";
import { NavSection } from "./nav-section";

type SidebarProps = {
  mobileOpen: boolean;
  closeMobile: () => void;
  collapsed: boolean;
};

export function Sidebar({ mobileOpen, closeMobile, collapsed }: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
          onClick={closeMobile}
        />
      )}
      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-xinkit-border/80 bg-xinkit-surface/80 p-3 backdrop-blur-xl transition-all md:static md:z-auto md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "md:w-16" : "md:w-60"}`}
      >
        <Link
          className="mb-6 px-3 py-3 text-sm font-semibold text-terminal-green"
          to="/"
          onClick={closeMobile}
        >
          {collapsed ? (
            <span aria-label="XinKit">
              x<span className="animate-pulse">_</span>
            </span>
          ) : (
            <>
              xinkit<span className="animate-pulse">_</span>
            </>
          )}
        </Link>
        <nav className="min-h-0 flex-1 overflow-y-auto">
          {navigationGroups.map((group) => (
            <div key={group} onClick={closeMobile}>
              <NavSection collapsed={collapsed} group={group} />
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
