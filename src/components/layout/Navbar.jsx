import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X,} from 'lucide-react';
import { navLinks } from '../../data/navLinks.js';
import Button from '../common/Button.jsx';
import logo from "../../assets/logo.png"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-paper/10">
      <nav className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="w-25 rounded-full flex items-center justify-center">
            <img src={logo}  alt="" />
          </span>
          <span className="font-display text-xl text-paper tracking-tight">Advance Global Consultancy</span>
        </NavLink>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-primary' : 'text-paper/80 hover:text-paper'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/contact" variant="primary">
            Book Consultation
          </Button>
        </div>

        <button
          className="md:hidden text-paper"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-paper/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-primary' : 'text-paper/80'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/contact" variant="primary" className="w-full" onClick={() => setOpen(false)}>
            Book Consultation
          </Button>
        </div>
      )}
    </header>
  );
}
