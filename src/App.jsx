
import { lazy, Suspense, useEffect } from 'react';

import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/Navbar';

import './App.css';

const Home = lazy(() => import('./pages/Home'));
const Explorer = lazy(() => import('./pages/Explorer'));
const KnowledgeLab = lazy(() => import('./pages/KnowledgeLab'));
const BodySystems = lazy(() => import('./pages/BodySystems'));
const Progress = lazy(() => import('./pages/Progress'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

function LoadingScreen() {
  return (
    <div className="origin-loading">
      <div className="origin-loading-ring" />

      <h2>ORIGIN</h2>

      <p>INITIALIZING LABORATORY</p>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>

      <ScrollToTop />

      <Navbar />

      <Suspense fallback={<LoadingScreen />}>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/explorer"
            element={<Explorer />}
          />

          <Route
            path="/systems"
            element={<BodySystems />}
          />

          <Route
            path="/knowledge"
            element={<KnowledgeLab />}
          />

          <Route
            path="/progress"
            element={<Progress />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </Suspense>

    </HashRouter>
  );
}
