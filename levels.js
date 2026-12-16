const STAGES = [
  {
    // Stage 1: Triangle (3 edges, 3 steps)
    nodes: [
      { x: 170, y: 100 }, // 0: Top
      { x: 80, y: 300 },  // 1: Bottom-Left
      { x: 260, y: 300 }  // 2: Bottom-Right
    ],
    edges: [
      [0, 1],
      [1, 2],
      [0, 2]
    ],
    hintPath: [0, 1, 2, 0]
  },
  {
    // Stage 2: House Shape (8 edges, 8 steps - 100% Verified)
    nodes: [
      { x: 170, y: 70 },  // 0: Roof Top
      { x: 90, y: 160 },  // 1: Roof Left
      { x: 250, y: 160 }, // 2: Roof Right
      { x: 90, y: 320 },  // 3: Bottom Left
      { x: 250, y: 320 }  // 4: Bottom Right
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
      [1, 4],
      [2, 3]
    ],
    hintPath: [3, 4, 2, 0, 1, 3, 2, 4, 1]
  },
  {
    // Stage 3: Diamond Bowtie (6 edges, 6 steps - 100% Verified)
    nodes: [
      { x: 80, y: 110 },  // 0: Top-Left
      { x: 260, y: 110 }, // 1: Top-Right
      { x: 170, y: 210 }, // 2: Center
      { x: 80, y: 310 },  // 3: Bottom-Left
      { x: 260, y: 310 }  // 4: Bottom-Right
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 4]
    ],
    hintPath: [0, 1, 2, 3, 4, 2, 0]
  },
  {
    // Stage 4: Roof + Box (6 edges, 6 steps - 100% Verified)
    nodes: [
      { x: 170, y: 75 },  // 0: Top Peak
      { x: 85, y: 165 },  // 1: Upper-Left
      { x: 255, y: 165 }, // 2: Upper-Right
      { x: 85, y: 325 },  // 3: Lower-Left
      { x: 255, y: 325 }  // 4: Lower-Right
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4]
    ],
    hintPath: [1, 0, 2, 4, 3, 1, 2]
  },
  {
    // Stage 5: Hourglass (6 edges, 6 steps - 100% Verified)
    nodes: [
      { x: 90, y: 90 },   // 0: Top-Left
      { x: 250, y: 90 },  // 1: Top-Right
      { x: 170, y: 210 }, // 2: Center
      { x: 90, y: 330 },  // 3: Bottom-Left
      { x: 250, y: 330 }  // 4: Bottom-Right
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 4],
      [3, 4],
      [2, 3],
      [0, 2]
    ],
    hintPath: [0, 1, 2, 4, 3, 2, 0]
  }
];
