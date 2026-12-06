
import {
  useRef,
  useMemo,
  useEffect,
  useState,
  Suspense,
} from 'react';

import {
  Canvas,
  useFrame,
  useThree,
} from '@react-three/fiber';

import {
  OrbitControls,
  Stars,
  Grid,
  useGLTF,
  Html,
} from '@react-three/drei';

import {
  EffectComposer,
  Bloom,
} from '@react-three/postprocessing';

import * as THREE from 'three';

import {
  organs,
  anatomicalStructures,
} from '../data/anatomy';

// MODEL CONFIGURATION

const MODELS = [
  {
    system: 'Skeletal',
    file: 'skeleton.glb',
    color: '#e4d8bd',
  },
  {
    system: 'Muscular',
    file: 'muscles.glb',
    color: '#a63d40',
  },
  {
    system: 'Nervous',
    file: 'nervous.glb',
    color: '#e8c56b',
  },
  {
    system: 'Circulatory',
    file: 'circulatory.glb',
    color: '#c92c45',
  },
  {
    system: 'Respiratory',
    file: 'respiratory.glb',
    color: '#d68b98',
  },
  {
    system: 'Digestive',
    file: 'digestive.glb',
    color: '#b87955',
  },
  {
    system: 'Urinary',
    file: 'urinary.glb',
    color: '#a94d58',
  },
  {
    system: 'Endocrine',
    file: 'endocrine.glb',
    color: '#c5a1d8',
  },
];

const modelPath = (file) =>
  `${import.meta.env.BASE_URL}models/${file}`;

// ORGAN NAME MATCHING

const ORGAN_ALIASES = {
  brain: [
    'brain',
    'cerebrum',
    'cerebellum',
    'brainstem',
  ],
  heart: ['heart', 'myocardium'],
  lungs: ['lung', 'pulmonary lobe'],
  liver: ['liver'],
  stomach: ['stomach', 'gaster'],
  kidneys: [
    'kidney',
    'kidneys',
    'renal cortex',
    'renal medulla',
  ],
  thyroid: [
    'thyroid gland',
    'thyroid lobe',
    'thyroid isthmus',
  ],
};

function normalizeName(name = '') {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function findStructure(mesh, system) {
  let current = mesh;

  while (current) {
    const name = normalizeName(current.name);

    const structure = anatomicalStructures.find(
      (item) =>
        item.system === system &&
        normalizeName(item.nodeName) === name
    );

    if (structure) return structure;

    current = current.parent;
  }

  return null;
}

function findOrgan(mesh, system) {
  const name = mesh.name
    .toLowerCase()
    .replace(/[_-]/g, ' ');

  return organs.find((organ) => {
    if (organ.system !== system) return false;

    const aliases = ORGAN_ALIASES[organ.id] || [
      organ.name.toLowerCase(),
    ];

    return aliases.some((alias) =>
      name.includes(alias)
    );
  });
}

// INTERACTIVE ANATOMICAL MODEL

function AnatomyModel({
  config,
  holographic,
  reference,
  overview,
  selected,
  onSelect,
}) {
  const { scene } = useGLTF(
    modelPath(config.file)
  );

  const [hovered, setHovered] = useState(null);

  const model = useMemo(() => {
    const clone = scene.clone(true);

    clone.updateMatrixWorld(true);

    const wrapper = new THREE.Group();

    if (overview) {
      clone.position.sub(reference.center);

      wrapper.add(clone);

      wrapper.scale.setScalar(reference.scale);
    } else {
      const box = new THREE.Box3()
        .setFromObject(clone);

      const center = box.getCenter(
        new THREE.Vector3()
      );

      const size = box.getSize(
        new THREE.Vector3()
      );

      const maxDimension = Math.max(
        size.x,
        size.y,
        size.z,
        0.001
      );

      clone.position.sub(center);

      wrapper.add(clone);

      wrapper.scale.setScalar(
        4.5 / maxDimension
      );
    }

    wrapper.traverse((child) => {
      if (!child.isMesh) return;

      const organ = findOrgan(
        child,
        config.system
      );

      const structure = findStructure(
        child,
        config.system
      );

      child.userData.organId =
        organ?.id || null;

      child.userData.structureId =
        structure?.id || null;
    });

    wrapper.updateMatrixWorld(true);

    return wrapper;
  }, [
    scene,
    reference,
    overview,
    config.system,
  ]);

  // ANATOMICAL MATERIALS

  const materials = useMemo(() => {
    const muscleOverview =
      overview && config.system === 'Muscular';

    const base = new THREE.MeshStandardMaterial({
      color: holographic
        ? '#00c9e8'
        : config.color,

      emissive: holographic
        ? '#007f9e'
        : '#000000',

      emissiveIntensity: holographic
        ? 0.65
        : 0,

      metalness: holographic
        ? 0.45
        : 0.05,

      roughness: holographic
        ? 0.32
        : 0.65,

      transparent:
        holographic || muscleOverview,

      opacity: muscleOverview
        ? 0.12
        : holographic
          ? 0.78
          : 1,

      depthWrite: !muscleOverview,

      side: THREE.DoubleSide,
    });

    const highlight =
      new THREE.MeshStandardMaterial({
        color: '#00e5ff',
        emissive: '#00b8d4',
        emissiveIntensity: 0.7,
        metalness: 0.25,
        roughness: 0.35,
        side: THREE.DoubleSide,
      });

    const active =
      new THREE.MeshStandardMaterial({
        color: '#ffd166',
        emissive: '#ff9800',
        emissiveIntensity: 0.65,
        metalness: 0.15,
        roughness: 0.35,
        side: THREE.DoubleSide,
      });

    return {
      base,
      highlight,
      active,
    };
  }, [
    holographic,
    config.color,
    config.system,
    overview,
  ]);

  // UPDATE MATERIALS

  useEffect(() => {
    model.traverse((child) => {
      if (!child.isMesh) return;

      const organId =
        child.userData.organId;

      const structureId =
        child.userData.structureId;

      const isSelected =
        selected &&
        (
          organId === selected ||
          structureId === selected
        );

      const isHovered =
        hovered &&
        (
          organId === hovered ||
          structureId === hovered
        );

      if (isSelected) {
        child.material = materials.active;
      } else if (isHovered) {
        child.material = materials.highlight;
      } else {
        child.material = materials.base;
      }
    });
  }, [
    model,
    materials,
    selected,
    hovered,
  ]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach(
        (material) => material.dispose()
      );
    };
  }, [materials]);

  // FLOATING ANATOMICAL STRUCTURE LABEL

  const label = useMemo(() => {
    if (!selected) return null;

    const organ = organs.find(
      (item) =>
        item.id === selected &&
        item.system === config.system
    );

    const structure = anatomicalStructures.find(
      (item) =>
        item.id === selected &&
        item.system === config.system
    );

    const selectedItem = organ || structure;

    if (!selectedItem) return null;

    model.updateMatrixWorld(true);

    const box = new THREE.Box3();

    model.traverse((child) => {
      if (
        child.isMesh &&
        (
          child.userData.organId === selected ||
          child.userData.structureId === selected
        )
      ) {
        box.expandByObject(child);
      }
    });

    if (box.isEmpty()) return null;

    const center = box.getCenter(
      new THREE.Vector3()
    );

    return {
      name: selectedItem.name,
      position: [
        center.x,
        box.max.y + 0.12,
        center.z,
      ],
    };
  }, [
    model,
    selected,
    config.system,
  ]);

  // INTERACTIVE MODEL

  return (
    <group>
      <primitive
        object={model}
        dispose={null}

        onPointerMove={(event) => {
          const structureId =
            event.object.userData.structureId;

          const organId =
            event.object.userData.organId;

          const id = structureId || organId;

          if (!id) {
            setHovered(null);
            return;
          }

          event.stopPropagation();

          setHovered(id);
        }}

        onPointerOut={() => {
          setHovered(null);
        }}

        onClick={(event) => {
          if (event.delta > 5) return;

          const structureId =
            event.object.userData.structureId;

          const organId =
            event.object.userData.organId;

          const structure = anatomicalStructures.find(
            (item) => item.id === structureId
          );

          const organ = organs.find(
            (item) => item.id === organId
          );

          const selectedItem =
            structure || organ;

          if (selectedItem) {
            event.stopPropagation();

            onSelect?.(selectedItem);
          }
        }}
      />

      {/* FLOATING ANATOMICAL LABEL */}

      {label && (
        <Html
          position={label.position}
          center
          style={{
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: 'rgba(5,15,24,0.92)',
              border: '1px solid #ffd166',
              color: '#ffd166',
              padding: '8px 14px',
              borderRadius: '5px',
              fontSize: '11px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              boxShadow:
                '0 0 15px rgba(255,209,102,0.2)',
            }}
          >
            {label.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// HUMAN ANATOMY SYSTEM

function HumanModel({
  holographic,
  system,
  selected,
  onSelect,
  modelRef,
}) {
  const { scene: skeleton } = useGLTF(
    modelPath('skeleton.glb')
  );

  const reference = useMemo(() => {
    skeleton.updateMatrixWorld(true);

    const box = new THREE.Box3()
      .setFromObject(skeleton);

    const center = box.getCenter(
      new THREE.Vector3()
    );

    const size = box.getSize(
      new THREE.Vector3()
    );

    return {
      center,
      scale: 4.9 / Math.max(size.y, 0.001),
    };
  }, [skeleton]);

  const overview = system === 'All Systems';

  const visibleModels = MODELS.filter(
    (config) =>
      overview || config.system === system
  );

  return (
    <group ref={modelRef}>
      {visibleModels.map((config) => (
        <AnatomyModel
          key={config.file}
          config={config}
          holographic={holographic}
          reference={reference}
          overview={overview}
          selected={selected}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

// CINEMATIC CAMERA CONTROLLER

function CameraController({
  controlsRef,
  modelRef,
  selected,
  system,
  resetKey,
  autoRotate,
}) {
  const { camera } = useThree();

  const transition = useRef(null);

  const pending = useRef(true);

  useEffect(() => {
    pending.current = true;

    transition.current = null;
  }, [
    selected,
    system,
    resetKey,
  ]);

  useEffect(() => {
    const controls = controlsRef.current;

    if (!controls) return;

    const cancelTransition = () => {
      transition.current = null;

      pending.current = false;

      controls.autoRotate = autoRotate;
    };

    controls.addEventListener(
      'start',
      cancelTransition
    );

    return () => {
      controls.removeEventListener(
        'start',
        cancelTransition
      );
    };
  }, [
    controlsRef,
    autoRotate,
  ]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (!controls) return;

    if (pending.current) {
      let target = new THREE.Vector3(
        0, 0, 0
      );

      let position = new THREE.Vector3(
        0, 0, 8.5
      );

      // FOCUS ON SELECTED STRUCTURE

      if (selected) {
        if (!modelRef.current) return;

        modelRef.current.updateMatrixWorld(true);

        const box = new THREE.Box3();

        modelRef.current.traverse((child) => {
          if (
            child.isMesh &&
            (
              child.userData.organId === selected ||
              child.userData.structureId === selected
            )
          ) {
            box.expandByObject(child);
          }
        });

        if (!box.isEmpty()) {
          target = box.getCenter(
            new THREE.Vector3()
          );

          const size = box.getSize(
            new THREE.Vector3()
          );

          const verticalFov =
            THREE.MathUtils.degToRad(
              camera.fov
            );

          const horizontalFov =
            2 * Math.atan(
              Math.tan(verticalFov / 2) *
              camera.aspect
            );

          const radius = size.length() / 2;

          const fitDistance =
            radius / Math.sin(
              Math.min(
                verticalFov,
                horizontalFov
              ) / 2
            );

          const distance =
            THREE.MathUtils.clamp(
              fitDistance * 1.35,
              0.65,
              8
            );

          const direction = camera.position
            .clone()
            .sub(controls.target)
            .normalize();

          if (direction.lengthSq() < 0.001) {
            direction.set(0, 0, 1);
          }

          position = target
            .clone()
            .addScaledVector(
              direction,
              distance
            );
        }
      }

      // SMOOTH CAMERA TRANSITION

      transition.current = {
        elapsed: 0,
        duration: 1.4,
        startPosition: camera.position.clone(),
        startTarget: controls.target.clone(),
        endPosition: position,
        endTarget: target,
      };

      pending.current = false;
    }

    const motion = transition.current;

    if (!motion) {
      controls.autoRotate = autoRotate;

      return;
    }

    controls.autoRotate = false;

    motion.elapsed += Math.min(
      delta,
      0.05
    );

    const progress = Math.min(
      motion.elapsed / motion.duration,
      1
    );

    // CINEMATIC EASE-IN AND EASE-OUT

    const eased =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(
            -2 * progress + 2,
            3
          ) / 2;

    camera.position.lerpVectors(
      motion.startPosition,
      motion.endPosition,
      eased
    );

    controls.target.lerpVectors(
      motion.startTarget,
      motion.endTarget,
      eased
    );

    controls.update();

    if (progress >= 1) {
      camera.position.copy(
        motion.endPosition
      );

      controls.target.copy(
        motion.endTarget
      );

      transition.current = null;

      controls.autoRotate = autoRotate;

      controls.update();
    }
  });

  return null;
}

// ANIMATED HOLOGRAPHIC SCANNER

function Scanner() {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y =
        Math.sin(
          clock.elapsedTime * 0.8
        ) * 2.3;
    }
  });

  return (
    <mesh
      ref={ref}
      rotation={[-Math.PI / 2, 0, 0]}
      raycast={() => null}
    >
      <torusGeometry
        args={[0.95, 0.009, 12, 100]}
      />

      <meshBasicMaterial
        color="#00e5ff"
        toneMapped={false}
      />
    </mesh>
  );
}

// LOADING SCREEN

function LoadingModel() {
  return (
    <Html center>
      <div className="origin-model-loader">
        <div className="origin-loader-ring" />

        <span>LOADING ANATOMY</span>

        <small>Initializing 3D experience...</small>
      </div>
    </Html>
  );
}

// MAIN 3D ENVIRONMENT

export default function HumanScene({
  holographic = true,
  system = 'All Systems',
  selected = null,
  onSelect,
  autoRotate = false,
  resetKey = 0,
}) {
  const controlsRef = useRef(null);

  const modelRef = useRef(null);

  return (
    <Canvas
      camera={{
        position: [0, 0, 8.5],
        fov: 42,
        near: 0.01,
        far: 100,
      }}

      dpr={[1, 1.5]}

      gl={{
        antialias: true,
      }}

      fallback={
        <p>3D rendering is unavailable.</p>
      }
    >
      {/* ENVIRONMENT LIGHTING */}

      <ambientLight
        intensity={1.2}
      />

      <directionalLight
        position={[3, 5, 5]}
        intensity={2.5}
        color={
          holographic
            ? '#c9f5ff'
            : '#ffffff'
        }
      />

      <directionalLight
        position={[-4, 2, -3]}
        intensity={1.5}
        color={
          holographic
            ? '#00bcd4'
            : '#ffffff'
        }
      />

      <pointLight
        position={[-3, 1, -2]}
        color={
          holographic
            ? '#00e5ff'
            : '#ffffff'
        }
        intensity={
          holographic ? 15 : 5
        }
      />

      {/* BACKGROUND PARTICLES */}

      <Stars
        radius={35}
        depth={20}
        count={600}
        factor={2}
        fade
        speed={0.5}
      />

      {/* ANATOMICAL MODEL */}

      <Suspense fallback={<LoadingModel />}>
        <HumanModel
          holographic={holographic}
          system={system}
          selected={selected}
          onSelect={onSelect}
          modelRef={modelRef}
        />

        <CameraController
          controlsRef={controlsRef}
          modelRef={modelRef}
          selected={selected}
          system={system}
          resetKey={resetKey}
          autoRotate={autoRotate}
        />
      </Suspense>

      {/* HOLOGRAPHIC SCANNER */}

      {holographic && !selected && (
        <Scanner />
      )}

      {/* SCIENTIFIC LABORATORY GRID */}

      <Grid
        position={[0, -2.55, 0]}
        args={[10, 10]}
        cellSize={0.5}
        cellColor="#123447"
        sectionColor="#00788c"
        fadeDistance={12}
        fadeStrength={2}
      />

      {/* INTERACTIVE CAMERA CONTROLS */}

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        autoRotate={autoRotate}
        autoRotateSpeed={0.8}
        minDistance={0.4}
        maxDistance={13}
      />

      {/* CINEMATIC POST-PROCESSING */}

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={
            holographic ? 0.7 : 0.15
          }
          luminanceThreshold={0.5}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}

// PRELOAD SKELETAL MODEL

useGLTF.preload(
  modelPath('skeleton.glb')
);
