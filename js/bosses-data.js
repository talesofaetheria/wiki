function createBoss(id, name, territory, tier, level, category, type = category) {
  return {
    id,
    name,
    territory,
    tier,
    level,
    category,
    type,
    stats: {
      hp: null,
      attackStyle: null,
      immunities: [],
      weaknesses: [],
      baseDragonita: null,
      dragonitaChance: 100,
      aetherReward: type === "free" ? 0 : null,
      rareDrops: []
    }
  };
}

const freeBosses = [
  createBoss(1, "Guardián del Muelle Rúnico", "Isla Mundo Free", "Free", 5, "free"),
  createBoss(2, "Jabalí de Ceniza", "Isla Mundo Free", "Free", 7, "free"),
  createBoss(3, "Sierpe de las Mareas", "Isla Mundo Free", "Free", 9, "free"),
  createBoss(4, "Espantapájaros de Hierro", "Isla Mundo Free", "Free", 11, "free"),
  createBoss(5, "Reina de las Zarzas", "Isla Mundo Free", "Free", 12, "free"),
  createBoss(6, "Gólem del Vado", "Isla Mundo Free", "Free", 14, "free"),
  createBoss(7, "Vigía de las Ruinas", "Isla Mundo Free", "Free", 16, "free"),
  createBoss(8, "Quimera del Umbral", "Isla Mundo Free", "Free", 17, "free"),
  createBoss(9, "Coloso de Bruma", "Isla Mundo Free", "Free", 19, "free"),
  createBoss(10, "Vástago de Dragón de Fractura", "Isla Mundo Free", "Free", 20, "free")
];

const surfaceBossNamesByTier = [
  [
    "Centinela de la Bruma", "Lobo de Ceniza", "Gólem de Basalto", "Sierpe de Cobre",
    "Custodia de Esporas", "Draco Ígneo Menor", "Caballero del Vado", "Cangrejo de Hierro",
    "Vigía del Roble", "Dracónido del Vendaval", "Oráculo de Sal", "Quimera de Junco", "Roc de Penumbra"
  ],
  [
    "Centinela de Escarcha", "Manticora de Ámbar", "Dragón de Tormenta Azul", "Guardián de Granito",
    "Lanzaumbría", "Salamandra de Brasa", "Devorador de Raíces", "Basilisco del Ocaso",
    "Draco de Marea", "Caballero del Eclipse", "Coloso de Cristal", "Serpiente del Relámpago", "Custodio del Cenagal"
  ],
  [
    "Araña de Hierro", "Dragón de Ceniza Roja", "Guardiana de los Ecos", "Vástago de Tempestad",
    "Karkadán de Obsidiana", "Centauro de Escoria", "Leviatán del Estuario", "Dracónido de Hielo Negro",
    "Espectro de la Caldera", "Custodio de Raíces Profundas", "Gólem del Crisol", "Wyrm de Cobalto", "Rey del Fango"
  ],
  [
    "Dama Carmesí de las Ruinas", "Dragón de Viento Cortante", "Guardián de la Luna Rota", "Devorador de Carbón",
    "Coloso de Nácar", "Dragón de Llama Verde", "Hidra de las Tres Sombras", "Caballero de Hierro Antiguo",
    "Basilisco de la Cumbre", "Tejedor de Tormentas", "Sierpe de Cristal Vivo", "Juez del Abismo Menor", "Guardián del Umbral"
  ],
  [
    "Dragón de Escarcha Profunda", "Reina del Fuego Azul", "Coloso de Sal Negra", "Acechador de Ceniza",
    "Draco del Rayo Solar", "Guardián de las Siete Runas", "Serpiente de Basalto", "Caballero del Alba Muerta",
    "Quimera de Humo", "Dragón de Marea Oscura", "Señor de los Espinos", "Vigía de la Falla", "Titán del Viento Gris"
  ],
  [
    "Dragón de Roca Ancestral", "Emperatriz de los Ecos", "Leviatán de Ceniza", "Guardián de la Corona Rota",
    "Sierpe del Trueno Dorado", "Coloso de la Niebla", "Draco del Vacío Menor", "Fénix de Fractura",
    "Señor de los Dos Soles", "Guardián de la Tormenta Negra", "Dragón de Raíz Carmesí", "Devastador de Sal", "Heraldo de la Cumbre"
  ],
  [
    "Dragón Ancestral de Hielo", "Reina de la Fractura", "Dragón de Fuego Blanco", "Coloso de la Noche Eterna",
    "Custodio del Sol Partido", "Dracónido de la Corona", "Leviatán Celeste", "Dragón de Obsidiana Viva",
    "Señor de los Relámpagos", "Guardián de las Cumbres", "Wyrm de la Aurora Carmesí", "Reina de las Raíces", "Vanguardia de Aether"
  ]
];

const surfaceTerritories = window.MISIONES_DATA.member
  .filter((mission) => mission.id >= 26 && mission.id <= 117 && mission.territory !== "Isla Mundo Free")
  .map((mission) => mission.territory);

const surfaceBossNames = surfaceBossNamesByTier.flat();
if (surfaceTerritories.length !== 91 || surfaceBossNames.length !== 91) {
  throw new Error(`El catálogo Member requiere 91 nombres y territorios; encontrados: ${surfaceBossNames.length} y ${surfaceTerritories.length}.`);
}

const tierLevelBands = [
  [21, 40],
  [41, 65],
  [66, 90],
  [91, 115],
  [116, 140],
  [141, 170],
  [171, 190]
];

const surfaceBosses = surfaceBossNames.map((name, index) => {
  const tierIndex = Math.floor(index / 13);
  const positionInTier = index % 13;
  const [tierStart, tierEnd] = tierLevelBands[tierIndex];
  const level = Math.round(tierStart + ((tierEnd - tierStart) * positionInTier) / 12);
  return createBoss(
    index + 11,
    name,
    surfaceTerritories[index],
    `T${tierIndex + 1}`,
    level,
    "surface"
  );
});

const abyssNames = [
  "Vigía del Umbral Hundido",
  "Devorador de Ecos",
  "Custodio de la Falla Negra",
  "Araña del Pozo Antiguo",
  "Gólem de Raíces Abisales",
  "Caballero de la Cripta Hueca",
  "Hidra de la Grieta",
  "Oráculo del Sustrato",
  "Coloso de la Cámara Ciega",
  "Soberano del Abismo Silente"
];

const dragonSupremeNames = [
  "Ignis el Dragón Carmesí",
  "Glacivor el Dragón de Escarcha",
  "Zephyron el Dragón de la Tormenta",
  "Thalassyr el Dragón Abisal",
  "Terragor el Dragón de Piedra",
  "Varkhazar el Dragón de Ceniza",
  "Nymbrath el Dragón Umbrío",
  "Solmara el Dragón Solar",
  "Kaelthar el Dragón Ancestral",
  "Cindral el Dragón de Lava",
  "Auralis el Dragón de Luz",
  "Draevor el Dragón de Hierro",
  "Vyrmora la Reina Dracónica",
  "Grenth el Dragón Primordial",
  "Velkhar el Dragón del Eclipse",
  "Ossyra la Dragona de Cristal",
  "Rhazuun el Dragón de los Vientos",
  "Eryndor el Dragón de Raíz",
  "Vaelith el Dragón de la Aurora",
  "Kharoveth el Dragón del Tiempo",
  "Malakor el Dragón Abisal",
  "Drakthul el Devorador de Cumbres",
  "Aetherion, Emperador Dragón de la Fractura"
];

const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const abyssTiers = ["T5", "T5", "T5", "T6", "T6", "T6", "T7", "T7", "T7", "T7"];
const abyssLevels = [140, 140, 140, 141, 155, 170, 171, 177, 183, 190];
const subterraneanBosses = abyssNames.map((name, index) => createBoss(
  102 + index,
  name,
  `Subterráneo Abisal ${romanNumerals[index]}`,
  abyssTiers[index],
  abyssLevels[index],
  "depths",
  "subterranean"
));

const supremeDragonBosses = dragonSupremeNames.map((name, index) => createBoss(
  112 + index,
  name,
  "Cumbres de Fractura",
  "Dragón Supremo",
  195 + Math.round((index * 5) / (dragonSupremeNames.length - 1)),
  "depths",
  "dragon"
));

const dragonitaByTier = {
  T1: 17,
  T2: 33,
  T3: 50,
  T4: 67,
  T5: 92,
  T6: 125,
  T7: 158
};
const attackStyles = ["Melee Pesado", "Rango / Veneno", "Híbrido Elemental"];
const tacticalProfiles = [
  { immunities: ["Veneno"], weaknesses: ["Perforación"] },
  { immunities: ["Aturdimiento"], weaknesses: ["Técnicas de Cultivador"] },
  { immunities: ["Fuego"], weaknesses: ["Magia Astral"] },
  { immunities: ["Daño Físico sin Qi"], weaknesses: ["Ataques de Qi"] }
];

function createRareDrops(boss) {
  const drops = [
    { name: "Materiales de Alquimia/Forja (Hierba Espiritual, Mineral Raro, Escamas y Huesos de Dragón)", chance: 30 },
    { name: "Píldora de Cultivo / Poción del Tier", chance: 12 },
    { name: "Receta / Plano de Fabricación", chance: 5 }
  ];

  if (boss.type === "surface" && ["T4", "T5", "T6", "T7"].includes(boss.tier)) {
    drops.push({ name: "Llave de Subterráneo (30 usos)", chance: 0.5 });
  }
  if (boss.type === "subterranean") {
    drops.push({ name: "Llave de Subterráneo (30 usos)", chance: 15 });
  }
  if (boss.type === "free" || boss.type === "surface") {
    drops.push({ name: "Equipo Único / Arma Dracónica del Tier", chance: 1 });
  }
  if (boss.type === "subterranean" || boss.type === "dragon") {
    drops.push({ name: "Equipo Único / Arma Dracónica del Tier", chance: 2.5 });
    drops.push({ name: "Alma de Dragón / Mascota Mítica", chance: 0.2 });
  }

  return drops;
}

function completeBossStats(boss) {
  const isDragon = boss.type === "dragon";
  const hp = isDragon
    ? 120000 + (boss.level - 195) * 26000
    : Math.round(350 + ((boss.level - 5) * (45000 - 350)) / (190 - 5));
  const profile = tacticalProfiles[boss.id % tacticalProfiles.length];
  let baseDragonita;

  if (boss.type === "free") {
    baseDragonita = 8;
  } else if (boss.type === "surface") {
    baseDragonita = dragonitaByTier[boss.tier];
  } else if (boss.type === "subterranean") {
    baseDragonita = dragonitaByTier[boss.tier] * 2.5;
  } else {
    baseDragonita = 790 + (boss.level - 195) * 42;
  }

  boss.stats = {
    hp,
    attackStyle: isDragon
      ? "Tri-Estilo de Fractura"
      : /dragón|dracónido|wyrm|sierpe/i.test(boss.name)
        ? "Fuego Dracónico / Magia"
        : attackStyles[boss.id % attackStyles.length],
    immunities: isDragon
      ? ["Veneno", "Aturdimiento", "Daño Físico sin Qi"]
      : profile.immunities,
    weaknesses: isDragon
      ? ["Técnicas de Cultivador", "Magia Astral", "Perforación"]
      : profile.weaknesses,
    baseDragonita,
    dragonitaChance: 100,
    aetherReward: boss.type === "free" ? 0 : null,
    rareDrops: createRareDrops(boss)
  };
}

const allBosses = [...freeBosses, ...surfaceBosses, ...subterraneanBosses, ...supremeDragonBosses];
allBosses.forEach(completeBossStats);

window.BOSSES_DATA = {
  totals: { free: 10, surface: 91, depths: 33, all: 134 },
  free: freeBosses,
  surface: surfaceBosses,
  depths: [...subterraneanBosses, ...supremeDragonBosses]
};

if (window.BOSSES_DATA.depths.length !== 33 || window.BOSSES_DATA.depths[32].id !== 134) {
  throw new Error("El catálogo de Subterráneos y Dragones Supremos debe contener los bosses #102–#134.");
}
if (allBosses.some((boss) => boss.stats.hp === null || boss.stats.baseDragonita === null || boss.stats.rareDrops.length === 0)) {
  throw new Error("Todas las fichas deben incluir estadísticas y recompensas completas.");
}
