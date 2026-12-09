import * as THREE from 'three';
import {
  ActiveQuestionState,
  ChapterFilterId,
  CharacterLoadout,
  DifficultyId,
  GamePhase,
  HeadwearId,
  LaneIndex,
  LiveHudSnapshot,
  MathQuestion,
  TimeModeId,
} from '../types';
import { DIFFICULTIES, getQuestionsForFilter, getSpeedBonusInfo } from '../data/questions';
import {
  DEFAULT_LOADOUT,
  getActiveAuraColors,
  HAIR_COLOR_HEX,
  OUTFIT_PALETTES,
} from '../data/cosmetics';
import { soundFX } from '../utils/audio';

const LANE_X: [number, number, number] = [-2.6, 0, 2.6];
const RAINBOW_HEX = [0xec4899, 0xf59e0b, 0x22c55e, 0x38bdf8, 0xa855f7];
const CYCLE_HALF_PERIOD_SEC = 60; // Switch Day <-> Night every 60 seconds (1 minute)

interface ObstacleEntity {
  mesh: THREE.Group;
  lane: LaneIndex;
  kind: 'hurdle';
  hit: boolean;
}

interface StarEntity {
  mesh: THREE.Mesh;
  lane: LaneIndex;
  baseY: number;
  collected: boolean;
  phase: number;
}

interface ParticleBurst {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  baseScale: number;
}

interface GateTriplet {
  group: THREE.Group;
  portals: [THREE.Mesh, THREE.Mesh, THREE.Mesh];
  textures: THREE.CanvasTexture[];
  spawnZ: number;
  resolved: boolean;
}

export interface RunnerCallbacks {
  onHudUpdate: (snapshot: LiveHudSnapshot) => void;
  onPhaseChange: (phase: GamePhase) => void;
  onToast: (text: string, tone: 'success' | 'warning' | 'info') => void;
  onCoinsEarned: (amount: number) => void;
  onQuestionAnswered: (chapter: 1 | 2 | 3 | 4 | 5, isCorrect: boolean) => void;
  onRunFinished: (summary: {
    victory: boolean;
    score: number;
    stars: number;
    coinsEarned: number;
    correct: number;
    attempted: number;
    maxCombo: number;
  }) => void;
}

export class RunnerScene {
  private container: HTMLElement;
  private callbacks: RunnerCallbacks;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private animFrameId = 0;
  private clock = new THREE.Clock();

  // Lighting & Day/Night Atmosphere
  private hemiLight!: THREE.HemisphereLight;
  private dirLight!: THREE.DirectionalLight;
  private playerNightLight!: THREE.PointLight;
  private skyBgColor = new THREE.Color(0xfff1e6);
  private fogRef!: THREE.Fog;
  private moonGroup!: THREE.Group;
  private moonDiscMat!: THREE.MeshBasicMaterial;
  private moonGlowMat!: THREE.MeshBasicMaterial;
  private skyStarsMat!: THREE.PointsMaterial;

  // Dynamic environment materials that react to Day/Night
  private groundMat!: THREE.MeshStandardMaterial;
  private walkMat!: THREE.MeshStandardMaterial;
  private cloudMat!: THREE.MeshStandardMaterial;
  private windowMat!: THREE.MeshStandardMaterial;
  private shopGlassMat!: THREE.MeshStandardMaterial;
  private lampBulbMat!: THREE.MeshStandardMaterial;
  private lampHaloMat!: THREE.MeshBasicMaterial;

  private timeMode: TimeModeId = 'cycle';
  private cycleElapsed = 0;
  private nightBlend = 0; // 0 = Day, 1 = Night

  // Scenery groups
  private worldChunks: THREE.Group[] = [];
  private stripeMarkers: THREE.Mesh[] = [];
  private curbBlocks: THREE.Mesh[] = [];
  private clouds: THREE.Group[] = [];

  // Player & Customizable Materials/Meshes
  private playerGroup: THREE.Group;
  private playerBodyGroup: THREE.Group;
  private torsoMat!: THREE.MeshStandardMaterial;
  private trimMat!: THREE.MeshStandardMaterial;
  private pantsMat!: THREE.MeshStandardMaterial;
  private hairMat!: THREE.MeshStandardMaterial;

  private leftArm!: THREE.Mesh;
  private rightArm!: THREE.Mesh;
  private leftLeg!: THREE.Mesh;
  private rightLeg!: THREE.Mesh;

  private capeMesh!: THREE.Mesh;
  private scarfGroup!: THREE.Group;
  private haloMesh!: THREE.Mesh;
  private headwearGroups!: Record<HeadwearId, THREE.Group>;

  // Non-obstructive Item Ground Aura & Special Effects
  private groundAuraGroup!: THREE.Group;
  private outerAuraRingMat!: THREE.MeshBasicMaterial;
  private innerAuraRingMat!: THREE.MeshBasicMaterial;
  private groundGlowMat!: THREE.MeshBasicMaterial;
  private outerAuraRing!: THREE.Mesh;
  private innerAuraRing!: THREE.Mesh;
  private ankleSparksGroup!: THREE.Group;
  private ankleSparkMats: THREE.MeshBasicMaterial[] = [];

  private leftWingGroup!: THREE.Group;
  private rightWingGroup!: THREE.Group;
  private wingsRoot!: THREE.Group;
  private iceRingGroup!: THREE.Group;
  private orbitOrbsGroup!: THREE.Group;

  // Chaser Dog
  private dogGroup: THREE.Group;
  private dogLegs: THREE.Mesh[] = [];
  private dogTail!: THREE.Mesh;

  // Dynamic entities
  private obstacles: ObstacleEntity[] = [];
  private stars: StarEntity[] = [];
  private particles: ParticleBurst[] = [];
  private activeGate: GateTriplet | null = null;

  // Shared geometries/materials
  private starGeo = new THREE.OctahedronGeometry(0.42, 0);
  private starMat = new THREE.MeshStandardMaterial({
    color: 0xffb800,
    emissive: 0xff8c00,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.35,
  });
  private particleGeo = new THREE.OctahedronGeometry(0.11, 0);

  // Game state
  private phase: GamePhase = 'menu';
  private loadout: CharacterLoadout = { ...DEFAULT_LOADOUT };
  private difficultyId: DifficultyId = 'medium';
  private chapterFilter: ChapterFilterId = 'all';

  private currentLane: LaneIndex = 1;
  private playerX = 0;
  private playerY = 0;
  private playerVy = 0;
  private isJumping = false;
  private slideTimer = 0;

  private distanceUntilNextWave = 26;
  private trailSpawnAccum = 0;
  private wardrobeSpinImpulse = 0;
  private wardrobeSpinAngle = 0;

  private runTime = 0;
  private score = 0;
  private hearts = 7;
  private maxHearts = 7;
  private combo = 0;
  private maxCombo = 0;
  private multiplier = 1;
  private starsInRun = 0;
  private coinsEarnedInRun = 0;
  private correctInRun = 0;
  private attemptedInRun = 0;

  private chaserDistance = 100;
  private slowMoEnergy = 100;
  private slowMoActive = false;
  private isDashing = false;
  private turboTimer = 0;
  private turboGraceTimer = 0;
  private currentSpeedMultiplier = 1;

  private runQuestions: MathQuestion[] = [];
  private questionCursor = 0;
  private activeQuestion: ActiveQuestionState | null = null;
  private hudSyncAccum = 0;

  constructor(container: HTMLElement, callbacks: RunnerCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = this.skyBgColor;
    this.fogRef = new THREE.Fog(0xfff1e6, 48, 134);
    this.scene.fog = this.fogRef;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 185);
    this.camera.position.set(0, 4.9, 9.6);
    this.camera.lookAt(0, 1.3, -10);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this.setupLightsAndNightSky();
    this.setupStaticRoad();
    this.setupSculptedScenery();

    this.playerGroup = new THREE.Group();
    this.playerBodyGroup = new THREE.Group();
    this.playerGroup.add(this.playerBodyGroup);
    this.buildCutePlayer();
    this.applyLoadoutToMeshes();
    this.scene.add(this.playerGroup);

    this.dogGroup = new THREE.Group();
    this.buildInspectorDog();
    this.dogGroup.position.set(0, 0, 3.8);
    this.scene.add(this.dogGroup);

    window.addEventListener('resize', this.handleResize);
    this.clock.start();
    this.animate();
  }

  private setupLightsAndNightSky() {
    this.hemiLight = new THREE.HemisphereLight(0xfffaf5, 0xffd7ba, 1.18);
    this.hemiLight.position.set(0, 25, 0);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xfff6ed, 1.35);
    this.dirLight.position.set(14, 26, 16);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 1024;
    this.dirLight.shadow.mapSize.height = 1024;
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 85;
    const d = 24;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0008;
    this.scene.add(this.dirLight);

    // Subtle warm spotlight following player at night so outfits & hurdles stay vivid
    this.playerNightLight = new THREE.PointLight(0xffe0b2, 0, 16);
    this.playerNightLight.position.set(0, 3.6, 2.2);
    this.scene.add(this.playerNightLight);

    // Night Sky Moon
    this.moonGroup = new THREE.Group();
    this.moonGroup.position.set(19, 25, -110);
    this.moonDiscMat = new THREE.MeshBasicMaterial({
      color: 0xfffbeb,
      transparent: true,
      opacity: 0,
      fog: false,
    });
    const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(3.4, 20, 18), this.moonDiscMat);
    this.moonGlowMat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const moonGlow = new THREE.Mesh(new THREE.CircleGeometry(7.2, 28), this.moonGlowMat);
    this.moonGroup.add(moonDisc, moonGlow);
    this.scene.add(this.moonGroup);

    // Twinkling Night Starfield
    const starCount = 200;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 180;
      positions[i * 3 + 1] = 14 + Math.random() * 44;
      positions[i * 3 + 2] = -15 - Math.random() * 140;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.skyStarsMat = new THREE.PointsMaterial({
      color: 0xfff8dc,
      size: 0.65,
      transparent: true,
      opacity: 0,
      fog: false,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starPoints = new THREE.Points(starsGeo, this.skyStarsMat);
    this.scene.add(starPoints);
  }

  private setupStaticRoad() {
    const groundGeo = new THREE.PlaneGeometry(180, 230);
    this.groundMat = new THREE.MeshStandardMaterial({ color: 0xffe6d4, roughness: 0.95 });
    const ground = new THREE.Mesh(groundGeo, this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.04, -80);
    ground.receiveShadow = true;
    this.scene.add(ground);

    const walkGeo = new THREE.BoxGeometry(5.8, 0.16, 210);
    this.walkMat = new THREE.MeshStandardMaterial({ color: 0xfff5ed, roughness: 0.85 });
    const leftWalk = new THREE.Mesh(walkGeo, this.walkMat);
    leftWalk.position.set(-7.25, 0.05, -80);
    leftWalk.receiveShadow = true;
    const rightWalk = leftWalk.clone();
    rightWalk.position.x = 7.25;
    this.scene.add(leftWalk, rightWalk);

    const roadGeo = new THREE.PlaneGeometry(8.6, 210);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x282a36, roughness: 0.82 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.01, -80);
    road.receiveShadow = true;
    this.scene.add(road);

    const dashGeo = new THREE.PlaneGeometry(0.14, 1.9);
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xfff7f0 });
    for (let i = 0; i < 38; i++) {
      const z = 14 - i * 4.2;
      for (const lx of [-1.3, 1.3]) {
        const dash = new THREE.Mesh(dashGeo, dashMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(lx, 0.025, z);
        this.scene.add(dash);
        this.stripeMarkers.push(dash);
      }
    }

    const curbGeo = new THREE.BoxGeometry(0.36, 0.2, 2.1);
    const orangeCurbMat = new THREE.MeshStandardMaterial({ color: 0xff6b2b, roughness: 0.6 });
    const whiteCurbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });

    for (let i = 0; i < 76; i++) {
      const z = 15 - i * 2.1;
      const mat = i % 2 === 0 ? orangeCurbMat : whiteCurbMat;
      const leftCurb = new THREE.Mesh(curbGeo, mat);
      leftCurb.position.set(-4.35, 0.1, z);
      leftCurb.receiveShadow = true;
      const rightCurb = new THREE.Mesh(curbGeo, mat);
      rightCurb.position.set(4.35, 0.1, z);
      rightCurb.receiveShadow = true;
      this.scene.add(leftCurb, rightCurb);
      this.curbBlocks.push(leftCurb, rightCurb);
    }
  }

  /**
   * Sculpted stylized 3D architectural buildings, lush multi-layered trees in brick planters,
   * and charming streetlamps that light up automatically at night.
   */
  private setupSculptedScenery() {
    const wallColors = [0xffffff, 0xfff7f0, 0xffeedd, 0xf8fafc];
    const accentColors = [0xff6b2b, 0xf97316, 0xea580c, 0xfb923c];
    const foliagePalettes = [
      [0xff6e30, 0xff8c42, 0xffad66],
      [0xf97316, 0xfb923c, 0xfdba74],
      [0xff5c2b, 0xff7f50, 0xffa07a],
    ];

    const stonePlinthMat = new THREE.MeshStandardMaterial({ color: 0xe7dfd8, roughness: 0.85 });
    const trimWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const darkIronMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.4,
      metalness: 0.5,
    });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c4d32, roughness: 0.82 });
    const planterBrickMat = new THREE.MeshStandardMaterial({ color: 0xd6bfa9, roughness: 0.85 });
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.75 });
    const blossomMat = new THREE.MeshStandardMaterial({
      color: 0xfff3c4,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.3,
      roughness: 0.4,
    });

    this.windowMat = new THREE.MeshStandardMaterial({
      color: 0xffe8cc,
      emissive: 0xffb35c,
      emissiveIntensity: 0.18,
      roughness: 0.3,
    });

    this.shopGlassMat = new THREE.MeshStandardMaterial({
      color: 0xfff0d6,
      emissive: 0xff9e44,
      emissiveIntensity: 0.25,
      roughness: 0.25,
    });

    this.lampBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      emissive: 0xffca63,
      emissiveIntensity: 0.15,
      roughness: 0.2,
    });

    this.lampHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffcf70,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // Shared geometries for sculpted details
    const pilasterGeo = new THREE.BoxGeometry(0.24, 1, 0.24);
    const winFrameGeo = new THREE.BoxGeometry(0.14, 0.92, 0.82);
    const winGlassGeo = new THREE.BoxGeometry(0.17, 0.74, 0.64);
    const winSillGeo = new THREE.BoxGeometry(0.26, 0.1, 0.92);
    const awningRibGeo = new THREE.BoxGeometry(0.95, 0.22, 0.64);

    const planterOuterGeo = new THREE.CylinderGeometry(0.72, 0.66, 0.32, 10);
    const planterGrassGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.35, 10);
    const foliageMainGeo = new THREE.DodecahedronGeometry(0.92, 1);
    const foliageMidGeo = new THREE.DodecahedronGeometry(0.7, 1);
    const foliageSmallGeo = new THREE.DodecahedronGeometry(0.52, 1);
    const budGeo = new THREE.OctahedronGeometry(0.1, 0);

    for (let i = 0; i < 16; i++) {
      const chunk = new THREE.Group();
      chunk.position.z = 12 - i * 9.5;

      for (const side of [-1, 1]) {
        const styleIdx = (i + (side > 0 ? 1 : 0)) % 3;
        const bWidth = 4.0 + (i % 3) * 0.55;
        const bHeight = 5.4 + ((i + (side > 0 ? 2 : 0)) % 4) * 1.55;
        const bDepth = 5.2;
        const centerX = side * (9.35 + bWidth * 0.3);
        const roadFaceX = centerX - side * (bWidth / 2);

        const wallMat = new THREE.MeshStandardMaterial({
          color: wallColors[(i + (side > 0 ? 2 : 0)) % wallColors.length],
          roughness: 0.72,
        });
        const accentMat = new THREE.MeshStandardMaterial({
          color: accentColors[(i + (side > 0 ? 1 : 0)) % accentColors.length],
          roughness: 0.5,
        });

        // 1. Stone foundation plinth
        const plinth = new THREE.Mesh(
          new THREE.BoxGeometry(bWidth + 0.28, 0.48, bDepth + 0.28),
          stonePlinthMat
        );
        plinth.position.set(centerX, 0.24, 0);
        plinth.receiveShadow = true;
        chunk.add(plinth);

        // 2. Main building body
        const building = new THREE.Mesh(new THREE.BoxGeometry(bWidth, bHeight, bDepth), wallMat);
        building.position.set(centerX, bHeight / 2 + 0.24, 0);
        building.castShadow = true;
        building.receiveShadow = true;
        chunk.add(building);

        // Corner pilasters (vertical architectural columns)
        for (const pz of [-bDepth / 2 + 0.08, bDepth / 2 - 0.08]) {
          const pilaster = new THREE.Mesh(pilasterGeo, trimWhiteMat);
          pilaster.scale.y = bHeight;
          pilaster.position.set(roadFaceX, bHeight / 2 + 0.24, pz);
          chunk.add(pilaster);
        }

        // Mid-facade cornice band
        const midCornice = new THREE.Mesh(
          new THREE.BoxGeometry(bWidth + 0.22, 0.18, bDepth + 0.22),
          trimWhiteMat
        );
        midCornice.position.set(centerX, 2.55, 0);
        chunk.add(midCornice);

        // 3. Ground-floor Café / Boutique Shopfront + Striped Awning
        const shopWindow = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 1.45, bDepth * 0.56),
          this.shopGlassMat
        );
        shopWindow.position.set(roadFaceX - side * 0.02, 1.18, 0);
        chunk.add(shopWindow);

        // Striped 5-rib café awning
        const numStripes = 5;
        for (let s = 0; s < numStripes; s++) {
          const sz = -1.28 + s * 0.64;
          const rib = new THREE.Mesh(
            awningRibGeo,
            s % 2 === 0 ? accentMat : trimWhiteMat
          );
          rib.position.set(roadFaceX - side * 0.38, 2.08, sz);
          rib.rotation.z = side * 0.26;
          rib.castShadow = true;
          chunk.add(rib);
        }

        // 4. Framed Windows with sills
        const rows = Math.min(3, Math.floor((bHeight - 2.4) / 1.55));
        for (let r = 0; r < rows; r++) {
          const wy = 3.35 + r * 1.5;
          for (const wz of [-1.25, 1.25]) {
            const frame = new THREE.Mesh(winFrameGeo, trimWhiteMat);
            frame.position.set(roadFaceX - side * 0.02, wy, wz);
            const pane = new THREE.Mesh(winGlassGeo, this.windowMat);
            pane.position.set(roadFaceX - side * 0.03, wy, wz);
            const sill = new THREE.Mesh(winSillGeo, accentMat);
            sill.position.set(roadFaceX - side * 0.07, wy - 0.46, wz);
            chunk.add(frame, pane, sill);
          }
        }

        // 5. Varied Architectural Rooftops
        const roofBaseY = bHeight + 0.24;
        const roofCornice = new THREE.Mesh(
          new THREE.BoxGeometry(bWidth + 0.38, 0.34, bDepth + 0.38),
          accentMat
        );
        roofCornice.position.set(centerX, roofBaseY + 0.17, 0);
        chunk.add(roofCornice);

        if (styleIdx === 0) {
          // Setback Penthouse + Skylight tower
          const pent = new THREE.Mesh(
            new THREE.BoxGeometry(bWidth * 0.65, 1.25, bDepth * 0.62),
            wallMat
          );
          pent.position.set(centerX, roofBaseY + 0.92, 0);
          pent.castShadow = true;
          const pentCap = new THREE.Mesh(
            new THREE.BoxGeometry(bWidth * 0.72, 0.22, bDepth * 0.68),
            accentMat
          );
          pentCap.position.set(centerX, roofBaseY + 1.62, 0);
          chunk.add(pent, pentCap);
        } else if (styleIdx === 1) {
          // Charming 4-sided pitched Mansard/Gable Roof
          const pyramidRoof = new THREE.Mesh(
            new THREE.ConeGeometry(bWidth * 0.66, 1.75, 4),
            accentMat
          );
          pyramidRoof.rotation.y = Math.PI / 4;
          pyramidRoof.position.set(centerX, roofBaseY + 1.18, 0);
          pyramidRoof.castShadow = true;
          chunk.add(pyramidRoof);
        } else {
          // Parapet terrace + cute circular water tower
          const parapet = new THREE.Mesh(
            new THREE.BoxGeometry(bWidth + 0.14, 0.48, bDepth + 0.14),
            trimWhiteMat
          );
          parapet.position.set(centerX, roofBaseY + 0.52, 0);
          const tank = new THREE.Mesh(
            new THREE.CylinderGeometry(0.55, 0.55, 0.95, 12),
            stonePlinthMat
          );
          tank.position.set(centerX, roofBaseY + 1.1, -0.8);
          const tankRoof = new THREE.Mesh(new THREE.ConeGeometry(0.65, 0.5, 12), accentMat);
          tankRoof.position.set(centerX, roofBaseY + 1.8, -0.8);
          chunk.add(parapet, tank, tankRoof);
        }

        // 6. Sculpted Multi-Layered Sidewalk Tree in Brick Planter
        const treeGroup = new THREE.Group();
        treeGroup.position.set(side * 5.95, 0.12, 2.8);

        const planter = new THREE.Mesh(planterOuterGeo, planterBrickMat);
        planter.position.y = 0.16;
        planter.receiveShadow = true;
        const grass = new THREE.Mesh(planterGrassGeo, grassMat);
        grass.position.y = 0.18;
        treeGroup.add(planter, grass);

        // Tapered trunk + 2 sculpted branches
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.26, 1.45, 10), trunkMat);
        trunk.position.y = 0.85;
        trunk.castShadow = true;
        const branchL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.72, 8), trunkMat);
        branchL.position.set(-0.24 * side, 1.42, 0.1);
        branchL.rotation.z = side * 0.55;
        const branchR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.65, 8), trunkMat);
        branchR.position.set(0.22 * side, 1.5, -0.14);
        branchR.rotation.z = -side * 0.48;
        treeGroup.add(trunk, branchL, branchR);

        // 3-tone faceted lush foliage clusters
        const pal = foliagePalettes[(i + (side > 0 ? 1 : 0)) % foliagePalettes.length];
        const fMat1 = new THREE.MeshStandardMaterial({
          color: pal[0],
          roughness: 0.62,
          flatShading: true,
        });
        const fMat2 = new THREE.MeshStandardMaterial({
          color: pal[1],
          roughness: 0.6,
          flatShading: true,
        });
        const fMat3 = new THREE.MeshStandardMaterial({
          color: pal[2],
          roughness: 0.58,
          flatShading: true,
        });

        const cCenter = new THREE.Mesh(foliageMainGeo, fMat1);
        cCenter.position.set(0, 2.05, 0);
        cCenter.castShadow = true;

        const cTop = new THREE.Mesh(foliageMidGeo, fMat3);
        cTop.position.set(0.12 * side, 2.72, 0.08);
        cTop.castShadow = true;

        const cLeft = new THREE.Mesh(foliageMidGeo, fMat2);
        cLeft.position.set(-0.52 * side, 1.88, 0.22);
        cLeft.castShadow = true;

        const cRight = new THREE.Mesh(foliageSmallGeo, fMat2);
        cRight.position.set(0.5 * side, 1.92, -0.25);

        const cFront = new THREE.Mesh(foliageSmallGeo, fMat3);
        cFront.position.set(-0.18 * side, 1.72, -0.52);

        treeGroup.add(cCenter, cTop, cLeft, cRight, cFront);

        // Cute blossom / golden fruit accents on canopy
        const budOffsets: [number, number, number][] = [
          [-0.65 * side, 2.05, 0.45],
          [0.35 * side, 2.55, 0.42],
          [-0.25 * side, 1.78, -0.78],
        ];
        budOffsets.forEach(([bx, by, bz]) => {
          const bud = new THREE.Mesh(budGeo, blossomMat);
          bud.position.set(bx, by, bz);
          treeGroup.add(bud);
        });

        chunk.add(treeGroup);

        // 7. Sidewalk Vintage Streetlamp (glows warm golden at night!)
        const lampGroup = new THREE.Group();
        lampGroup.position.set(side * 5.25, 0.12, -1.9);

        const lampBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.22, 0.45, 10),
          darkIronMat
        );
        lampBase.position.y = 0.22;
        const lampPole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.085, 3.05, 10),
          darkIronMat
        );
        lampPole.position.y = 1.75;
        lampPole.castShadow = true;

        const lampArm = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 0.07), darkIronMat);
        lampArm.position.set(-side * 0.28, 3.24, 0);

        const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 10), darkIronMat);
        lanternCap.position.set(-side * 0.56, 3.26, 0);

        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), this.lampBulbMat);
        bulb.position.set(-side * 0.56, 3.06, 0);

        const bulbHalo = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), this.lampHaloMat);
        bulbHalo.position.set(-side * 0.56, 3.06, 0);

        lampGroup.add(lampBase, lampPole, lampArm, lanternCap, bulb, bulbHalo);
        chunk.add(lampGroup);
      }

      this.scene.add(chunk);
      this.worldChunks.push(chunk);
    }

    // Fluffy sculpted clouds
    this.cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
    for (let i = 0; i < 10; i++) {
      const cloud = new THREE.Group();
      const s1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5, 1), this.cloudMat);
      const s2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), this.cloudMat);
      s2.position.set(1.25, -0.15, 0.2);
      const s3 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 1), this.cloudMat);
      s3.position.set(-1.2, -0.2, -0.1);
      cloud.add(s1, s2, s3);
      cloud.position.set((i % 2 === 0 ? -1 : 1) * (8 + (i % 4) * 5), 12 + (i % 3) * 2.2, -i * 14);
      this.scene.add(cloud);
      this.clouds.push(cloud);
    }
  }

  private buildCutePlayer() {
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe1c9, roughness: 0.6 });
    this.torsoMat = new THREE.MeshStandardMaterial({ color: 0xff6426, roughness: 0.45, metalness: 0.1 });
    this.trimMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
    this.pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2028, roughness: 0.6 });
    this.hairMat = new THREE.MeshStandardMaterial({ color: 0x3b2820, roughness: 0.55 });

    const darkEyeMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.25 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const blushMat = new THREE.MeshStandardMaterial({ color: 0xff8fa3, roughness: 0.6 });

    // Torso
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.42, 8, 16), this.torsoMat);
    torso.position.y = 1.02;
    torso.castShadow = true;
    this.playerBodyGroup.add(torso);

    // Chest pocket / emblem
    const pocket = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), this.trimMat);
    pocket.scale.set(1.12, 0.78, 0.52);
    pocket.position.set(0, 0.98, -0.26);
    this.playerBodyGroup.add(pocket);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 18), this.trimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 1.32, 0);
    this.playerBodyGroup.add(collar);

    // Royal Cape
    const capeGeo = new THREE.BoxGeometry(0.76, 1.05, 0.06);
    const capeMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.5,
      side: THREE.DoubleSide,
    });
    this.capeMesh = new THREE.Mesh(capeGeo, capeMat);
    this.capeMesh.position.set(0, 0.85, 0.38);
    this.capeMesh.rotation.x = 0.28;
    this.capeMesh.visible = false;
    this.playerBodyGroup.add(this.capeMesh);

    // Ninja Scarf
    this.scarfGroup = new THREE.Group();
    const scarfMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x064e3b,
      emissiveIntensity: 0.35,
      roughness: 0.4,
    });
    const scarfNeck = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.075, 8, 16), scarfMat);
    scarfNeck.rotation.x = Math.PI / 2;
    scarfNeck.position.set(0, 1.34, 0);
    const tailL = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.48, 6, 8), scarfMat);
    tailL.position.set(-0.14, 1.15, 0.44);
    tailL.rotation.x = 0.85;
    const tailR = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.42, 6, 8), scarfMat);
    tailR.position.set(0.14, 1.18, 0.42);
    tailR.rotation.x = 0.78;
    this.scarfGroup.add(scarfNeck, tailL, tailR);
    this.scarfGroup.visible = false;
    this.playerBodyGroup.add(this.scarfGroup);

    // Head & Hair
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.76;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 18), skinMat);
    head.castShadow = true;
    headGroup.add(head);

    const hairBack = new THREE.Mesh(
      new THREE.SphereGeometry(0.485, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.65),
      this.hairMat
    );
    hairBack.rotation.x = -0.24;
    headGroup.add(hairBack);

    const bangCenter = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.18, 6, 10), this.hairMat);
    bangCenter.position.set(0, 0.24, -0.41);
    bangCenter.rotation.z = 0.12;
    const bangL = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.16, 6, 10), this.hairMat);
    bangL.position.set(-0.2, 0.22, -0.38);
    bangL.rotation.z = -0.32;
    const bangR = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.16, 6, 10), this.hairMat);
    bangR.position.set(0.2, 0.22, -0.38);
    bangR.rotation.z = 0.32;
    headGroup.add(bangCenter, bangL, bangR);

    for (const side of [-1, 1]) {
      const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.26, 6, 10), this.hairMat);
      sideLock.position.set(side * 0.42, -0.02, -0.14);
      headGroup.add(sideLock);
    }

    const hairTuft = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), this.hairMat);
    hairTuft.position.set(0, 0.04, 0.48);
    headGroup.add(hairTuft);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), darkEyeMat);
      eye.position.set(side * 0.17, 0.01, -0.42);
      const shine = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), whiteMat);
      shine.position.set(side * 0.19, 0.035, -0.475);
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), blushMat);
      cheek.scale.set(1.25, 0.72, 0.5);
      cheek.position.set(side * 0.28, -0.1, -0.38);
      headGroup.add(eye, shine, cheek);
    }

    // Headwear Models
    const orangeEarMat = new THREE.MeshStandardMaterial({ color: 0xff5c1a, roughness: 0.45 });
    const pinkInnerMat = new THREE.MeshStandardMaterial({ color: 0xffa6b8, roughness: 0.5 });

    const catGroup = new THREE.Group();
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.42, 12), orangeEarMat);
      ear.position.set(side * 0.28, 0.48, 0);
      ear.rotation.z = -side * 0.34;
      ear.castShadow = true;
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.25, 10), pinkInnerMat);
      inner.position.set(side * 0.28, 0.46, -0.05);
      inner.rotation.z = -side * 0.34;
      catGroup.add(ear, inner);
    }

    const bunnyGroup = new THREE.Group();
    const bunnyWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffaf6, roughness: 0.45 });
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.52, 8, 12), bunnyWhiteMat);
      ear.position.set(side * 0.21, 0.68, 0);
      ear.rotation.z = -side * 0.14;
      ear.castShadow = true;
      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.36, 6, 10), pinkInnerMat);
      inner.position.set(side * 0.21, 0.68, -0.06);
      inner.rotation.z = -side * 0.14;
      bunnyGroup.add(ear, inner);
    }

    const capGroup = new THREE.Group();
    const capDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.495, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
      orangeEarMat
    );
    capDome.position.y = 0.06;
    capDome.castShadow = true;
    const capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.45), orangeEarMat);
    capBrim.position.set(0, 0.12, -0.44);
    capBrim.rotation.x = 0.12;
    const capButton = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), whiteMat);
    capButton.position.set(0, 0.55, 0);
    capGroup.add(capDome, capBrim, capButton);

    const headphonesGroup = new THREE.Group();
    const cyberBandMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 });
    const neonCyanMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    });
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.51, 0.055, 10, 24, Math.PI),
      cyberBandMat
    );
    band.position.set(0, 0.04, 0);
    headphonesGroup.add(band);
    for (const side of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 16), cyberBandMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.51, 0.02, 0);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 8, 16), neonCyanMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(side * 0.58, 0.02, 0);
      headphonesGroup.add(cup, ring);
    }

    const crownGroup = new THREE.Group();
    const goldCrownMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xb45309,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.65,
    });
    const rubyMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.5,
      roughness: 0.2,
    });
    const crownBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.33, 0.22, 18),
      goldCrownMat
    );
    crownBase.position.y = 0.5;
    crownGroup.add(crownBase);
    for (let p = 0; p < 6; p++) {
      const ang = (p / 6) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 8), goldCrownMat);
      spike.position.set(Math.cos(ang) * 0.31, 0.69, Math.sin(ang) * 0.31);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), rubyMat);
      gem.position.set(Math.cos(ang) * 0.35, 0.5, Math.sin(ang) * 0.35);
      crownGroup.add(spike, gem);
    }

    const haloGroup = new THREE.Group();
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.15,
    });
    this.haloMesh = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.055, 12, 28), haloMat);
    this.haloMesh.rotation.x = Math.PI / 2 - 0.15;
    this.haloMesh.position.y = 0.76;
    haloGroup.add(this.haloMesh);

    const wizardGroup = new THREE.Group();
    const wizPurpleMat = new THREE.MeshStandardMaterial({
      color: 0x6d28d9,
      emissive: 0x3b0764,
      emissiveIntensity: 0.3,
      roughness: 0.5,
    });
    const wizBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.06, 22), wizPurpleMat);
    wizBrim.position.y = 0.38;
    const wizBand = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.41, 0.11, 18), goldCrownMat);
    wizBand.position.y = 0.45;
    const wizCone = new THREE.Mesh(new THREE.ConeGeometry(0.39, 0.85, 18), wizPurpleMat);
    wizCone.position.set(0, 0.88, 0.05);
    wizCone.rotation.x = -0.18;
    const wizStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), haloMat);
    wizStar.position.set(0, 1.3, 0.14);
    wizardGroup.add(wizBrim, wizBand, wizCone, wizStar);

    headGroup.add(
      catGroup,
      bunnyGroup,
      capGroup,
      headphonesGroup,
      crownGroup,
      haloGroup,
      wizardGroup
    );
    this.headwearGroups = {
      cat: catGroup,
      bunny: bunnyGroup,
      cap: capGroup,
      headphones: headphonesGroup,
      crown: crownGroup,
      halo: haloGroup,
      wizard: wizardGroup,
    };
    this.playerBodyGroup.add(headGroup);

    // Arms & Legs
    const armGeo = new THREE.CapsuleGeometry(0.11, 0.34, 6, 10);
    this.leftArm = new THREE.Mesh(armGeo, this.torsoMat);
    this.leftArm.position.set(-0.48, 1.06, 0);
    this.leftArm.castShadow = true;
    this.rightArm = new THREE.Mesh(armGeo, this.torsoMat);
    this.rightArm.position.set(0.48, 1.06, 0);
    this.rightArm.castShadow = true;
    this.playerBodyGroup.add(this.leftArm, this.rightArm);

    const legGeo = new THREE.CapsuleGeometry(0.13, 0.34, 6, 10);
    this.leftLeg = new THREE.Mesh(legGeo, this.pantsMat);
    this.leftLeg.position.set(-0.19, 0.36, 0);
    this.leftLeg.castShadow = true;
    this.rightLeg = new THREE.Mesh(legGeo, this.pantsMat);
    this.rightLeg.position.set(0.19, 0.36, 0);
    this.rightLeg.castShadow = true;
    this.playerBodyGroup.add(this.leftLeg, this.rightLeg);

    // Build Non-Obstructive Ground Auras & Special Effects
    this.buildNonObstructiveAuras();
  }

  /**
   * Non-obstructive item aura system:
   * Sits flat on the ground around the character's feet (AdditiveBlending, depthWrite=false)
   * with delicate low-profile ankle sparks so EVERY purchased item radiates an aura
   * without blocking 1 pixel of the road or hurdles ahead!
   */
  private buildNonObstructiveAuras() {
    this.groundAuraGroup = new THREE.Group();
    this.groundAuraGroup.position.y = 0.04;

    this.groundGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff9f43,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const glowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), this.groundGlowMat);
    glowDisc.rotation.x = -Math.PI / 2;
    this.groundAuraGroup.add(glowDisc);

    this.outerAuraRingMat = new THREE.MeshBasicMaterial({
      color: 0xff6b2b,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.outerAuraRing = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 0.96, 8),
      this.outerAuraRingMat
    );
    this.outerAuraRing.rotation.x = -Math.PI / 2;
    this.groundAuraGroup.add(this.outerAuraRing);

    this.innerAuraRingMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.innerAuraRing = new THREE.Mesh(
      new THREE.RingGeometry(0.5, 0.62, 6),
      this.innerAuraRingMat
    );
    this.innerAuraRing.rotation.x = -Math.PI / 2;
    this.groundAuraGroup.add(this.innerAuraRing);

    // 4 tiny ankle-level orbiting crystal sparks (y = 0.14, never blocks view)
    this.ankleSparksGroup = new THREE.Group();
    this.ankleSparkMats = [];
    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2;
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.ankleSparkMats.push(mat);
      const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mat);
      spark.position.set(Math.cos(ang) * 0.88, 0.12, Math.sin(ang) * 0.88);
      this.ankleSparksGroup.add(spark);
    }
    this.groundAuraGroup.add(this.ankleSparksGroup);
    this.groundAuraGroup.visible = false;
    this.playerGroup.add(this.groundAuraGroup);

    // Compact, translucent Phoenix Wings (tucked neatly at waist/back, non-blocking!)
    this.wingsRoot = new THREE.Group();
    this.wingsRoot.position.set(0, 1.04, 0.3);
    this.leftWingGroup = new THREE.Group();
    this.rightWingGroup = new THREE.Group();

    const wingOuterMat = new THREE.MeshBasicMaterial({
      color: 0xff6b2b,
      transparent: true,
      opacity: 0.66,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wingInnerMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    for (const side of [-1, 1]) {
      const targetWing = side < 0 ? this.leftWingGroup : this.rightWingGroup;
      for (let f = 0; f < 4; f++) {
        const len = 0.56 - f * 0.09;
        const feather = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.06, len, 6, 10),
          f % 2 === 0 ? wingOuterMat : wingInnerMat
        );
        feather.position.set(side * (0.3 + f * 0.11), 0.16 - f * 0.11, 0.04);
        feather.rotation.z = -side * (0.76 + f * 0.17);
        targetWing.add(feather);
      }
    }
    this.wingsRoot.add(this.leftWingGroup, this.rightWingGroup);
    this.wingsRoot.visible = false;
    this.playerBodyGroup.add(this.wingsRoot);

    // Low-profile Ice Crystal Ground Rune (ice_crystal)
    this.iceRingGroup = new THREE.Group();
    this.iceRingGroup.position.y = 0.06;
    const iceMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerIce = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.025, 8, 32), iceMat);
    outerIce.rotation.x = Math.PI / 2;
    this.iceRingGroup.add(outerIce);

    for (let c = 0; c < 6; c++) {
      const ang = (c / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), iceMat);
      shard.position.set(Math.cos(ang) * 1.06, 0.1, Math.sin(ang) * 1.06);
      this.iceRingGroup.add(shard);
    }
    this.iceRingGroup.visible = false;
    this.playerGroup.add(this.iceRingGroup);

    // Low-altitude Guardian Star Orbs (waist/knee height, compact & translucent so view stays clear!)
    this.orbitOrbsGroup = new THREE.Group();
    this.orbitOrbsGroup.position.y = 0.62;
    const orbColors = [0xa855f7, 0xfbbf24, 0x38bdf8];
    orbColors.forEach((hex, idx) => {
      const ang = (idx / 3) * Math.PI * 2;
      const orbMat = new THREE.MeshBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const orbHolder = new THREE.Group();
      orbHolder.position.set(Math.cos(ang) * 0.92, 0, Math.sin(ang) * 0.92);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), orbMat);
      const miniRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.015, 8, 16), orbMat);
      miniRing.rotation.x = 0.8;
      orbHolder.add(core, miniRing);
      this.orbitOrbsGroup.add(orbHolder);
    });
    this.orbitOrbsGroup.visible = false;
    this.playerGroup.add(this.orbitOrbsGroup);
  }

  private buildInspectorDog() {
    const furMat = new THREE.MeshStandardMaterial({ color: 0xf6c28b, roughness: 0.65 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff5e8, roughness: 0.65 });
    const earMat = new THREE.MeshStandardMaterial({ color: 0xb9733c, roughness: 0.7 });
    const policeBlueMat = new THREE.MeshStandardMaterial({ color: 0x23314d, roughness: 0.45 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffb800, roughness: 0.3, metalness: 0.4 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.4 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 16), furMat);
    body.scale.set(1.05, 0.92, 1.22);
    body.position.set(0, 0.68, 0);
    body.castShadow = true;
    this.dogGroup.add(body);

    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), creamMat);
    chest.position.set(0, 0.64, -0.26);
    this.dogGroup.add(chest);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 16), furMat);
    head.position.set(0, 1.18, -0.44);
    head.castShadow = true;
    this.dogGroup.add(head);

    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), creamMat);
    snout.position.set(0, 1.1, -0.82);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), darkMat);
    nose.position.set(0, 1.16, -0.98);
    this.dogGroup.add(snout, nose);

    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.26, 6, 10), earMat);
      ear.position.set(side * 0.42, 1.16, -0.4);
      ear.rotation.z = side * 0.35;
      this.dogGroup.add(ear);
    }

    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.27, 0.18, 16), policeBlueMat);
    capBase.position.set(0, 1.62, -0.44);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.24), darkMat);
    visor.position.set(0, 1.54, -0.68);
    const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), goldMat);
    badge.position.set(0, 1.64, -0.73);
    this.dogGroup.add(capBase, visor, badge);

    const legGeo = new THREE.CapsuleGeometry(0.11, 0.22, 6, 8);
    const legPositions: [number, number][] = [
      [-0.28, -0.35],
      [0.28, -0.35],
      [-0.28, 0.35],
      [0.28, 0.35],
    ];
    this.dogLegs = legPositions.map(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, furMat);
      leg.position.set(lx, 0.24, lz);
      leg.castShadow = true;
      this.dogGroup.add(leg);
      return leg;
    });

    this.dogTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.25, 6, 8), creamMat);
    this.dogTail.position.set(0, 0.92, 0.64);
    this.dogTail.rotation.x = 0.6;
    this.dogGroup.add(this.dogTail);
  }

  private applyLoadoutToMeshes() {
    // 1. Headwear
    (Object.keys(this.headwearGroups) as HeadwearId[]).forEach((key) => {
      this.headwearGroups[key].visible = key === this.loadout.headwear;
    });

    // 2. Hair Color
    const hairCfg = HAIR_COLOR_HEX[this.loadout.hairColor] ?? HAIR_COLOR_HEX.choco;
    this.hairMat.color.setHex(hairCfg.color);
    this.hairMat.emissive.setHex(hairCfg.emissive);
    this.hairMat.emissiveIntensity = hairCfg.emissive ? 0.55 : 0;

    // 3. Outfit
    const outfitCfg = OUTFIT_PALETTES[this.loadout.outfit] ?? OUTFIT_PALETTES.orange_hoodie;
    this.torsoMat.color.setHex(outfitCfg.torsoColor);
    this.torsoMat.emissive.setHex(outfitCfg.torsoEmissive ?? 0x000000);
    this.torsoMat.emissiveIntensity = outfitCfg.torsoEmissive ? 0.45 : 0;
    this.trimMat.color.setHex(outfitCfg.trimColor);
    this.pantsMat.color.setHex(outfitCfg.pantsColor);

    this.capeMesh.visible = Boolean(outfitCfg.hasCape);
    if (outfitCfg.capeColor) {
      (this.capeMesh.material as THREE.MeshStandardMaterial).color.setHex(outfitCfg.capeColor);
    }
    this.scarfGroup.visible = Boolean(outfitCfg.hasScarf);

    // 4. Non-Obstructive Ground Aura for ANY purchased item equipped!
    const auraColors = getActiveAuraColors(this.loadout);
    if (auraColors.length > 0) {
      this.groundAuraGroup.visible = true;
      const primaryHex = auraColors[0];
      const secondaryHex = auraColors[1] ?? auraColors[0];
      this.outerAuraRingMat.color.setHex(primaryHex);
      this.innerAuraRingMat.color.setHex(secondaryHex);
      this.groundGlowMat.color.setHex(primaryHex);
      this.ankleSparkMats.forEach((m, idx) => {
        m.color.setHex(idx % 2 === 0 ? primaryHex : secondaryHex);
      });
    } else {
      this.groundAuraGroup.visible = false;
    }

    // 5. Special 3D Effect Attachments
    this.wingsRoot.visible = this.loadout.effect === 'fire_wings';
    this.iceRingGroup.visible = this.loadout.effect === 'ice_crystal';
    this.orbitOrbsGroup.visible = this.loadout.effect === 'orbit_orbs';
  }

  public setTimeMode(mode: TimeModeId) {
    this.timeMode = mode;
    if (mode === 'cycle') {
      // Keep smooth continuity when switching into 1-min cycle
      this.cycleElapsed = this.nightBlend > 0.5 ? CYCLE_HALF_PERIOD_SEC : 0;
    }
    this.emitHud();
  }

  private isTargetNight(): boolean {
    if (this.timeMode === 'night') return true;
    if (this.timeMode === 'day') return false;
    const mod = this.cycleElapsed % (CYCLE_HALF_PERIOD_SEC * 2);
    return mod >= CYCLE_HALF_PERIOD_SEC;
  }

  private getCycleSecondsLeft(): number {
    if (this.timeMode !== 'cycle') return 0;
    const mod = this.cycleElapsed % CYCLE_HALF_PERIOD_SEC;
    return Math.max(1, Math.ceil(CYCLE_HALF_PERIOD_SEC - mod));
  }

  private updateDayNightAtmosphere(rawDt: number) {
    if (this.timeMode === 'cycle' && this.phase !== 'paused') {
      this.cycleElapsed += rawDt;
    }

    const targetNight = this.isTargetNight() ? 1 : 0;
    this.nightBlend = THREE.MathUtils.lerp(
      this.nightBlend,
      targetNight,
      Math.min(1, rawDt * 1.6)
    );

    const b = this.nightBlend;

    // Sky & Fog interpolation
    const daySky = new THREE.Color(0xfff1e6);
    const nightSky = new THREE.Color(0x0c1428);
    this.skyBgColor.lerpColors(daySky, nightSky, b);
    this.fogRef.color.copy(this.skyBgColor);

    // Ground & Sidewalk tint
    this.groundMat.color.lerpColors(new THREE.Color(0xffe6d4), new THREE.Color(0x162038), b);
    this.walkMat.color.lerpColors(new THREE.Color(0xfff5ed), new THREE.Color(0x28334d), b);
    this.cloudMat.color.lerpColors(new THREE.Color(0xffffff), new THREE.Color(0x233152), b);

    // Lights interpolation
    this.hemiLight.color.lerpColors(new THREE.Color(0xfffaf5), new THREE.Color(0x5b82d6), b);
    this.hemiLight.groundColor.lerpColors(new THREE.Color(0xffd7ba), new THREE.Color(0x182036), b);
    this.hemiLight.intensity = THREE.MathUtils.lerp(1.18, 0.72, b);

    this.dirLight.color.lerpColors(new THREE.Color(0xfff6ed), new THREE.Color(0x9ec0ff), b);
    this.dirLight.intensity = THREE.MathUtils.lerp(1.35, 0.78, b);

    // Warm night fill around player
    this.playerNightLight.intensity = b * 1.5;
    this.playerNightLight.position.set(
      this.playerGroup.position.x,
      this.playerGroup.position.y + 3.4,
      this.playerGroup.position.z + 2.2
    );

    // Moon & Twinkling Stars
    this.moonDiscMat.opacity = b;
    this.moonGlowMat.opacity = b * 0.34;
    this.skyStarsMat.opacity = b * (0.72 + 0.25 * Math.sin(this.runTime * 2.6));

    // Glowing Building Windows, Shopfronts, and Streetlamps at Night!
    this.windowMat.emissiveIntensity = THREE.MathUtils.lerp(0.15, 1.25, b);
    this.shopGlassMat.emissiveIntensity = THREE.MathUtils.lerp(0.22, 1.35, b);
    this.lampBulbMat.emissiveIntensity = THREE.MathUtils.lerp(0.12, 1.75, b);
    this.lampHaloMat.opacity = b * 0.32;
  }

  public setLoadout(next: CharacterLoadout) {
    this.loadout = { ...next };
    this.applyLoadoutToMeshes();
  }

  public enterWardrobe(currentLoadout: CharacterLoadout) {
    this.setLoadout(currentLoadout);
    this.clearDynamicEntities();
    this.phase = 'wardrobe';
    this.wardrobeSpinAngle = 0;
    this.dogGroup.visible = false;
    this.callbacks.onPhaseChange('wardrobe');
  }

  public exitWardrobe(finalLoadout: CharacterLoadout) {
    this.setLoadout(finalLoadout);
    this.playerGroup.rotation.y = 0;
    this.dogGroup.visible = true;
    this.phase = 'menu';
    this.callbacks.onPhaseChange('menu');
  }

  public spinWardrobePreview(celebrate = false) {
    this.wardrobeSpinImpulse = celebrate ? 9.5 : 6.2;
    if (celebrate) {
      this.spawnSparkles(
        new THREE.Vector3(this.playerGroup.position.x, 1.1, this.playerGroup.position.z),
        0xfbbf24,
        16,
        0.55,
        0.75
      );
    }
  }

  public setDifficulty(diff: DifficultyId) {
    this.difficultyId = diff;
  }

  public setChapterFilter(filter: ChapterFilterId) {
    this.chapterFilter = filter;
  }

  public startNewRun(filter: ChapterFilterId, diffId: DifficultyId, loadout: CharacterLoadout) {
    this.chapterFilter = filter;
    this.difficultyId = diffId;
    this.setLoadout(loadout);

    const diff = DIFFICULTIES.find((d) => d.id === diffId) ?? DIFFICULTIES[1];

    this.clearDynamicEntities();
    this.playerGroup.rotation.y = 0;
    this.dogGroup.visible = true;

    this.currentLane = 1;
    this.playerX = 0;
    this.playerY = 0;
    this.playerVy = 0;
    this.isJumping = false;
    this.slideTimer = 0;

    this.score = 0;
    this.maxHearts = diff.maxHearts;
    this.hearts = diff.maxHearts;
    this.combo = 0;
    this.maxCombo = 0;
    this.multiplier = 1;
    this.starsInRun = 0;
    this.coinsEarnedInRun = 0;
    this.correctInRun = 0;
    this.attemptedInRun = 0;

    this.chaserDistance = 100;
    this.slowMoEnergy = 100;
    this.slowMoActive = false;
    this.isDashing = false;
    this.turboTimer = 0;
    this.turboGraceTimer = 0;
    this.currentSpeedMultiplier = 1;

    this.spawnHorizonWave(-62);
    this.spawnHorizonWave(-102);
    this.distanceUntilNextWave = 28;

    this.runQuestions = [...getQuestionsForFilter(filter)];
    this.questionCursor = 0;
    this.activeQuestion = null;

    this.phase = 'countdown';
    this.callbacks.onPhaseChange('countdown');
    this.emitHud();
  }

  public beginPlayingAfterCountdown() {
    if (this.phase !== 'countdown') return;
    this.phase = 'playing';
    this.callbacks.onPhaseChange('playing');
    this.spawnNextQuestionGateOnly();
    this.emitHud();
  }

  public pauseGame() {
    if (this.phase !== 'playing') return;
    this.phase = 'paused';
    this.callbacks.onPhaseChange('paused');
  }

  public resumeGame() {
    if (this.phase !== 'paused') return;
    this.clock.getDelta();
    this.phase = 'playing';
    this.callbacks.onPhaseChange('playing');
  }

  public returnToMenu() {
    this.clearDynamicEntities();
    this.activeQuestion = null;
    this.playerGroup.rotation.y = 0;
    this.dogGroup.visible = true;
    this.currentLane = 1;
    this.playerY = 0;
    this.playerVy = 0;
    this.isJumping = false;
    this.slideTimer = 0;
    this.slowMoActive = false;
    this.isDashing = false;
    this.turboTimer = 0;
    this.turboGraceTimer = 0;
    this.currentSpeedMultiplier = 1;
    this.chaserDistance = 100;
    this.phase = 'menu';
    this.callbacks.onPhaseChange('menu');
    this.emitHud();
  }

  public moveLane(delta: -1 | 1) {
    if (this.phase !== 'playing') return;
    const next = Math.max(0, Math.min(2, this.currentLane + delta)) as LaneIndex;
    if (next !== this.currentLane) {
      this.currentLane = next;
      soundFX.playLaneMove();
      this.emitHud();
    }
  }

  public selectLane(lane: LaneIndex) {
    if (this.phase !== 'playing') return;
    this.currentLane = lane;
    soundFX.playLaneMove();
    this.emitHud();
  }

  public answerChoiceByClick(lane: LaneIndex) {
    if (this.phase !== 'playing' || !this.activeGate || !this.activeQuestion) return;
    this.currentLane = lane;
    this.resolveGateCrossing();
  }

  public jump() {
    if (this.phase !== 'playing') return;
    if (!this.isJumping) {
      this.isJumping = true;
      this.slideTimer = 0;
      this.playerVy = 12.2;
      soundFX.playJump();
    }
  }

  public slide() {
    if (this.phase !== 'playing') return;
    this.slideTimer = 0.65;
    if (this.isJumping) {
      this.playerVy = -18;
    }
    soundFX.playSlide();
  }

  public triggerFastDash() {
    if (this.phase !== 'playing' || !this.activeGate || !this.activeQuestion) return;
    this.resolveGateCrossing();
  }

  public toggleSlowMo() {
    if (this.phase !== 'playing') return;
    if (!this.slowMoActive && this.slowMoEnergy < 12) {
      this.callbacks.onToast('พลังชะลอเวลายังไม่พอ รอรีชาร์จแป๊บนึงนะ!', 'info');
      return;
    }
    this.slowMoActive = !this.slowMoActive;
    soundFX.playSlowMo(this.slowMoActive);
    this.emitHud();
  }

  private clearDynamicEntities() {
    this.obstacles.forEach((o) => this.scene.remove(o.mesh));
    this.obstacles = [];

    this.stars.forEach((s) => this.scene.remove(s.mesh));
    this.stars = [];

    this.particles.forEach((p) => {
      this.scene.remove(p.mesh);
      p.mat.dispose();
    });
    this.particles = [];

    this.disposeGate();
  }

  private disposeGate() {
    if (!this.activeGate) return;
    this.scene.remove(this.activeGate.group);
    this.activeGate.textures.forEach((t) => t.dispose());
    this.activeGate = null;
  }

  private getDifficultyConfig() {
    return DIFFICULTIES.find((d) => d.id === this.difficultyId) ?? DIFFICULTIES[1];
  }

  private getBaseTrackSpeed(): number {
    const diff = this.getDifficultyConfig();
    const progressBoost = Math.min(3.5, this.questionCursor * 0.055);
    if (diff.id === 'easy') return 10.5 + progressBoost * 0.7;
    if (diff.id === 'hard') return 15.8 + progressBoost;
    return 13.0 + progressBoost * 0.85;
  }

  private spawnNextQuestionGateOnly() {
    this.disposeGate();
    this.isDashing = false;

    if (this.questionCursor >= this.runQuestions.length) {
      this.finishRun(true);
      return;
    }

    const q = this.runQuestions[this.questionCursor];
    const diff = this.getDifficultyConfig();
    const durationSec = diff.questionDurationSec;
    const spawnZ = -136;

    const rawChoices = [q.correctAnswer, q.distractors[0], q.distractors[1]];
    for (let i = rawChoices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawChoices[i], rawChoices[j]] = [rawChoices[j], rawChoices[i]];
    }
    const correctLane = rawChoices.indexOf(q.correctAnswer) as LaneIndex;

    this.activeQuestion = {
      question: q,
      indexInRun: this.questionCursor,
      totalInRun: this.runQuestions.length,
      laneChoices: [rawChoices[0], rawChoices[1], rawChoices[2]],
      correctLane,
      elapsedSec: 0,
      durationSec,
    };

    this.activeGate = this.createGateTriplet(
      [rawChoices[0], rawChoices[1], rawChoices[2]],
      spawnZ
    );
    this.scene.add(this.activeGate.group);
    this.emitHud();
  }

  private spawnHorizonWave(spawnZ: number) {
    this.obstacles = this.obstacles.filter((o) => {
      if (o.mesh.position.z > 8) {
        this.scene.remove(o.mesh);
        return false;
      }
      return true;
    });
    this.stars = this.stars.filter((s) => {
      if (s.mesh.position.z > 8 || s.collected) {
        this.scene.remove(s.mesh);
        return false;
      }
      return true;
    });

    const nearGate =
      this.activeGate && Math.abs(this.activeGate.group.position.z - spawnZ) < 16;

    const lanes: LaneIndex[] = [0, 1, 2];
    const freeLane = lanes[Math.floor(Math.random() * 3)];

    lanes.forEach((lane) => {
      if (lane === freeLane || nearGate) {
        if (lane === freeLane) {
          for (let k = 0; k < 3; k++) {
            this.spawnStar(lane, spawnZ - k * 2.5, 0.85);
          }
        }
      } else if (Math.random() < 0.65) {
        this.spawnObstacle(lane, spawnZ);
        this.spawnStar(lane, spawnZ, 2.25);
      }
    });
  }

  private createGateLabelTexture(choiceText: string, laneIdx: LaneIndex): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d')!;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const drawRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    drawRoundRect(16, 16, 480, 288, 44);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#FF6B2B';
    ctx.stroke();

    const laneLabels = ['ซ้าย • คลิก / 1', 'กลาง • คลิก / 2', 'ขวา • คลิก / 3'];
    drawRoundRect(128, 36, 256, 56, 28);
    ctx.fillStyle = '#FFE8DC';
    ctx.fill();

    ctx.fillStyle = '#EA580C';
    ctx.font = '700 25px Kanit, Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(laneLabels[laneIdx], 256, 65);

    ctx.fillStyle = '#18181B';
    const fontSize = choiceText.length > 6 ? 72 : choiceText.length > 4 ? 86 : 104;
    ctx.font = `900 ${fontSize}px Nunito, Kanit, sans-serif`;
    ctx.fillText(choiceText, 256, 198);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
  }

  private createGateTriplet(choices: [string, string, string], spawnZ: number): GateTriplet {
    const group = new THREE.Group();
    group.position.z = spawnZ;

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      emissive: 0xff5500,
      emissiveIntensity: 0.3,
      roughness: 0.35,
    });

    const dividerX = [-3.9, -1.3, 1.3, 3.9];
    dividerX.forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 4.1, 12), pillarMat);
      pillar.position.set(px, 2.05, 0);
      pillar.castShadow = true;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), accentMat);
      cap.position.set(px, 4.15, 0);
      group.add(pillar, cap);
    });

    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.32, 0.36), accentMat);
    topBeam.position.set(0, 4.05, 0);
    group.add(topBeam);

    const portals: THREE.Mesh[] = [];
    const textures: THREE.CanvasTexture[] = [];

    for (let lane = 0; lane < 3; lane++) {
      const lx = LANE_X[lane as LaneIndex];

      const portalMat = new THREE.MeshBasicMaterial({
        color: 0xff8a4c,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      });
      const portal = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 3.7), portalMat);
      portal.position.set(lx, 1.9, 0);
      group.add(portal);
      portals.push(portal);

      const tex = this.createGateLabelTexture(choices[lane], lane as LaneIndex);
      textures.push(tex);
      const signMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.32, 1.45), signMat);
      sign.position.set(lx, 2.65, 0.12);
      group.add(sign);
    }

    return {
      group,
      portals: portals as [THREE.Mesh, THREE.Mesh, THREE.Mesh],
      textures,
      spawnZ,
      resolved: false,
    };
  }

  private spawnObstacle(lane: LaneIndex, z: number) {
    const group = new THREE.Group();
    group.position.set(LANE_X[lane], 0, z);

    const orangeMat = new THREE.MeshStandardMaterial({
      color: 0xff5c1a,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.2,
      roughness: 0.45,
    });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.6 });

    for (const sx of [-0.88, 0.88]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.92, 10), legMat);
      post.position.set(sx, 0.46, 0);
      post.castShadow = true;
      group.add(post);
    }
    for (let b = 0; b < 5; b++) {
      const seg = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.32, 0.22),
        b % 2 === 0 ? orangeMat : whiteMat
      );
      seg.position.set(-0.76 + b * 0.38, 0.72, 0);
      seg.castShadow = true;
      group.add(seg);
    }

    this.scene.add(group);
    this.obstacles.push({ mesh: group, lane, kind: 'hurdle', hit: false });
  }

  private spawnStar(lane: LaneIndex, z: number, y: number) {
    const star = new THREE.Mesh(this.starGeo, this.starMat);
    star.position.set(LANE_X[lane], y, z);
    star.castShadow = true;
    this.scene.add(star);
    this.stars.push({
      mesh: star,
      lane,
      baseY: y,
      collected: false,
      phase: Math.random() * Math.PI * 2,
    });
  }

  private spawnSparkles(
    pos: THREE.Vector3,
    colorHex: number,
    count = 10,
    maxLife = 0.42,
    baseScale = 0.7
  ) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const m = new THREE.Mesh(this.particleGeo, mat);
      m.position.copy(pos);
      m.scale.setScalar(baseScale);
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 1.6 + Math.random() * 2.6;
      const vel = new THREE.Vector3(
        Math.cos(angle) * speed,
        1.0 + Math.random() * 2.0,
        (Math.random() - 0.5) * 2.0
      );
      this.scene.add(m);
      this.particles.push({ mesh: m, mat, vel, life: 0, maxLife, baseScale });
    }
  }

  /**
   * Subtle, low-altitude translucent micro-motes around the ground aura ring
   * (strictly ankle/shin height y <= 0.55 so they NEVER obscure the screen or road!)
   */
  private emitLowAuraMotes(rawDt: number) {
    this.trailSpawnAccum += rawDt;
    if (this.trailSpawnAccum < 0.09) return;
    this.trailSpawnAccum = 0;

    let colors = getActiveAuraColors(this.loadout);
    if (this.loadout.effect === 'rainbow_stars') {
      colors = [RAINBOW_HEX[Math.floor(Math.random() * RAINBOW_HEX.length)]];
    }
    if (colors.length === 0) return;

    const chosen = colors[Math.floor(Math.random() * colors.length)];
    const ang = Math.random() * Math.PI * 2;
    const rad = 0.65 + Math.random() * 0.35;

    const px = this.playerGroup.position.x + Math.cos(ang) * rad;
    const py = this.playerGroup.position.y + 0.08 + Math.random() * 0.25;
    const pz = this.playerGroup.position.z + Math.sin(ang) * rad;

    const mat = new THREE.MeshBasicMaterial({
      color: chosen,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const m = new THREE.Mesh(this.particleGeo, mat);
    m.position.set(px, py, pz);
    m.scale.setScalar(0.45);
    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.35,
      0.45 + Math.random() * 0.45,
      this.phase === 'wardrobe' ? 0 : 1.4
    );
    this.scene.add(m);
    this.particles.push({ mesh: m, mat, vel, life: 0, maxLife: 0.45, baseScale: 0.45 });
  }

  private applyMistake(toastText: string) {
    this.hearts = Math.max(0, this.hearts - 1);
    this.combo = 0;
    this.multiplier = 1;
    this.turboTimer = 0;
    const heartRatio = this.maxHearts > 0 ? this.hearts / this.maxHearts : 0;
    this.chaserDistance = Math.max(0, Math.min(this.chaserDistance - 24, Math.round(heartRatio * 100)));

    soundFX.playWrong();
    this.spawnSparkles(new THREE.Vector3(this.playerX, this.playerY + 0.9, 0), 0xef4444, 10);
    this.callbacks.onToast(toastText, 'warning');

    if (this.hearts <= 0) {
      this.chaserDistance = 0;
      this.finishRun(false);
    }
  }

  private resolveGateCrossing() {
    if (!this.activeGate || !this.activeQuestion || this.activeGate.resolved) return;
    this.activeGate.resolved = true;

    const qState = this.activeQuestion;
    const isCorrect = this.currentLane === qState.correctLane;
    const effectiveElapsed = qState.elapsedSec;

    this.attemptedInRun += 1;
    this.callbacks.onQuestionAnswered(qState.question.chapter, isCorrect);

    if (isCorrect) {
      this.correctInRun += 1;
      this.combo += 1;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.multiplier = Math.min(5, 1 + Math.floor(this.combo / 3));

      const { bonus } = getSpeedBonusInfo(effectiveElapsed);
      const pointsEarned = bonus * this.multiplier;
      this.score += pointsEarned;

      const coinReward = bonus >= 300 ? 25 : 15;
      this.coinsEarnedInRun += coinReward;
      this.callbacks.onCoinsEarned(coinReward);

      this.chaserDistance = Math.min(100, this.chaserDistance + 10);
      this.slowMoEnergy = Math.min(100, this.slowMoEnergy + 18);

      this.turboTimer = 2.8;
      this.turboGraceTimer = 1.0;

      soundFX.playCorrect();
      soundFX.playDash();
      this.spawnSparkles(new THREE.Vector3(LANE_X[this.currentLane], 0.8, 0), 0x22c55e, 14);
      this.callbacks.onToast(
        `ถูกต้อง! สปีดวิ่งไว ⚡ +${pointsEarned} แต้ม (+${coinReward} 🪙)`,
        'success'
      );
    } else {
      this.applyMistake(`เกือบถูกแล้ว สู้ๆ นะ! (เฉลย: ${qState.question.correctAnswer})`);
    }

    this.isDashing = false;

    if (this.phase === 'playing') {
      this.questionCursor += 1;
      this.spawnNextQuestionGateOnly();
    }
    this.emitHud();
  }

  private finishRun(victory: boolean) {
    this.phase = victory ? 'victory' : 'gameover';
    this.slowMoActive = false;
    this.isDashing = false;
    this.turboTimer = 0;

    if (victory) {
      const victoryBonusCoins = 100;
      this.coinsEarnedInRun += victoryBonusCoins;
      this.callbacks.onCoinsEarned(victoryBonusCoins);
      soundFX.playVictory();
    }

    this.callbacks.onPhaseChange(this.phase);
    this.callbacks.onRunFinished({
      victory,
      score: Math.round(this.score),
      stars: this.starsInRun,
      coinsEarned: this.coinsEarnedInRun,
      correct: this.correctInRun,
      attempted: this.attemptedInRun,
      maxCombo: this.maxCombo,
    });
    this.emitHud();
  }

  private emitHud() {
    this.callbacks.onHudUpdate({
      score: Math.round(this.score),
      hearts: this.hearts,
      maxHearts: this.maxHearts,
      multiplier: this.multiplier,
      maxCombo: this.maxCombo,
      starsInRun: this.starsInRun,
      coinsEarnedInRun: this.coinsEarnedInRun,
      correctInRun: this.correctInRun,
      attemptedInRun: this.attemptedInRun,
      currentLane: this.currentLane,
      chaserDistance: Math.round(this.chaserDistance),
      slowMoEnergy: Math.round(this.slowMoEnergy),
      slowMoActive: this.slowMoActive,
      isDashing: this.isDashing,
      isTurbo: this.turboTimer > 0,
      isNightNow: this.isTargetNight(),
      cycleSecondsLeft: this.getCycleSecondsLeft(),
      activeQuestion: this.activeQuestion ? { ...this.activeQuestion } : null,
    });
  }

  private animate = () => {
    this.animFrameId = requestAnimationFrame(this.animate);
    const rawDt = Math.min(0.05, this.clock.getDelta());

    this.updateDayNightAtmosphere(rawDt);

    if (this.phase === 'paused') {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const timeScale =
      this.phase === 'playing' && this.slowMoActive && !this.isDashing ? 0.4 : 1.0;
    const dt = rawDt * timeScale;
    this.runTime += dt;

    // Animate Non-Obstructive Ground Auras & Cosmetic Attachments
    if (this.groundAuraGroup.visible) {
      this.outerAuraRing.rotation.z += rawDt * 1.8;
      this.innerAuraRing.rotation.z -= rawDt * 2.4;
      this.ankleSparksGroup.rotation.y += rawDt * 2.6;
      const pulse = 1 + Math.sin(this.runTime * 4) * 0.06;
      this.groundAuraGroup.scale.set(pulse, 1, pulse);

      if (this.loadout.effect === 'rainbow_stars') {
        const hue = (this.runTime * 0.25) % 1;
        this.outerAuraRingMat.color.setHSL(hue, 0.85, 0.6);
        this.innerAuraRingMat.color.setHSL((hue + 0.35) % 1, 0.85, 0.6);
        this.groundGlowMat.color.setHSL(hue, 0.85, 0.55);
      }
    }

    if (this.haloMesh) {
      this.haloMesh.position.y = 0.76 + Math.sin(this.runTime * 3.5) * 0.05;
      this.haloMesh.rotation.z = this.runTime * 1.4;
    }
    if (this.wingsRoot.visible) {
      const flap = Math.sin(this.runTime * (this.turboTimer > 0 ? 14 : 7.5)) * 0.32;
      this.leftWingGroup.rotation.y = flap;
      this.rightWingGroup.rotation.y = -flap;
    }
    if (this.iceRingGroup.visible) {
      this.iceRingGroup.rotation.y += rawDt * 2.1;
    }
    if (this.orbitOrbsGroup.visible) {
      this.orbitOrbsGroup.rotation.y += rawDt * 2.5;
      this.orbitOrbsGroup.children.forEach((orb, idx) => {
        orb.rotation.y += rawDt * 3;
        orb.position.y = Math.sin(this.runTime * 3.2 + idx * 2.1) * 0.12;
      });
    }
    if (this.capeMesh.visible) {
      this.capeMesh.rotation.x = 0.32 + Math.sin(this.runTime * 9) * 0.14;
    }
    this.emitLowAuraMotes(rawDt);

    // Slow-mo energy
    if (this.phase === 'playing') {
      if (this.slowMoActive) {
        this.slowMoEnergy = Math.max(0, this.slowMoEnergy - rawDt * 24);
        if (this.slowMoEnergy <= 0) {
          this.slowMoActive = false;
          soundFX.playSlowMo(false);
        }
      } else {
        this.slowMoEnergy = Math.min(100, this.slowMoEnergy + rawDt * 7.5);
      }
    }

    // Turbo sprint boost (low-profile ankle speed sparks so road stays 100% clear)
    if (this.phase === 'playing') {
      if (this.turboTimer > 0) {
        this.turboTimer = Math.max(0, this.turboTimer - rawDt);
        if (Math.random() < 0.45) {
          this.spawnSparkles(
            new THREE.Vector3(
              this.playerX + (Math.random() - 0.5) * 0.4,
              this.playerY + 0.18,
              0.55
            ),
            0xff9f1c,
            1,
            0.35,
            0.45
          );
        }
      }
      if (this.turboGraceTimer > 0) {
        this.turboGraceTimer = Math.max(0, this.turboGraceTimer - rawDt);
      }
    }

    const targetMult = this.turboTimer > 0 ? 2.05 : 1.0;
    this.currentSpeedMultiplier = THREE.MathUtils.lerp(
      this.currentSpeedMultiplier,
      targetMult,
      Math.min(1, rawDt * 7)
    );

    const targetFov = this.phase === 'wardrobe' ? 46 : this.turboTimer > 0 ? 60 : 52;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, rawDt * 6));
      this.camera.updateProjectionMatrix();
    }

    // Track speed
    let worldSpeed = 6.5;
    if (this.phase === 'wardrobe') {
      worldSpeed = 1.6;
    } else if (this.phase === 'countdown') {
      worldSpeed = 4.0;
    } else if (this.phase === 'playing') {
      const base = this.getBaseTrackSpeed();
      worldSpeed = base * this.currentSpeedMultiplier;
      this.score += worldSpeed * dt * 0.45;
    } else if (this.phase === 'gameover' || this.phase === 'victory') {
      worldSpeed = 1.5;
    }

    const dz = worldSpeed * dt;

    this.stripeMarkers.forEach((m) => {
      m.position.z += dz;
      if (m.position.z > 16) m.position.z -= 38 * 4.2;
    });

    this.curbBlocks.forEach((c) => {
      c.position.z += dz;
      if (c.position.z > 16) c.position.z -= 76 * 2.1;
    });

    this.worldChunks.forEach((chunk) => {
      chunk.position.z += dz;
      if (chunk.position.z > 18) chunk.position.z -= 16 * 9.5;
    });

    this.clouds.forEach((cloud) => {
      cloud.position.z += dz * 0.18;
      if (cloud.position.z > 20) cloud.position.z -= 140;
    });

    // Wardrobe Showcase Mode vs Runner Mode
    if (this.phase === 'wardrobe') {
      const isNarrow = (this.container.clientWidth || window.innerWidth) < 820;
      const showcaseX = isNarrow ? 0 : -1.05;
      const showcaseZ = isNarrow ? 2.2 : 2.3;

      this.playerGroup.position.lerp(
        new THREE.Vector3(showcaseX, 0.04, showcaseZ),
        Math.min(1, rawDt * 10)
      );

      if (this.wardrobeSpinImpulse > 0.05) {
        this.wardrobeSpinAngle += this.wardrobeSpinImpulse * rawDt;
        this.wardrobeSpinImpulse = THREE.MathUtils.lerp(
          this.wardrobeSpinImpulse,
          0,
          Math.min(1, rawDt * 4.2)
        );
      }
      this.playerGroup.rotation.y =
        Math.PI + Math.sin(this.runTime * 1.35) * 0.28 + this.wardrobeSpinAngle;
      this.playerBodyGroup.rotation.set(0, 0, 0);
      this.playerBodyGroup.scale.set(1, 1, 1);
      this.playerBodyGroup.position.y = Math.abs(Math.sin(this.runTime * 3.2)) * 0.06;

      const poseSwing = Math.sin(this.runTime * 3.2) * 0.25;
      this.leftArm.rotation.x = poseSwing;
      this.rightArm.rotation.x = -poseSwing;
      this.leftLeg.rotation.x = -poseSwing * 0.5;
      this.rightLeg.rotation.x = poseSwing * 0.5;

      const camTargetPos = isNarrow
        ? new THREE.Vector3(0, 1.95, 7.2)
        : new THREE.Vector3(0.25, 1.55, 7.6);
      const lookTarget = isNarrow
        ? new THREE.Vector3(0, 0.9, 2.2)
        : new THREE.Vector3(0.25, 1.22, 2.3);
      this.camera.position.lerp(camTargetPos, Math.min(1, rawDt * 7));
      this.camera.lookAt(lookTarget);
    } else {
      this.playerGroup.rotation.y = THREE.MathUtils.lerp(
        this.playerGroup.rotation.y,
        0,
        Math.min(1, rawDt * 10)
      );

      const targetX = LANE_X[this.currentLane];
      const prevX = this.playerX;
      this.playerX = THREE.MathUtils.lerp(this.playerX, targetX, Math.min(1, rawDt * 14));

      if (this.isJumping) {
        this.playerY += this.playerVy * dt;
        this.playerVy -= 32 * dt;
        if (this.playerY <= 0) {
          this.playerY = 0;
          this.playerVy = 0;
          this.isJumping = false;
        }
      }

      if (this.slideTimer > 0) {
        this.slideTimer = Math.max(0, this.slideTimer - dt);
      }

      this.playerGroup.position.set(this.playerX, this.playerY, 0);

      const stride = this.runTime * (worldSpeed * 0.95);
      const bankAngle = THREE.MathUtils.clamp((prevX - this.playerX) * 1.4, -0.28, 0.28);
      this.playerBodyGroup.rotation.z = bankAngle;

      if (this.slideTimer > 0) {
        this.playerBodyGroup.scale.set(1.12, 0.54, 1.12);
        this.playerBodyGroup.rotation.x = -0.35;
      } else {
        this.playerBodyGroup.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, rawDt * 16));
        this.playerBodyGroup.rotation.x =
          this.isDashing || this.turboTimer > 0 ? 0.26 : 0.08;
      }

      const bob = this.isJumping || this.slideTimer > 0 ? 0 : Math.abs(Math.sin(stride)) * 0.11;
      this.playerBodyGroup.position.y = bob;

      const swing = this.isJumping ? 0.55 : Math.sin(stride) * 0.72;
      this.leftArm.rotation.x = swing;
      this.rightArm.rotation.x = -swing;
      this.leftLeg.rotation.x = -swing;
      this.rightLeg.rotation.x = swing;

      const targetDogZ = 1.25 + (this.chaserDistance / 100) * 2.65;
      this.dogGroup.position.z = THREE.MathUtils.lerp(
        this.dogGroup.position.z,
        targetDogZ,
        Math.min(1, rawDt * 6)
      );
      this.dogGroup.position.x = THREE.MathUtils.lerp(
        this.dogGroup.position.x,
        this.playerX,
        Math.min(1, rawDt * 5.5)
      );
      this.dogGroup.position.y = Math.abs(Math.sin(stride * 1.25)) * 0.14;
      this.dogTail.rotation.z = Math.sin(this.runTime * 16) * 0.45;
      this.dogLegs.forEach((leg, idx) => {
        leg.rotation.x = Math.sin(stride * 1.3 + (idx < 2 ? 0 : Math.PI)) * 0.65;
      });

      if (this.phase === 'menu') {
        const camX = Math.sin(this.runTime * 0.45) * 1.15;
        this.camera.position.lerp(new THREE.Vector3(camX, 4.4, 8.2), Math.min(1, rawDt * 3));
        this.camera.lookAt(0, 1.45, -8);
      } else {
        const targetCamZ = this.turboTimer > 0 ? 8.8 : 9.6;
        const targetCamX = this.playerX * 0.36;
        const targetCamY = 4.85 + this.playerY * 0.2;
        this.camera.position.lerp(
          new THREE.Vector3(targetCamX, targetCamY, targetCamZ),
          Math.min(1, rawDt * 8)
        );
        this.camera.lookAt(this.playerX * 0.18, 1.35, -10);
      }
    }

    if (this.phase === 'playing') {
      this.distanceUntilNextWave -= dz;
      if (this.distanceUntilNextWave <= 0) {
        this.distanceUntilNextWave = 25 + Math.random() * 8;
        this.spawnHorizonWave(-140);
      }

      this.obstacles.forEach((obs) => {
        obs.mesh.position.z += dz;
        if (
          !obs.hit &&
          !this.isDashing &&
          this.turboGraceTimer <= 0 &&
          Math.abs(obs.mesh.position.z) < 0.78
        ) {
          if (obs.lane === this.currentLane && this.playerY <= 0.78) {
            obs.hit = true;
            this.applyMistake('สะดุดรั้ว! กด W เพื่อกระโดดข้ามนะ');
          }
        }
      });

      this.stars.forEach((st) => {
        st.mesh.position.z += dz;
        st.mesh.rotation.y += rawDt * 3.2;
        st.mesh.position.y = st.baseY + Math.sin(this.runTime * 4 + st.phase) * 0.1;

        if (!st.collected && Math.abs(st.mesh.position.z) < 0.92 && st.lane === this.currentLane) {
          const dy = Math.abs(this.playerY + 0.95 - st.mesh.position.y);
          if (dy < 1.25) {
            st.collected = true;
            st.mesh.visible = false;
            this.starsInRun += 1;
            this.coinsEarnedInRun += 5;
            this.callbacks.onCoinsEarned(5);
            this.score += 25 * this.multiplier;
            soundFX.playStar();
            this.spawnSparkles(st.mesh.position.clone(), 0xffb800, 7, 0.35, 0.55);
          }
        }
      });

      if (this.activeGate && this.activeQuestion) {
        this.activeGate.group.position.z += dz;
        const distRatio = Math.max(
          0,
          Math.min(1, 1 - Math.abs(this.activeGate.group.position.z) / Math.abs(this.activeGate.spawnZ))
        );
        this.activeQuestion.elapsedSec = distRatio * this.activeQuestion.durationSec;

        this.activeGate.portals.forEach((portal, idx) => {
          if (!this.activeGate?.resolved) {
            const mat = portal.material as THREE.MeshBasicMaterial;
            mat.opacity = idx === this.currentLane ? 0.36 : 0.16;
            mat.color.setHex(idx === this.currentLane ? 0xff6b2b : 0xffb088);
          }
        });

        if (this.activeGate.group.position.z >= -0.35) {
          this.resolveGateCrossing();
        }
      }

      this.hudSyncAccum += rawDt;
      if (this.hudSyncAccum >= 0.07) {
        this.hudSyncAccum = 0;
        this.emitHud();
      }
    }

    // Update particles with smooth fade-out
    this.particles = this.particles.filter((p) => {
      p.life += rawDt;
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        p.mat.dispose();
        return false;
      }
      p.mesh.position.addScaledVector(p.vel, rawDt);
      p.vel.y -= 3.2 * rawDt;
      const ratio = 1 - p.life / p.maxLife;
      p.mat.opacity = ratio * 0.55;
      p.mesh.scale.setScalar(Math.max(0.01, p.baseScale * ratio));
      return true;
    });

    this.renderer.render(this.scene, this.camera);
  };

  private handleResize = () => {
    if (!this.container) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  public destroy() {
    cancelAnimationFrame(this.animFrameId);
    window.removeEventListener('resize', this.handleResize);
    this.clearDynamicEntities();
    this.renderer.dispose();
  }
}
