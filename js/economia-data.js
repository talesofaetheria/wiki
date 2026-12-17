window.ECONOMIA_DATA = (() => {
  const tiers = [
    { tier: "T1", hourlyTargetD: 100, bossesPerHour: 6, dragonitaPerBoss: 17, resourcesPerHour: 60, resourcePriceD: 1.7, consumablesPerHour: 20, consumablePriceD: 10, equipmentPriceD: 50, craftingMinutes: 15, minorPiecePriceD: 30, rareDrops: "1–30%" },
    { tier: "T2", hourlyTargetD: 200, bossesPerHour: 6, dragonitaPerBoss: 33, resourcesPerHour: 60, resourcePriceD: 3.3, consumablesPerHour: 20, consumablePriceD: 20, equipmentPriceD: 130, craftingMinutes: 30, minorPiecePriceD: 78, rareDrops: "1–30%" },
    { tier: "T3", hourlyTargetD: 300, bossesPerHour: 6, dragonitaPerBoss: 50, resourcesPerHour: 60, resourcePriceD: 5, consumablesPerHour: 20, consumablePriceD: 30, equipmentPriceD: 300, craftingMinutes: 45, minorPiecePriceD: 180, rareDrops: "1–30%" },
    { tier: "T4", hourlyTargetD: 400, bossesPerHour: 6, dragonitaPerBoss: 67, resourcesPerHour: 60, resourcePriceD: 6.7, consumablesPerHour: 20, consumablePriceD: 40, equipmentPriceD: 535, craftingMinutes: 60, minorPiecePriceD: 321, rareDrops: "1–30%" },
    { tier: "T5", hourlyTargetD: 550, bossesPerHour: 6, dragonitaPerBoss: 92, resourcesPerHour: 60, resourcePriceD: 9.2, consumablesPerHour: 20, consumablePriceD: 55, equipmentPriceD: 1100, craftingMinutes: 75, minorPiecePriceD: 660, rareDrops: "1–30%" },
    { tier: "T6", hourlyTargetD: 750, bossesPerHour: 6, dragonitaPerBoss: 125, resourcesPerHour: 60, resourcePriceD: 12.5, consumablesPerHour: 20, consumablePriceD: 75, equipmentPriceD: 2200, craftingMinutes: 90, minorPiecePriceD: 1320, rareDrops: "1–30%" },
    { tier: "T7", hourlyTargetD: 950, bossesPerHour: 6, dragonitaPerBoss: 158, resourcesPerHour: 60, resourcePriceD: 15.8, consumablesPerHour: 20, consumablePriceD: 95, equipmentPriceD: 4200, craftingMinutes: 120, minorPiecePriceD: 2520, rareDrops: "1–30%" }
  ];

  return {
    currencies: [
      {
        name: "Dragonita",
        symbol: "D",
        description: "Moneda operativa cotidiana: se obtiene jugando, comerciando y completando actividades."
      },
      {
        name: "Aether",
        symbol: "Æ",
        description: "Activo escaso del modelo; referencia de conversión: 1,000 D = 1 Æ ≈ $1.00 USDT."
      }
    ],
    conversion: {
      baseDragonita: 1000,
      minDragonita: 800,
      maxDragonita: 1500,
      unlockLevel: 80,
      burnPercent: 20,
      backingPercent: 80,
      materialRequirement: "Materiales raros"
    },
    aetherByMastery: [
      { band: "Nv. 1–79", tier: "Free / T1–T3", hourlyAether: 0, eightHourAether: 0, fiveScholarAether: 0, dailyAether: 0 },
      { band: "Nv. 80–100", tier: "Acceso al Altar", hourlyAether: 0.20, eightHourAether: 1.6, fiveScholarAether: 8, dailyAether: 8 },
      { band: "Nv. 101–140", tier: "T4–T5", hourlyAether: 0.30, eightHourAether: 2.4, fiveScholarAether: 12, dailyAether: 12 },
      { band: "Nv. 141–180", tier: "T6–T7", hourlyAether: 0.45, eightHourAether: 3.6, fiveScholarAether: 18, dailyAether: 18 },
      { band: "Nv. 181–200", tier: "T7", hourlyAether: 0.50, eightHourAether: 4.0, fiveScholarAether: 20, dailyAether: 20 }
    ],
    aetherDemand: [
      { title: "Combate y Defensa T3+", description: "Demanda obligatoria de Æ para reparación de equipo y encantamiento +1 a +10." },
      { title: "Cultivo", description: "Píldoras T3+, domo y vuelo requieren Æ como recurso esencial." },
      { title: "Recolección T3–T7", description: "Reparación de herramientas y fertilizantes mantienen la demanda obligatoria de Æ en todas las habilidades." },
      { title: "Artesanía T4–T7", description: "Forja y combustible de alto nivel usan Æ en las actividades obligatorias de artesanía." },
      { title: "Cuevas, portales y combate de élite", description: "Peaje en Æ en cuevas de tiers altos, Portal de Emergencia, Bestias, Slayer y Oración." },
      { title: "Arenas y Terrenos", description: "Arenas BR/MJ/MOBA: 1 Æ de entrada y 0.5 Æ por baja. También existen consumos de Æ en Terrenos y Becados." }
    ],
    portals: [
      { name: "MMORPG Sandbox", entry: "Entrada libre", reward: "Æ desde Nv. 80; 8–20 Æ/día por maestría", note: "Sin producción de Æ antes de Nv. 80." },
      { name: "Battle Royale (BR)", entry: "1 Æ", reward: "0.5 Æ por baja", note: "El 0.5 Æ restante se quema permanentemente." },
      { name: "Multijugador Táctico (MJ)", entry: "1 Æ", reward: "0.5 Æ por baja", note: "El 0.5 Æ restante se quema permanentemente." },
      { name: "Arena MOBA (5v5)", entry: "1 Æ", reward: "0.5 Æ por baja", note: "El 0.5 Æ restante se quema permanentemente." },
      { name: "Ciudad Social", entry: "0 Æ", reward: "Sin combate ni riesgo", note: "Socializar, comerciar y mostrar cosméticos." }
    ],
    sinks: [
      { name: "Equipo y Herramientas (T3–T7)", detail: "En zonas PvP el equipo puede destruirse o perderse. Al combatir o recolectar, equipo y herramientas pierden durabilidad y solo se reparan pagando Æ en el yunque." },
      { name: "Llaves de Subterráneo (30 usos)", detail: "Las llaves permiten entrar a los 10 Abismos Subterráneos hasta 30 veces. Al agotarse se destruyen o se recargan pagando el 20% de su valor en Æ." },
      { name: "Mercado P2P (Comisión 5%)", detail: "Cada publicación y venta aprobada en el Mercado P2P tiene una comisión del 5% destinada al mantenimiento y operación oficial del estudio. Además, una banda de precio de ±10% diario respecto al promedio protege contra manipulación y estafas." },
      { name: "Membresía VIP Interna (9 Æ)", detail: "Puedes activar 30 días de Membresía VIP quemando 9 Æ ganados dentro del juego. Existe un límite de 1 activación interna cada 60 días." },
      { name: "Reset Anual de Prestigio (Nv. 101–200)", detail: "Una vez al año se reinician el ranking y los niveles de prestigio 101–200 para entregar títulos y cosméticos únicos. Conservas tus niveles 1–100, equipo y monedas, sin regalar Æ gratis que devalúe el mercado." }
    ],
    playerEconomy: tiers,
    land: {
      priceUsd: 250,
      includedScholars: 5,
      upgradeSlots: [7, 9],
      maxLandsPerIp: 2,
      verifiedLandsPerIp: 3,
      monthly: {
        landMembershipUsd: 10,
        scholarMembershipUsd: 9,
        ownerMembershipUsd: 9,
        upkeepUsd: 7
      },
      baseScholarGroup: 5,
      daysPerMonth: 30,
      masteryBands: [
        { id: "80-100", label: "Nv. 80–100", dailyAetherPerFive: 8, scholarShare: 0.5, ownerShare: 0.5 },
        { id: "101-140", label: "Nv. 101–140", dailyAetherPerFive: 12, scholarShare: 0.6, ownerShare: 0.4 },
        { id: "141-180", label: "Nv. 141–180", dailyAetherPerFive: 18, scholarShare: 0.6, ownerShare: 0.4 },
        { id: "181-200", label: "Nv. 181–200", dailyAetherPerFive: 20, scholarShare: 0.6, ownerShare: 0.4 }
      ]
    }
  };
})();
