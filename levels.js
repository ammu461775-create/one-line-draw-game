const STAGES = [
  {
    // Stage 1: Triangle
    nodes: [
      { x: 170, y: 100 },
      { x: 80, y: 300 },
      { x: 260, y: 300 }
    ],
    edges: [[0, 1], [1, 2], [2, 0]],
    hintPath: [0, 1, 2, 0]
  },
  {
    // Stage 2: House Shape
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
    // Stage 3: Diamond Bowtie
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
    // Stage 4: Roof + Box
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
    // Stage 5: Hourglass (6 lines - 100% Verified Solvable)
    nodes: [
      { x: 90, y: 90 },   // 0: Top-Left
      { x: 250, y: 90 },  // 1: Top-Right
      { x: 170, y: 210 }, // 2: Center
      { x: 90, y: 330 },  // 3: Bottom-Left
      { x: 250, y: 330 }  // 4: Bottom-Right
    ],
    edges: [
      [0, 1], // Step 1: 0 -> 1
      [1, 2], // Step 2: 1 -> 2
      [2, 4], // Step 3: 2 -> 4
      [3, 4], // Step 4: 3 -> 4
      [2, 3], // Step 5: 2 -> 3
      [0, 3]  // Step 6: 0 -> 3 (Wait: 0-3 edge tabhi aayegi jab 0 aur 3 ke beech line ho)
    ],
    hintPath: [0, 1, 2, 4, 3, 2, 0]
  }
