
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import {
  ArrowUpRight,
  ArrowRight,
  ScanLine,
  Activity,
  Layers3,
  Brain,
  Heart,
  Bone,
  Eye,
  BookOpen,
  Globe,
  ChevronDown,
  Dna,
  Zap,
  Crosshair,
} from 'lucide-react';

import HumanScene from '../scenes/HumanScene';

const bodySystems = [
  {
    name: 'Skeletal',
    number: '01',
    icon: Bone,
    color: '#e4d8bd',
    description:
      'Discover the structural framework of the human body.',
  },
  {
    name: 'Muscular',
    number: '02',
    icon: Activity,
    color: '#e66b73',
    description:
      'Understand movement, strength and muscle coordination.',
  },
  {
    name: 'Nervous',
    number: '03',
    icon: Brain,
    color: '#e8c56b',
    description:
      'Explore the complex network that controls the body.',
  },
  {
    name: 'Circulatory',
    number: '04',
    icon: Heart,
    color: '#f05272',
    description:
      'Follow the network that transports blood and oxygen.',
  },
  {
    name: 'Respiratory',
    number: '05',
    icon: Activity,
    color: '#d68b98',
    description:
      'Discover the mechanisms behind human breathing.',
  },
  {
    name: 'Digestive',
    number: '06',
    icon: Layers3,
    color: '#d69b73',
    description:
      'Understand how the body processes food and nutrients.',
  },
  {
    name: 'Urinary',
    number: '07',
    icon: Dna,
    color: '#c96c83',
    description:
      'Explore filtration, waste removal and fluid balance.',
  },
  {
    name: 'Endocrine',
    number: '08',
    icon: Zap,
    color: '#c5a1d8',
    description:
      'Discover the glands and hormones that regulate life.',
  },
];

const features = [
  {
    icon: Globe,
    title: 'Interactive 3D',
    description:
      'Rotate, zoom and explore anatomical structures from different perspectives.',
  },
  {
    icon: Crosshair,
    title: 'Precision Exploration',
    description:
      'Select individual structures and examine their anatomical details.',
  },
  {
    icon: Eye,
    title: 'Dual Visualization',
    description:
      'Switch between solid anatomy and cinematic holographic visualization.',
  },
  {
    icon: Brain,
    title: 'Active Learning',
    description:
      'Challenge your anatomical knowledge through interactive quizzes.',
  },
];

export default function Home() {
  return (
    <main className="home-page origin-home">

      {/* HERO SECTION */}

      <section className="origin-hero">

        <div className="origin-hero-grid" />

        <motion.div
          className="origin-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="origin-kicker">
            <span className="status-dot" />
            DIGITAL ANATOMY EXPERIENCE
            <span className="origin-version">
              V1.0
            </span>
          </div>

          <h1 className="origin-title">
            ORIGIN<span>.</span>
          </h1>

          <h2 className="origin-headline">
            Understand the
            <br />
            Architecture
            <br />
            <span>of Life.</span>
          </h2>

          <p className="origin-description">
            Explore the human body through an
            immersive, interactive 3D experience.
          </p>

          <div className="origin-actions">

            <Link
              to="/explorer"
              className="origin-primary"
            >
              <ScanLine size={19} />
              Launch Explorer
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="#"
              className="origin-secondary"
              onClick={(event) => {
                event.preventDefault();

                document
                  .getElementById('origin-systems')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                  });
              }}
            >
              Discover Systems
              <ChevronDown size={16} />
            </a>

          </div>

        </motion.div>

        {/* 3D VISUALIZATION */}

        <motion.div
          className="origin-visual"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >

          <div
            className="origin-canvas"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
            }}
          >

            <HumanScene
              system="Skeletal"
              holographic={true}
              autoRotate={true}
            />

          </div>

          <div className="origin-corner top-left" />
          <div className="origin-corner top-right" />
          <div className="origin-corner bottom-left" />
          <div className="origin-corner bottom-right" />

        </motion.div>

      </section>

      {/* STATISTICS */}

      <section className="origin-stats">

        {[
          ['08', 'BODY SYSTEMS'],
          ['2,300+', 'ANATOMICAL STRUCTURES'],
          ['360°', 'EXPLORATION'],
          ['02', 'VISUALIZATION MODES'],
        ].map(([value, label]) => (

          <div
            className="origin-stat"
            key={label}
          >
            <strong>{value}</strong>
            <span>{label}</span>
          </div>

        ))}

      </section>

      {/* BODY SYSTEMS */}

      <section
        className="origin-section"
        id="origin-systems"
      >

        <div className="origin-section-heading">

          <div>

            <div className="origin-kicker">
              BODY SYSTEMS
            </div>

            <h2>
              Eight systems.
              <br />
              <span>One extraordinary body.</span>
            </h2>

          </div>

          <p>
            Discover the interconnected biological
            systems that make human life possible.
          </p>

        </div>

        <div className="origin-system-grid">

          {bodySystems.map((system) => {
            const Icon = system.icon;

            return (

              <motion.article
                key={system.name}
                className="origin-system-card"
                style={{
                  '--system-color': system.color,
                }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >

                <div className="origin-card-top">

                  <div className="origin-system-icon">
                    <Icon size={28} />
                  </div>

                  <span>{system.number} / 08</span>

                </div>

                <h3>{system.name} System</h3>

                <p>{system.description}</p>

                <Link
                  to="/explorer"
                  className="origin-card-link"
                >
                  Open Explorer
                  <ArrowUpRight size={16} />
                </Link>

              </motion.article>

            );
          })}

        </div>

      </section>

      {/* EXPERIENCE FEATURES */}

      <section className="origin-section origin-features">

        <div className="origin-kicker">
          THE EXPERIENCE
        </div>

        <h2>
          Built for curiosity.
          <br />
          <span>Designed for discovery.</span>
        </h2>

        <div className="origin-feature-grid">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (

              <article
                className="origin-feature"
                key={feature.title}
              >

                <Icon size={30} />

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </article>

            );
          })}

        </div>

      </section>

      {/* KNOWLEDGE LAB */}

      <section className="origin-learning">

        <div className="origin-learning-symbol">
          <Brain
            size={100}
            strokeWidth={0.8}
          />
        </div>

        <div className="origin-learning-content">

          <div className="origin-kicker">
            KNOWLEDGE LAB
          </div>

          <h2>
            Explore. Learn.
            <br />
            <span>Challenge yourself.</span>
          </h2>

          <p>
            Test your understanding of human anatomy
            through interactive assessments and
            track your learning progress.
          </p>

          <Link
            to="/knowledge"
            className="origin-primary"
          >
            <BookOpen size={19} />
            Enter Knowledge Lab
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="origin-footer">

        <div>

          <h2>
            ORIGIN<span>.</span>
          </h2>

          <p>
            Understand the Architecture of Life.
          </p>

          <p
            style={{
              marginTop: '12px',
              fontSize: '12px',
              lineHeight: 1.7,
              opacity: 0.7,
              maxWidth: '340px',
            }}
          >
            ORIGIN v1.0 uses a male anatomical
            reference model for educational purposes.
            Not intended for clinical use or diagnosis.
          </p>

        </div>

        <div className="origin-footer-links">

          <Link to="/">Home</Link>

          <Link to="/explorer">
            Anatomy Explorer
          </Link>

          <Link to="/systems">
            Body Systems
          </Link>

          <Link to="/knowledge">
            Knowledge Lab
          </Link>

          <Link to="/progress">
            My Progress
          </Link>

        </div>

        <div
          style={{
            fontSize: '12px',
            lineHeight: 1.8,
            color: '#8195a9',
          }}
        >

          <p>
            Anatomical models adapted from
            {' '}
            <a
              href="https://www.z-anatomy.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#00c9e8' }}
            >
              Z-Anatomy
            </a>
            .
          </p>

          <p>
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#8195a9' }}
            >
              CC BY-SA 4.0
            </a>
            {' — applicable model assets.'}
          </p>

          <p style={{ marginTop: '10px' }}>
            ORIGIN — V1.0
          </p>

        </div>

      </footer>

    </main>
  );
}
