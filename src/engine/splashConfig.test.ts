import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPLASH_TIMELINE,
  buildBottomLeftHand,
  buildTopRightHand,
  getSplashPhase,
  shouldSkipSplashByUrl,
} from './splashConfig';

test('getSplashPhase progresses cleanly across all 4 cinematic phases', () => {
  assert.equal(getSplashPhase(0), 'enter');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.threadsStartMs - 1), 'enter');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.threadsStartMs), 'threads');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.meetStartMs - 1), 'threads');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.meetStartMs), 'meet');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.revealStartMs - 1), 'meet');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.revealStartMs), 'reveal');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.revealEndMs - 1), 'reveal');
  assert.equal(getSplashPhase(SPLASH_TIMELINE.revealEndMs), 'ready');
  assert.equal(getSplashPhase(9000), 'ready');
});

test('getSplashPhase skips immediately to ready when reduced motion is enabled', () => {
  assert.equal(getSplashPhase(0, true), 'ready');
  assert.equal(getSplashPhase(1500, true), 'ready');
});

test('shouldSkipSplashByUrl respects autostart and skipSplash query params', () => {
  assert.equal(shouldSkipSplashByUrl('?autostart=1'), true);
  assert.equal(shouldSkipSplashByUrl('?foo=bar&skipSplash=1'), true);
  assert.equal(shouldSkipSplashByUrl('?autostart=0'), false);
  assert.equal(shouldSkipSplashByUrl(''), false);
});

test('wireframe hand meshes stay bounded inside 1000x700 viewBox and connect near center', () => {
  const topRight = buildTopRightHand();
  const bottomLeft = buildBottomLeftHand();

  assert.ok(topRight.nodes.length >= 40, 'topRight hand should have rich constellation nodes');
  assert.ok(bottomLeft.nodes.length >= 40, 'bottomLeft hand should have rich constellation nodes');
  assert.ok(topRight.edges.length > topRight.nodes.length, 'topRight hand should form triangulated mesh edges');
  assert.ok(bottomLeft.edges.length > bottomLeft.nodes.length, 'bottomLeft hand should form triangulated mesh edges');
  assert.ok(topRight.triangles.length > 0, 'topRight hand should include translucent facet triangles');
  assert.ok(bottomLeft.triangles.length > 0, 'bottomLeft hand should include translucent facet triangles');

  for (const pt of [...topRight.nodes, ...bottomLeft.nodes]) {
    assert.ok(pt.x >= 0 && pt.x <= 1000, `node x out of bounds: ${pt.x}`);
    assert.ok(pt.y >= 0 && pt.y <= 700, `node y out of bounds: ${pt.y}`);
  }

  // Opposing anchor fingertips should meet across the center gap smoothly
  const gap = Math.hypot(
    topRight.anchorTip.x - bottomLeft.anchorTip.x,
    topRight.anchorTip.y - bottomLeft.anchorTip.y
  );
  assert.ok(gap > 15 && gap < 110, `fingertip gap should be close enough for golden thread: ${gap}`);
});
