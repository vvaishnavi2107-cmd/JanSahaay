export type SplashPhase = 'enter' | 'threads' | 'meet' | 'reveal' | 'ready';

export const SPLASH_TIMELINE = {
  /** Phase 1: Hands glide in from opposite diagonal edges (0ms – 1400ms) */
  handsEnterEndMs: 1400,
  /** Phase 2: Golden energy threads draw between fingertips (1000ms – 2200ms) */
  threadsStartMs: 1000,
  threadsEndMs: 2200,
  /** Phase 3: Hands glide closer and meet with golden pulse flare (2200ms – 3000ms) */
  meetStartMs: 2200,
  meetEndMs: 3000,
  /** Phase 4: Hands recede to 0.16 watermark & entry card rises (2800ms – 3600ms) */
  revealStartMs: 2800,
  revealEndMs: 3600,
  /** Brief CoinLoader transition when clicking Enter (ms) */
  enterTransitionMs: 650,
  /** Brief CoinLoader transition when scanning a message (ms) */
  scanTransitionMs: 520,
} as const;

export function getSplashPhase(elapsedMs: number, reducedMotion = false): SplashPhase {
  if (reducedMotion) return 'ready';
  const t = Math.max(0, elapsedMs);
  if (t >= SPLASH_TIMELINE.revealEndMs) return 'ready';
  if (t >= SPLASH_TIMELINE.revealStartMs) return 'reveal';
  if (t >= SPLASH_TIMELINE.meetStartMs) return 'meet';
  if (t >= SPLASH_TIMELINE.threadsStartMs) return 'threads';
  return 'enter';
}

export function shouldSkipSplashByUrl(search: string): boolean {
  try {
    const params = new URLSearchParams(search);
    return params.get('autostart') === '1' || params.get('skipSplash') === '1';
  } catch {
    return false;
  }
}

export interface Point2D {
  x: number;
  y: number;
}

export interface WireEdge {
  a: Point2D;
  b: Point2D;
  weight: 'bone' | 'mesh' | 'halo';
}

export interface WireTriangle {
  points: [Point2D, Point2D, Point2D];
  shade: number;
}

export interface HandWireframeGeometry {
  nodes: Point2D[];
  edges: WireEdge[];
  triangles: WireTriangle[];
  fingertips: Point2D[];
  /** Focal node where the primary golden energy thread connects */
  anchorTip: Point2D;
  /** Secondary nodes for trailing golden filaments */
  secondaryTips: Point2D[];
}

function buildTubularSegment(
  edgeA: Point2D[],
  edgeB: Point2D[],
  addEdge: (a: Point2D, b: Point2D, w: WireEdge['weight']) => void,
  addTri: (a: Point2D, b: Point2D, c: Point2D, shade: number) => void,
  weight: WireEdge['weight'] = 'bone',
  meshWeight: WireEdge['weight'] = 'mesh'
) {
  const len = Math.min(edgeA.length, edgeB.length);
  for (let i = 0; i < len - 1; i++) {
    const a0 = edgeA[i];
    const a1 = edgeA[i + 1];
    const b0 = edgeB[i];
    const b1 = edgeB[i + 1];
    // Outer contour ridges
    addEdge(a0, a1, weight);
    addEdge(b0, b1, weight);
    // Phalange / knuckle cross-rings
    addEdge(a0, b0, meshWeight);
    // Internal geodesic diagonal creating authentic 3D wireframe lattice
    if (i % 2 === 0) {
      addEdge(a0, b1, 'mesh');
      addTri(a0, a1, b1, 0.022 + (i % 3) * 0.01);
      addTri(a0, b1, b0, 0.014 + ((i + 1) % 3) * 0.008);
    } else {
      addEdge(b0, a1, 'mesh');
      addTri(a0, a1, b0, 0.018 + (i % 3) * 0.01);
      addTri(b0, a1, b1, 0.026 + ((i + 1) % 3) * 0.008);
    }
  }
  // Tip cap
  if (len > 0) {
    addEdge(edgeA[len - 1], edgeB[len - 1], weight);
  }
}

function makeWireBuilder() {
  const nodes: Point2D[] = [];
  const edges: WireEdge[] = [];
  const triangles: WireTriangle[] = [];
  const nodeKeys = new Set<string>();
  const edgeKeys = new Set<string>();

  const pk = (p: Point2D) => `${Math.round(p.x)}_${Math.round(p.y)}`;
  const addNode = (p: Point2D) => {
    const k = pk(p);
    if (!nodeKeys.has(k)) {
      nodeKeys.add(k);
      nodes.push(p);
    }
  };
  const addEdge = (a: Point2D, b: Point2D, weight: WireEdge['weight']) => {
    addNode(a);
    addNode(b);
    const ka = pk(a);
    const kb = pk(b);
    if (ka === kb) return;
    const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
    if (!edgeKeys.has(key)) {
      edgeKeys.add(key);
      edges.push({ a, b, weight });
    }
  };
  const addTri = (a: Point2D, b: Point2D, c: Point2D, shade: number) => {
    triangles.push({ points: [a, b, c], shade });
  };

  return { nodes, edges, triangles, addNode, addEdge, addTri };
}

function offsetFingerTube(
  centerline: Point2D[],
  halfWidths: number[]
): { left: Point2D[]; right: Point2D[] } {
  const left: Point2D[] = [];
  const right: Point2D[] = [];
  for (let i = 0; i < centerline.length; i++) {
    const prev = centerline[Math.max(0, i - 1)];
    const next = centerline[Math.min(centerline.length - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const w = halfWidths[i] ?? 8;
    left.push({ x: centerline[i].x + nx * w, y: centerline[i].y + ny * w });
    right.push({ x: centerline[i].x - nx * w, y: centerline[i].y - ny * w });
  }
  return { left, right };
}

function buildHaloCluster(
  anchors: Point2D[],
  haloNodes: Point2D[],
  addEdge: (a: Point2D, b: Point2D, w: WireEdge['weight']) => void
) {
  for (let i = 0; i < haloNodes.length; i++) {
    const h = haloNodes[i];
    // Link to nearest 2 halo neighbors
    const sortedHalo = haloNodes
      .filter((_, j) => j !== i)
      .map((pt) => ({ pt, d: Math.hypot(pt.x - h.x, pt.y - h.y) }))
      .filter((x) => x.d < 145)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const n of sortedHalo) {
      addEdge(h, n.pt, 'halo');
    }
    // Link delicately to nearest wrist/forearm anchor (never across finger gaps!)
    const nearest = anchors
      .map((pt) => ({ pt, d: Math.hypot(pt.x - h.x, pt.y - h.y) }))
      .sort((a, b) => a.d - b.d)[0];
    if (nearest && nearest.d < 170) {
      addEdge(h, nearest.pt, 'halo');
    }
  }
}

/**
 * Top-right sculpted wireframe hand reaching downward-left (helping hand).
 * Inspired directly by the geometric constellation hand reference artwork,
 * keeping distinct clear negative space between all 5 digits.
 */
export function buildTopRightHand(): HandWireframeGeometry {
  const b = makeWireBuilder();

  // Forearm & wrist tubular wireframe entering diagonally from top-right
  const wristUpper: Point2D[] = [
    { x: 960, y: 12 },
    { x: 896, y: 74 },
    { x: 836, y: 126 },
    { x: 778, y: 164 },
    { x: 722, y: 196 },
    { x: 672, y: 230 }, // index MCP knuckle
  ];
  const wristMidA: Point2D[] = [
    { x: 982, y: 42 },
    { x: 916, y: 106 },
    { x: 856, y: 158 },
    { x: 798, y: 198 },
    { x: 742, y: 230 },
    { x: 690, y: 262 }, // middle MCP knuckle
  ];
  const wristMidB: Point2D[] = [
    { x: 992, y: 78 },
    { x: 932, y: 140 },
    { x: 874, y: 192 },
    { x: 816, y: 230 },
    { x: 760, y: 260 },
    { x: 710, y: 288 }, // ring MCP knuckle
  ];
  const wristLower: Point2D[] = [
    { x: 992, y: 118 },
    { x: 944, y: 176 },
    { x: 892, y: 224 },
    { x: 834, y: 258 },
    { x: 782, y: 284 },
    { x: 734, y: 310 }, // pinky MCP knuckle
  ];

  buildTubularSegment(wristUpper, wristMidA, b.addEdge, b.addTri, 'bone', 'mesh');
  buildTubularSegment(wristMidA, wristMidB, b.addEdge, b.addTri, 'bone', 'mesh');
  buildTubularSegment(wristMidB, wristLower, b.addEdge, b.addTri, 'bone', 'mesh');

  // Distinct separated digits with graceful anatomical curve & taper
  const indexCL: Point2D[] = [
    { x: 672, y: 230 },
    { x: 626, y: 262 },
    { x: 584, y: 294 },
    { x: 546, y: 320 },
    { x: 516, y: 340 },
  ];
  const middleCL: Point2D[] = [
    { x: 690, y: 262 },
    { x: 642, y: 296 },
    { x: 598, y: 328 },
    { x: 560, y: 356 },
    { x: 534, y: 374 },
  ];
  const ringCL: Point2D[] = [
    { x: 710, y: 288 },
    { x: 668, y: 318 },
    { x: 632, y: 344 },
    { x: 604, y: 362 },
    { x: 586, y: 374 },
  ];
  const pinkyCL: Point2D[] = [
    { x: 734, y: 310 },
    { x: 702, y: 334 },
    { x: 676, y: 352 },
    { x: 656, y: 362 },
  ];
  // Opposable thumb separating downward beneath the palm (iconic Michelangelo/helping gesture)
  const thumbCL: Point2D[] = [
    { x: 806, y: 248 },
    { x: 766, y: 294 },
    { x: 736, y: 332 },
    { x: 714, y: 358 },
    { x: 696, y: 376 },
  ];

  const fingerDefs = [
    { cl: indexCL, w: [12, 10, 8.5, 7, 4.5] },
    { cl: middleCL, w: [12.5, 10.5, 8.5, 7, 4.5] },
    { cl: ringCL, w: [11, 9.5, 8, 6.5, 4] },
    { cl: pinkyCL, w: [9.5, 8, 6.5, 4] },
    { cl: thumbCL, w: [16, 13, 10.5, 8.5, 5.5] },
  ];

  for (const { cl, w } of fingerDefs) {
    const tube = offsetFingerTube(cl, w);
    buildTubularSegment(tube.left, tube.right, b.addEdge, b.addTri, 'bone', 'mesh');
    // Subtle central tendon highlight
    for (let i = 0; i < cl.length - 1; i++) {
      b.addEdge(cl[i], cl[i + 1], 'mesh');
    }
  }

  // Delicate floating constellation halo strictly around upper wrist & forearm
  const haloNodes: Point2D[] = [
    { x: 768, y: 54 },
    { x: 842, y: 28 },
    { x: 714, y: 112 },
    { x: 662, y: 162 },
    { x: 966, y: 186 },
    { x: 912, y: 266 },
    { x: 856, y: 320 },
    { x: 792, y: 368 },
    { x: 616, y: 196 },
    { x: 944, y: 318 },
  ];
  const wristAnchors = [...wristUpper, ...wristLower, ...thumbCL.slice(0, 2)];
  buildHaloCluster(wristAnchors, haloNodes, b.addEdge);

  const fingertips: Point2D[] = [
    indexCL[indexCL.length - 1],
    middleCL[middleCL.length - 1],
    ringCL[ringCL.length - 1],
    pinkyCL[pinkyCL.length - 1],
    thumbCL[thumbCL.length - 1],
  ];

  return {
    nodes: b.nodes,
    edges: b.edges,
    triangles: b.triangles,
    fingertips,
    anchorTip: { x: 516, y: 340 },
    secondaryTips: [
      { x: 534, y: 374 },
      { x: 586, y: 374 },
      { x: 696, y: 376 },
    ],
  };
}

/**
 * Bottom-left sculpted wireframe hand reaching upward-right (open receiving palm).
 * Keeps clear space between thumb and extended fingers so the silhouette reads instantly.
 */
export function buildBottomLeftHand(): HandWireframeGeometry {
  const b = makeWireBuilder();

  const wristUpper: Point2D[] = [
    { x: 16, y: 576 },
    { x: 84, y: 520 },
    { x: 148, y: 472 },
    { x: 208, y: 434 },
    { x: 264, y: 410 }, // base of thumb
  ];
  const wristMidA: Point2D[] = [
    { x: 28, y: 614 },
    { x: 98, y: 556 },
    { x: 166, y: 508 },
    { x: 230, y: 472 },
    { x: 294, y: 446 },
    { x: 348, y: 428 }, // index MCP
  ];
  const wristMidB: Point2D[] = [
    { x: 46, y: 652 },
    { x: 118, y: 594 },
    { x: 188, y: 546 },
    { x: 256, y: 510 },
    { x: 320, y: 484 },
    { x: 372, y: 464 }, // middle MCP
  ];
  const wristLower: Point2D[] = [
    { x: 74, y: 684 },
    { x: 146, y: 626 },
    { x: 214, y: 580 },
    { x: 282, y: 544 },
    { x: 342, y: 518 },
    { x: 388, y: 496 }, // ring/pinky base
  ];

  buildTubularSegment(wristUpper, wristMidA, b.addEdge, b.addTri, 'bone', 'mesh');
  buildTubularSegment(wristMidA, wristMidB, b.addEdge, b.addTri, 'bone', 'mesh');
  buildTubularSegment(wristMidB, wristLower, b.addEdge, b.addTri, 'bone', 'mesh');

  // Distinct lifted thumb reaching upward toward top hand's index fingertip
  const thumbCL: Point2D[] = [
    { x: 264, y: 410 },
    { x: 298, y: 370 },
    { x: 332, y: 340 },
    { x: 368, y: 322 },
    { x: 400, y: 312 },
  ];
  // Distinct extended open palm fingers
  const indexCL: Point2D[] = [
    { x: 348, y: 428 },
    { x: 396, y: 414 },
    { x: 438, y: 400 },
    { x: 472, y: 386 },
    { x: 494, y: 372 },
  ];
  const middleCL: Point2D[] = [
    { x: 372, y: 464 },
    { x: 418, y: 452 },
    { x: 458, y: 438 },
    { x: 488, y: 424 },
    { x: 508, y: 412 },
  ];
  const ringCL: Point2D[] = [
    { x: 388, y: 496 },
    { x: 428, y: 484 },
    { x: 462, y: 472 },
    { x: 486, y: 460 },
  ];
  const pinkyCL: Point2D[] = [
    { x: 378, y: 518 },
    { x: 414, y: 508 },
    { x: 444, y: 498 },
    { x: 462, y: 488 },
  ];

  const fingerDefs = [
    { cl: thumbCL, w: [16, 13, 10.5, 8.5, 5.5] },
    { cl: indexCL, w: [12, 10.5, 8.5, 7, 4.5] },
    { cl: middleCL, w: [12.5, 10.5, 8.5, 7, 4.5] },
    { cl: ringCL, w: [10.5, 9, 7, 4] },
    { cl: pinkyCL, w: [8.5, 7.5, 6, 4] },
  ];

  for (const { cl, w } of fingerDefs) {
    const tube = offsetFingerTube(cl, w);
    buildTubularSegment(tube.left, tube.right, b.addEdge, b.addTri, 'bone', 'mesh');
    for (let i = 0; i < cl.length - 1; i++) {
      b.addEdge(cl[i], cl[i + 1], 'mesh');
    }
  }

  // Subtle floating constellation halo strictly around lower-left wrist & forearm
  const haloNodes: Point2D[] = [
    { x: 44, y: 474 },
    { x: 102, y: 404 },
    { x: 168, y: 362 },
    { x: 236, y: 318 },
    { x: 210, y: 668 },
    { x: 292, y: 632 },
    { x: 368, y: 590 },
    { x: 426, y: 554 },
    { x: 150, y: 418 },
    { x: 280, y: 682 },
  ];
  const wristAnchors = [...wristUpper, ...wristLower];
  buildHaloCluster(wristAnchors, haloNodes, b.addEdge);

  const fingertips: Point2D[] = [
    thumbCL[thumbCL.length - 1],
    indexCL[indexCL.length - 1],
    middleCL[middleCL.length - 1],
    ringCL[ringCL.length - 1],
    pinkyCL[pinkyCL.length - 1],
  ];

  return {
    nodes: b.nodes,
    edges: b.edges,
    triangles: b.triangles,
    fingertips,
    anchorTip: { x: 494, y: 372 },
    secondaryTips: [
      { x: 400, y: 312 },
      { x: 508, y: 412 },
      { x: 486, y: 460 },
    ],
  };
}
