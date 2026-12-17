window.COMBATE_DATA = (() => {
  const tiers = [
    { key: "Free", requiredLevel: 1, material: "Bronce / Hierro", rank: 0, basePrice: 50 },
    { key: "T1", requiredLevel: 20, material: "Acero", rank: 1, basePrice: 50 },
    { key: "T2", requiredLevel: 45, material: "Mithril", rank: 2, basePrice: 130 },
    { key: "T3", requiredLevel: 70, material: "Adamantita", rank: 3, basePrice: 300 },
    { key: "T4", requiredLevel: 95, material: "Rúnico", rank: 4, basePrice: 535 },
    { key: "T5", requiredLevel: 120, material: "Rúnico Ancestral", rank: 5, basePrice: 1100 },
    { key: "T6", requiredLevel: 145, material: "Dracónico", rank: 6, basePrice: 2200 },
    { key: "T7", requiredLevel: 175, material: "Dracónico / Fractura", rank: 7, basePrice: 4200 }
  ];

  const meleeTypes = [
    { name: "Espada Larga", attack: 4, strength: 5, weight: 2.1 },
    { name: "Mandoble 2H", attack: 6, strength: 8, weight: 4.2 },
    { name: "Lanza", attack: 5, strength: 6, weight: 3 },
    { name: "Maza", attack: 3, strength: 9, weight: 3.6 }
  ];

  const meleeWeapons = tiers.flatMap((tier) => meleeTypes.map((weapon) => ({
    tier: tier.key,
    material: tier.material,
    item: weapon.name,
    requiredLevel: tier.requiredLevel,
    attackBonus: weapon.attack + tier.rank * 7,
    strengthBonus: weapon.strength + tier.rank * 8,
    weightKg: Number((weapon.weight + tier.rank * 0.42).toFixed(1)),
    priceD: tier.basePrice
  })));

  const archeryTypes = [
    { name: "Arco Corto", ranged: 5, range: 18, speed: 42 },
    { name: "Arco Largo", ranged: 8, range: 28, speed: 30 },
    { name: "Ballesta", ranged: 10, range: 25, speed: 22 }
  ];

  const archeryWeapons = tiers.flatMap((tier) => archeryTypes.map((weapon) => ({
    tier: tier.key,
    material: tier.material,
    item: weapon.name,
    requiredLevel: tier.requiredLevel,
    rangedBonus: weapon.ranged + tier.rank * 9,
    rangeMeters: weapon.range + tier.rank * (weapon.name === "Arco Largo" ? 2 : 1),
    attacksPerMinute: Math.max(12, weapon.speed - tier.rank),
    priceD: tier.basePrice
  })));

  const ammoTypes = [
    { item: "Flechas", priceFactor: 0.12, rangedBonus: 2 },
    { item: "Virotes", priceFactor: 0.15, rangedBonus: 3 }
  ];
  const ammunition = tiers.flatMap((tier) => ammoTypes.map((ammo) => ({
    tier: tier.key,
    material: tier.material,
    item: ammo.item,
    requiredLevel: tier.requiredLevel,
    rangedBonus: ammo.rangedBonus + tier.rank * 3,
    rangeMeters: 1 + Math.floor(tier.rank / 2),
    craftSkill: "Flechería",
    priceD: Math.max(5, Math.round(tier.basePrice * ammo.priceFactor))
  })));

  const magicTypes = [
    { item: "Báculo Elemental", magic: 7, mana: 5, weight: 2.7 },
    { item: "Orbe Astral", magic: 9, mana: 8, weight: 1.4 }
  ];
  const magicWeapons = tiers.flatMap((tier) => magicTypes.map((weapon) => ({
    tier: tier.key,
    material: tier.material,
    item: weapon.item,
    requiredLevel: tier.requiredLevel,
    magicBonus: weapon.magic + tier.rank * 10,
    manaBonus: weapon.mana + tier.rank * 4,
    weightKg: Number((weapon.weight + tier.rank * 0.25).toFixed(1)),
    priceD: tier.basePrice
  })));

  const spellSeeds = [
    { name: "Golpe de Viento", level: 1, runes: [["Runa de Aire", 1]] },
    { name: "Llama Menor", level: 5, runes: [["Runa de Fuego", 1]] },
    { name: "Oleada de Agua", level: 9, runes: [["Runa de Agua", 1]] },
    { name: "Púa de Tierra", level: 13, runes: [["Runa de Tierra", 1]] },
    { name: "Portal Rúnico", level: 20, runes: [["Runa Astral", 1], ["Runa de Ley", 1]] },
    { name: "Alquimia de Oro", level: 25, runes: [["Runa de Naturaleza", 2], ["Runa de Fuego", 1]] },
    { name: "Raíces Enredadoras", level: 30, runes: [["Runa de Naturaleza", 2]] },
    { name: "Maldición Sombría", level: 35, runes: [["Runa de Caos", 1], ["Runa Astral", 1]] },
    { name: "Vórtice Carmesí", level: 40, runes: [["Runa de Fuego", 2], ["Runa de Aire", 1]] },
    { name: "Prisión de Hielo", level: 45, runes: [["Runa de Agua", 2], ["Runa de Aire", 1]] },
    { name: "Relámpago Celestial", level: 50, runes: [["Runa de Aire", 2], ["Runa Astral", 1]] },
    { name: "Encantar Joya", level: 55, runes: [["Runa Astral", 1], ["Runa de Naturaleza", 1]] },
    { name: "Destello Solar", level: 60, runes: [["Runa de Fuego", 2], ["Runa de Luz", 1]] },
    { name: "Nube Tóxica", level: 65, runes: [["Runa de Naturaleza", 2], ["Runa de Tierra", 1]] },
    { name: "Telequinesis", level: 70, runes: [["Runa Astral", 2], ["Runa de Ley", 1]] },
    { name: "Cúpula Sagrada", level: 75, runes: [["Runa de Luz", 2], ["Runa de Ley", 1]] },
    { name: "Agujero del Vacío", level: 80, runes: [["Runa de Caos", 2], ["Runa Astral", 1]] },
    { name: "Meteoro Ígneo", level: 85, runes: [["Runa de Fuego", 3], ["Runa de Tierra", 1]] },
    { name: "Barrera Rúnica", level: 90, runes: [["Runa de Ley", 2], ["Runa de Tierra", 1]] },
    { name: "Lanza Solar", level: 95, runes: [["Runa de Luz", 3], ["Runa de Fuego", 1]] }
  ];

  const spells = spellSeeds.map((spell, index) => ({
    ...spell,
    mana: 8 + index * 4,
    runes: spell.runes.map(([name, quantity]) => ({
      name,
      quantity: quantity + Math.floor(index / 7)
    }))
  }));

  const plateSlots = ["Casco", "Pechera", "Piernas", "Escudo", "Guantes", "Botas"];
  const leatherSlots = ["Casco", "Pechera", "Piernas", "Guantes", "Botas"];
  const robeSlots = ["Capucha", "Túnica", "Pantalones", "Guantes", "Botas"];

  const armorFamilies = [
    {
      family: "Placas Pesadas",
      skill: "Herrería",
      pieces: plateSlots,
      weight: 24,
      melee: 28,
      ranged: 20,
      magic: 8,
      bonus: "Fuerte contra Melee",
      weakness: "Débil contra Magia",
      repairFactor: 1.4
    },
    {
      family: "Cuero Reforzado",
      skill: "Artesanía",
      pieces: leatherSlots,
      weight: 13,
      melee: 14,
      ranged: 27,
      magic: 19,
      bonus: "Fuerte contra Magia",
      weakness: "Débil contra Melee",
      repairFactor: 1
    },
    {
      family: "Túnicas Rúnicas",
      skill: "Artesanía / Cultivo",
      pieces: robeSlots,
      weight: 8,
      melee: 8,
      ranged: 20,
      magic: 30,
      bonus: "Fuerte contra Rango; potencia Maná / Qi",
      weakness: "Débil contra Melee",
      repairFactor: 0.8
    }
  ];

  const armorSets = tiers.flatMap((tier) => armorFamilies.map((family) => ({
    tier: tier.key,
    material: tier.material,
    family: family.family,
    craftSkill: family.skill,
    pieces: family.pieces,
    piecePrices: family.pieces.map((piece) => ({
      item: piece,
      priceD: Math.round(tier.basePrice * (["Casco", "Botas", "Escudo"].includes(piece) ? 0.6 : 1))
    })),
    pricePerPieceD: tier.basePrice,
    requiredLevel: tier.requiredLevel,
    weightKg: Number((family.weight + tier.rank * family.weight * 0.08).toFixed(1)),
    meleeDefense: family.melee + tier.rank * 8,
    rangedDefense: family.ranged + tier.rank * 7,
    magicDefense: family.magic + tier.rank * 6,
    bonus: family.bonus,
    weakness: family.weakness,
    repairCostD: tier.rank >= 5 ? Math.round((tier.rank - 4) * 55 * family.repairFactor) : null
  })));

  const capes = tiers.map((tier) => ({
    tier: tier.key,
    material: tier.material,
    item: `Capa ${tier.key}`,
    priceD: tier.basePrice,
    requiredLevel: tier.requiredLevel,
    weightKg: Number((0.8 + tier.rank * 0.16).toFixed(1)),
    defenseBonus: 2 + tier.rank * 4,
    manaQiBonus: 1 + tier.rank * 3,
    repairCostD: tier.rank >= 5 ? (tier.rank - 4) * 35 : null
  }));

  const jewelryTypes = [
    { item: "Amuleto", weight: 0.2, bonus: 3, effect: "Resistencia elemental / teletransporte" },
    { item: "Anillo", weight: 0.1, bonus: 4, effect: "Bono híbrido de combate / Qi" }
  ];
  const jewelry = tiers.flatMap((tier) => jewelryTypes.map((piece) => ({
    tier: tier.key,
    material: tier.material,
    item: `${piece.item} ${tier.key}`,
    priceD: tier.basePrice,
    requiredLevel: tier.requiredLevel,
    weightKg: Number((piece.weight + tier.rank * 0.04).toFixed(1)),
    hybridBonus: piece.bonus + tier.rank * 3,
    effect: piece.effect,
    repairCostD: tier.rank >= 5 ? (tier.rank - 4) * 20 : null
  })));

  const cultivationPills = [
    { level: 1, realm: "Despertar del Qi", pill: "Píldora de Qi Inicial", meditationMinutes: 10, qiBonus: "1.1×" },
    { level: 25, realm: "Canales Abiertos", pill: "Píldora de Canales", meditationMinutes: 20, qiBonus: "1.2×" },
    { level: 50, realm: "Núcleo Latente", pill: "Píldora de Núcleo", meditationMinutes: 45, qiBonus: "1.35×" },
    { level: 75, realm: "Núcleo Estable", pill: "Píldora de Estabilidad", meditationMinutes: 90, qiBonus: "1.5×" },
    { level: 100, realm: "Mar de Qi", pill: "Píldora del Mar Interior", meditationMinutes: 180, qiBonus: "1.7×" },
    { level: 125, realm: "Espíritu Despierto", pill: "Píldora del Espíritu", meditationMinutes: 360, qiBonus: "2×" },
    { level: 150, realm: "Dominio Astral", pill: "Píldora Astral", meditationMinutes: 720, qiBonus: "2.4×" },
    { level: 175, realm: "Senda de Fractura", pill: "Píldora de Fractura", meditationMinutes: 1440, qiBonus: "3×" }
  ];

  const specialAttacks = [
    { id: "melee_esp1", style: "Melee", name: "Corte de Qi", level: 1, qiCost: 8, runes: "1 Runa de Tierra", damageMultiplier: 1.35 },
    { id: "melee_esp2", style: "Melee", name: "Tajo de Fractura", level: 25, qiCost: 18, runes: "2 Runas de Tierra, 1 Runa Astral", damageMultiplier: 1.8 },
    { id: "melee_esp3", style: "Melee", name: "Ejecución Dracónica", level: 50, qiCost: 35, runes: "3 Runas de Tierra, 2 Runas de Fuego", damageMultiplier: 2.5 },
    { id: "magia_esp1", style: "Magia", name: "Pulso Astral", level: 1, qiCost: 10, runes: "1 Runa Astral", damageMultiplier: 1.3 },
    { id: "magia_esp2", style: "Magia", name: "Nova Elemental", level: 25, qiCost: 22, runes: "2 Runas Astrales, 2 Runas Elementales", damageMultiplier: 1.85 },
    { id: "magia_esp3", style: "Magia", name: "Lanza Solar", level: 50, qiCost: 40, runes: "3 Runas de Luz, 2 Runas de Fuego", damageMultiplier: 2.6 },
    { id: "rango_esp1", style: "Rango", name: "Flecha de Qi", level: 1, qiCost: 7, runes: "1 Runa de Aire", damageMultiplier: 1.3 },
    { id: "rango_esp2", style: "Rango", name: "Lluvia Perforante", level: 25, qiCost: 17, runes: "2 Runas de Aire, 1 Runa de Tierra", damageMultiplier: 1.75 },
    { id: "rango_esp3", style: "Rango", name: "Disparo de Fractura", level: 50, qiCost: 32, runes: "3 Runas de Aire, 2 Runas Astrales", damageMultiplier: 2.4 }
  ];

  return {
    provisional: true,
    tiers,
    meleeStyles: [
      { style: "Preciso", effect: "Prioriza el bono de Ataque." },
      { style: "Agresivo", effect: "Prioriza el bono de Fuerza." },
      { style: "Defensivo", effect: "Prioriza el bono de Defensa." },
      { style: "Controlado", effect: "Distribuye la experiencia entre Ataque, Fuerza y Defensa." }
    ],
    archeryStyles: [
      { style: "Preciso", effect: "Enfoca los disparos para maximizar la precisión." },
      { style: "Rápido", effect: "Aumenta la cadencia de disparo." },
      { style: "Defensivo", effect: "Mantiene distancia y prioriza la supervivencia." }
    ],
    meleeWeapons,
    archeryWeapons,
    ammunition,
    magicWeapons,
    spells,
    armorSets,
    capes,
    jewelry,
    combatTriangle: [
      { style: "Melee", advantage: "supera a Arquería" },
      { style: "Arquería", advantage: "supera a Magia" },
      { style: "Magia", advantage: "supera a Melee" }
    ],
    cultivationPills,
    protectorDome: {
      name: "Domo Protector Inmune",
      requiredLevel: 75,
      durationSeconds: 30,
      qiCost: 40,
      effect: "Otorga inmunidad al daño mientras permanece activo."
    },
    spiritualSwordFlight: {
      name: "Vuelo sobre Espada Espiritual",
      requiredLevel: 50,
      qiCostPerMinute: 5,
      durationMinutes: 30
    },
    specialAttacks
  };
})();
