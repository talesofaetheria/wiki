window.HABILIDADES_DATA = (() => {
  const tiers = [
    { name: "Free", minLevel: 1, maxLevel: 20 },
    { name: "T1", minLevel: 21, maxLevel: 40 },
    { name: "T2", minLevel: 41, maxLevel: 65 },
    { name: "T3", minLevel: 66, maxLevel: 90 },
    { name: "T4", minLevel: 91, maxLevel: 115 },
    { name: "T5", minLevel: 116, maxLevel: 140 },
    { name: "T6", minLevel: 141, maxLevel: 170 },
    { name: "T7", minLevel: 171, maxLevel: 200 }
  ];

  const tierEconomy = [
    { tier: "Free", resourcesPerHour: 60, dragonitaPerHour: null },
    { tier: "T1", resourcesPerHour: 60, dragonitaPerHour: 100 },
    { tier: "T2", resourcesPerHour: 60, dragonitaPerHour: 200 },
    { tier: "T3", resourcesPerHour: 60, dragonitaPerHour: 300 },
    { tier: "T4", resourcesPerHour: 60, dragonitaPerHour: 400 },
    { tier: "T5", resourcesPerHour: 60, dragonitaPerHour: 550 },
    { tier: "T6", resourcesPerHour: 60, dragonitaPerHour: 750 },
    { tier: "T7", resourcesPerHour: 60, dragonitaPerHour: 950 }
  ];

  const skillSpecs = [
    {
      id: "ataque", name: "Ataque", category: "Combate", tool: "Armas Melee y muñecos de entrenamiento",
      marketRole: "Mejora la precisión; eleva el acceso a armas y combate de alto Tier.",
      unlocks: ["Armas básicas y golpes precisos", "Armas de Acero y técnicas de puntería", "Armas de Mithril y combos", "Adamantita y ataques encadenados", "Armas rúnicas y cortes arcanos", "Rúnico Ancestral y rupturas de guardia", "Armas Dracónicas y golpes de Qi", "Armas de Fractura y maestría de precisión"]
    },
    {
      id: "fuerza", name: "Fuerza", category: "Combate", tool: "Armas Melee y dummies de fuerza",
      marketRole: "Aumenta el daño físico y la demanda de armas ofensivas.",
      unlocks: ["Golpes cargados y armas Free", "Fuerza de Acero y mandobles", "Técnicas de Mithril", "Impactos de Adamantita", "Rupturas rúnicas", "Fuerza Rúnica Ancestral", "Poder Dracónico", "Golpes de Fractura de máxima potencia"]
    },
    {
      id: "defensa", name: "Defensa", category: "Combate", tool: "Armaduras, escudos y guardianes de práctica",
      marketRole: "Reduce el daño recibido y habilita equipo defensivo avanzado.",
      unlocks: ["Defensas ligeras Free y bloqueo básico", "Escudos de Acero", "Placas y cuero de Mithril", "Defensas de Adamantita", "Protección rúnica", "Armaduras Rúnicas Ancestrales", "Escudos Dracónicos", "Guardia de Fractura y equipo T7"]
    },
    {
      id: "vida", name: "Vida", category: "Combate", tool: "Combate, alimentos y brebajes curativos",
      marketRole: "Amplía la supervivencia; impulsa la demanda de comida y consumibles.",
      unlocks: ["Reserva vital básica", "Brebajes de recuperación", "Comidas de Mithril", "Pociones de Adamantita", "Elixires rúnicos", "Brebajes Rúnicos Ancestrales", "Tónicos Dracónicos", "Elixir de Fractura y vitalidad máxima"]
    },
    {
      id: "estamina", name: "Estamina", category: "Combate", tool: "Combate, carrera y estaciones de descanso",
      marketRole: "Sostiene esquivas, carrera y acciones prolongadas.",
      unlocks: ["Reserva de energía Free", "Carrera y esquiva de Acero", "Recuperación de Mithril", "Ritmo de Adamantita", "Técnicas de resistencia rúnica", "Reserva Rúnica Ancestral", "Impulso Dracónico", "Estamina de Fractura"]
    },
    {
      id: "rango", name: "Rango", category: "Combate", tool: "Arcos, ballestas, flechas y dummies",
      marketRole: "Aumenta alcance y precisión; sostiene la economía de Flechería.",
      unlocks: ["Arcos Free y flechas simples", "Arcos de Acero y virotes", "Arcos de Mithril de mayor alcance", "Munición de Adamantita", "Arcos rúnicos", "Munición Rúnica Ancestral", "Arcos Dracónicos", "Arquería de Fractura y alcance T7"]
    },
    {
      id: "magia", name: "Magia", category: "Combate", tool: "Báculos, orbes y altar de runas",
      marketRole: "Desbloquea hechizos de combate y crea demanda de runas y catalizadores.",
      unlocks: ["Hechizos iniciales y báculo Free", "Runas de Acero y magia elemental", "Orbes de Mithril", "Hechizos de Adamantita", "Báculos rúnicos y magia avanzada", "Catalizadores Rúnicos Ancestrales", "Orbes Dracónicos", "Magia de Fractura y hechizos T7"]
    },
    {
      id: "slayer", name: "Slayer", category: "Combate", tool: "Contratos de caza, rastros y bestiario",
      marketRole: "Genera contratos, trofeos y demanda de materiales de criaturas.",
      unlocks: ["Contratos Free y criaturas menores", "Cacerías de Acero", "Contratos de Mithril", "Presas de Adamantita", "Bestias rúnicas", "Cacerías Rúnicas Ancestrales", "Dragones Dracónicos", "Guardianes de Fractura y contratos T7"]
    },
    {
      id: "pk-pvp", name: "PK / PvP", category: "Combate", tool: "Arenas, zonas de riesgo y tablón de temporada",
      marketRole: "Participación en modos competitivos, recompensas y consumo de equipo.",
      unlocks: ["Duelos de práctica Free", "Arenas T1 y marcas de combate", "Zonas de riesgo T2", "Clasificación T3", "Recompensas de temporada T4", "Arenas Rúnicas Ancestrales", "Eventos Dracónicos", "Ligas de Fractura y rango T7"]
    },
    {
      id: "mineria", name: "Minería", category: "Recolección", tool: "Pico y vetas minerales",
      marketRole: "Suministra metales y gemas a Herrería, Artesanía y economía P2P.",
      unlocks: ["Cobre y hierro de superficie", "Vetas de Acero", "Mithril y gemas comunes", "Adamantita y cristales", "Mineral rúnico", "Minerales Rúnicos Ancestrales", "Vetas Dracónicas", "Mineral de Fractura T7"]
    },
    {
      id: "farming", name: "Farming", category: "Recolección", tool: "Azada, semillas y parcelas",
      marketRole: "Produce cultivos para Cocina, alquimia y píldoras.",
      unlocks: ["Cultivos Free y semillas básicas", "Parcelas de Acero y granos", "Cultivos de Mithril", "Semillas de Adamantita", "Cultivos rúnicos", "Hierbas Rúnicas Ancestrales", "Semillas Dracónicas", "Cosechas de Fractura T7"]
    },
    {
      id: "herboristeria", name: "Herboristería", category: "Recolección", tool: "Hoz y zonas de hierbas",
      marketRole: "Abastece pociones, píldoras y recetas de Cultivo.",
      unlocks: ["Hierbas comunes Free", "Hierbas de Acero", "Flores de Mithril", "Reactivos de Adamantita", "Plantas rúnicas", "Hierbas Rúnicas Ancestrales", "Esencias Dracónicas", "Flora de Fractura T7"]
    },
    {
      id: "pesca", name: "Pesca", category: "Recolección", tool: "Caña, red y puntos de pesca",
      marketRole: "Suministra pescado para Cocina, comercio y consumibles.",
      unlocks: ["Peces de costa Free", "Pesca en ríos de Acero", "Especies de Mithril", "Peces de Adamantita", "Pesca en aguas rúnicas", "Especies Rúnicas Ancestrales", "Peces Dracónicos", "Capturas de Fractura T7"]
    },
    {
      id: "tala", name: "Tala", category: "Recolección", tool: "Hacha y bosques",
      marketRole: "Provee madera para construcción, arcos y estaciones de trabajo.",
      unlocks: ["Madera común Free", "Roble de Acero", "Madera de Mithril", "Corazón de Adamantita", "Madera rúnica", "Madera Rúnica Ancestral", "Troncos Dracónicos", "Madera de Fractura T7"]
    },
    {
      id: "fogata", name: "Fogata", category: "Recolección", tool: "Hacha, yesca y campamento",
      marketRole: "Recolecta combustible y habilita cocina de campo y descanso.",
      unlocks: ["Leña Free y fogata simple", "Carbón de Acero", "Brasas de Mithril", "Combustible de Adamantita", "Fuego rúnico", "Carbón Rúnico Ancestral", "Llama Dracónica", "Fogata de Fractura T7"]
    },
    {
      id: "herreria", name: "Herrería", category: "Artesanía", tool: "Yunque, martillo y horno",
      marketRole: "Convierte minerales en armas, placas y escudos comerciables.",
      unlocks: ["Bronce y hierro Free", "Armas y placas de Acero", "Equipo de Mithril", "Equipo de Adamantita", "Forja rúnica", "Forja Rúnica Ancestral", "Equipo Dracónico", "Armas y armaduras de Fractura T7"]
    },
    {
      id: "artesania", name: "Artesanía", category: "Artesanía", tool: "Mesa de artesano, telar y banco de cuero",
      marketRole: "Produce cuero, túnicas, joyería y objetos de soporte.",
      unlocks: ["Cuero y prendas Free", "Cuero de Acero", "Atavíos de Mithril", "Joyería de Adamantita", "Túnicas rúnicas", "Equipo Rúnico Ancestral", "Accesorios Dracónicos", "Atavíos de Fractura T7"]
    },
    {
      id: "cocina", name: "Cocina", category: "Artesanía", tool: "Fogón, horno y recetas",
      marketRole: "Transforma cosechas y pescado en comida y consumibles de combate.",
      unlocks: ["Raciones Free", "Comidas de Acero", "Platos de Mithril", "Recetas de Adamantita", "Banquetes rúnicos", "Recetas Rúnicas Ancestrales", "Comidas Dracónicas", "Banquete de Fractura T7"]
    },
    {
      id: "flecheria", name: "Flechería", category: "Artesanía", tool: "Banco de flechero, madera y plumas",
      marketRole: "Fabrica arcos, ballestas, flechas y virotes para Rango.",
      unlocks: ["Arcos y flechas Free", "Equipo de Acero", "Arcos de Mithril", "Ballestas de Adamantita", "Arcos rúnicos", "Munición Rúnica Ancestral", "Arcos Dracónicos", "Arsenal de Fractura T7"]
    },
    {
      id: "oracion", name: "Oración", category: "Soporte y Espíritu", tool: "Altar, ofrendas y restos sagrados",
      marketRole: "Otorga bendiciones y resistencias; consume ofrendas y catalizadores.",
      unlocks: ["Bendiciones Free", "Ofrendas de Acero", "Ritos de Mithril", "Oraciones de Adamantita", "Bendiciones rúnicas", "Ritos Rúnicos Ancestrales", "Invocaciones Dracónicas", "Votos de Fractura T7"]
    },
    {
      id: "dominio-bestias", name: "Dominio de Bestias", category: "Soporte y Espíritu", tool: "Silbato, lazo y establo",
      marketRole: "Permite rastrear, domesticar y comerciar mascotas y monturas.",
      unlocks: ["Mascotas Free y rastreo básico", "Monturas de Acero", "Bestias de Mithril", "Compañeros de Adamantita", "Monturas rúnicas", "Bestias Rúnicas Ancestrales", "Monturas Dracónicas", "Compañeros de Fractura T7"]
    },
    {
      id: "cultivo-qi", name: "Cultivo / Qi", category: "Soporte y Espíritu", tool: "Píldoras de Cultivo (Nv. 1–175), Espada Espiritual y Domo de Meditación.",
      marketRole: "Consume píldoras refinadas por Herboristería (que exigen niveles cruzados de Herboristería, Cultivo y Quests de Maestría), desbloquea los 9 Ataques Especiales, el Vuelo Espiritual (Nv. 50) y el Domo Protector Inmune.",
      unlocks: [
        "Condensación de Qi — Píldora de Qi Menor (Nv. 1, 10 min en Domo Protector) y primeros Ataques Especiales (Nv. 1).",
        "Fundación Espiritual (Nv. 25) — Píldora de Fundación (30 min), desbloqueo de segundos Ataques Especiales (Nv. 25) y aumento de daño Qi.",
        "Núcleo Dorado (Nv. 50) — Desbloqueo del Vuelo sobre Espada Espiritual (Nv. 50), terceros Ataques Especiales (Nv. 50) y Píldora del Núcleo Dorado (1 h).",
        "Alma Naciente (Nv. 75) — Píldora del Alma Naciente (2 h, exige catalizador de Æ desde T3+) y combate aéreo.",
        "Transformación Divina (Nv. 100) — Píldora de Transformación (4 h), resistencia elemental ante bosses T4 y requisito de Quests de Maestría.",
        "Refinamiento del Vacío (Nv. 125) — Píldora del Vacío Eterno (8 h) y acceso a cuevas espirituales altas.",
        "Gran Tribulación (Nv. 150) — Píldora de Tribulación Celestial (12 h) y dominio de presión dracónica.",
        "Ascensión Inmortal (Nv. 175–200) — Píldora Inmortal Suprema (Nv. 175, 24 h en Domo), máximo poder espiritual contra Dragones Supremos."
      ]
    }
  ];

  const hourlyEarnings = Object.fromEntries(tierEconomy.map((tier) => [tier.tier, tier]));
  const freeSkills = new Set([
    "Ataque", "Fuerza", "Defensa", "Vida", "Estamina", "Rango", "Magia",
    "Minería", "Pesca", "Tala", "Fogata", "Herrería", "Artesanía", "Cocina", "Oración"
  ]);

  const skills = skillSpecs.map((skill) => ({
    ...skill,
    access: freeSkills.has(skill.name) ? "Free (Nv. 1–20)" : "Member (Nv. 21–200)",
    maxLevel: 200,
    progression: tiers.map((tier, index) => {
      const economy = hourlyEarnings[tier.name];
      let output = "Entrenamiento por combate, práctica o actividad específica.";
      if (skill.id === "cultivo-qi") {
        output = "Progresión por meditación en Domo Protector (inmune a ataques) y uso de técnicas Qi en combate.";
      } else if (skill.category === "Recolección") {
        output = `${economy.resourcesPerHour} recursos/h${economy.dragonitaPerHour === null ? "" : ` · ${economy.dragonitaPerHour} D/h`}`;
      } else if (skill.category === "Artesanía") {
        output = "20 creaciones/h";
      }
      return {
        tier: tier.name,
        levelRange: `${tier.minLevel}–${tier.maxLevel}`,
        unlock: skill.unlocks[index],
        output
      };
    })
  }));

  const xpByLevel = Array(201).fill(0);
  let points = 0;
  for (let n = 1; n < 100; n += 1) {
    points += Math.floor(n + 300 * Math.pow(2, n / 7));
    xpByLevel[n + 1] = Math.floor(points / 4);
  }
  for (let level = 101; level <= 200; level += 1) {
    xpByLevel[level] = xpByLevel[100] + (level - 100) * 1850000;
  }

  return {
    totalMaxLevel: 4400,
    maxSkillLevel: 200,
    categories: ["Combate", "Recolección", "Artesanía", "Soporte y Espíritu"],
    skills,
    tiers,
    xpByLevel,
    masteryRanks: [
      { name: "Novato", minLevel: 100, maxLevel: 114 },
      { name: "Veterano", minLevel: 115, maxLevel: 129 },
      { name: "Élite", minLevel: 130, maxLevel: 144 },
      { name: "Profesional", minLevel: 145, maxLevel: 159 },
      { name: "Maestro", minLevel: 160, maxLevel: 179 },
      { name: "Gran Maestro", minLevel: 180, maxLevel: 199 },
      { name: "Leyenda", minLevel: 200, maxLevel: 200 }
    ]
  };
})();
