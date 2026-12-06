
import fs from 'node:fs';
import path from 'node:path';

const models = [
  ['Skeletal', 'skeleton.glb'],
  ['Muscular', 'muscles.glb'],
  ['Nervous', 'nervous.glb'],
  ['Circulatory', 'circulatory.glb'],
  ['Respiratory', 'respiratory.glb'],
  ['Digestive', 'digestive.glb'],
  ['Urinary', 'urinary.glb'],
  ['Endocrine', 'endocrine.glb'],
];

const report = {};

for (const [system, file] of models) {
  try {
    const filePath = path.join(
      process.cwd(),
      'public',
      'models',
      file
    );

    const buffer = fs.readFileSync(filePath);

    if (buffer.readUInt32LE(0) !== 0x46546c67) {
      throw new Error('Invalid GLB file');
    }

    const jsonLength = buffer.readUInt32LE(12);

    if (buffer.readUInt32LE(16) !== 0x4e4f534a) {
      throw new Error('JSON chunk not found');
    }

    const json = JSON.parse(
      buffer
        .subarray(20, 20 + jsonLength)
        .toString('utf8')
        .trim()
    );

    const nodes = (json.nodes || [])
      .filter((node) => node.mesh !== undefined)
      .map((node) => ({
        nodeName: node.name || 'Unnamed',
        meshName:
          json.meshes?.[node.mesh]?.name || 'Unnamed',
      }));

    report[system] = {
      totalMeshes: nodes.length,
      structures: nodes,
    };

    console.log(
      `SUCCESS: ${system} - ${nodes.length} mesh nodes`
    );

  } catch (error) {
    report[system] = {
      error: error.message,
    };

    console.error(
      `ERROR: ${system} - ${error.message}`
    );
  }
}

fs.writeFileSync(
  'anatomy-mesh-report.json',
  JSON.stringify(report, null, 2)
);

console.log('\n=================================');
console.log('ANATOMICAL INSPECTION COMPLETED');
console.log('Report: anatomy-mesh-report.json');
console.log('=================================');
