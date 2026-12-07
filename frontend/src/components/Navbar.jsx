import { NavLink, Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import { useAppContext } from "../context/AppContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Job Board", path: "/job-board" },
    { name: "Application Pipeline", path: "/application-pipeline" },
    { name: "Profile", path: "/profile" },
  ];

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="border-b border-slate-200 bg-white">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Logo and Authentication */}
        <div className="flex items-center justify-between gap-4 py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">

            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
              C
            </span>

            <span className="text-xl font-bold text-slate-900">
              Career<span className="text-indigo-600">ify</span>
            </span>

          </Link>

          {/* Authentication Buttons */}
          <div className="flex items-center gap-2">

            {user ? (
              <>
                <span className="hidden text-sm font-medium text-slate-700 sm:block">
                  {user.name}
                </span>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate("/login")}
                >
                  Log in
                </Button>

                <Button
                  size="sm"
                  onClick={() => navigate("/register")}
                >
                  Sign up
                </Button>
              </>
            )}

          </div>

        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >

          {navLinks.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
                }`
              }
            >
              {link.name}
            </NavLink>

          ))}

        </nav>

      </div>

    </header>
  );
}