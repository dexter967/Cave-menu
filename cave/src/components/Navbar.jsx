import {
  Bookmark,
  House,
  Search,
  UserRound,
} from "lucide-react";

export default function Navbar({ onLogin, search, setSearch }) {
  function focusSearch() {
    document.getElementById("global-search-input")?.focus();
  }

  return (
    <>
      <aside className="desktop-rail" aria-label="Primary navigation">
        <a className="rail-brand" href="#top" aria-label="CAVE home">
          C
        </a>
        <a className="rail-button is-current" href="#top" aria-label="Home">
          <House size={23} strokeWidth={2.2} />
        </a>
        <button className="rail-button" type="button" onClick={focusSearch} aria-label="Search">
          <Search size={22} strokeWidth={2} />
        </button>
        <a className="rail-button" href="#archive" aria-label="Saved designs">
          <Bookmark size={21} strokeWidth={2} />
        </a>
        <button className="rail-button" type="button" onClick={onLogin} aria-label="Sign in">
          <UserRound size={22} strokeWidth={2} />
        </button>
      </aside>

      <header className="search-header">
        <label className="global-search" htmlFor="global-search-input">
          <Search size={20} aria-hidden="true" />
          <input
            id="global-search-input"
            type="search"
            placeholder="Search ideas, food, cafés..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <button className="desktop-login" type="button" onClick={onLogin}>
          Sign in
        </button>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <a href="#top" className="mobile-nav-item is-current" aria-label="Home">
          <House size={22} strokeWidth={2.2} />
          <span>Home</span>
        </a>
        <button className="mobile-nav-item" type="button" onClick={focusSearch}>
          <Search size={22} strokeWidth={2} />
          <span>Search</span>
        </button>
        <a href="#archive" className="mobile-nav-item" aria-label="Saved designs">
          <Bookmark size={21} strokeWidth={2} />
          <span>Saved</span>
        </a>
        <button className="mobile-nav-item" type="button" onClick={onLogin}>
          <UserRound size={22} strokeWidth={2} />
          <span>Sign in</span>
        </button>
      </nav>
    </>
  );
}
