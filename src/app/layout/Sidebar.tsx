import { NavLink } from 'react-router';

const navLinkClass =
  'block rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-800/60 transition-colors';

export const Sidebar = () => {
  return (
    <aside className="flex w-60 flex-col bg-slate-900 text-slate-100">
      <div className="px-4 py-4 text-lg font-semibold">Admin</div>
      <nav className="flex-1 space-y-1 px-2">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${navLinkClass} ${isActive ? 'bg-slate-700' : 'bg-transparent'}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) =>
            `${navLinkClass} ${isActive ? 'bg-slate-700' : 'bg-transparent'}`
          }
        >
          Users
        </NavLink>
      </nav>
    </aside>
  );
};
