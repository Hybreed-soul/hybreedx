import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400">
      <p>
        © {new Date().getFullYear()} {site.brand}
      </p>
      <nav className="flex flex-wrap gap-4">
        <Link to="/about" className="hover:text-amber-300">
          About
        </Link>
        <Link to="/terms" className="hover:text-amber-300">
          Terms and Refunds
        </Link>
        <Link to="/privacy" className="hover:text-amber-300">
          Privacy
        </Link>
      </nav>
    </footer>
  );
}
