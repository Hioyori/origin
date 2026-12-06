
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import {
  Orbit,
  House,
  ScanLine,
  Layers3,
  Brain,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';

const navigation = [
  { name: 'Home', path: '/', icon: House },
  {
    name: 'Anatomy Explorer',
    path: '/explorer',
    icon: ScanLine,
  },
  {
    name: 'Body Systems',
    path: '/systems',
    icon: Layers3,
  },
  {
    name: 'Knowledge Lab',
    path: '/knowledge',
    icon: Brain,
  },
  {
    name: 'My Progress',
    path: '/progress',
    icon: BarChart3,
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar origin-navbar">

      <NavLink
        to="/"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        <Orbit size={28} />
        <span>ORIGIN</span>
      </NavLink>

      <button
        type="button"
        className="origin-mobile-menu"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="origin-navigation"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav
        id="origin-navigation"
        className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={16} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="system-status">
        <span className="status-dot" />
        LAB ONLINE
      </div>

    </header>
  );
}
