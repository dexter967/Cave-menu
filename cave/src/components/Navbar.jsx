import { Search, Bookmark, UserRound, Menu } from "lucide-react";

export default function Navbar({ onLogin, search, setSearch }) {
  return (
    <header className="navbar">
      <a href="/" className="logo">
        CAVE<span>.</span>
      </a>

      <div className="nav-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search designs, styles, businesses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <nav className="nav-actions">
        <button className="nav-link" onClick={onLogin}>
          <Bookmark size={19} />
          <span>Sign in to save</span>
        </button>

        <button className="login-button" onClick={onLogin}>
          <UserRound size={17} />
          Sign in
        </button>
      </nav>

      <button className="mobile-menu" onClick={onLogin}>
        <Menu size={23} />
      </button>
    </header>
  );
}
