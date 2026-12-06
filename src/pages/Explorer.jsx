
import { useState, useMemo } from 'react';

import {
  Box,
  ScanLine,
  RotateCw,
  Activity,
  Maximize,
  Search,
  X,
  ChevronRight,
  ChevronDown,
  Layers,
  MousePointer2,
  Info,
} from 'lucide-react';

import HumanScene from '../scenes/HumanScene';

import {
  systems,
  organs,
  anatomicalStructures,
} from '../data/anatomy';

const PAGE_SIZE = 60;

const allStructures = [
  ...organs,
  ...anatomicalStructures,
];

const searchIndex = allStructures.map((item) => ({
  item,
  text: [
    item.name,
    item.system,
    item.nodeName,
    item.meshName,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase(),
}));

export default function Explorer() {
  const [system, setSystem] = useState('All Systems');
  const [holographic, setHolographic] = useState(true);
  const [selected, setSelected] = useState(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [structuresOpen, setStructuresOpen] = useState(false);

  // ANATOMICAL SEARCH

  const visibleStructures = useMemo(() => {
    const words = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return searchIndex
      .filter(({ item, text }) => {
        const matchesSystem =
          system === 'All Systems' ||
          item.system === system;

        const matchesSearch = words.every(
          (word) => text.includes(word)
        );

        return matchesSystem && matchesSearch;
      })
      .map(({ item }) => item);
  }, [system, searchQuery]);

  const displayedStructures = visibleStructures.slice(
    0,
    visibleCount
  );

  // SELECT ANATOMICAL STRUCTURE

  function selectOrgan(organ) {
    if (!organ) return;

    if (system !== organ.system) {
      setSystem(organ.system);
      setVisibleCount(PAGE_SIZE);
    }

    setSelected(organ);
    setAutoRotate(false);
  }

  // SWITCH ANATOMICAL SYSTEM

  function changeSystem(item) {
    setSystem(item);
    setSelected(null);
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
    setAutoRotate(false);
    setResetKey((previous) => previous + 1);
    setStructuresOpen(false);
  }

  // RESET CAMERA

  function resetView() {
    setSelected(null);
    setAutoRotate(false);
    setResetKey((previous) => previous + 1);
  }

  // UPDATE SEARCH

  function updateSearch(value) {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);

    if (value.trim()) {
      setStructuresOpen(true);
    }
  }

  function clearSearch() {
    updateSearch('');
  }

  return (
    <main className="explorer-page">

      {/* MOBILE SYSTEM SELECTOR */}

      <div className="mobile-system-control">

        <label htmlFor="mobile-system-select">
          <Layers size={15} />
          SELECT BODY SYSTEM
        </label>

        <div className="mobile-select-wrapper">

          <select
            id="mobile-system-select"
            value={system}
            onChange={(event) =>
              changeSystem(event.target.value)
            }
          >
            {systems.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown size={18} />

        </div>

      </div>

      {/* LEFT SIDEBAR */}

      <aside className="sidebar">

        <div className="explorer-panel-heading desktop-system-heading">

          <div className="eyebrow">
            01 / SYSTEM CONTROL
          </div>

          <h2>Body Systems</h2>

          <p className="explorer-panel-description">
            Explore the anatomical systems of the male human body.
          </p>

        </div>

        <div className="system-list">

          {systems.map((item) => (
            <button
              key={item}
              className={
                system === item
                  ? 'system active'
                  : 'system'
              }
              onClick={() => changeSystem(item)}
              aria-pressed={system === item}
            >

              {item === 'All Systems' ? (
                <Layers size={15} />
              ) : (
                <Activity size={15} />
              )}

              <span>{item}</span>

              {system === item && (
                <span className="explorer-active-dot" />
              )}

            </button>
          ))}

        </div>

        {/* ANATOMICAL SEARCH */}

        <div className="explorer-structures">

          <div className="explorer-section-heading">
            <h3>Structures</h3>
            <span>ANATOMICAL INDEX</span>
          </div>

          <div className="structure-search">

            <Search size={16} />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) =>
                updateSearch(event.target.value)
              }
              placeholder="Search anatomy..."
              aria-label="Search anatomical structures"
              autoComplete="off"
              spellCheck={false}
            />

            {searchQuery && (
              <button
                onClick={clearSearch}
                title="Clear search"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}

          </div>

          {/* MOBILE STRUCTURE TOGGLE */}

          <button
            className="mobile-structures-toggle"
            onClick={() =>
              setStructuresOpen((previous) => !previous)
            }
            aria-expanded={structuresOpen}
            aria-controls="anatomical-results"
          >

            <Layers size={16} />

            <span>
              {structuresOpen ? 'Hide' : 'Browse'}{' '}
              {visibleStructures.length.toLocaleString()}{' '}
              structures
            </span>

            <ChevronDown
              size={17}
              className={structuresOpen ? 'expanded' : ''}
            />

          </button>

          <div
            id="anatomical-results"
            className={`structure-results-wrapper ${
              structuresOpen ? 'mobile-expanded' : ''
            }`}
          >

            <div className="structure-count">

              <span>
                {visibleStructures.length.toLocaleString()}{' '}
                STRUCTURES
              </span>

              <span className="explorer-accent">
                {searchQuery ? 'SEARCH' : 'INDEXED'}
              </span>

            </div>

            <div className="structure-list">

              {displayedStructures.map((organ) => (
                <button
                  key={organ.id}
                  className={
                    selected?.id === organ.id
                      ? 'organ-link active'
                      : 'organ-link'
                  }
                  onClick={() => selectOrgan(organ)}
                  title={organ.name}
                  aria-pressed={selected?.id === organ.id}
                >

                  <div className="explorer-structure-text">

                    <span>{organ.name}</span>

                    {system === 'All Systems' && (
                      <small>{organ.system}</small>
                    )}

                  </div>

                  <ChevronRight size={13} />

                </button>
              ))}

              {visibleCount < visibleStructures.length && (
                <button
                  className="explorer-load-more"
                  onClick={() =>
                    setVisibleCount(
                      (previous) => previous + PAGE_SIZE
                    )
                  }
                >

                  Load more structures

                  <small>
                    {displayedStructures.length} of{' '}
                    {visibleStructures.length.toLocaleString()}
                  </small>

                </button>
              )}

              {visibleStructures.length === 0 && (
                <div className="explorer-empty">

                  <Search size={26} />

                  <h4>No structures found</h4>

                  <p>
                    Try another anatomical name or
                    select All Systems.
                  </p>

                  <button
                    className="explorer-load-more"
                    onClick={clearSearch}
                  >
                    Clear Search
                  </button>

                </div>
              )}

            </div>

          </div>

        </div>

      </aside>

      {/* CENTRAL 3D VIEWPORT */}

      <section className="scene-panel">

        <div className="scene-toolbar">

          <button
            className={holographic ? 'active' : ''}
            onClick={() => setHolographic(true)}
            aria-pressed={holographic}
            aria-label="Holographic mode"
          >
            <ScanLine size={16} />
            <span>Holographic</span>
          </button>

          <button
            className={!holographic ? 'active' : ''}
            onClick={() => setHolographic(false)}
            aria-pressed={!holographic}
          >
            <Box size={16} />
            <span>Solid</span>
          </button>

          <button
            className={autoRotate ? 'active' : ''}
            onClick={() =>
              setAutoRotate((previous) => !previous)
            }
            aria-pressed={autoRotate}
          >
            <RotateCw size={16} />
            <span>Rotate</span>
          </button>

          <button
            onClick={resetView}
            title="Reset camera view"
          >
            <Maximize size={16} />
            <span>Reset View</span>
          </button>

        </div>

        <div className="explorer-viewport-status">

          <span className="status-dot" />

          <span>
            MALE ANATOMY / {system.toUpperCase()}
          </span>

          <span className="explorer-mode-label">
            {holographic ? 'HOLOGRAPHIC' : 'SOLID'}
          </span>

        </div>

        {/* INTERACTIVE 3D SCENE */}

        <HumanScene
          holographic={holographic}
          system={system}
          selected={selected?.id}
          onSelect={selectOrgan}
          autoRotate={autoRotate}
          resetKey={resetKey}
        />

        <div className="scene-caption">

          {selected && (
            <strong>{selected.name}</strong>
          )}

          <span>
            <MousePointer2 size={12} />
            Drag to rotate · Scroll or pinch to zoom
          </span>

        </div>

      </section>

      {/* RIGHT INFORMATION PANEL */}

      <aside className="info-panel">

        <div className="explorer-panel-heading">

          <div className="eyebrow">
            02 / ANATOMICAL DATA
          </div>

          <div className="explorer-info-status">

            <span className="explorer-active-dot" />

            {selected
              ? 'STRUCTURE SELECTED'
              : 'AWAITING SELECTION'}

          </div>

        </div>

        {selected ? (
          <>

            <div className="organ-symbol">
              <Activity size={46} />
            </div>

            <h2>{selected.name}</h2>

            <div className="system-tag">
              {selected.system} System
            </div>

            <p>
              {selected.description ||
                'An anatomical structure belonging to the ' +
                selected.system.toLowerCase() +
                ' system.'}
            </p>

            {selected.nodeName && (
              <div className="structure-identification">

                <h3>STRUCTURE IDENTIFICATION</h3>

                <div className="explorer-data-field">
                  <span>ANATOMICAL NODE</span>
                  <strong>{selected.nodeName}</strong>
                </div>

                <div className="explorer-data-field">
                  <span>CLASSIFICATION</span>
                  <strong>{selected.system}</strong>
                </div>

                <div className="explorer-data-field">
                  <span>BODY MODEL</span>
                  <strong>Male</strong>
                </div>

              </div>
            )}

            <div className="data-note">

              <Info size={15} />

              <span>
                Educational overview. The current
                3D geometry is simplified.
              </span>

            </div>

            <button
              className="explorer-clear-selection"
              onClick={resetView}
            >
              <X size={14} />
              Clear Selection
            </button>

          </>
        ) : (
          <>

            <div className="organ-symbol">
              <Layers size={42} />
            </div>

            <h2>
              Explore Human Anatomy
            </h2>

            <p>
              Discover the architecture of the human body.
              Search for an anatomical structure,
              select it from the list or click
              directly on the 3D model.
            </p>

            <div className="explorer-index-card">

              <strong>
                {anatomicalStructures.length.toLocaleString()}
              </strong>

              <span>INDEXED STRUCTURES</span>

            </div>

            <div className="explorer-index-card">

              <strong>
                {systems.filter(
                  (item) => item !== 'All Systems'
                ).length}
              </strong>

              <span>BODY SYSTEMS</span>

            </div>

            <div className="explorer-instructions">

              <h3>VIEWPORT CONTROLS</h3>

              <div>
                <MousePointer2 size={15} />
                <span>Drag to rotate</span>
              </div>

              <div>
                <Search size={15} />
                <span>Scroll or pinch to zoom</span>
              </div>

              <div>
                <Activity size={15} />
                <span>Click or tap to identify</span>
              </div>

              <div>
                <Maximize size={15} />
                <span>Reset to default view</span>
              </div>

            </div>

            <div className="data-note">

              <Info size={15} />

              <span>
                ORIGIN v1 features a male anatomical
                reference model for educational exploration.
              </span>

            </div>

          </>
        )}

      </aside>

    </main>
  );
}
