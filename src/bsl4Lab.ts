import type {
  InteriorDoorData,
  LabContainmentPodData,
  LabDeviceData,
  SkybridgeData,
  Vec2,
  WayfindingSignData
} from './types';

export const LAB_HALF_X = 48;
export const LAB_HALF_Z = 38;
export const LAB_CEILING_Y = 3.85;
export const LAB_SHAFT_CEILING_Y = 16.5;
export const LAB_REACTOR_CEILING_Y = LAB_SHAFT_CEILING_Y;

export const LAB_FLOOR_YS = {
  B4: 0,
  B3: 4.5,
  B2: 7.2,
  B1: 10.2,
  G0: 13.5
} as const;

export type LabFloorId = keyof typeof LAB_FLOOR_YS;

export const LAB_APC_START_X = 27;
export const LAB_APC_START_Z = -21;
export const LAB_APC_Y = LAB_FLOOR_YS.G0;
export const LAB_TUNNEL_GATE_X = 39;
export const LAB_EXIT_X = 47;
export const LAB_APC_WARMUP_SECONDS = 35;
export const LAB_APC_FAST_WARMUP_SECONDS = 20;
export const LAB_TIMED_GATE_SECONDS = 18;

// Legacy coordinate constants retained cleanly for compatibility with shared helpers
export const LAB_TUNNEL_GATE_Z = LAB_APC_START_Z;
export const LAB_EXIT_Z = LAB_EXIT_X;
export const LAB_AIRLOCK_ZS = [-123, 24, 114] as const;

export const LAB_ROAD_XS = [-48, -28, -14, 0, 14, 28, 48] as const;
export const LAB_ROAD_ZS = [-38, -22, -10, 0, 10, 22, 38] as const;

export const LAB_REACTOR_CORE = { x: 0, z: 0, radius: 2.0 } as const;

export const LAB_WALL_DEFS: Array<{
  z: number;
  height: number;
  thickness: number;
  label: string;
  layerIndex: number;
  gateXs: number[];
}> = [];

export const LAB_SKYBRIDGES: SkybridgeData[] = [];

export interface LabSurface {
  id: string;
  floor: LabFloorId;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  fromY: number;
  toY: number;
  slopeAxis?: 'x' | 'z';
  ceilingY?: number;
  district: string;
}

export const LAB_SURFACES: readonly LabSurface[] = [
  // B4 (0.0m) — BSL-4 Bio-Containment Core
  {
    id: 'b4-pit',
    floor: 'B4',
    minX: -13,
    maxX: 13,
    minZ: -13,
    maxZ: 13,
    fromY: 0,
    toY: 0,
    ceilingY: LAB_SHAFT_CEILING_Y,
    district: 'B4 • BSL-4 Bio-Containment Core'
  },
  {
    id: 'b4-stair-foot',
    floor: 'B4',
    minX: 13,
    maxX: 19,
    minZ: -12,
    maxZ: -8,
    fromY: 0,
    toY: 0,
    ceilingY: 4.5,
    district: 'B4 • East Stair Entry'
  },
  {
    id: 'b4-b3-stair',
    floor: 'B4',
    minX: 13,
    maxX: 19,
    minZ: -8,
    maxZ: 3,
    fromY: 0,
    toY: 4.5,
    slopeAxis: 'z',
    ceilingY: 8.35,
    district: 'B4 → B3 East Evacuation Stair'
  },

  // B3 (+4.5m) — Medical & Cryo Research Wing
  {
    id: 'b3-medical',
    floor: 'B3',
    minX: 12,
    maxX: 26,
    minZ: 3,
    maxZ: 18,
    fromY: 4.5,
    toY: 4.5,
    ceilingY: 8.35,
    district: 'B3 • Medical & Cryo Research Wing'
  },
  {
    id: 'b3-shaft-entry',
    floor: 'B3',
    minX: 20,
    maxX: 25,
    minZ: -3.5,
    maxZ: 3,
    fromY: 4.5,
    toY: 4.5,
    ceilingY: 14.0,
    district: 'B3 • East Maintenance Shaft Base'
  },
  {
    id: 'b3-autopsy',
    floor: 'B3',
    minX: 2.2,
    maxX: 12,
    minZ: 11,
    maxZ: 18,
    fromY: 4.5,
    toY: 4.5,
    ceilingY: 8.35,
    district: 'B3 • Glass Autopsy & Virology Suite'
  },
  {
    id: 'b3-cryo-hall',
    floor: 'B3',
    minX: -2.2,
    maxX: 26,
    minZ: 18,
    maxZ: 24,
    fromY: 4.5,
    toY: 4.5,
    ceilingY: 8.35,
    district: 'B3 • Cryo Containment Corridor'
  },
  {
    id: 'b3-b2-ramp',
    floor: 'B3',
    minX: -2.2,
    maxX: 2.2,
    minZ: 10,
    maxZ: 18,
    fromY: 7.2,
    toY: 4.5,
    slopeAxis: 'z',
    ceilingY: 11.1,
    district: 'B3 → B2 Overpass Ramp'
  },

  // B2 (+7.2m) — Cross-Shaft Skybridge, Staff Dormitories & Cafeteria
  {
    id: 'b2-bridge-s',
    floor: 'B2',
    minX: -2.5,
    maxX: 2.5,
    minZ: -2.5,
    maxZ: 10,
    fromY: 7.2,
    toY: 7.2,
    ceilingY: LAB_SHAFT_CEILING_Y,
    district: 'B2 • Central Shaft Skybridge'
  },
  {
    id: 'b2-bridge-w',
    floor: 'B2',
    minX: -14,
    maxX: -2.5,
    minZ: -2.5,
    maxZ: 2.5,
    fromY: 7.2,
    toY: 7.2,
    ceilingY: LAB_SHAFT_CEILING_Y,
    district: 'B2 • Central Shaft Skybridge'
  },
  {
    id: 'b2-cafeteria',
    floor: 'B2',
    minX: -28,
    maxX: -14,
    minZ: -10,
    maxZ: 3,
    fromY: 7.2,
    toY: 7.2,
    ceilingY: 11.05,
    district: 'B2 • Staff Cafeteria & Utility'
  },
  {
    id: 'b2-dorm-hall',
    floor: 'B2',
    minX: -19,
    maxX: -14,
    minZ: 3,
    maxZ: 17,
    fromY: 7.2,
    toY: 7.2,
    ceilingY: 11.05,
    district: 'B2 • Staff Dormitories'
  },
  {
    id: 'b2-dorms',
    floor: 'B2',
    minX: -28,
    maxX: -19,
    minZ: 3,
    maxZ: 17,
    fromY: 7.2,
    toY: 7.2,
    ceilingY: 11.05,
    district: 'B2 • Staff Dormitory Quarters'
  },
  {
    id: 'b2-b1-ramp',
    floor: 'B2',
    minX: -23,
    maxX: -18,
    minZ: -19,
    maxZ: -10,
    fromY: 10.2,
    toY: 7.2,
    slopeAxis: 'z',
    ceilingY: 14.05,
    district: 'B2 → B1 Security Access Ramp'
  },

  // B1 (+10.2m) — Security HQ & Command Ops
  {
    id: 'b1-west-landing',
    floor: 'B1',
    minX: -23,
    maxX: -18,
    minZ: -24,
    maxZ: -19,
    fromY: 10.2,
    toY: 10.2,
    ceilingY: 14.05,
    district: 'B1 • Security Vestibule'
  },
  {
    id: 'b1-ops',
    floor: 'B1',
    minX: -18,
    maxX: 8,
    minZ: -28,
    maxZ: -14,
    fromY: 10.2,
    toY: 10.2,
    ceilingY: 14.2,
    district: 'B1 • Security HQ & Command Ops'
  },
  {
    id: 'b1-east-catwalk',
    floor: 'B1',
    minX: 4,
    maxX: 25,
    minZ: -14,
    maxZ: -9.5,
    fromY: 10.2,
    toY: 10.2,
    ceilingY: 14.05,
    district: 'B1 • East Service Catwalk'
  },
  {
    id: 'b1-shaft-landing',
    floor: 'B1',
    minX: 20,
    maxX: 25,
    minZ: -9.5,
    maxZ: -0.5,
    fromY: 10.2,
    toY: 10.2,
    ceilingY: 14.05,
    district: 'B1 • East Vertical Shaft Head'
  },
  {
    id: 'b1-g0-ramp',
    floor: 'B1',
    minX: 8,
    maxX: 17,
    minZ: -23.5,
    maxZ: -18.5,
    fromY: 10.2,
    toY: 13.5,
    slopeAxis: 'x',
    ceilingY: 17.5,
    district: 'B1 → G0 Tunnel Ascent Ramp'
  },

  // G0 (+13.5m) — Surface Security Tunnel & Extraction Bay
  {
    id: 'g0-bay',
    floor: 'G0',
    minX: 17,
    maxX: 39,
    minZ: -31,
    maxZ: -11,
    fromY: 13.5,
    toY: 13.5,
    ceilingY: 18.2,
    district: 'G0 • Surface Tunnel & Extraction Bay'
  },
  {
    id: 'g0-tunnel',
    floor: 'G0',
    minX: 39,
    maxX: 48,
    minZ: -24.5,
    maxZ: -17.5,
    fromY: 13.5,
    toY: 13.5,
    ceilingY: 18.2,
    district: 'G0 • Surface Mountain Exit'
  }
];

export const LAB_SURFACE_LINKS: ReadonlyArray<[string, string]> = [
  ['b4-pit', 'b4-stair-foot'],
  ['b4-stair-foot', 'b4-b3-stair'],
  ['b4-b3-stair', 'b3-medical'],
  ['b3-medical', 'b3-shaft-entry'],
  ['b3-medical', 'b3-autopsy'],
  ['b3-medical', 'b3-cryo-hall'],
  ['b3-autopsy', 'b3-cryo-hall'],
  ['b3-cryo-hall', 'b3-b2-ramp'],
  ['b3-b2-ramp', 'b2-bridge-s'],
  ['b2-bridge-s', 'b2-bridge-w'],
  ['b2-bridge-w', 'b2-cafeteria'],
  ['b2-cafeteria', 'b2-dorm-hall'],
  ['b2-dorm-hall', 'b2-dorms'],
  ['b2-cafeteria', 'b2-b1-ramp'],
  ['b2-b1-ramp', 'b1-west-landing'],
  ['b1-west-landing', 'b1-ops'],
  ['b1-ops', 'b1-east-catwalk'],
  ['b1-east-catwalk', 'b1-shaft-landing'],
  ['b1-ops', 'b1-g0-ramp'],
  ['b1-g0-ramp', 'g0-bay'],
  ['g0-bay', 'g0-tunnel']
];

export function labCanWalkBetween(from: LabSurface, to: LabSurface): boolean {
  return (
    from.id === to.id ||
    LAB_SURFACE_LINKS.some(
      ([a, b]) => (from.id === a && to.id === b) || (from.id === b && to.id === a)
    )
  );
}

export function labSurfaceHeight(surface: LabSurface, x: number, z: number): number {
  if (surface.fromY === surface.toY || !surface.slopeAxis) return surface.fromY;
  if (surface.slopeAxis === 'x') {
    const t = Math.max(0, Math.min(1, (x - surface.minX) / Math.max(0.01, surface.maxX - surface.minX)));
    return surface.fromY + (surface.toY - surface.fromY) * t;
  }
  const t = Math.max(0, Math.min(1, (z - surface.minZ) / Math.max(0.01, surface.maxZ - surface.minZ)));
  return surface.fromY + (surface.toY - surface.fromY) * t;
}

export function labSurfaceAt(x: number, z: number, height = 0): LabSurface | undefined {
  let best: LabSurface | undefined;
  let bestDiff = 0.72;
  for (let i = 0; i < LAB_SURFACES.length; i++) {
    const s = LAB_SURFACES[i];
    if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
    const diff = Math.abs(labSurfaceHeight(s, x, z) - height);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = s;
    }
  }
  return best;
}

export const LAB_SHOT_FLOORS = LAB_SURFACES.flatMap((surface) => {
  const { minX, maxX, minZ, maxZ, fromY, toY, slopeAxis, id } = surface;
  if (fromY === toY || !slopeAxis) {
    return [
      {
        surfaceId: id,
        isStair: false,
        minX,
        maxX,
        minZ,
        maxZ,
        minY: fromY - 0.56,
        maxY: fromY
      }
    ];
  }
  const steps = Math.max(6, Math.ceil(Math.abs(toY - fromY) / 0.24));
  if (slopeAxis === 'x') {
    const stepW = (maxX - minX) / steps;
    return Array.from({ length: steps }, (_, index) => {
      const cx = minX + (index + 0.5) * stepW;
      const y = labSurfaceHeight(surface, cx, minZ);
      return {
        surfaceId: id,
        isStair: true,
        minX: cx - (stepW + 0.02) * 0.5,
        maxX: cx + (stepW + 0.02) * 0.5,
        minZ,
        maxZ,
        minY: y - 0.34,
        maxY: y + 0.02
      };
    });
  }
  const stepD = (maxZ - minZ) / steps;
  return Array.from({ length: steps }, (_, index) => {
    const cz = minZ + (index + 0.5) * stepD;
    const y = labSurfaceHeight(surface, minX, cz);
    return {
      surfaceId: id,
      isStair: true,
      minX,
      maxX,
      minZ: cz - (stepD + 0.02) * 0.5,
      maxZ: cz + (stepD + 0.02) * 0.5,
      minY: y - 0.34,
      maxY: y + 0.02
    };
  });
});

export function getBsl4DistrictAtPos(x: number, z: number, y = 0): string {
  const surf = labSurfaceAt(x, z, y);
  if (surf) return surf.district;
  if (y < 2.4) return 'B4 • BSL-4 Bio-Containment Core';
  if (y < 6.0) return 'B3 • Medical & Cryo Research Wing';
  if (y < 8.8) return 'B2 • Staff Dormitories & Cafeteria';
  if (y < 12.0) return 'B1 • Security HQ & Command Ops';
  return 'G0 • Surface Tunnel & Extraction Bay';
}

export interface LabShaftSpec {
  id: string;
  label: string;
  x: number;
  z: number;
  bottomY: number;
  topY: number;
  entryX: number;
  entryZ: number;
  exitX: number;
  exitZ: number;
}

export const LAB_SHAFTS: readonly LabShaftSpec[] = [
  {
    id: 'east-shaft',
    label: 'East Maintenance Pipe Shaft',
    x: 22.5,
    z: -1.5,
    bottomY: 4.5,
    topY: 10.2,
    entryX: 22.5,
    entryZ: 1.5,
    exitX: 22.5,
    exitZ: -4.0
  }
];

export interface LabBox extends Vec2 {
  y: number;
  width: number;
  depth: number;
  height: number;
  kind:
    | 'wall'
    | 'glass_wall'
    | 'railing'
    | 'cryo_tank'
    | 'med_bed'
    | 'lab_bench'
    | 'bunk'
    | 'locker'
    | 'table'
    | 'server_rack'
    | 'weapon_rack'
    | 'console'
    | 'booth'
    | 'rock';
  color?: number;
}

export const LAB_BOXES: readonly LabBox[] = [
  // === B4 (y = 0m) Pit Perimeter & Stairwell Walls ===
  { x: 0, z: -13.3, y: 0, width: 27.2, depth: 0.6, height: 3.9, kind: 'wall' },
  { x: 0, z: 13.3, y: 0, width: 27.2, depth: 0.6, height: 3.9, kind: 'wall' },
  { x: -13.3, z: 0, y: 0, width: 0.6, depth: 27.2, height: 3.9, kind: 'wall' },
  { x: 13.3, z: 2.75, y: 0, width: 0.6, depth: 21.1, height: 4.5, kind: 'wall' },
  { x: 19.3, z: -4.5, y: 0, width: 0.6, depth: 15.6, height: 4.5, kind: 'wall' },
  { x: 16.0, z: -12.3, y: 0, width: 6.6, depth: 0.6, height: 4.5, kind: 'wall' },

  // === B3 (+4.5m) Medical, Autopsy & Cryo Corridor ===
  // North partition z=3 (Door 1 gap at x: 14.3..17.7, Shaft entry gap at x: 20.5..24.5)
  { x: 13.15, z: 3.0, y: 4.5, width: 2.3, depth: 0.5, height: 3.85, kind: 'wall' },
  { x: 19.1, z: 3.0, y: 4.5, width: 2.8, depth: 0.5, height: 3.85, kind: 'wall' },
  { x: 25.25, z: 3.0, y: 4.5, width: 1.5, depth: 0.5, height: 3.85, kind: 'wall' },
  // East outer wall x=26 (z: 3..24)
  { x: 26.25, z: 13.5, y: 4.5, width: 0.55, depth: 21.6, height: 3.85, kind: 'wall' },
  // B3 Medical <-> Cryo Hall wall z=18 (Door 2 gap at x: 18.2..21.8)
  { x: 15.1, z: 18.0, y: 4.5, width: 6.2, depth: 0.5, height: 3.85, kind: 'wall' },
  { x: 23.9, z: 18.0, y: 4.5, width: 4.2, depth: 0.5, height: 3.85, kind: 'wall' },
  // B3 Medical overlook railing above B4 stair (x=12, z: 3..11)
  { x: 12.0, z: 7.0, y: 4.5, width: 0.3, depth: 8.0, height: 1.15, kind: 'railing' },
  // B3 Medical <-> Autopsy glass partition x=12 (Door 3 gap at z: 12.9..16.1)
  { x: 12.0, z: 11.95, y: 4.5, width: 0.3, depth: 1.9, height: 3.85, kind: 'glass_wall' },
  { x: 12.0, z: 17.05, y: 4.5, width: 0.3, depth: 1.9, height: 3.85, kind: 'glass_wall' },
  // B3 Autopsy north overlook railing above B4 pit & west glass wall
  { x: 7.1, z: 11.0, y: 4.5, width: 9.8, depth: 0.3, height: 1.15, kind: 'railing' },
  { x: 2.2, z: 14.5, y: 4.5, width: 0.3, depth: 7.0, height: 3.85, kind: 'glass_wall' },
  // B3 Autopsy <-> Cryo Hall glass wall z=18 (Door 4 gap at x: 5.4..8.6)
  { x: 3.8, z: 18.0, y: 4.5, width: 3.2, depth: 0.3, height: 3.85, kind: 'glass_wall' },
  { x: 10.3, z: 18.0, y: 4.5, width: 3.4, depth: 0.3, height: 3.85, kind: 'glass_wall' },
  // B3 Cryo Hall south/west enclosure
  { x: 11.9, z: 24.25, y: 4.5, width: 28.8, depth: 0.55, height: 3.85, kind: 'wall' },
  { x: -2.45, z: 21.0, y: 4.5, width: 0.55, depth: 7.0, height: 3.85, kind: 'wall' },
  // B3 East Shaft Entry enclosure (x: 20..25, z: -3.5..3)
  { x: 20.0, z: -0.25, y: 4.5, width: 0.45, depth: 6.5, height: 3.85, kind: 'wall' },
  { x: 25.25, z: -0.25, y: 4.5, width: 0.55, depth: 6.5, height: 5.7, kind: 'wall' },
  { x: 22.6, z: -3.75, y: 4.5, width: 5.5, depth: 0.5, height: 5.7, kind: 'wall' },
  // B3 Furniture & Equipment
  { x: 24.2, z: 6.5, y: 4.5, width: 1.4, depth: 2.3, height: 0.9, kind: 'med_bed' },
  { x: 24.2, z: 10.5, y: 4.5, width: 1.4, depth: 2.3, height: 0.9, kind: 'med_bed' },
  { x: 6.5, z: 13.6, y: 4.5, width: 2.8, depth: 1.1, height: 0.95, kind: 'lab_bench' },
  { x: 6.2, z: 22.6, y: 4.5, width: 2.6, depth: 1.2, height: 2.25, kind: 'cryo_tank' },
  { x: 14.0, z: 22.6, y: 4.5, width: 2.6, depth: 1.2, height: 2.25, kind: 'cryo_tank' },

  // === B2 (+7.2m) Cross-Shaft Skybridge, Staff Dormitories & Cafeteria ===
  // Skybridge low safety railings overlooking B4 pit
  { x: -2.45, z: 6.25, y: 7.2, width: 0.2, depth: 7.5, height: 1.05, kind: 'railing' },
  { x: 2.45, z: 3.75, y: 7.2, width: 0.2, depth: 12.5, height: 1.05, kind: 'railing' },
  { x: -8.25, z: 2.45, y: 7.2, width: 11.5, depth: 0.2, height: 1.05, kind: 'railing' },
  { x: -5.75, z: -2.45, y: 7.2, width: 16.5, depth: 0.2, height: 1.05, kind: 'railing' },
  // West wing outer shell (x=-28, z: -10..17)
  { x: -28.3, z: 3.5, y: 7.2, width: 0.6, depth: 27.6, height: 3.85, kind: 'wall' },
  { x: -21.0, z: 17.3, y: 7.2, width: 15.2, depth: 0.6, height: 3.85, kind: 'wall' },
  // Cafeteria North wall z=-10 (Door 8 gap x: -22.1..-18.9)
  { x: -25.1, z: -10.0, y: 7.2, width: 6.0, depth: 0.5, height: 3.85, kind: 'wall' },
  { x: -16.4, z: -10.0, y: 7.2, width: 5.0, depth: 0.5, height: 3.85, kind: 'wall' },
  // Cafeteria / Dorm Hall East wall x=-14 (open bridge entry z: -2.5..2.5, glass wall elsewhere)
  { x: -14.0, z: -6.25, y: 7.2, width: 0.35, depth: 7.5, height: 3.85, kind: 'glass_wall' },
  { x: -14.0, z: 9.75, y: 7.2, width: 0.35, depth: 14.5, height: 3.85, kind: 'glass_wall' },
  // Cafeteria <-> Dorm Wing wall z=3 (Door 7 gap x: -18.1..-14.9)
  { x: -23.5, z: 3.0, y: 7.2, width: 10.2, depth: 0.45, height: 3.85, kind: 'wall' },
  { x: -14.45, z: 3.0, y: 7.2, width: 0.9, depth: 0.45, height: 3.85, kind: 'wall' },
  // Dormitory rooms partition x=-19 (Door 5 gap z: 5.2..7.8, Door 6 gap z: 12.2..14.8) & divider z=10
  { x: -19.0, z: 4.1, y: 7.2, width: 0.4, depth: 2.2, height: 3.85, kind: 'wall' },
  { x: -19.0, z: 10.0, y: 7.2, width: 0.4, depth: 4.4, height: 3.85, kind: 'wall' },
  { x: -19.0, z: 15.9, y: 7.2, width: 0.4, depth: 2.2, height: 3.85, kind: 'wall' },
  { x: -23.5, z: 10.0, y: 7.2, width: 9.0, depth: 0.4, height: 3.85, kind: 'wall' },
  // Cafeteria & Dorm lived-in furniture
  { x: -21.5, z: -3.5, y: 7.2, width: 2.6, depth: 1.3, height: 0.85, kind: 'table' },
  { x: -19.5, z: -0.2, y: 7.2, width: 2.6, depth: 1.3, height: 0.85, kind: 'table' },
  { x: -26.4, z: 6.4, y: 7.2, width: 1.3, depth: 2.4, height: 1.95, kind: 'bunk' },
  { x: -22.2, z: 4.2, y: 7.2, width: 2.0, depth: 0.7, height: 1.9, kind: 'locker' },
  { x: -26.4, z: 13.6, y: 7.2, width: 1.3, depth: 2.4, height: 1.95, kind: 'bunk' },
  { x: -22.2, z: 15.6, y: 7.2, width: 2.0, depth: 0.7, height: 1.9, kind: 'locker' },

  // === B1 (+10.2m) Security HQ, Command Ops & East Shaft Catwalk ===
  // West vestibule enclosure
  { x: -23.3, z: -21.5, y: 10.2, width: 0.6, depth: 5.6, height: 3.85, kind: 'wall' },
  { x: -20.5, z: -24.3, y: 10.2, width: 5.6, depth: 0.6, height: 3.85, kind: 'wall' },
  // Ops North wall z=-28
  { x: -5.0, z: -28.3, y: 10.2, width: 26.8, depth: 0.6, height: 4.0, kind: 'wall' },
  // Ops West wall x=-18 (Door 9 gap z: -23.2..-19.8)
  { x: -18.0, z: -25.6, y: 10.2, width: 0.5, depth: 4.8, height: 4.0, kind: 'wall' },
  { x: -18.0, z: -16.9, y: 10.2, width: 0.5, depth: 5.8, height: 4.0, kind: 'wall' },
  // Ops South Glass Overlook Wall z=-14 overlooking B4 Pit (Door 10 gap x: 4.25..7.25)
  { x: -6.9, z: -14.0, y: 10.2, width: 22.2, depth: 0.35, height: 3.9, kind: 'glass_wall' },
  { x: 7.62, z: -14.0, y: 10.2, width: 0.75, depth: 0.35, height: 3.9, kind: 'wall' },
  // Ops East wall x=8 (Door 11 Timed Gate gap z: -23.0..-19.0)
  { x: 8.0, z: -25.5, y: 10.2, width: 0.55, depth: 5.0, height: 4.0, kind: 'wall' },
  { x: 8.0, z: -16.5, y: 10.2, width: 0.55, depth: 5.0, height: 4.0, kind: 'wall' },
  // B1 East Catwalk & Shaft Landing railings overlooking B4 pit
  { x: 12.0, z: -9.5, y: 10.2, width: 16.0, depth: 0.25, height: 1.1, kind: 'railing' },
  { x: 20.0, z: -5.0, y: 10.2, width: 0.25, depth: 9.0, height: 1.1, kind: 'railing' },
  { x: 25.25, z: -7.25, y: 10.2, width: 0.55, depth: 13.5, height: 3.85, kind: 'wall' },
  // B1 Ops Props: Central Console, Armory Weapon Racks & Server Racks
  { x: -5.0, z: -21.0, y: 10.2, width: 3.2, depth: 1.8, height: 1.05, kind: 'console' },
  { x: -14.5, z: -26.8, y: 10.2, width: 4.4, depth: 0.9, height: 2.0, kind: 'weapon_rack' },
  { x: 2.5, z: -26.8, y: 10.2, width: 4.6, depth: 0.9, height: 2.1, kind: 'server_rack' },

  // === G0 (+13.5m) Surface Tunnel Extraction Bay ===
  { x: 28.0, z: -31.4, y: 13.5, width: 22.8, depth: 0.8, height: 4.7, kind: 'rock' },
  { x: 28.0, z: -10.6, y: 13.5, width: 22.8, depth: 0.8, height: 4.7, kind: 'rock' },
  // West wall x=17 (Door 12 gap z: -23.0..-19.0)
  { x: 17.0, z: -27.0, y: 13.5, width: 0.6, depth: 8.0, height: 4.7, kind: 'wall' },
  { x: 17.0, z: -15.0, y: 13.5, width: 0.6, depth: 8.0, height: 4.7, kind: 'wall' },
  // East tunnel mouth shoulders x=39 (tunnel gap z: -24.5..-17.5)
  { x: 39.2, z: -27.75, y: 13.5, width: 0.9, depth: 6.5, height: 4.7, kind: 'rock' },
  { x: 39.2, z: -14.25, y: 13.5, width: 0.9, depth: 6.5, height: 4.7, kind: 'rock' },
  { x: 43.5, z: -24.9, y: 13.5, width: 9.0, depth: 0.8, height: 4.7, kind: 'rock' },
  { x: 43.5, z: -17.1, y: 13.5, width: 9.0, depth: 0.8, height: 4.7, kind: 'rock' },
  // Security Checkpoint Booth inside G0 bay
  { x: 34.5, z: -14.2, y: 13.5, width: 3.4, depth: 2.4, height: 2.6, kind: 'booth' }
];

export const LAB_DOORS: InteriorDoorData[] = [
  {
    id: 1,
    buildingId: 'BLD-LAB-B3-STAIR',
    label: 'B3 Medical Stair Pressure Door',
    side: 'N',
    x: 16.0,
    z: 3.0,
    width: 3.4,
    isGlass: false,
    doorKind: 'pressure',
    floorY: 4.5,
    zoneFloor: 'B3',
    isLocked: false,
    isBroken: false,
    welded: false,
    weldProgress: 0,
    openFraction: 1,
    integrity: 260,
    maxIntegrity: 260,
    lastHitTime: -10
  },
  {
    id: 2,
    buildingId: 'BLD-LAB-B3-CRYO',
    label: 'B3 Cryo Corridor Main Pressure Door',
    side: 'N',
    x: 20.0,
    z: 18.0,
    width: 3.6,
    isGlass: false,
    doorKind: 'pressure',
    floorY: 4.5,
    zoneFloor: 'B3',
    isLocked: false,
    isBroken: false,
    welded: false,
    weldProgress: 0,
    openFraction: 1,
    integrity: 260,
    maxIntegrity: 260,
    lastHitTime: -10
  },
  {
    id: 3,
    buildingId: 'BLD-LAB-B3-AUTOPSY',
    label: 'B3 Autopsy East Glass Door',
    side: 'E',
    x: 12.0,
    z: 14.5,
    width: 3.2,
    isGlass: true,
    doorKind: 'glass',
    floorY: 4.5,
    zoneFloor: 'B3',
    isLocked: false,
    isBroken: false,
    openFraction: 1,
    integrity: 110,
    maxIntegrity: 110,
    lastHitTime: -10
  },
  {
    id: 4,
    buildingId: 'BLD-LAB-B3-AUTOPSY',
    label: 'B3 Autopsy South Glass Door',
    side: 'S',
    x: 7.0,
    z: 18.0,
    width: 3.2,
    isGlass: true,
    doorKind: 'glass',
    floorY: 4.5,
    zoneFloor: 'B3',
    isLocked: false,
    isBroken: false,
    openFraction: 1,
    integrity: 110,
    maxIntegrity: 110,
    lastHitTime: -10
  },
  {
    id: 5,
    buildingId: 'BLD-LAB-B2-DORM-N',
    label: 'B2 North Dormitory Glass Door',
    side: 'E',
    x: -19.0,
    z: 6.5,
    width: 2.6,
    isGlass: true,
    doorKind: 'glass',
    floorY: 7.2,
    zoneFloor: 'B2',
    isLocked: false,
    isBroken: false,
    openFraction: 1,
    integrity: 100,
    maxIntegrity: 100,
    lastHitTime: -10
  },
  {
    id: 6,
    buildingId: 'BLD-LAB-B2-DORM-S',
    label: 'B2 South Dormitory Glass Door',
    side: 'E',
    x: -19.0,
    z: 13.5,
    width: 2.6,
    isGlass: true,
    doorKind: 'glass',
    floorY: 7.2,
    zoneFloor: 'B2',
    isLocked: false,
    isBroken: false,
    openFraction: 1,
    integrity: 100,
    maxIntegrity: 100,
    lastHitTime: -10
  },
  {
    id: 7,
    buildingId: 'BLD-LAB-B2-CAFE',
    label: 'B2 Cafeteria Passage Glass Door',
    side: 'S',
    x: -16.5,
    z: 3.0,
    width: 3.2,
    isGlass: true,
    doorKind: 'glass',
    floorY: 7.2,
    zoneFloor: 'B2',
    isLocked: false,
    isBroken: false,
    openFraction: 1,
    integrity: 110,
    maxIntegrity: 110,
    lastHitTime: -10
  },
  {
    id: 8,
    buildingId: 'BLD-LAB-B2-STAIR',
    label: 'B2 Utility Stair Pressure Door',
    side: 'N',
    x: -20.5,
    z: -10.0,
    width: 3.2,
    isGlass: false,
    doorKind: 'pressure',
    floorY: 7.2,
    zoneFloor: 'B2',
    isLocked: false,
    isBroken: false,
    welded: false,
    weldProgress: 0,
    openFraction: 1,
    integrity: 240,
    maxIntegrity: 240,
    lastHitTime: -10
  },
  {
    id: 9,
    buildingId: 'BLD-LAB-B1-OPS',
    label: 'B1 Ops West Main Pressure Door',
    side: 'W',
    x: -18.0,
    z: -21.5,
    width: 3.4,
    isGlass: false,
    doorKind: 'pressure',
    floorY: 10.2,
    zoneFloor: 'B1',
    isLocked: false,
    isBroken: false,
    welded: false,
    weldProgress: 0,
    openFraction: 1,
    integrity: 280,
    maxIntegrity: 280,
    lastHitTime: -10
  },
  {
    id: 10,
    buildingId: 'BLD-LAB-B1-OPS',
    label: 'B1 Ops East Shaft Service Door',
    side: 'S',
    x: 5.75,
    z: -14.0,
    width: 3.0,
    isGlass: false,
    doorKind: 'pressure',
    floorY: 10.2,
    zoneFloor: 'B1',
    isLocked: false,
    isBroken: false,
    welded: false,
    weldProgress: 0,
    openFraction: 1,
    integrity: 240,
    maxIntegrity: 240,
    lastHitTime: -10
  },
  {
    id: 11,
    buildingId: 'BLD-LAB-B1-OPS',
    label: 'B1 Extraction Timed Blast Gate (18s)',
    side: 'E',
    x: 8.0,
    z: -21.0,
    width: 4.0,
    isGlass: false,
    doorKind: 'timed',
    floorY: 10.2,
    zoneFloor: 'B1',
    isLocked: true,
    isBroken: false,
    openTimer: 0,
    maxOpenTimer: LAB_TIMED_GATE_SECONDS,
    openFraction: 0,
    integrity: 500,
    maxIntegrity: 500,
    lastHitTime: -10
  },
  {
    id: 12,
    buildingId: 'BLD-LAB-G0-BAY',
    label: 'G0 Cavern Final Pressure Gate',
    side: 'W',
    x: 17.0,
    z: -21.0,
    width: 4.0,
    isGlass: false,
    doorKind: 'pressure',
    floorY: 13.5,
    zoneFloor: 'G0',
    isLocked: false,
    isBroken: false,
    welded: false,
    weldProgress: 0,
    openFraction: 1,
    integrity: 320,
    maxIntegrity: 320,
    lastHitTime: -10
  }
];

export function createInitialLabPods(): LabContainmentPodData[] {
  const coords: Array<[number, number, number]> = [
    [-8.5, -8.5, 5.5], // Pod 01: Subject-00 TYRANT
    [0, -9.8, 1.2],
    [-9.8, 0, 4.5],
    [-8.5, 8.5, 6.0],
    [0, 9.8, 9.5],
    [7.5, -8.8, 11.2],
    [-5.5, -4.8, 14.5],
    [-5.5, 4.8, 16.2]
  ];
  return coords.map(([px, pz, breachAt], idx) => ({
    id: idx + 1,
    x: px,
    z: pz,
    breached: false,
    breachAt,
    label: idx === 0 ? 'Specimen Pod 01 (Subject-00 TYRANT)' : `Containment Pod 0${idx + 1}`
  }));
}

export const LAB_TURRET_POSITIONS = [
  { x: -13.5, z: -20.5, y: 10.2 },
  { x: 2.5, z: -15.5, y: 10.2 }
] as const;

export function createInitialLabDevices(): LabDeviceData[] {
  return [
    {
      id: 1,
      kind: 'cryo_valve',
      x: 10.0,
      z: 21.8,
      floorY: 4.5,
      label: 'B3 Cryo Purge Valve',
      state: 'ready',
      timer: 0,
      maxDuration: 8,
      cooldown: 0,
      cooldownDuration: 26,
      zoneZMin: 11,
      zoneZMax: 24
    },
    {
      id: 2,
      kind: 'backup_generator',
      x: -25.8,
      z: -7.5,
      floorY: 7.2,
      label: 'B2 Backup Power Generator',
      state: 'ready',
      timer: 0,
      maxDuration: 0,
      cooldown: 0,
      cooldownDuration: 0,
      zoneZMin: -10,
      zoneZMax: 17
    },
    {
      id: 3,
      kind: 'turret_console',
      x: -13.5,
      z: -24.5,
      floorY: 10.2,
      label: 'B1 Armory Sentry Console (250 rds)',
      state: 'ready',
      timer: 0,
      maxDuration: 30,
      cooldown: 0,
      cooldownDuration: 35,
      ammoRemaining: 250,
      maxAmmo: 250,
      zoneZMin: -28,
      zoneZMax: -10
    },
    {
      id: 4,
      kind: 'ops_gate_console',
      x: -5.0,
      z: -19.2,
      floorY: 10.2,
      label: 'B1 Extraction Gate Terminal (18s)',
      state: 'ready',
      timer: 0,
      maxDuration: LAB_TIMED_GATE_SECONDS,
      cooldown: 0,
      cooldownDuration: 0,
      zoneZMin: -28,
      zoneZMax: -14
    }
  ];
}

export interface LabWaypoint3D {
  id: number;
  x: number;
  y: number;
  z: number;
  floor: LabFloorId;
  doorId?: number;
  neighbors: Array<{ to: number; stalkerOnly?: boolean; doorId?: number }>;
}

const RAW_WAYPOINTS: Array<{ x: number; y: number; z: number; floor: LabFloorId }> = [
  // B4 Pit (0..3)
  { x: 0, y: 0, z: -5, floor: 'B4' },        // 0: B4 pit North-Center
  { x: 0, y: 0, z: 5, floor: 'B4' },         // 1: B4 pit South-Center
  { x: 9, y: 0, z: -10, floor: 'B4' },       // 2: B4 pit Stair Approach
  { x: 16, y: 0, z: -10, floor: 'B4' },      // 3: B4 Stair Foot
  // B4->B3 Stair & B3 Wing (4..12)
  { x: 16, y: 4.5, z: 3.5, floor: 'B3' },    // 4: B3 Top of Stair (South of Door 1)
  { x: 16, y: 4.5, z: 11.5, floor: 'B3' },   // 5: B3 Medical Central
  { x: 22.5, y: 4.5, z: 1.5, floor: 'B3' },  // 6: B3 Shaft Bottom Entry
  { x: 20, y: 4.5, z: 14.5, floor: 'B3' },   // 7: B3 Medical South
  { x: 9.5, y: 4.5, z: 14.5, floor: 'B3' },  // 8: B3 Autopsy Interior East (past Door 3)
  { x: 7.0, y: 4.5, z: 15.8, floor: 'B3' },  // 9: B3 Autopsy South (North of Door 4)
  { x: 20, y: 4.5, z: 21.0, floor: 'B3' },   // 10: B3 Cryo Hall East (South of Door 2)
  { x: 7.0, y: 4.5, z: 21.0, floor: 'B3' },  // 11: B3 Cryo Hall Mid (South of Door 4)
  { x: 0, y: 4.5, z: 19.2, floor: 'B3' },    // 12: B3-B2 Ramp Foot
  // B2 Skybridge, Cafeteria & Dorms (13..22)
  { x: 0, y: 7.2, z: 9.2, floor: 'B2' },     // 13: B2 Bridge South Head
  { x: 0, y: 7.2, z: 0, floor: 'B2' },       // 14: B2 Bridge Corner
  { x: -13.5, y: 7.2, z: 0, floor: 'B2' },   // 15: B2 Bridge West into Cafeteria
  { x: -16.5, y: 7.2, z: 0.5, floor: 'B2' }, // 16: B2 Cafeteria South (North of Door 7)
  { x: -21.5, y: 7.2, z: -6.5, floor: 'B2' },// 17: B2 Cafeteria North
  { x: -20.5, y: 7.2, z: -9.5, floor: 'B2' },// 18: B2-B1 Ramp Foot (South of Door 8)
  { x: -16.5, y: 7.2, z: 6.5, floor: 'B2' }, // 19: B2 Dorm Hall North
  { x: -23.5, y: 7.2, z: 6.5, floor: 'B2' }, // 20: B2 North Dorm Room
  { x: -16.5, y: 7.2, z: 13.5, floor: 'B2' },// 21: B2 Dorm Hall South
  { x: -23.5, y: 7.2, z: 13.5, floor: 'B2' },// 22: B2 South Dorm Room
  // B1 Security Ops & East Shaft Head (23..30)
  { x: -20.5, y: 10.2, z: -21.5, floor: 'B1' }, // 23: B1 West Vestibule (West of Door 9)
  { x: -12.0, y: 10.2, z: -21.5, floor: 'B1' }, // 24: B1 Ops West (East of Door 9)
  { x: -5.0, y: 10.2, z: -17.5, floor: 'B1' },  // 25: B1 Ops Center Console
  { x: 5.75, y: 10.2, z: -17.0, floor: 'B1' },  // 26: B1 Ops East Inside (North of Door 10)
  { x: 5.75, y: 10.2, z: -11.5, floor: 'B1' },  // 27: B1 East Catwalk West (South of Door 10)
  { x: 22.5, y: 10.2, z: -11.5, floor: 'B1' },  // 28: B1 East Catwalk Corner
  { x: 22.5, y: 10.2, z: -4.0, floor: 'B1' },   // 29: B1 Shaft Top Exit
  // G0 Surface Tunnel Bay (30..34)
  { x: 7.2, y: 10.2, z: -21.0, floor: 'B1' },   // 30: B1 Timed Gate West (Door 11)
  { x: 18.2, y: 13.5, z: -21.0, floor: 'G0' },  // 31: G0 Cavern Entry (East of Door 12)
  { x: 27.0, y: 13.5, z: -21.0, floor: 'G0' },  // 32: G0 APC-01 Pad
  { x: 43.0, y: 13.5, z: -21.0, floor: 'G0' },  // 33: G0 Tunnel Exit
  { x: 12.5, y: 11.85, z: -21.0, floor: 'B1' }  // 34: B1->G0 Ramp Midpoint (between Door 11 & Door 12)
];

const RAW_EDGES: Array<[number, number, boolean?, number?]> = [
  [0, 1], [0, 2], [1, 2], [2, 3],
  [3, 4, false, 1],
  [4, 5], [4, 6], [5, 7],
  [5, 8, false, 3], [8, 9], [9, 11, false, 4],
  [7, 10, false, 2], [10, 11], [11, 12],
  [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18],
  [16, 19, false, 7], [19, 21],
  [19, 20, false, 5], [21, 22, false, 6],
  [18, 23, false, 8],
  [23, 24, false, 9],
  [24, 25], [25, 26], [25, 30],
  [26, 27, false, 10],
  [27, 28], [28, 29],
  // Stalker-only vertical climb through East Maintenance Pipe Shaft (B3 node 6 <-> B1 node 29)
  [6, 29, true],
  // Ops -> Ramp Midpoint (Door 11 Timed) -> G0 Bay (Door 12 Final Pressure)
  [30, 34, false, 11],
  [34, 31, false, 12],
  [31, 32], [32, 33]
];

export const LAB_WAYPOINTS_3D: LabWaypoint3D[] = (() => {
  const nodes: LabWaypoint3D[] = RAW_WAYPOINTS.map((p, idx) => ({
    id: idx,
    x: p.x,
    y: p.y,
    z: p.z,
    floor: p.floor,
    neighbors: []
  }));
  const added = new Set<string>();
  for (const [a, b, stalkerOnly, doorId] of RAW_EDGES) {
    const key = `${a}-${b}`;
    if (added.has(key)) continue;
    added.add(key);
    nodes[a].neighbors.push({ to: b, stalkerOnly, doorId });
    nodes[b].neighbors.push({ to: a, stalkerOnly, doorId });
  }
  return nodes;
})();

export function findNearestLabWaypoint(x: number, y: number, z: number): number {
  let bestId = 0;
  let bestScore = Infinity;
  for (let i = 0; i < LAB_WAYPOINTS_3D.length; i++) {
    const wp = LAB_WAYPOINTS_3D[i];
    const score = Math.hypot(wp.x - x, wp.z - z) + Math.abs(wp.y - y) * 3.8;
    if (score < bestScore) {
      bestScore = score;
      bestId = i;
    }
  }
  return bestId;
}

export function findLabPath3D(
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number,
  canUseShafts: boolean,
  doors: InteriorDoorData[],
  allowLockedDoors = false
): Array<{ x: number; y: number; z: number; viaShaft?: boolean }> {
  const startId = findNearestLabWaypoint(x1, y1, z1);
  const goalId = findNearestLabWaypoint(x2, y2, z2);
  if (startId === goalId) {
    return [{ x: x2, y: y2, z: z2 }];
  }
  const n = LAB_WAYPOINTS_3D.length;
  const gScore = new Float64Array(n).fill(Infinity);
  const fScore = new Float64Array(n).fill(Infinity);
  const prev = new Int32Array(n).fill(-1);
  const viaShaftPrev = new Uint8Array(n);
  const closed = new Uint8Array(n);
  const open: number[] = [startId];

  const goalWp = LAB_WAYPOINTS_3D[goalId];
  gScore[startId] = 0;
  fScore[startId] = Math.hypot(goalWp.x - x1, goalWp.z - z1) + Math.abs(goalWp.y - y1) * 2;

  while (open.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < open.length; i++) {
      if (fScore[open[i]] < fScore[open[bestIdx]]) bestIdx = i;
    }
    const cur = open[bestIdx];
    open[bestIdx] = open[open.length - 1];
    open.pop();

    if (cur === goalId) {
      const out: Array<{ x: number; y: number; z: number; viaShaft?: boolean }> = [];
      let p = cur;
      while (p !== -1) {
        const wp = LAB_WAYPOINTS_3D[p];
        out.push({ x: wp.x, y: wp.y, z: wp.z, viaShaft: viaShaftPrev[p] === 1 });
        if (p === startId) break;
        p = prev[p];
      }
      out.reverse();
      out.push({ x: x2, y: y2, z: z2 });
      return out;
    }
    closed[cur] = 1;

    const curWp = LAB_WAYPOINTS_3D[cur];
    for (let ei = 0; ei < curWp.neighbors.length; ei++) {
      const edge = curWp.neighbors[ei];
      if (closed[edge.to]) continue;
      if (edge.stalkerOnly && !canUseShafts) continue;

      let penalty = 0;
      if (edge.doorId !== undefined) {
        const door = doors.find((d) => d.id === edge.doorId);
        if (door && !door.isBroken && door.isLocked) {
          if (!allowLockedDoors) continue;
          penalty = door.welded ? 68 : door.doorKind === 'timed' ? 95 : door.isGlass ? 10 : 34;
        }
      }
      const nextWp = LAB_WAYPOINTS_3D[edge.to];
      const stepDist = edge.stalkerOnly
        ? 8.5
        : Math.hypot(nextWp.x - curWp.x, nextWp.z - curWp.z) + Math.abs(nextWp.y - curWp.y) * 1.4;
      const candG = gScore[cur] + stepDist + penalty;
      if (candG < gScore[edge.to]) {
        prev[edge.to] = cur;
        viaShaftPrev[edge.to] = edge.stalkerOnly ? 1 : 0;
        gScore[edge.to] = candG;
        fScore[edge.to] =
          candG + Math.hypot(goalWp.x - nextWp.x, goalWp.z - nextWp.z) + Math.abs(goalWp.y - nextWp.y) * 1.4;
        if (!open.includes(edge.to)) open.push(edge.to);
      }
    }
  }
  return [];
}

// Compatibility empty lists for old 2D suite helpers
export const LAB_INTERIOR_ROOMS: never[] = [];
export const LAB_AIRLOCK_ROOMS: never[] = [];
export const LAB_SOLID_BULKHEADS: Array<{
  id: string;
  name: string;
  district: string;
  x: number;
  z: number;
  w: number;
  d: number;
  color: number;
  accent: number;
}> = [];

export const LAB_HAZARD_PLACEMENTS: Array<{
  kind: 'fuel_truck' | 'fuel_barrel';
  x: number;
  z: number;
  rotationY: number;
  label: string;
}> = [
  { kind: 'fuel_barrel', x: 4.5, z: -9.5, rotationY: 0.18, label: 'B4 Containment Fuel Drums' },
  { kind: 'fuel_barrel', x: -9.5, z: 5.5, rotationY: -0.22, label: 'B4 Bio-Waste Barrel Cluster' }
];

export const LAB_WAYFINDING_SIGNS: WayfindingSignData[] = [
  {
    x: 16.0,
    z: -11.5,
    y: 2.8,
    width: 5.2,
    height: 1.25,
    rotationY: 0,
    title: 'STAIRS UP → B3 MEDICAL ↑',
    subtitle: 'EVACUATE B4 CONTAINMENT PIT',
    accentColor: '#38bdf8',
    gantrySpan: 6.2
  },
  {
    x: 20.0,
    z: 18.0,
    y: 7.4,
    width: 5.0,
    height: 1.2,
    rotationY: 0,
    title: 'B3 CRYO → B2 SKYBRIDGE',
    subtitle: 'HOLD CORRIDOR • FLANK GLASS ON RIGHT',
    accentColor: '#22d3ee',
    gantrySpan: 5.6
  },
  {
    x: 0.0,
    z: -1.8,
    y: 10.1,
    width: 5.0,
    height: 1.2,
    rotationY: 0,
    title: '← TURN WEST: B2 CAFETERIA / B1 OPS',
    subtitle: 'CROSS SKYBRIDGE LEFT • RESTORE GENERATOR',
    accentColor: '#f59e0b',
    gantrySpan: 4.8
  },
  {
    x: -16.5,
    z: -4.0,
    y: 10.1,
    width: 5.2,
    height: 1.25,
    rotationY: 0,
    title: 'B2 DORMS & CAFETERIA ↑',
    subtitle: 'RESTORE GENERATOR [-25,-7] • ACCESS B1 OPS',
    accentColor: '#f59e0b',
    gantrySpan: 6.0
  },
  {
    x: 8.0,
    z: -21.0,
    y: 13.4,
    width: 5.4,
    height: 1.3,
    rotationY: Math.PI * 0.5,
    title: 'G0 EXTRACTION TUNNEL (18s) →',
    subtitle: 'TRIGGER B1 OPS CONSOLE [-5, -19]',
    accentColor: '#ef4444',
    gantrySpan: 5.6
  },
  {
    x: 38.5,
    z: -21.0,
    y: 17.0,
    width: 5.6,
    height: 1.35,
    rotationY: Math.PI * 0.5,
    title: 'APC-01 TUNNEL EXIT →',
    subtitle: 'WARMUP APC-01 AT [27, -21] • SEAL GATE BEHIND',
    accentColor: '#22c55e',
    gantrySpan: 6.8
  }
];
