import meshReport from './anatomy-mesh-report.json';

export const systems = [
  'All Systems',
  'Skeletal',
  'Muscular',
  'Nervous',
  'Circulatory',
  'Respiratory',
  'Digestive',
  'Urinary',
  'Endocrine',
];

export const organs = [
  {
    id: 'brain',
    name: 'Brain',
    system: 'Nervous',
    color: '#c9a5d8',
    position: [0, 2.65, 0],
    scale: [0.29, 0.25, 0.27],
    description:
      'The brain processes information and coordinates movement, memory, emotions and many essential body functions.',
  },
  {
    id: 'heart',
    name: 'Heart',
    system: 'Circulatory',
    color: '#e74c5e',
    position: [0.14, 1.65, 0.22],
    scale: [0.19, 0.25, 0.16],
    description:
      'The heart pumps blood throughout the body, delivering oxygen and nutrients to tissues.',
  },
  {
    id: 'lungs',
    name: 'Lungs',
    system: 'Respiratory',
    color: '#dc8c9c',
    position: [0, 1.8, 0],
    scale: [0.22, 0.42, 0.19],
    description:
      'The lungs exchange oxygen and carbon dioxide between inhaled air and the bloodstream.',
  },
  {
    id: 'liver',
    name: 'Liver',
    system: 'Digestive',
    color: '#a65d46',
    position: [-0.22, 1.12, 0.15],
    scale: [0.31, 0.19, 0.2],
    description:
      'The liver processes nutrients, produces bile and helps remove harmful substances from the blood.',
  },
  {
    id: 'stomach',
    name: 'Stomach',
    system: 'Digestive',
    color: '#dcaa91',
    position: [0.25, 0.98, 0.18],
    scale: [0.19, 0.25, 0.18],
    description:
      'The stomach stores food and begins its chemical and mechanical digestion.',
  },
  {
    id: 'kidneys',
    name: 'Kidneys',
    system: 'Urinary',
    color: '#a94e65',
    position: [0, 0.83, -0.16],
    scale: [0.13, 0.23, 0.13],
    description:
      'The kidneys filter blood, regulate fluid balance and produce urine.',
  },
  {
    id: 'thyroid',
    name: 'Thyroid',
    system: 'Endocrine',
    color: '#e4a867',
    position: [0, 2.19, 0.19],
    scale: [0.19, 0.1, 0.09],
    description:
      'The thyroid produces hormones that help regulate metabolism and energy use.',
  },
];

export const anatomicalStructures = Object.entries(meshReport)
  .flatMap(([system, data]) =>
    (data.structures || []).map((structure, index) => ({
      id: `${system.toLowerCase()}-${index}`,
      name: structure.nodeName
        .replace(/\.l$/i, ' (Left)')
        .replace(/\.r$/i, ' (Right)'),
      system,
      nodeName: structure.nodeName,
      meshName: structure.meshName,
      description: 'An anatomical structure belonging to the ' +
        system.toLowerCase() + ' system.',
    }))
  );
