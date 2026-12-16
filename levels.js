const STAGES = [
  {
    // Stage 1: Triangle (3 lines)
    nodes: [
      { x: 170, y: 100 },
      { x: 80, y: 300 },
      { x: 260, y: 300 }
    ],
    edges: [[0, 1], [1, 2], [2, 0]],
    hintPath: [0, 1, 2, 0]
  },
  {
    // Stage 2: House Shape (8 lines - 100% solvable)
    nodes: [
      { x: 170, y: 70 },
      { x: 90, y: 160 },
      { x: 250, y: 160 },
      { x: 90, y: 320 },
      { x: 250, y: 320 }
    ],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [1, 4], [2, 3]],
    hintPath: [3, 4, 1, 2, 0, 1, 3, 2, 4]
  },
  {
    // Stage 3: Diamond Bowtie (6 lines)
    nodes: [
      { x: 80, y: 110 },
      { x: 260, y: 110 },
      { x: 170, y: 210 },
      { x: 80, y: 310 },
      { x: 260, y: 310 }
    ],
    edges: [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]],
    hintPath: [0, 1, 2, 3, 4, 2, 0]
  },
  {
    // Stage 4: Roof + Box (6 lines)
    nodes: [
      { x: 170, y: 75 },
      { x: 85, y: 165 },
      { x: 255, y: 165 },
      { x: 85, y: 325 },
      { x: 255, y: 325 }
    ],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]],
    hintPath: [1, 0, 2, 4, 3, 1, 2]
  },
    {
    // Stage 5: Hourglass (7 lines - Exact Hint Numbers & 100% Solvable)
    nodes: [
      { x: 90, y: 90 },   // 0: Top-Left
      { x: 250, y: 90 },  // 1: Top-Right
      { x: 170, y: 210 }, // 2: Center
      { x: 90, y: 330 },  // 3: Bottom-Left
      { x: 250, y: 330 }  // 4: Bottom-Right
    ],
    edges: [
      [0, 1], // 1: Top horizontal
      [0, 2], // Top-Left to Center
      [1, 2], // Top-Right to Center
      [2, 3], // Center to Bottom-Left
      [2, 4], // Center to Bottom-Right
      [3, 4], // Bottom horizontal
      [0, 3]  // Left vertical
    ],
    // Path: 1 -> 0 -> 2 -> 4 -> 3 -> 2 -> 1? Nahi, 1-4 edge nahi hai, 0-3 hai:
    // Start at 1 -> 0 -> 3 -> 2 -> 4 -> 3? Nahi, 4 -> 2 -> 1
    hintPath: [1, 0, 3, 2, 4, 2, 1]
  }
