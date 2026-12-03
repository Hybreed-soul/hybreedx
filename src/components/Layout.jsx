import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext";
import TechArena from "./TechArena";
import Footer from "./Footer";

const links = [
  { to: "/", label: "Home" },
  { to: "/learn", label: "Learn" },
  { to: "/fitness", label: "Fitness" },
  { to: "/advert-arena", label: "Advert Arena" },
  { to: "/ads-money", label: "Ads and Money" },
  { to: "/gallery", label: "Gallery" },
  { to: "/shop", label: "Shop" },
  { to: "/my-packs", label: "My Packs" },
  { to: "/book", label: "Book a Session" },
  { to: "/about", label: "About" },
];

export default function Layout() {
  const { items } = useCart();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between rounded px-3 py-2 ${
      isActive ? "bg-amber-300 text-slate-900" : "hover:bg-slate-800"
    }`;

  const badge =
    items.length > 0 ? (
      <span className="ml-2 rounded-full bg-amber-300 px-2 text-sm font-bold text-slate-900">
        {items.length}
      </span>
    ) : null;

  return (
    <div className="min-h-screen bg-slate-900 text-white md:flex">
      <header className="sticky top-0 z-40 flex items-center justify-between bg-slate-950 p-4 md:hidden">
        <span className="text-xl font-bold text-amber-300">HybreedX</span>
        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="flex items-center rounded bg-slate-800 px-3 py-2"
          >
            Cart
            {badge}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="rounded bg-amber-300 px-3 py-2 font-semibold text-slate-900"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <aside
        className={`${
          open ? "block" : "hidden"
        } bg-slate-950 p-4 md:block md:min-h-screen md:w-60`}
      >
        <div className="mb-6 hidden text-2xl font-bold text-amber-300 md:block">
          HybreedX
        </div>
        <nav className="flex flex-col gap-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {l.label}
            </NavLink>
          ))}
          <div className="hidden md:block">
            <NavLink to="/cart" className={linkClass}>
              <span>Cart</span>
              {badge}
            </NavLink>
          </div>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-6">
        <Outlet />
        <TechArena />
        <Footer />
      </main>
    </div>
  );
}
