import { useState } from 'react';
import AuthModal from '../components/AuthModal.jsx';
import Navbar from '../components/Navbar.jsx';

function MainLayout({ children }) {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <>
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      {children}
      <footer className="site-footer">
        <div className="page-shell footer-content">
          <a className="brand" href="#top">
            CAVE<span>Designs</span>
          </a>
          <p>© {new Date().getFullYear()} CAVE Designs. Made for good food.</p>
        </div>
      </footer>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}

export default MainLayout;

