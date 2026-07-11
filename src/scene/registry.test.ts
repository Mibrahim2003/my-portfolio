import { describe, expect, it } from 'vitest';
import { SCENE_OBJECTS, SECRETS } from './registry';
import { LOGICAL_H, LOGICAL_W } from './scale';

describe('object registry invariants', () => {
  it('has all 12 secrets', () => {
    expect(SECRETS).toHaveLength(12);
  });

  it('ids are unique', () => {
    const ids = SCENE_OBJECTS.map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every hit area is at least 24×24 logical px', () => {
    for (const o of SCENE_OBJECTS) {
      expect(o.hitArea.w, `${o.id} width`).toBeGreaterThanOrEqual(24);
      expect(o.hitArea.h, `${o.id} height`).toBeGreaterThanOrEqual(24);
    }
  });

  it('every object fits inside the 480×270 scene', () => {
    for (const o of SCENE_OBJECTS) {
      expect(o.pos.x, `${o.id} left`).toBeGreaterThanOrEqual(0);
      expect(o.pos.y, `${o.id} top`).toBeGreaterThanOrEqual(0);
      expect(o.pos.x + o.hitArea.w, `${o.id} right`).toBeLessThanOrEqual(LOGICAL_W);
      expect(o.pos.y + o.hitArea.h, `${o.id} bottom`).toBeLessThanOrEqual(LOGICAL_H);
    }
  });

  it('unlockedBy always references an existing secret', () => {
    const ids = new Set(SECRETS.map((s) => s.id));
    for (const s of SECRETS) {
      if (s.unlockedBy) expect(ids.has(s.unlockedBy), s.id).toBe(true);
    }
  });

  it('hit areas of same-phase objects do not overlap', () => {
    const visible = SCENE_OBJECTS;
    for (let i = 0; i < visible.length; i++) {
      for (let j = i + 1; j < visible.length; j++) {
        const a = visible[i];
        const b = visible[j];
        const phasesDisjoint =
          a.phases && b.phases && !a.phases.some((p) => b.phases!.includes(p));
        if (phasesDisjoint) continue;
        const overlap =
          a.pos.x < b.pos.x + b.hitArea.w &&
          b.pos.x < a.pos.x + a.hitArea.w &&
          a.pos.y < b.pos.y + b.hitArea.h &&
          b.pos.y < a.pos.y + a.hitArea.h;
        expect(overlap, `${a.id} overlaps ${b.id}`).toBe(false);
      }
    }
  });
});
