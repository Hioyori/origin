
import { Link } from 'react-router-dom';

import {
  Bone,
  Activity,
  Brain,
  Heart,
  Layers3,
  Droplets,
  Zap,
  ArrowUpRight,
} from 'lucide-react';

const systems = [
  {
    name: 'Skeletal',
    icon: Bone,
    color: '#e4d8bd',
    description:
      'Provides structural support, protects internal organs and enables movement.',
    functions: [
      'Body support',
      'Organ protection',
      'Blood cell production',
      'Mineral storage',
    ],
  },
  {
    name: 'Muscular',
    icon: Activity,
    color: '#e66b73',
    description:
      'Enables movement, maintains posture and produces body heat.',
    functions: [
      'Movement',
      'Posture',
      'Heat production',
      'Joint stability',
    ],
  },
  {
    name: 'Nervous',
    icon: Brain,
    color: '#e8c56b',
    description:
      'Processes information and coordinates communication throughout the body.',
    functions: [
      'Sensory processing',
      'Motor control',
      'Memory',
      'Reflex responses',
    ],
  },
  {
    name: 'Circulatory',
    icon: Heart,
    color: '#f05272',
    description:
      'Transports blood, oxygen, nutrients and hormones throughout the body.',
    functions: [
      'Oxygen transport',
      'Nutrient delivery',
      'Waste transport',
      'Temperature regulation',
    ],
  },
  {
    name: 'Respiratory',
    icon: Activity,
    color: '#d68b98',
    description:
      'Supports breathing and gas exchange between the body and environment.',
    functions: [
      'Oxygen intake',
      'Carbon dioxide removal',
      'Gas exchange',
      'Blood pH regulation',
    ],
  },
  {
    name: 'Digestive',
    icon: Layers3,
    color: '#d69b73',
    description:
      'Breaks down food and absorbs nutrients required for energy and growth.',
    functions: [
      'Food digestion',
      'Nutrient absorption',
      'Water absorption',
      'Waste elimination',
    ],
  },
  {
    name: 'Urinary',
    icon: Droplets,
    color: '#c96c83',
    description:
      'Filters blood, removes metabolic waste and regulates fluid balance.',
    functions: [
      'Blood filtration',
      'Urine production',
      'Fluid regulation',
      'Electrolyte balance',
    ],
  },
  {
    name: 'Endocrine',
    icon: Zap,
    color: '#c5a1d8',
    description:
      'Produces hormones that regulate growth, metabolism and reproduction.',
    functions: [
      'Hormone production',
      'Growth regulation',
      'Metabolic control',
      'Reproductive regulation',
    ],
  },
];

export default function BodySystems() {
  return (
    <main className="origin-module-page">

      <div className="eyebrow">
        03 / ANATOMICAL DATABASE
      </div>

      <h1>Body <span>Systems.</span></h1>

      <p className="module-description">
        Explore the eight anatomical systems
        available in the ORIGIN laboratory.
        Understand their functions and their role
        in human life.
      </p>

      <div className="body-system-grid">

        {systems.map((system, index) => {
          const Icon = system.icon;

          return (
            <article
              key={system.name}
              className="body-system-card"
              style={{
                '--system-color': system.color,
              }}
            >

              <div className="body-card-header">

                <div className="body-card-icon">
                  <Icon size={30} />
                </div>

                <span>
                  SYSTEM {String(index + 1).padStart(2, '0')}
                </span>

              </div>

              <h2>{system.name} System</h2>

              <p>{system.description}</p>

              <h3>PRIMARY FUNCTIONS</h3>

              <div className="body-functions">

                {system.functions.map((item) => (
                  <div key={item}>
                    <span />
                    {item}
                  </div>
                ))}

              </div>

              <Link
                to="/explorer"
                className="body-explore-link"
              >
                Explore in 3D
                <ArrowUpRight size={17} />
              </Link>

            </article>
          );
        })}

      </div>

    </main>
  );
}
