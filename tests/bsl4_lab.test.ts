import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findLabPath3D,
  getBsl4DistrictAtPos,
  LAB_APC_FAST_WARMUP_SECONDS,
  LAB_APC_START_X,
  LAB_APC_START_Z,
  LAB_APC_WARMUP_SECONDS,
  LAB_APC_Y,
  LAB_CEILING_Y,
  LAB_DOORS,
  LAB_EXIT_X,
  LAB_FLOOR_YS,
  LAB_SHAFTS,
  LAB_SURFACES,
  LAB_TUNNEL_GATE_X
} from '../src/bsl4Lab';
import { PLAYER_WEAPONS } from '../src/playerLoadouts';
import { describeRadio } from '../src/policeRadio';
import { ShotTrace } from '../src/shotTrace';
import { OutbreakSimulation } from '../src/simulation';
import type { ScenarioConfig } from '../src/types';

function makeBsl4Config(id: ScenarioConfig['id'] = 'wwz_busan', seed = 'bsl4-site04'): ScenarioConfig {
  const siege = id === 'breach_siege';
  return {
    id,
    mapId: 'bsl4_lab',
    seed,
    population: 240,
    incubationSeconds: siege ? 2.8 : 2.5,
    initialPolice: siege ? 24 : 22,
    initialInfected: siege ? 32 : 4,
    dispatchDelaySeconds: 2,
    allowPlayerIntervention: true,
    enableWaves: siege,
    fastStrain: true
  };
}

test('BSL-4 Site-04: 5-floor 360° spiral geometry, 12 doors, 3D pathfinding & Stalker East shaft shortcut', () => {
  const sim = new OutbreakSimulation(makeBsl4Config('wwz_busan'));

  const floors = new Set(LAB_SURFACES.map((s) => s.floor));
  assert.deepEqual([...floors].sort(), ['B1', 'B2', 'B3', 'B4', 'G0']);
  assert.equal(LAB_CEILING_Y, 3.85);
  assert.equal(LAB_DOORS.length, 12);
  assert.equal(sim.interiorDoors.length, 12);
  assert.equal(sim.defenseWalls.length, 0);
  assert.equal(sim.blastGates.length, 0);
  assert.equal(sim.vehicles.length, 0);
  assert.equal(sim.evacZones.length, 0);
  assert.equal(sim.labPods.length, 8);
  assert.equal(sim.labDevices.length, 4);

  const districts = new Set([
    getBsl4DistrictAtPos(0, 0, LAB_FLOOR_YS.B4),
    getBsl4DistrictAtPos(16, 10, LAB_FLOOR_YS.B3),
    getBsl4DistrictAtPos(-22, 8, LAB_FLOOR_YS.B2),
    getBsl4DistrictAtPos(-5, -18, LAB_FLOOR_YS.B1),
    getBsl4DistrictAtPos(27, -21, LAB_FLOOR_YS.G0)
  ]);
  assert.equal(districts.size, 5);

  const normalPath = findLabPath3D(0, 0, 0, 27, 13.5, -21, false, sim.interiorDoors, true);
  assert.ok(normalPath.length >= 8, `Expected multi-floor 3D spiral path B4->G0, got ${normalPath.length} nodes`);
  assert.ok(
    normalPath.some((p) => Math.abs(p.y - LAB_FLOOR_YS.B3) < 0.5) &&
      normalPath.some((p) => Math.abs(p.y - LAB_FLOOR_YS.B2) < 0.5) &&
      normalPath.some((p) => Math.abs(p.y - LAB_FLOOR_YS.B1) < 0.5),
    'Expected spiral path to traverse B3, B2, and B1'
  );

  // Stalker routes directly from B3 East Shaft access (22.5, 4.5, 1.5) to B1 East Shaft Landing (22.5, 10.2, -4)
  const stalkerPath = findLabPath3D(22.5, 4.5, 1.5, 5.75, 10.2, -14, true, sim.interiorDoors, true);
  assert.ok(stalkerPath.length > 0 && stalkerPath.length <= 6, `Expected short Stalker vertical shaft path, got ${stalkerPath.length}`);

  const guards = sim.agents.filter((a) => a.role === 'police' && a.isAlive);
  assert.ok(guards.length >= 16);
  assert.equal(guards.filter((a) => a.onWallDeck).length, 0);

  // Staged containment pods start breaching by t = 2.5s
  for (let i = 0; i < 25; i++) sim.step(0.1);
  assert.ok(sim.labPods.some((p) => p.breached), 'Expected B4 containment pods to breach by t=2.5s');

  // Regression checks: B2 Skybridge corner traversal, upward [M] mission targeting, and underground radio copy
  const fpTestPlayer = sim.enterFirstPerson('city', 'swat', 'carbine');
  fpTestPlayer.climbY = LAB_FLOOR_YS.B2;
  const route = [
    [0, 8],
    [0, 0],
    [-8, 0],
    [-16, 0]
  ];
  for (let i = 0; i < route.length - 1; i++) {
    const [x1, z1] = route[i];
    const [x2, z2] = route[i + 1];
    fpTestPlayer.x = x1;
    fpTestPlayer.z = z1;
    for (let step = 1; step <= 20; step++) {
      const oldX = fpTestPlayer.x;
      const oldZ = fpTestPlayer.z;
      fpTestPlayer.x = x1 + ((x2 - x1) * step) / 20;
      fpTestPlayer.z = z1 + ((z2 - z1) * step) / 20;
      (sim as any).constrainLabMove(fpTestPlayer, oldX, oldZ);
    }
    assert.ok(Math.hypot(fpTestPlayer.x - x2, fpTestPlayer.z - z2) < 0.25, `B2 skybridge blocked near (${x2}, ${z2})`);
  }

  fpTestPlayer.x = 0;
  fpTestPlayer.z = 0;
  fpTestPlayer.climbY = LAB_FLOOR_YS.B2;
  sim.updateFirstPersonPlayer(0.1, 0, 0, false, false, false, false, 0, 0, {
    fire: false,
    reload: false,
    requestMission: true
  });
  assert.ok((sim.firstPerson.mission?.y ?? 0) >= LAB_FLOOR_YS.B2 - 0.5, 'Mission on B2 must point B2 or higher, never B4');

  const labRadio = describeRadio({ call: { kind: 'warning', place: 'B4 • BSL-4 Bio-Containment Core', count: 12 }, time: 10, unit: null }, 'en');
  assert.ok(labRadio.text.includes('evacuate the corridor') && !labRadio.text.includes('street'));

  for (let i = 0; i < 80; i++) sim.step(0.1);
  const bridgeCrowd = sim.agents.filter(
    (a) => a.isAlive && a.role === 'civilian' && Math.abs(a.climbY - LAB_FLOOR_YS.B2) < 0.8 && Math.hypot(a.x, a.z) < 2.6
  );
  assert.ok(bridgeCrowd.length < 8, `Expected B2 Skybridge junction clear of civilian jam, found ${bridgeCrowd.length}`);
});

test('BSL-4 Site-04: glass bullet passthrough, 1.45s pressure welding & 18s timed extraction gate', () => {
  const sim = new OutbreakSimulation(makeBsl4Config('wwz_busan', 'bsl4-doors'));
  const player = sim.enterFirstPerson('city', 'swat', 'carbine');
  assert.equal(sim.firstPerson.weapon?.reserve, PLAYER_WEAPONS.carbine.capacity * 2);
  assert.ok(Math.abs(player.climbY - LAB_FLOOR_YS.B3) < 0.3, `Expected FP spawn on B3 (4.5m), got ${player.climbY}`);

  // 1. Bullets pass through locked Glass Door 3, blocked by locked Pressure Door 1
  const glassDoor = sim.interiorDoors.find((d) => d.id === 3)!;
  const pressDoor = sim.interiorDoors.find((d) => d.id === 1)!;
  glassDoor.isLocked = true;
  pressDoor.isLocked = true;

  const traceGlass = new ShotTrace().reset(glassDoor.x - 2, (glassDoor.floorY ?? 4.5) + 1.4, glassDoor.z, -Math.PI * 0.5, 0, 6);
  traceGlass.traceCity(sim.city, sim.defenseWalls, sim.blastGates, sim.interiorDoors, []);
  assert.equal(traceGlass.distance, 6, 'Locked glass door should be transparent to gunfire');

  const tracePress = new ShotTrace().reset(pressDoor.x, (pressDoor.floorY ?? 4.5) + 1.4, pressDoor.z - 2, Math.PI, 0, 6);
  tracePress.traceCity(sim.city, sim.defenseWalls, sim.blastGates, sim.interiorDoors, []);
  assert.ok(tracePress.distance < 3.0, `Locked pressure door should stop bullets, hit at ${tracePress.distance}`);

  // 2. Hold [E] 1.45s welds pressure door permanently with 1.8x HP
  const baseMaxHp = pressDoor.maxIntegrity;
  player.x = pressDoor.x;
  player.z = pressDoor.z - 1.4;
  player.climbY = pressDoor.floorY ?? 4.5;
  player.health = 500;
  for (let i = 0; i < 16; i++) {
    sim.updateFirstPersonPlayer(0.1, 0, 0, false, i === 0, false, false, 0, 0, {
      fire: false,
      reload: false,
      requestMission: false,
      interactHeld: true
    });
  }
  assert.equal(pressDoor.welded, true);
  assert.equal(pressDoor.isLocked, true);
  assert.equal(pressDoor.maxIntegrity, Math.round(baseMaxHp * 1.8));
  assert.equal(sim.toggleLabDoorById(pressDoor.id), false, 'Welded pressure door cannot be unlocked');

  // 3. Timed Door 11 (18s countdown)
  const timedGate = sim.interiorDoors.find((d) => d.id === 11)!;
  assert.equal(timedGate.isLocked, true);
  player.x = timedGate.x - 1.5;
  player.z = timedGate.z;
  player.climbY = timedGate.floorY ?? 10.2;
  sim.updateFirstPersonPlayer(0.1, 0, 0, false, true, false, false, 0, 0);
  assert.ok((timedGate.openTimer ?? 0) > 17.5);
  assert.ok((sim.firstPerson.timedGateTimer ?? 0) > 17.5);

  for (let i = 0; i < 185; i++) {
    player.health = 500;
    sim.step(0.1);
  }
  assert.equal(timedGate.isLocked, false, 'Timed gate should auto-unlock when 18s expires');
  assert.equal(sim.labFloorFront, 'G0', 'Opening Door 11 should trigger G0 fallback');

  // 4. Glass door civilian auto-lock on same floor
  const s: any = sim;
  const dormDoor = sim.interiorDoors.find((d) => d.id === 5)!;
  dormDoor.isLocked = false;
  dormDoor.isBroken = false;
  const staff = s.createAgent('civilian', dormDoor.x - 1.8, dormDoor.z, false);
  staff.climbY = dormDoor.floorY ?? 7.2;
  staff.perceptionCooldown = 0;
  s.pushAgent(staff);
  const intruder = s.createAgent('infected', dormDoor.x + 2.4, dormDoor.z, false, 'standard');
  intruder.climbY = dormDoor.floorY ?? 7.2;
  s.pushAgent(intruder);
  s.rebuildAgentSpatialGrid();
  for (let i = 0; i < 12; i++) sim.step(0.1);
  assert.equal(dormDoor.isLocked, true, 'Staff near glass door should lock it against same-floor infected');
});

test('BSL-4 Site-04: Armored resistance/visor, Stalker shaft climb & B4 drop, and Unkillable Knockdown Tyrant', () => {
  const sim = new OutbreakSimulation(makeBsl4Config('wwz_busan', 'bsl4-specials'));
  const s: any = sim;
  const player = sim.enterFirstPerson('city', 'swat', 'carbine');
  player.health = 800;

  // 1. Armored Security Zombie (0.45x body / 1.85x visor)
  const armored = s.createAgent('infected', 14, 14, false, 'armored');
  armored.climbY = 4.5;
  s.pushAgent(armored);
  const armHp0 = armored.health;
  s.damageInfected(player, armored, 100, { headshot: false });
  assert.ok(Math.abs(armHp0 - armored.health - 45) < 1, 'Expected 0.45x body damage against armored');
  const armHp1 = armored.health;
  s.damageInfected(player, armored, 100, { headshot: true });
  assert.ok(Math.abs(armHp1 - armored.health - 185) < 1, 'Expected 1.85x visor crit damage against armored');

  // 2. Stalker East Shaft climb & mid-pounce B4 drop over central pit
  const stalker = s.createAgent('infected', LAB_SHAFTS[0].entryX, LAB_SHAFTS[0].entryZ, false, 'stalker');
  stalker.climbY = 4.5;
  sim.labFloorFront = 'B1';
  s.pushAgent(stalker);
  for (let i = 0; i < 6; i++) sim.step(0.1);
  assert.equal(stalker.climbingShaftId, 'east-shaft', 'Stalker should climb East Pipe Shaft toward B1');

  stalker.climbingShaftId = null;
  stalker.x = 0;
  stalker.z = 0;
  stalker.climbY = 7.2;
  stalker.pounceTimer = 0.4;
  s.damageInfected(player, stalker, 20, { headshot: false });
  assert.equal(stalker.pounceTimer, 0, 'Shooting mid-pounce Stalker should interrupt pounce');
  assert.ok(stalker.fallY >= 7.0 && stalker.climbY === 0, 'Stalker interrupted over central shaft should plummet to B4 pit');

  // 3. Unkillable Knockdown-only Tyrant (2200 HP -> 1 HP + 18s downed -> Phase 2 full revive)
  for (let i = 0; i < 61; i++) sim.step(0.1);
  assert.ok(sim.tyrantAgentId !== null, 'Pod 01 should spawn Tyrant');
  const tyrant = sim.getAgentById(sim.tyrantAgentId)!;
  assert.equal(tyrant.maxHealth, 2200);
  tyrant.x = 15.5;
  tyrant.z = 4.5;
  tyrant.climbY = 4.5;

  // Lethal hit clamps to 1 HP + 18s downed timer instead of dying
  s.damageInfected(player, tyrant, 5000, { headshot: true });
  assert.equal(tyrant.isAlive, true, 'Tyrant must remain alive (knockdown-only)');
  assert.equal(tyrant.health, 1, 'Tyrant should clamp to 1 HP on knockdown');
  assert.ok((tyrant.bossDownedTimer ?? 0) >= 17.9, 'Expected 18s Tyrant downed duration');
  s.updateFirstPersonBossHud(player);
  assert.equal(sim.firstPerson.bossHud?.state, 'downed');

  // Ignores further damage while downed
  s.damageInfected(player, tyrant, 500, { headshot: true });
  assert.equal(tyrant.health, 1);

  // Advance 18s -> Tyrant recovers in Phase 2 at full maxHealth
  for (let i = 0; i < 185; i++) {
    player.health = 800;
    sim.step(0.1);
  }
  assert.equal(tyrant.bossDownedTimer, 0);
  assert.equal(tyrant.health, tyrant.maxHealth, 'Recovered Tyrant should restore full maxHealth');
  assert.equal(tyrant.bossPhase, 2);
});

test('BSL-4 Site-04: 250-rd turret ammo, generator speedup, B1->G0 APC-01 Eastward escape & 30s Siege stability', () => {
  const sim = new OutbreakSimulation(makeBsl4Config('wwz_busan', 'bsl4-escape-devices'));
  const s: any = sim;
  const player = sim.enterFirstPerson('city', 'swat', 'carbine');
  player.health = 800;

  // Turret Console finite 250-round ammo
  const turretDev = sim.labDevices.find((d) => d.kind === 'turret_console')!;
  assert.equal(turretDev.ammoRemaining, 250);
  const tZombie = s.createAgent('infected', -13.5, -17.5, false, 'standard');
  tZombie.climbY = 10.2;
  tZombie.health = 9999;
  tZombie.maxHealth = 9999;
  s.pushAgent(tZombie);
  s.rebuildAgentSpatialGrid();
  player.x = turretDev.x;
  player.z = turretDev.z;
  player.climbY = turretDev.floorY ?? 10.2;
  sim.updateFirstPersonPlayer(0.1, 0, 0, false, true, false, false, 0, 0);
  for (let i = 0; i < 6; i++) sim.step(0.1);
  assert.equal(turretDev.state, 'active');
  assert.ok((turretDev.ammoRemaining ?? 250) < 250, 'Expected sentry turret to consume finite rounds');

  // Backup generator on B2 speeds APC-01 warmup 35s -> 20s
  const genDev = sim.labDevices.find((d) => d.kind === 'backup_generator')!;
  player.x = genDev.x;
  player.z = genDev.z;
  player.climbY = genDev.floorY ?? 7.2;
  sim.updateFirstPersonPlayer(0.1, 0, 0, false, true, false, false, 0, 0);
  assert.equal(sim.labPowerRestored, true);
  assert.equal(sim.extractionApc.warmupDuration, LAB_APC_FAST_WARMUP_SECONDS);
  assert.equal(LAB_APC_WARMUP_SECONDS, 35);

  // Ignite G0 APC-01, board & drive East out tunnel
  player.x = LAB_APC_START_X - 3.8;
  player.z = LAB_APC_START_Z;
  player.climbY = LAB_APC_Y;
  sim.updateFirstPersonPlayer(0.1, 0, 0, false, true, false, false, -Math.PI * 0.5, 0);
  assert.equal(sim.extractionApc.state, 'WARMING_UP');

  for (let i = 0; i < 205; i++) {
    player.health = 800;
    sim.updateFirstPersonPlayer(0.1, 0, 0, false, false, false, false, -Math.PI * 0.5, 0);
    sim.step(0.1);
  }
  assert.equal(sim.extractionApc.state, 'BOARDING');
  sim.updateFirstPersonPlayer(0.1, 0, 0, false, true, false, false, -Math.PI * 0.5, 0);
  assert.equal(sim.extractionApc.state, 'DEPARTING');

  const tunnelZmb = s.createAgent('infected', LAB_TUNNEL_GATE_X + 2, LAB_APC_START_Z, false, 'standard');
  tunnelZmb.climbY = LAB_APC_Y;
  s.pushAgent(tunnelZmb);

  for (let i = 0; i < 80 && sim.extractionApc.state !== 'ESCAPED'; i++) {
    sim.updateFirstPersonPlayer(0.1, 0, 0, false, false, false, false, -Math.PI * 0.5, 0);
    sim.step(0.1);
  }
  assert.equal(tunnelZmb.isAlive, false);
  assert.equal(sim.extractionApc.state, 'ESCAPED');
  assert.ok(sim.extractionApc.x >= LAB_EXIT_X);
  assert.equal(sim.firstPerson.outcome, 'ESCAPED');

  // 30s Breach Siege smoke check
  const siegeSim = new OutbreakSimulation(makeBsl4Config('breach_siege', 'bsl4-siege-30s'));
  for (let i = 0; i < 300; i++) siegeSim.step(0.1);
  assert.ok(siegeSim.simTime >= 29.9);
  for (const agent of siegeSim.agents) {
    assert.ok(Number.isFinite(agent.x) && Number.isFinite(agent.z) && Number.isFinite(agent.climbY));
  }
});
