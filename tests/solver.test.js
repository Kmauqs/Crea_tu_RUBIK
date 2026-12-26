const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const Cube = require('../vendor/cubejs/cube.js');
require('../vendor/cubejs/solve.js');

const elements = new Map();
const canvasContext = {
  beginPath() {},
  clearRect() {},
  closePath() {},
  fill() {},
  fillRect() {},
  fillText() {},
  lineTo() {},
  moveTo() {},
  stroke() {},
  strokeRect() {}
};
for (const property of ['fillStyle', 'font', 'lineWidth', 'strokeStyle']) {
  Object.defineProperty(canvasContext, property, { set() {} });
}

function createElement(id = '') {
  return {
    id,
    style: {},
    dataset: {},
    classList: { add() {}, contains() { return false; }, remove() {} },
    children: [],
    addEventListener() {},
    appendChild(child) { this.children.push(child); },
    contains() { return false; },
    getContext() { return canvasContext; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 660, height: 540 }; },
    setAttribute() {},
    clientWidth: 660,
    clientHeight: 540,
    scrollTop: 0,
    width: 660,
    height: 540
  };
}

const document = {
  createElement: () => createElement(),
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, createElement(id));
    return elements.get(id);
  },
  querySelectorAll: () => []
};
const pageScript = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8')
  .match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const app = {
  Cube,
  document,
  localStorage: { getItem: () => null, setItem() {} },
  window: { addEventListener() {} },
  alert(message) { throw new Error(message); },
  clearTimeout,
  console,
  performance,
  requestAnimationFrame() {},
  setTimeout,
  ...{ Array, JSON, Map, Math, Number, Object, Promise, Set }
};
vm.createContext(app);
vm.runInContext(pageScript, app);

const colors = {
  U: '#ff0000',
  R: '#00ff00',
  F: '#0000ff',
  D: '#ffff00',
  L: '#ff00ff',
  B: '#00ffff'
};

function setSolidCube(size) {
  vm.runInContext(`(() => {
    state.N = ${size};
    state.P = 1;
    state.faces = createEmptyGrid(${size}, 1);
    const colors = ${JSON.stringify(colors)};
    for (const face of FACES) state.faces[face].forEach(tile => { tile[0] = colors[face]; });
    state.moveHistory = [];
  })()`, app);
}

for (const face of ['U', 'R', 'F', 'D', 'L', 'B']) {
  setSolidCube(3);
  vm.runInContext(`rotateLayer('${face}', 1, false)`, app);
  const appFacelets = vm.runInContext('getColorCube(state.faces).asString()', app);
  assert.equal(appFacelets, new Cube().move(face).asString(), `${face} turn should follow standard notation`);
}

Cube.initSolver();
Cube.solverInitialized = true;
for (const size of [2, 3]) {
  setSolidCube(size);
  const solved = vm.runInContext('cloneFaces(state.faces)', app);
  vm.runInContext(`for (const [face, count] of [['R', 1], ['U', 1], ['F', 1], ['R', 3], ['U', 3]]) {
    rotateLayer(face, count, false);
  }`, app);
  const scrambled = vm.runInContext('cloneFaces(state.faces)', app);
  vm.runInContext(`state.faces = ${JSON.stringify(solved)}`, app);
  app.testFaces = scrambled;

  const cube = vm.runInContext('getColorCube(testFaces)', app);
  assert.ok(cube, `${size}×${size} standard-color state should be accepted`);
  const algorithm = cube.solve();
  const moves = algorithm.trim().split(/\s+/).filter(Boolean);
  vm.runInContext(`(() => {
    state.faces = ${JSON.stringify(scrambled)};
    for (const token of ${JSON.stringify(moves)}) {
      const move = parseMove(token);
      rotateLayer(move.face, move.turns < 0 ? 3 : move.turns, false);
    }
  })()`, app);
  assert.equal(vm.runInContext(`facesMatch(state.faces, ${JSON.stringify(solved)})`, app), true,
    `${size}×${size} solution should restore the exact sticker layout`);
}

setSolidCube(3);
vm.runInContext(`state.faces.U[8][0] = '#00ff00';
state.faces.R[0][0] = '#0000ff';
state.faces.F[2][0] = '#ff0000';`, app);
assert.throws(() => vm.runInContext('getColorCube(state.faces)', app), /físicamente imposible/,
  'a single twisted corner should be rejected');

vm.runInContext(`(() => {
  state.N = 4;
  state.P = 1;
  state.faces = createEmptyGrid(4, 1);
  state.moveHistory = [];
  for (const face of FACES) state.faces[face].forEach((tile, index) => { tile[0] = face + index; });
})()`, app);
const originalLargeCube = vm.runInContext('cloneFaces(state.faces)', app);
vm.runInContext(`for (const face of ['R', 'U', 'F', 'L', 'D']) rotateLayer(face, 1, true);
for (const token of state.moveHistory.slice().reverse().map(inverseMove)) {
  rotateLayer(token.face, token.turns < 0 ? 3 : token.turns, false);
}`, app);
assert.equal(vm.runInContext(`facesMatch(state.faces, ${JSON.stringify(originalLargeCube)})`, app), true,
  'history inversion should restore arbitrary larger image cubes');

setSolidCube(2);
const assemblySource = vm.runInContext('cloneFaces(state.faces)', app);
vm.runInContext('initializeAssembly()', app);
assert.equal(vm.runInContext('getAssemblyFaces().F[0][0]', app), '#94a3b8',
  'unassigned assembly cells should remain gray');
vm.runInContext('placeTileAt(0, "U_0")', app);
assert.equal(vm.runInContext('getAssemblyFaces().F[0][0]', app), colors.U,
  'placing a source segment should update the selected face');
vm.runInContext('copyCreationStateToAssembly()', app);
assert.equal(vm.runInContext('allTilesPool.length === 24 && allTilesPool.every(tile => tile.used)', app), true,
  'copying the creation state should place every segment');
assert.equal(vm.runInContext(`facesMatch(getAssemblyFaces(), ${JSON.stringify(assemblySource)})`, app), true,
  'copying the creation state should preserve every face');

async function testAutomaticPlayback() {
  vm.runInContext(`(() => {
    state.N = 4;
    state.P = 1;
    state.faces = createEmptyGrid(4, 1);
    const colors = ${JSON.stringify(colors)};
    for (const face of FACES) state.faces[face].forEach(tile => { tile[0] = colors[face]; });
    state.moveHistory = [];
    globalThis.expectedPlaybackFaces = cloneFaces(state.faces);
    for (const face of ['R', 'U', 'F']) rotateLayer(face, 1, true);
  })()`, app);
  const solved = vm.runInContext('expectedPlaybackFaces', app);
  app.requestAnimationFrame = callback => callback(performance.now() + 2000);
  document.getElementById('btnStartSolve').onclick();
  await new Promise(resolve => setTimeout(resolve, 150));
  assert.equal(vm.runInContext(`facesMatch(state.faces, ${JSON.stringify(solved)})`, app), true,
    'automatic playback should apply the inverse history to the 3D cube');

  setSolidCube(3);
  const manualCubeSolution = vm.runInContext('cloneFaces(state.faces)', app);
  vm.runInContext(`for (const [face, count] of [['R', 1], ['U', 1], ['F', 1], ['R', 3], ['U', 3]]) {
    rotateLayer(face, count, false);
  }`, app);
  vm.runInContext(`state.moveHistory = []`, app);
  document.getElementById('btnStartSolve').onclick();
  await new Promise(resolve => setTimeout(resolve, 400));
  assert.equal(vm.runInContext(`facesMatch(state.faces, ${JSON.stringify(manualCubeSolution)})`, app), true,
    'manual standard-color cube solving should compute and play the Kociemba algorithm');
}

testAutomaticPlayback().then(() => {
  console.log('Solver tests passed: face notation, 2×2/3×3 color solving, assembly placement, invalid-state rejection, large-cube history inversion, and animated playback.');
}).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
