import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { navLinks } from '../../data/navLinks.js';
import logo from "../../assets/logo.png"

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-paper/70">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-20 h-9  flex items-center justify-center">
              <img src={logo}  alt="" />
                       </span>
                       <span className="font-display text-xl text-paper tracking-tight">Advance Global Consultancy <br /> <span className='text-sm text-primary'>Uncover your path to going abroad</span></span>
                       
          </div>
          <p className="text-sm max-w-xs leading-relaxed">
            Education and visa advisory for students and professionals moving abroad — student,
            work, visit, business, and dependent visas.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary mb-4">
            Navigate
          </p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="hover:text-paper transition-colors">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary mb-4">
            Reach us
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" /> advanceglobalconsultancy@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" /> +880 1623-597488
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" /> 609, Lift-5, Wast World Shopping City, Zindabazar, Sylhet, Bangladesh
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between gap-2 text-xs font-mono text-paper/40">
          <span>&copy; {new Date().getFullYear()} Advance Global Consultancy </span>
          <span>Registered Consultancy &bull; 2014-EST</span>
        </div>
      </div>
    </footer>
  );
}
