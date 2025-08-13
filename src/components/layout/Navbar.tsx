import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const NavLink = ({ to, label }: { to: string; label: string }) => {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link
      to={to}
      className={cn(
        "px-3 py-2 rounded-md text-sm font-medium transition-colors",
        active ? "bg-secondary text-foreground" : "hover:bg-accent hover:text-foreground"
      )}
    >
      {label}
    </Link>
  );
};

const Navbar = () => {
  return (
    <header className="w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="font-semibold tracking-tight">
          udder-log
        </Link>
        <div className="flex items-center gap-2">
          <NavLink to="/" label="Dashboard" />
          <NavLink to="/search" label="Search" />
          <NavLink to="/form" label="Data Entry" />
          <NavLink to="/welcome" label="Welcome" />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
