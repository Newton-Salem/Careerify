import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Job Board", path: "/job-board" },
    { name: "Application Pipeline", path: "/application-pipeline" },
    { name: "Add Application", path: "/add-application" },
    { name: "Profile", path: "/profile" }
  ];

  return (
    <aside className="w-full md:w-64 md:shrink-0 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-5">

      {/* Sidebar Header */}
      <div className="flex items-center justify-between mb-6">

        <h2 className="text-lg font-bold text-slate-900">
          Workspace
        </h2>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden rounded-lg bg-indigo-600 text-white px-4 py-2 hover:bg-indigo-700 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="sidebar-navigation"
        >
          {isOpen ? "Close Menu" : "Open Menu"}
        </button>

      </div>

      {/* Navigation Links */}
      <nav
        id="sidebar-navigation"
        aria-label="Sidebar navigation"
        className={isOpen ? "block" : "hidden md:block"}
      >
        <ul className="space-y-2">

          {links.map((link) => (
            <li key={link.path}>

              <NavLink
                to={link.path}
                end={link.path === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2 transition focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700 font-semibold"
                      : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                {link.name}
              </NavLink>

            </li>
          ))}

        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;