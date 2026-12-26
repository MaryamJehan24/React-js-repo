import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? "bg-orange-700 text-white" : "text-stone-600 hover:bg-orange-50 hover:text-orange-700"}`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="text-2xl font-black tracking-tight text-stone-900">
          skill<span className="text-orange-700">spring.</span>
        </NavLink>
        <div className="flex items-center gap-1 sm:gap-3">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
        </div>
      </nav>
    </header>
  );
}
