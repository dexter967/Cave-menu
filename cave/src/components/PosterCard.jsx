import { Heart, Bookmark, ArrowUpRight } from "lucide-react";

export default function PosterCard({ poster, onLike, onSave, onOpen, liked }) {
  return (
    <article className="poster-card">
      <div className="poster-image-wrap">
        <img
          src={poster.image}
          alt={poster.title}
          className="poster-image"
          loading="lazy"
        />

        <div className="poster-overlay">
          <button
            className="overlay-button"
            onClick={() => onOpen(poster)}
            aria-label="View poster"
          >
            <ArrowUpRight size={19} />
          </button>
        </div>
      </div>

      <div className="poster-info">
        <div>
          <h3>{poster.title}</h3>
          <p>
            {poster.category} · {poster.type}
          </p>
        </div>

        <div className="poster-actions">
          <button
            onClick={() => onLike(poster)}
            className={liked ? "liked" : ""}
            aria-label="Like poster"
          >
            <Heart size={20} fill={liked ? "currentColor" : "none"} />
          </button>

          <button onClick={() => onSave(poster)} aria-label="Save poster">
            <Bookmark size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}
