import { X } from "lucide-react";

export default function AuthModal({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="modal-logo">
          CAVE<span>.</span>
        </div>

        <h2>Your collection awaits.</h2>
        <p>Sign in to save designs and revisit your favourites.</p>

        <button className="google-button" disabled>
          Continue with Google
        </button>

        <div className="modal-divider">OR</div>

        <p className="modal-note">
          Email login and registration will be available when we connect
          Supabase.
        </p>
      </div>
    </div>
  );
}
