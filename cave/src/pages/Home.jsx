import { useMemo, useState } from "react";
import { X, Heart, ArrowRight } from "lucide-react";
import { posters, categories } from "../data/posters";
import Navbar from "../components/Navbar";
import CategoryBar from "../components/CategoryBar";
import PosterCard from "../components/PosterCard";
import AuthModal from "../components/AuthModal";

export default function Home() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");
  const [liked, setLiked] = useState([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [interestPoster, setInterestPoster] = useState(null);
  const [username, setUsername] = useState("");
  const [shop, setShop] = useState("");
  const [interests, setInterests] = useState([]);

  const filteredPosters = useMemo(() => {
    return posters.filter((poster) => {
      const matchesCategory = active === "All" || poster.category === active;

      const term = search.toLowerCase();

      const matchesSearch =
        poster.title.toLowerCase().includes(term) ||
        poster.category.toLowerCase().includes(term) ||
        poster.type.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [active, search]);

  function handleLike(poster) {
    if (liked.includes(poster.id)) {
      setLiked((previous) => previous.filter((id) => id !== poster.id));
      return;
    }

    setInterestPoster(poster);
  }

  function submitInterest(e) {
    e.preventDefault();

    if (!username.trim() || !shop.trim()) return;

    const interest = {
      id: Date.now(),
      username: username.trim(),
      shop: shop.trim(),
      posterId: interestPoster.id,
      posterTitle: interestPoster.title,
      createdAt: new Date().toISOString(),
    };

    setInterests((previous) => [...previous, interest]);
    setLiked((previous) => [...previous, interestPoster.id]);

    console.log("Demo customer interest:", interest);

    setUsername("");
    setShop("");
    setInterestPoster(null);
  }

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        onLogin={() => setAuthOpen(true)}
      />

      <main className="main-content">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">THE CREATIVE DESIGN COLLECTION</span>

            <h1>
              Find your next
              <br />
              <span>visual identity.</span>
            </h1>

            <p>
              Discover creative poster concepts for your business. Find a style
              you love. Let's create something remarkable.
            </p>
          </div>

          <div className="hero-side">
            <span>01 — DISCOVER</span>
            <span>02 — GET INSPIRED</span>
            <span>03 — CREATE</span>
          </div>
        </section>

        <section className="discover-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE COLLECTION</span>
              <h2>
                Explore designs<span>.</span>
              </h2>
            </div>

            <span className="design-count">
              {filteredPosters.length} DESIGNS
            </span>
          </div>

          <CategoryBar
            categories={categories}
            active={active}
            setActive={setActive}
          />

          {filteredPosters.length > 0 ? (
            <div className="poster-grid">
              {filteredPosters.map((poster) => (
                <PosterCard
                  key={poster.id}
                  poster={poster}
                  liked={liked.includes(poster.id)}
                  onLike={handleLike}
                  onSave={() => setAuthOpen(true)}
                  onOpen={setSelected}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No designs found.</h3>
              <p>Try another search or category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActive("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <footer className="footer">
          <a href="/" className="logo">
            CAVE<span>.</span>
          </a>
          <p>Ideas deserve great design.</p>
          <span>© 2026 CAVE CREATIVE STUDIO</span>
        </footer>
      </main>

      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}

      {interestPoster && (
        <div className="modal-backdrop" onClick={() => setInterestPoster(null)}>
          <form
            className="auth-modal interest-modal"
            onSubmit={submitInterest}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setInterestPoster(null)}
            >
              <X size={20} />
            </button>

            <div className="modal-logo">
              CAVE<span>.</span>
            </div>

            <span className="eyebrow">DESIGN INTEREST</span>
            <h2>Like what you see?</h2>
            <p>Tell us which business is interested in this design.</p>

            <div className="interest-preview">
              <img src={interestPoster.image} alt={interestPoster.title} />
              <div>
                <strong>{interestPoster.title}</strong>
                <span>{interestPoster.category}</span>
              </div>
            </div>

            <label htmlFor="username">Your username</label>
            <input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@yourusername"
              required
              minLength={3}
            />

            <label htmlFor="shop">Shop / Business name</label>
            <input
              id="shop"
              value={shop}
              onChange={(e) => setShop(e.target.value)}
              placeholder="Your business name"
              required
              minLength={2}
            />

            <button className="submit-interest" type="submit">
              Submit interest <ArrowRight size={17} />
            </button>

            <span className="privacy-note">
              This demo stores interest temporarily in this browser session.
            </span>
          </form>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close detail-close"
              onClick={() => setSelected(null)}
            >
              <X size={20} />
            </button>

            <img src={selected.image} alt={selected.title} />

            <div className="detail-content">
              <span className="eyebrow">{selected.category}</span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>

              <button
                className="submit-interest"
                onClick={() => {
                  setSelected(null);
                  handleLike(selected);
                }}
              >
                <Heart size={17} /> I'm interested
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="demo-status" title="Frontend demonstration">
        FRONTEND DEMO
      </div>
    </>
  );
}
