import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiGrid, FiLogOut, FiMoon, FiPlusSquare, FiSun } from "react-icons/fi";
import { MdQrCode2 } from "react-icons/md";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const navItemClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
      isActive
        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-300/20 dark:text-emerald-200"
        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
      <div className="container-pad flex h-16 items-center justify-between gap-4">
        <Link to="/" className="text-xl font-black tracking-tight text-slate-900 dark:text-white md:text-2xl">
          QRify
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={navItemClass}>
            <MdQrCode2 /> Home
          </NavLink>
          {user && (
            <NavLink to="/generate" className={navItemClass}>
              <FiPlusSquare /> Generate
            </NavLink>
          )}
          {user && (
            <NavLink to="/dashboard" className={navItemClass}>
              <FiGrid /> Dashboard
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="btn-outline !px-3 !py-2" aria-label="Toggle theme">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>

          {user ? (
            <>
              <button onClick={handleLogout} className="btn-primary !px-3 !py-2" aria-label="Logout">
                <FiLogOut />
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn-outline !px-3 !py-2 text-sm">Login</NavLink>
              <NavLink to="/register" className="btn-primary !px-3 !py-2 text-sm">Sign up</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
