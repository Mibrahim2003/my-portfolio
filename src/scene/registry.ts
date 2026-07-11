import type { ComponentType } from 'react';
import type { Phase } from '../systems/timeOfDay';

export type SecretId =
  | 'telescope'
  | 'chess'
  | 'movieShelf'
  | 'tv'
  | 'dumbbell'
  | 'kite'
  | 'chai'
  | 'arcade'
  | 'cctv'
  | 'notebook'
  | 'radio'
  | 'starMap';

export interface SecretProps {
  onUnlock: () => void;
  onClose: () => void;
}

export interface SecretDef {
  id: SecretId;
  achievement: { name: string; badge: string };
  /** Lazy import — every secret is its own chunk. */
  loader: () => Promise<{ default: ComponentType<SecretProps> }>;
  /** Some secrets gate others, e.g. movieShelf unlockedBy 'chess'. */
  unlockedBy?: SecretId;
}

export interface SceneObject {
  id: SecretId | 'projectLink' | 'avatar' | 'sunMoon';
  sprite: string;
  /** Logical px within the 480×270 scene. */
  pos: { x: number; y: number };
  /** Visible only in these phases; undefined = always visible. */
  phases?: Phase[];
  /** Min 24×24 logical px for touch targets (technical-design.md §3). */
  hitArea: { w: number; h: number };
  ariaLabel: string;
  /** Flat color shown until the sprite PNG exists (art pass, Phase 2). */
  placeholder?: string;
  /** If present, clicking the object launches the secret. */
  secret?: SecretDef;
}

/**
 * THE object registry (technical-design.md §4). Every interactive object is
 * data, never bespoke wiring in Scene.tsx. Secret components are Phase 5
 * stubs until each real interaction ships.
 *
 * Scene geometry reference: back wall y 192–210, roof floor y 210–270.
 */
export const SCENE_OBJECTS: SceneObject[] = [
  {
    id: 'dumbbell',
    sprite: 'sprites/objects/dumbbell.png',
    pos: { x: 20, y: 238 },
    hitArea: { w: 24, h: 24 },
    ariaLabel: 'Dumbbell in the corner — training stats',
    placeholder: '#5c6470',
    secret: {
      id: 'dumbbell',
      achievement: { name: 'Progressive Overload', badge: '🏋️' },
      loader: () => import('../secrets/dumbbell'),
    },
  },
  {
    id: 'tv',
    sprite: 'sprites/objects/tv.png',
    pos: { x: 58, y: 216 },
    hitArea: { w: 28, h: 26 },
    ariaLabel: 'Old TV set — flip through favorite shows',
    placeholder: '#4a4a58',
    secret: {
      id: 'tv',
      achievement: { name: 'Channel Surfer', badge: '📺' },
      loader: () => import('../secrets/tv'),
    },
  },
  {
    id: 'arcade',
    sprite: 'sprites/objects/arcade.png',
    pos: { x: 108, y: 202 },
    hitArea: { w: 28, h: 40 },
    ariaLabel: 'Arcade cabinet — ORBITRACE teaser',
    placeholder: '#7a3b4f',
    secret: {
      id: 'arcade',
      achievement: { name: 'Pole Position', badge: '🏎️' },
      loader: () => import('../secrets/arcade'),
    },
  },
  {
    id: 'radio',
    sprite: 'sprites/objects/radio.png',
    pos: { x: 176, y: 234 },
    hitArea: { w: 26, h: 24 },
    ariaLabel: 'Radio and cassette player — what plays while building',
    placeholder: '#8a6a4a',
    secret: {
      id: 'radio',
      achievement: { name: 'Side B', badge: '📻' },
      loader: () => import('../secrets/radio'),
    },
  },
  {
    id: 'chess',
    sprite: 'sprites/objects/chessboard.png',
    pos: { x: 216, y: 218 },
    hitArea: { w: 32, h: 26 },
    ariaLabel: 'Chessboard on the table — daily puzzle',
    placeholder: '#9c8a6a',
    secret: {
      id: 'chess',
      achievement: { name: "Grandmaster's Apprentice", badge: '♟️' },
      loader: () => import('../secrets/chess'),
    },
  },
  {
    id: 'movieShelf',
    sprite: 'sprites/objects/movie-shelf.png',
    pos: { x: 258, y: 212 },
    hitArea: { w: 24, h: 30 },
    ariaLabel: 'Hidden shelf — favorite films',
    placeholder: '#6a5a8a',
    secret: {
      id: 'movieShelf',
      achievement: { name: 'Projectionist', badge: '🎬' },
      loader: () => import('../secrets/movieShelf'),
      unlockedBy: 'chess',
    },
  },
  {
    id: 'notebook',
    sprite: 'sprites/objects/notebook.png',
    pos: { x: 296, y: 230 },
    hitArea: { w: 26, h: 24 },
    ariaLabel: 'Notebook on the desk — Outlier',
    placeholder: '#4a7a5c',
    secret: {
      id: 'notebook',
      achievement: { name: "Dean's List", badge: '📓' },
      loader: () => import('../secrets/notebook'),
    },
  },
  {
    id: 'chai',
    sprite: 'sprites/objects/chai.png',
    pos: { x: 334, y: 182 },
    hitArea: { w: 24, h: 26 },
    ariaLabel: 'Chai cup on the wall — a rotating thought',
    placeholder: '#b5763b',
    secret: {
      id: 'chai',
      achievement: { name: 'Chai Break', badge: '🍵' },
      loader: () => import('../secrets/chai'),
    },
  },
  {
    id: 'telescope',
    sprite: 'sprites/objects/telescope.png',
    pos: { x: 424, y: 200 },
    hitArea: { w: 28, h: 40 },
    ariaLabel: "Telescope — look at tonight's sky",
    placeholder: '#3b6a8a',
    secret: {
      id: 'telescope',
      achievement: { name: 'Stargazer', badge: '🔭' },
      loader: () => import('../secrets/telescope'),
    },
  },
  {
    id: 'kite',
    sprite: 'sprites/objects/kite.png',
    pos: { x: 148, y: 56 },
    phases: ['dawn', 'day'],
    hitArea: { w: 28, h: 26 },
    ariaLabel: 'Kite in the sky — grab the string',
    placeholder: '#c94f4f',
    secret: {
      id: 'kite',
      achievement: { name: 'Kite Runner', badge: '🪁' },
      loader: () => import('../secrets/kite'),
    },
  },
  {
    id: 'cctv',
    sprite: 'sprites/objects/cctv.png',
    pos: { x: 446, y: 126 },
    hitArea: { w: 26, h: 28 },
    ariaLabel: 'CCTV camera on a far building — SafeWatch',
    placeholder: '#5a6a7a',
    secret: {
      id: 'cctv',
      achievement: { name: 'Neighborhood Watch', badge: '🎥' },
      loader: () => import('../secrets/cctv'),
    },
  },
  {
    id: 'starMap',
    sprite: 'sprites/objects/moon.png',
    pos: { x: 376, y: 32 },
    phases: ['night'],
    hitArea: { w: 28, h: 28 },
    ariaLabel: 'The moon — look closer',
    // No placeholder: the Sky layer already draws the moon; this is the hit area.
    secret: {
      id: 'starMap',
      achievement: { name: 'Star Charter', badge: '🌙' },
      loader: () => import('../secrets/starMap'),
    },
  },
];

/** All secrets, in scene order. Counter total derives from this. */
export const SECRETS: SecretDef[] = SCENE_OBJECTS.flatMap((o) =>
  o.secret ? [o.secret] : [],
);

/** Shown as the site heartbeat; set to an ISO date when the first secret ships. */
export const LAST_SECRET_ADDED: string | null = null;
