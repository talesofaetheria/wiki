window.MISIONES_DATA = {
  totals: {
    free: 25,
    member: 167,
    miniquests: 29
  },
  free: [
    {
      id: 1,
      title: "La lámpara del muelle",
      territory: "Puerto Bruma",
      difficulty: "Muy fácil",
      requirements: ["Ninguno"],
      resources: ["1 yesca seca", "1 fragmento de concha luminosa"],
      steps: [
        "Habla con Mara, la farera del muelle, y pregunta por qué se apagó la luz de entrada.",
        "Busca una concha luminosa entre los restos de algas de la playa al este del puerto.",
        "Lleva la concha y una yesca a la lámpara, enciéndela y confirma con Mara que los barcos ven la señal."
      ],
      rewards: { dragonita: 25, exp: 40, questPoints: 1 }
    },
    {
      id: 2,
      title: "Agua para el camino",
      territory: "Aldea del Vado",
      difficulty: "Muy fácil",
      requirements: ["Completa #1: La lámpara del muelle"],
      resources: ["3 porciones de agua limpia", "1 hoja de menta silvestre"],
      steps: [
        "Recoge un odre vacío de la mesa junto al pozo de la aldea.",
        "Llena el odre en el manantial que hay aguas arriba, donde el río no cruza el camino.",
        "Añade una hoja de menta y entrega el agua al grupo de viajeros junto al mojón del vado."
      ],
      rewards: { dragonita: 35, exp: 55, questPoints: 1 }
    },
    {
      id: 3,
      title: "Las huellas del carro",
      territory: "Sendero del Aliso",
      difficulty: "Fácil",
      requirements: ["Completa #2: Agua para el camino"],
      resources: ["1 radio de rueda rota", "1 saco de grano recuperado"],
      steps: [
        "Examina las marcas profundas junto al primer aliso al norte del vado.",
        "Sigue el rastro de grano hasta la curva embarrada y recoge la radio de rueda.",
        "Localiza el carro detenido en el claro, recupera un saco intacto y entrégalo a Teren, el carretero."
      ],
      rewards: { dragonita: 45, exp: 70, questPoints: 1 }
    },
    {
      id: 4,
      title: "Carta bajo la lluvia",
      territory: "Puente Salvia",
      difficulty: "Fácil",
      requirements: ["Completa #3: Las huellas del carro"],
      resources: ["1 carta sellada", "1 paño seco"],
      steps: [
        "Habla con la mensajera Lía, que espera bajo el arco sur del puente.",
        "Busca la carta caída en la orilla, junto al poste con una cinta verde.",
        "Límpiala con el paño sin romper el sello y entrégala al guardapuente Olan."
      ],
      rewards: { dragonita: 55, exp: 85, questPoints: 1 }
    },
    {
      id: 5,
      title: "El primer trueque",
      territory: "Mercado de Lumbre",
      difficulty: "Fácil",
      requirements: ["Completa #4: Carta bajo la lluvia"],
      resources: ["2 manzanas rojas", "1 madeja de hilo"],
      steps: [
        "Pide a Nara, la mercader, una tarea para aprender las reglas del mercado.",
        "Consigue dos manzanas del puesto del huerto y una madeja en el taller de costura.",
        "Intercambia los artículos con el aprendiz del puesto vecino y lleva a Nara el recibo del trueque."
      ],
      rewards: { dragonita: 65, exp: 100, questPoints: 1 }
    },
    {
      id: 6,
      title: "Semillas para mañana",
      territory: "Huerto del Alba",
      difficulty: "Fácil",
      requirements: ["Completa #5: El primer trueque"],
      resources: ["5 semillas de caléndula", "1 saco de compost"],
      steps: [
        "Habla con la hortelana Eda y revisa las hileras vacías al borde del huerto.",
        "Recoge semillas maduras de las plantas marcadas con cinta amarilla.",
        "Mezcla el compost en dos surcos, siembra cinco semillas y vuelve con Eda tras regarlos."
      ],
      rewards: { dragonita: 75, exp: 115, questPoints: 1 }
    },
    {
      id: 7,
      title: "Aprendiz de forja",
      territory: "Forja del Yunque",
      difficulty: "Fácil",
      requirements: ["Completa #6: Semillas para mañana"],
      resources: ["3 piezas de mineral de hierro", "1 tenaza de aprendiz"],
      steps: [
        "Solicita una prueba a Bor, el maestro herrero, y recoge sus tenazas de aprendiz.",
        "Extrae tres piezas de mineral de los montones señalados en el patio de la forja.",
        "Calienta una pieza, aplánala sobre el yunque y entrega la pequeña placa a Bor para que la revise."
      ],
      rewards: { dragonita: 85, exp: 130, questPoints: 1 }
    },
    {
      id: 8,
      title: "Un eco en la cantera",
      territory: "Cantera Gris",
      difficulty: "Fácil",
      requirements: ["Completa #7: Aprendiz de forja"],
      resources: ["2 muestras de piedra hueca", "1 croquis de la galería"],
      steps: [
        "Recibe de la capataz Runa un croquis con las zonas seguras de la cantera.",
        "Golpea suavemente las paredes marcadas hasta encontrar dos bloques que devuelvan un sonido hueco.",
        "Entrega las muestras a Runa y señala en el croquis la galería que debe cerrarse."
      ],
      rewards: { dragonita: 95, exp: 145, questPoints: 1 }
    },
    {
      id: 9,
      title: "La red rota",
      territory: "Bahía Rota",
      difficulty: "Fácil",
      requirements: ["Completa #8: Un eco en la cantera"],
      resources: ["4 fibras de alga", "1 red remendada"],
      steps: [
        "Habla con el pescador Darel y examina la red extendida en el embarcadero.",
        "Recoge fibras de alga de las rocas bajas durante la marea tranquila.",
        "Lleva las fibras a la tejedora de la bahía y devuelve la red remendada a Darel."
      ],
      rewards: { dragonita: 105, exp: 160, questPoints: 1 }
    },
    {
      id: 10,
      title: "Dos señales",
      territory: "Torre del Este",
      difficulty: "Fácil",
      requirements: ["Completa #9: La red rota"],
      resources: ["2 frascos de aceite", "1 registro de señales"],
      steps: [
        "Sube a la torre y pregunta a la vigía Sira qué señal dejó de verse desde la costa.",
        "Rellena las dos lámparas de señales con aceite del depósito inferior.",
        "Enciende primero la luz blanca y luego la roja; anota el orden en el registro y entrégaselo a Sira."
      ],
      rewards: { dragonita: 115, exp: 175, questPoints: 1 }
    },
    {
      id: 11,
      title: "Piezas para el faro",
      territory: "Faro Brumoso",
      difficulty: "Normal",
      requirements: ["Completa #10: Dos señales"],
      resources: ["1 engranaje de latón", "2 cristales opacos"],
      steps: [
        "Reúnete con el cuidador Varo en la base del faro y escucha qué pieza se atascó.",
        "Busca el engranaje en el cobertizo de herramientas y los cristales en la caja de repuestos.",
        "Coloca las piezas en el mecanismo superior y gira la manivela hasta que la luz complete una vuelta."
      ],
      rewards: { dragonita: 125, exp: 190, questPoints: 1 }
    },
    {
      id: 12,
      title: "Escarabajos del grano",
      territory: "Granero del Vado",
      difficulty: "Normal",
      requirements: ["Completa #11: Piezas para el faro"],
      resources: ["3 frascos vacíos", "1 muestra de grano afectado"],
      steps: [
        "Examina los sacos con marcas oscuras y habla con la encargada del granero, Mena.",
        "Coloca tres frascos cerca de los sacos abiertos para recoger muestras sin aplastar los insectos.",
        "Entrega la muestra de grano al boticario de la aldea y lleva su recomendación a Mena."
      ],
      rewards: { dragonita: 135, exp: 205, questPoints: 1 }
    },
    {
      id: 13,
      title: "El mapa con manchas",
      territory: "Archivo de Lumbre",
      difficulty: "Normal",
      requirements: ["Completa #12: Escarabajos del grano"],
      resources: ["1 mapa antiguo", "1 copia del mapa"],
      steps: [
        "Pide permiso a la archivera Ysol para consultar el mapa manchado de la Fractura.",
        "Compara sus costas con el atlas de las islas y marca tres puntos que todavía coinciden.",
        "Haz una copia limpia, conserva las marcas originales y devuelve ambos mapas a Ysol."
      ],
      rewards: { dragonita: 145, exp: 220, questPoints: 1 }
    },
    {
      id: 14,
      title: "La viga caída",
      territory: "Camino de Arrayán",
      difficulty: "Normal",
      requirements: ["Completa #13: El mapa con manchas"],
      resources: ["2 vigas de arrayán", "4 clavos de hierro"],
      steps: [
        "Habla con los constructores que mantienen cerrado el camino tras el derrumbe.",
        "Consigue dos vigas cortadas en el aserradero y cuatro clavos en la forja.",
        "Ayuda a colocar el soporte bajo la viga principal y prueba el paso con el carro vacío."
      ],
      rewards: { dragonita: 155, exp: 235, questPoints: 1 }
    },
    {
      id: 15,
      title: "Carbón de buena veta",
      territory: "Mina de Greda",
      difficulty: "Normal",
      requirements: ["Completa #14: La viga caída"],
      resources: ["5 trozos de carbón", "1 lámpara minera"],
      steps: [
        "Recoge una lámpara del capataz y entra por el túnel marcado con una franja blanca.",
        "Identifica la veta negra brillante y extrae cinco trozos sin golpear las paredes agrietadas.",
        "Lleva el carbón al herrero de Lumbre para que confirme su calidad y devuelve la lámpara."
      ],
      rewards: { dragonita: 165, exp: 250, questPoints: 1 }
    },
    {
      id: 16,
      title: "Alarma en el corral",
      territory: "Pradera de Mirto",
      difficulty: "Normal",
      requirements: ["Completa #15: Carbón de buena veta"],
      resources: ["1 campana de corral", "3 mechones de lana"],
      steps: [
        "Busca a la pastora Neli y pregunta por qué el rebaño no regresa al anochecer.",
        "Sigue las huellas desde el corral hasta la arboleda y recoge tres mechones enganchados en las zarzas.",
        "Repara la campana con el alambre del cobertizo y úsala para reunir al rebaño junto a Neli."
      ],
      rewards: { dragonita: 180, exp: 270, questPoints: 1 }
    },
    {
      id: 17,
      title: "Polvo azul",
      territory: "Ruinas de Nácar",
      difficulty: "Normal",
      requirements: ["Completa #16: Alarma en el corral"],
      resources: ["2 muestras de polvo azul", "1 máscara de tela"],
      steps: [
        "Recibe una máscara y un frasco sellado de la investigadora Sena antes de entrar en las ruinas.",
        "Raspa dos muestras de los símbolos azules sin tocar las grietas luminosas.",
        "Sella el frasco, sal de las ruinas por la puerta oeste y entrégaselo a Sena para su análisis."
      ],
      rewards: { dragonita: 195, exp: 290, questPoints: 1 }
    },
    {
      id: 18,
      title: "Un refugio en la niebla",
      territory: "Bosque de Olmo",
      difficulty: "Normal",
      requirements: ["Completa #17: Polvo azul"],
      resources: ["3 tablones", "1 rollo de cuerda"],
      steps: [
        "Reúnete con la guía Luren en el lindero y localiza las piedras que marcan el sendero seguro.",
        "Transporta tablones y cuerda hasta el claro señalado, sin abandonar las marcas durante la niebla.",
        "Ayuda a fijar el techo del refugio y deja una señal visible desde el camino."
      ],
      rewards: { dragonita: 210, exp: 310, questPoints: 1 }
    },
    {
      id: 19,
      title: "La campana muda",
      territory: "Capilla de la Sal",
      difficulty: "Normal",
      requirements: ["Completa #18: Un refugio en la niebla"],
      resources: ["1 badajo de bronce", "1 paño de limpieza"],
      steps: [
        "Pregunta a la guardiana de la capilla por qué la campana dejó de sonar durante la marea alta.",
        "Revisa la escalera exterior y recupera el badajo caído en la plataforma inferior.",
        "Limpia el bronce, vuelve a fijarlo y toca la campana una vez para avisar a la guardiana."
      ],
      rewards: { dragonita: 225, exp: 330, questPoints: 1 }
    },
    {
      id: 20,
      title: "La carga extraviada",
      territory: "Paso de Ceniza",
      difficulty: "Difícil",
      requirements: ["Completa #19: La campana muda"],
      resources: ["1 manifiesto de carga", "2 cajas recuperadas"],
      steps: [
        "Compara el manifiesto del transportista con las cajas que llegaron al puesto del paso.",
        "Sigue las marcas de rueda hasta el desvío de piedra y recupera las dos cajas intactas.",
        "Devuelve la carga al puesto y entrega el manifiesto corregido al transportista."
      ],
      rewards: { dragonita: 240, exp: 350, questPoints: 1 }
    },
    {
      id: 21,
      title: "Prueba de patrulla",
      territory: "Atalaya Roja",
      difficulty: "Difícil",
      requirements: ["Completa #20: La carga extraviada"],
      resources: ["1 silbato de patrulla", "1 informe de ruta"],
      steps: [
        "Habla con la capitana Arven y recibe un silbato para la ronda de entrenamiento.",
        "Recorre los tres mojones de la ruta, revisa sus marcas y avisa con el silbato si falta una.",
        "Regresa a la atalaya y dibuja en el informe cualquier tramo que necesite mantenimiento."
      ],
      rewards: { dragonita: 260, exp: 375, questPoints: 1 }
    },
    {
      id: 22,
      title: "El horno antiguo",
      territory: "Pueblo de Ceniza",
      difficulty: "Difícil",
      requirements: ["Completa #21: Prueba de patrulla"],
      resources: ["4 carbones de buena veta", "1 ladrillo refractario"],
      steps: [
        "Pide al alfarero Numo que te muestre el horno cerrado desde la última tormenta.",
        "Coloca cuatro carbones en la cámara inferior y reemplaza el ladrillo agrietado.",
        "Abre el tiro de aire, enciende el horno y espera a que el indicador alcance la marca segura."
      ],
      rewards: { dragonita: 280, exp: 405, questPoints: 1 }
    },
    {
      id: 23,
      title: "El sello del canal",
      territory: "Acueducto Viejo",
      difficulty: "Difícil",
      requirements: ["Completa #22: El horno antiguo"],
      resources: ["1 sello de válvula", "2 cuñas de madera"],
      steps: [
        "Consulta al ingeniero del vado y toma el sello de repuesto para la válvula principal.",
        "Baja al acueducto por la entrada occidental y coloca las cuñas antes de mover la rueda.",
        "Asegura el sello, abre el canal lentamente y comprueba que el agua llegue al depósito sin filtraciones."
      ],
      rewards: { dragonita: 300, exp: 440, questPoints: 1 }
    },
    {
      id: 24,
      title: "Noche de la Fractura",
      territory: "Borde de la Fractura",
      difficulty: "Difícil",
      requirements: ["Completa #23: El sello del canal"],
      resources: ["3 balizas de señal", "1 registro de observación"],
      steps: [
        "Reúnete con la observadora Iven al caer la noche y recibe tres balizas apagadas.",
        "Coloca una baliza en cada mojón del borde y anota cualquier cambio en las luces del cielo.",
        "Regresa sin cruzar las grietas, entrega el registro a Iven y activa la última baliza desde el refugio."
      ],
      rewards: { dragonita: 325, exp: 480, questPoints: 1 }
    },
    {
      id: 25,
      title: "El sendero abierto",
      territory: "Puerto Bruma y Paso de Ceniza",
      difficulty: "Difícil",
      requirements: ["Completa #24: Noche de la Fractura"],
      resources: ["1 mapa actualizado", "1 estandarte de ruta", "3 provisiones"],
      steps: [
        "Recoge el mapa actualizado del Archivo de Lumbre y el estandarte preparado por la capitana Arven.",
        "Acompaña a la caravana desde Puerto Bruma hasta el Paso de Ceniza y marca los desvíos seguros.",
        "Levanta el estandarte en el puesto, confirma que la ruta quedó abierta y entrega el mapa firmado a la capitana."
      ],
      rewards: { dragonita: 350, exp: 525, questPoints: 1 }
    }
  ],
  member: [],
  miniquests: []
};

const MEMBER_DRAFTS = [
  [26, "La Cámara Secreta", "Italia", "Difícil", [], "Completa #25: El sendero abierto", ["1 llave de bronce", "2 fragmentos de mosaico"], ["Habla con Livia, la restauradora, en el foro de piedra y examina el mosaico que oculta una cerradura.", "Recupera dos fragmentos en las galerías laterales y limpia sus bordes para alinear los símbolos.", "Abre la cámara con la llave de bronce, copia la inscripción sin retirar los objetos y entrega la copia a Livia."], 400],
  [27, "El Templo de Apolo", "Balcanes y Grecia", "Difícil", [], "Completa #26: La Cámara Secreta", ["3 tablillas votivas", "1 aceite para lámpara"], ["Consulta al custodio del templo y recibe permiso para entrar al patio exterior.", "Encuentra tres tablillas con el emblema solar y enciende las lámparas del corredor en orden de oeste a este.", "Lee la inscripción del altar, registra la ruta segura y vuelve con el custodio antes del anochecer."], 426],
  [28, "El Toro de Iberia", "Península Ibérica", "Difícil", [], "Completa #27: El Templo de Apolo", ["1 cuerda trenzada", "1 ungüento calmante"], ["Habla con la cuidadora Inés, que busca al toro escapado de la dehesa.", "Sigue las pezuñas hasta el barranco y coloca la cuerda como guía, sin acorralar al animal.", "Usa el ungüento para calmarlo y acompáñalo de vuelta al corral junto a Inés."], 452],
  [29, "El Gran Bazar", "Turquía", "Difícil", [], "Completa #28: El Toro de Iberia", ["1 libro de cuentas", "3 muestras de tintes"], ["Reúnete con el tasador Kemal y revisa las notas de los puestos que reportaron intercambios duplicados.", "Compara los precios de tres tintes y marca en el libro la transacción que no coincide con el peso declarado.", "Presenta el registro a los mercaderes implicados y acuerda una devolución verificada por Kemal."], 478],
  [30, "El Camino del Samurái", "Japón", "Difícil", [], "Completa #29: El Gran Bazar", ["1 bokken de entrenamiento", "2 vendas limpias"], ["Pide a la maestra Aiko una prueba de disciplina y recibe un bokken sin filo.", "Completa el recorrido de equilibrio del dojo y recoge las dos vendas señaladas en los puestos de práctica.", "Realiza la secuencia de tres movimientos contra el poste de entrenamiento y devuelve el bokken a Aiko."], 504],
  [31, "Las Mil y Una Noches", "Irán", "Élite", [], "Completa #30: El Camino del Samurái", ["3 páginas de un relato", "1 frasco de tinta azul"], ["Habla con la narradora Pari y busca las páginas perdidas en la sala de lectura y el patio de los mosaicos.", "Ordena los fragmentos por las referencias a la luna y copia el texto con tinta azul.", "Lee el relato completo a Pari y devuelve las páginas al estuche del archivo."], 530],
  [32, "El Oro de Afganistán", "Afganistán", "Élite", [], "Completa #31: Las Mil y Una Noches", ["4 muestras de mineral", "1 tamiz de prospección"], ["Reúnete con la geóloga Farah en el campamento y recibe un tamiz para reconocer mineral sin excavar galerías inestables.", "Toma cuatro muestras de los afloramientos marcados y anota el color de cada veta.", "Lava las muestras en el puesto de prospección y entrega a Farah el mapa de la veta segura."], 556],
  [33, "El Desierto del Sahara", "Argelia", "Élite", [], "Completa #32: El Oro de Afganistán", ["2 odres llenos", "1 brújula de caravana"], ["Habla con el guía Nadir y estudia la ruta entre las tres balizas antes de abandonar el campamento.", "Reabastece los odres en el pozo señalizado y comprueba la brújula durante el tramo de dunas.", "Alcanza la baliza norte, registra su ubicación y vuelve por la misma ruta con Nadir."], 582],
  [34, "La Muralla de Babilonia", "Levante e Irak", "Élite", [], "Completa #33: El Desierto del Sahara", ["3 bloques de ladrillo", "1 plano de restauración"], ["Revisa con la arquitecta Samira la sección de muralla que perdió sus marcas de apoyo.", "Recupera tres ladrillos reutilizables y compara sus sellos con el plano de restauración.", "Ayuda a fijar los bloques en el tramo indicado y entrega a Samira un informe de las juntas reparadas."], 608],
  [35, "La Ruta de la Seda", "Pakistán", "Élite", [], "Completa #34: La Muralla de Babilonia", ["1 manifiesto comercial", "3 fardos de seda"], ["Recoge el manifiesto del puesto de paso y confirma con la caravana el destino de cada fardo.", "Sigue los mojones de la ruta para localizar un fardo extraviado y compara su sello con el registro.", "Entrega los tres fardos al almacén de destino y devuelve el manifiesto firmado al puesto."], 634],
  [36, "El Mercado de Marrakech", "Marruecos", "Élite", [], "Completa #35: La Ruta de la Seda", ["2 rollos de tela", "1 balanza calibrada"], ["Habla con la artesana Zahra sobre los pedidos que no coinciden con las medidas del mercado.", "Mide dos rollos con la balanza calibrada y registra el sello de cada taller.", "Corrige el libro de pedidos con los comerciantes y entrega a Zahra las medidas verificadas."], 660],
  [37, "El Tigre de Bengala", "India", "Élite", [], "Completa #36: El Mercado de Marrakech", ["1 mapa de huellas", "2 vendas de campo"], ["Recibe del guardabosques Arjun un mapa para localizar al tigre que ronda los caminos sin acercarse a su guarida.", "Sigue las huellas desde el río y marca los puntos donde el animal cruzó el sendero.", "Ayuda a guiar a los viajeros por una ruta alternativa y entrega el mapa a Arjun."], 686],
  [38, "Las Ruinas de Leptis Magna", "Libia", "Élite", [], "Completa #37: El Tigre de Bengala", ["2 calcos de inscripción", "1 brocha arqueológica"], ["Reúnete con la arqueóloga Salma y recibe una brocha para despejar las inscripciones sin dañar la piedra.", "Limpia dos paneles y prepara un calco de cada símbolo legible.", "Marca en el plano el corredor que debe protegerse y entrega los calcos a Salma."], 712],
  [39, "El Tesoro del Sultán", "Arabia Saudita", "Élite", [], "Completa #38: Las Ruinas de Leptis Magna", ["1 sello de archivo", "1 inventario real"], ["Habla con el archivista Rashid: el llamado tesoro es una colección histórica que debe localizarse y catalogarse.", "Usa el sello para acceder al depósito autorizado y compara las etiquetas con el inventario real.", "Registra las piezas faltantes sin retirar objetos y entrega el inventario corregido a Rashid."], 738],
  [40, "El Desierto de Baja", "Baja California", "Élite", [], "Completa #39: El Tesoro del Sultán", ["2 cantimploras", "1 croquis de oasis"], ["Consulta a la exploradora Alma y estudia los puntos de sombra del croquis antes de salir.", "Revisa las marcas del cañón y rellena las cantimploras en el manantial indicado.", "Guía al equipo hasta el campamento por la ruta segura y devuelve a Alma el croquis anotado."], 764],
  [41, "La Pirámide de Chichén Itzá", "México", "Élite", [], "Completa #40: El Desierto de Baja", ["3 placas de piedra", "1 cuaderno de símbolos"], ["Habla con la guía Itzel y observa desde el exterior las placas que forman el patrón de entrada.", "Encuentra las tres placas caídas en el patio y registra sus marcas sin mover las piedras mayores.", "Ordena los símbolos en el cuaderno y entrégalo a Itzel para que el equipo autorizado abra el acceso."], 790],
  [42, "El Faraón Olvidado", "Egipto", "Élite", [], "Completa #41: La Pirámide de Chichén Itzá", ["1 tablilla funeraria", "2 vendas protectoras"], ["Consulta a la egiptóloga Nefru y recibe permiso para estudiar la tablilla en la cámara exterior.", "Compara los nombres de la tablilla con el catálogo del archivo y localiza la dinastía omitida.", "Añade la referencia al registro histórico y devuelve la tablilla a su vitrina sellada."], 816],
  [43, "El Tigre de Birmania", "Bangladés y Birmania", "Élite", [], "Completa #42: El Faraón Olvidado", ["1 cámara de rastreo", "2 marcadores de sendero"], ["Reúnete con la rastreadora Thiri y coloca marcadores en los caminos por donde cruzó el tigre.", "Registra huellas y señales de paso desde una distancia segura, sin seguirlo hacia la espesura.", "Comparte el mapa con la patrulla local para cerrar el sendero y proteger a la fauna."], 842],
  [44, "El Nómada del Desierto", "Sahara Occidental", "Élite", [], "Completa #43: El Tigre de Birmania", ["1 mapa estelar", "2 odres de agua"], ["Encuentra al guía Hadi junto al puesto de observación y aprende a leer sus referencias nocturnas.", "Localiza dos estrellas de navegación y marca su posición en el mapa sin abandonar el campamento.", "Devuelve el mapa a Hadi y señala la ruta de regreso que evita las dunas móviles."], 868],
  [45, "La Ciudad de Dubái", "Emiratos Árabes Unidos", "Élite", [], "Completa #44: El Nómada del Desierto", ["1 plano de canalización", "3 piezas de cobre"], ["Habla con la ingeniera Mariam y revisa el plano de distribución del mercado de la ciudad.", "Recupera tres piezas de cobre del taller y localiza la válvula que pierde presión.", "Repara la conexión junto a Mariam y registra el flujo antes y después de la reparación."], 894],
  [46, "La Caravana Perdida", "Mauritania", "Élite", [], "Completa #45: La Ciudad de Dubái", ["1 brújula ajustada", "3 provisiones"], ["Recoge de Sidi el último punto de encuentro conocido de la caravana.", "Sigue las marcas de rueda hasta el refugio de roca y confirma que la ruta no cruza terreno inestable.", "Guía a los viajeros de vuelta al puesto y entrega a Sidi el registro de la ruta segura."], 920],
  [47, "El Río Níger", "Malí", "Élite", [], "Completa #46: La Caravana Perdida", ["1 sonda de profundidad", "2 boyas de cuerda"], ["Habla con la navegante Awa y recibe una sonda para medir el paso del río.", "Coloca las boyas en las dos corrientes señaladas y anota dónde cambia la profundidad.", "Marca el vado seguro en el mapa y entrega las mediciones a Awa antes de que zarpe la barcaza."], 946],
  [48, "El León de Senegal", "Senegal y Gambia", "Élite", [], "Completa #47: El Río Níger", ["1 registro de huellas", "2 bengalas de señal"], ["Consulta a la guardabosques Aminata sobre el león que se aproxima a los corrales.", "Registra huellas y restos de alimento desde los puestos de observación, sin acercarte al felino.", "Activa una bengala para alertar a los cuidadores y entrega el registro a Aminata."], 972],
  [49, "El Incienso de Omán", "Omán", "Élite", [], "Completa #48: El León de Senegal", ["3 resinas de incienso", "1 registro de cosecha"], ["Visita a la recolectora Huda y aprende qué árboles pueden cosecharse sin dañarlos.", "Recoge tres resinas de ramas señaladas y apunta la cantidad retirada de cada árbol.", "Entrega la resina al taller local y deja el registro de cosecha con Huda."], 998],
  [50, "Las Dunas del Teneré", "Níger", "Élite", [], "Completa #49: El Incienso de Omán", ["2 estacas de ruta", "1 lente de observación"], ["Habla con el cartógrafo Issa y estudia el cambio de las dunas en su mapa de temporada.", "Planta dos estacas en los puntos visibles desde el campamento y toma una observación con la lente.", "Actualiza el mapa con la nueva línea de cresta y regresa junto a Issa."], 1024],
  [51, "El Lago Chad", "Chad", "Élite", [], "Completa #50: Las Dunas del Teneré", ["2 muestras de agua", "1 red de medición"], ["Recibe de la bióloga Djamila una red y dos frascos para estudiar el nivel del lago.", "Toma una muestra en la orilla y otra en el canal de entrada sin perturbar las zonas de cría.", "Entrega las muestras selladas y las medidas de la red a Djamila."], 1050],
  [52, "Las Cataratas del Nilo", "Sudán", "Élite", [], "Completa #51: El Lago Chad", ["1 cuerda de seguridad", "1 mapa de corriente"], ["Reúnete con el guía Osman en el mirador y estudia las corrientes señaladas en el mapa.", "Instala la cuerda de seguridad en el sendero autorizado y fotografía las marcas de nivel del agua.", "Regresa al mirador por el mismo camino y entrega el mapa actualizado a Osman."], 1076],
  [53, "El Dragón de Indochina", "Indochina", "Épica", [], "Completa #52: Las Cataratas del Nilo", ["3 escamas de arcilla", "1 estandarte de exploración"], ["Habla con la cronista Linh: el dragón es una figura ceremonial tallada en una antigua puerta.", "Busca tres escamas de arcilla desprendidas y documenta el relieve sin forzar la puerta.", "Reconstruye el contorno en el estandarte y presenta el dibujo a Linh."], 1102],
  [54, "El Café de Yemen", "Yemen", "Épica", [], "Completa #53: El Dragón de Indochina", ["5 granos de café", "1 hoja de cata"], ["Visita a la agricultora Samira y compara los granos secados en las tres bandejas del patio.", "Selecciona cinco granos maduros y anota su procedencia en la hoja de cata.", "Entrega la selección al tostador y registra con Samira el lote que conservará su aroma."], 1128],
  [55, "El Imperio de Burkina", "Burkina Faso", "Épica", [], "Completa #54: El Café de Yemen", ["1 estandarte antiguo", "2 copias de archivo"], ["Consulta al historiador Boubacar sobre los símbolos que aparecen en un estandarte hallado en el mercado.", "Compara el tejido con dos copias del archivo y registra qué motivos pertenecen a distintas épocas.", "Entrega el informe a Boubacar y devuelve el estandarte a su custodia comunitaria."], 1154],
  [56, "La Selva de Nigeria", "Nigeria", "Épica", [], "Completa #55: El Imperio de Burkina", ["3 muestras de hoja", "1 guía de plantas"], ["Reúnete con la botánica Efe en el puesto de entrada y recibe una guía para identificar plantas seguras.", "Recoge tres hojas de las especies marcadas, evitando las zonas cerradas por restauración.", "Etiqueta las muestras y entrégalas a Efe para completar el registro de la selva."], 1180],
  [57, "El Arca de Etiopía", "Etiopía y Eritrea", "Épica", [], "Completa #56: La Selva de Nigeria", ["1 caja de conservación", "2 fragmentos de inscripción"], ["Habla con la conservadora Selam y recibe una caja para documentar un arca ceremonial.", "Copia dos fragmentos de la inscripción exterior y registra la posición del objeto sin abrirlo.", "Entrega los calcos y la caja sellada a Selam para que el archivo prepare su catalogación."], 1206],
  [58, "Los Diamantes de Guinea", "Guinea y Sierra Leona", "Épica", [], "Completa #57: El Arca de Etiopía", ["3 muestras de roca", "1 lupa de tasación"], ["Pide al geólogo Foday que te muestre las vetas autorizadas para muestreo.", "Examina tres fragmentos con la lupa y registra cuáles contienen cristales, sin extraer gemas.", "Entrega las muestras y el informe de procedencia a Foday para su valoración transparente."], 1232],
  [59, "El Salto del Ángel", "Venezuela", "Épica", [], "Completa #58: Los Diamantes de Guinea", ["1 cuerda de ascenso", "2 marcas de sendero"], ["Reúnete con la guía Yara en el campamento y revisa el pronóstico antes de partir hacia el mirador.", "Sigue el sendero señalizado y coloca dos marcas en los cruces donde la neblina reduce la visibilidad.", "Llega al mirador seguro, registra el caudal observado y vuelve con Yara por la ruta marcada."], 1258],
  [60, "Los Piratas de Somalia", "Somalia", "Épica", [], "Completa #59: El Salto del Ángel", ["1 manifiesto marítimo", "2 señales de socorro"], ["Habla con la capitana Sahra sobre una embarcación desaparecida y revisa su último manifiesto.", "Sigue las señales desde la costa y transmite la posición del barco a la guardia portuaria.", "Ayuda a escoltar a la tripulación de regreso y entrega el manifiesto a Sahra."], 1284],
  [61, "La Esmeralda de Colombia", "Colombia", "Épica", [], "Completa #60: Los Piratas de Somalia", ["1 caja de seguridad", "2 registros de mina"], ["Consulta a la gemóloga Lucía sobre una esmeralda histórica cuyo registro de origen está incompleto.", "Compara dos libros de mina y sigue el número de lote hasta la caja de seguridad del archivo.", "Anota la procedencia verificada y devuelve la gema a su vitrina bajo supervisión de Lucía."], 1310],
  [62, "El Corazón de África", "República Centroafricana", "Épica", [], "Completa #61: La Esmeralda de Colombia", ["1 mapa de fuentes", "3 recipientes de agua"], ["Encuentra a la exploradora Nadège en el puesto y revisa con ella el mapa de fuentes de la región.", "Comprueba tres puntos de agua desde los senderos abiertos y anota cuáles siguen siendo accesibles.", "Actualiza el mapa para los equipos de expedición y entrega los recipientes limpios a Nadège."], 1336],
  [63, "El Cacao de Marfil", "Costa de Marfil y Ghana", "Épica", [], "Completa #62: El Corazón de África", ["4 mazorcas de cacao", "1 ficha de comercio justo"], ["Habla con la productora Ama sobre un lote que debe rastrearse desde la plantación hasta el mercado.", "Selecciona cuatro mazorcas maduras y anota el código de la cooperativa en la ficha.", "Entrega el lote al taller de fermentación y devuelve a Ama el recibo de comercio justo."], 1362],
  [64, "La Mitad del Mundo", "Ecuador", "Épica", [], "Completa #63: El Cacao de Marfil", ["1 sextante", "1 cuaderno de observación"], ["Reúnete con el cartógrafo Mateo en el monumento y calibra el sextante al mediodía.", "Toma dos lecturas desde lados opuestos de la línea ecuatorial y anótalas en el cuaderno.", "Compara las mediciones con el mapa local y entrega el registro a Mateo."], 1388],
  [65, "El Volcán de Camerún", "Camerún", "Épica", [], "Completa #64: La Mitad del Mundo", ["1 máscara de filtro", "2 muestras de ceniza"], ["Consulta a la vulcanóloga Binta y revisa el estado de alerta antes de subir al puesto de observación.", "Usa la máscara y recoge dos muestras en el área permitida, lejos de fumarolas activas.", "Sella las muestras, regresa por el sendero señalizado y entrega el informe a Binta."], 1414],
  [66, "El Río Congo", "República Democrática del Congo", "Épica", [], "Completa #65: El Volcán de Camerún", ["1 cuaderno de mareas", "2 boyas reflectantes"], ["Habla con el barquero Kito y estudia las corrientes del tramo asignado.", "Coloca dos boyas desde la embarcación de apoyo y registra el cambio de corriente en el cuaderno.", "Lleva las lecturas a Kito y marca el canal que debe evitarse durante la crecida."], 1440],
  [67, "El Amazonas", "Brasil", "Épica", [], "Completa #66: El Río Congo", ["3 muestras botánicas", "1 mapa de dosel"], ["Reúnete con la bióloga Joana en la estación y recibe un mapa de los senderos de investigación.", "Recoge muestras de tres plantas señaladas sin cortar raíces ni salir del transecto.", "Etiqueta el material, registra el punto de recolección y entrega todo a Joana."], 1466],
  [68, "El Kilimanjaro", "Kenia y Uganda", "Épica", [], "Completa #67: El Amazonas", ["2 capas térmicas", "1 registro de altitud"], ["Habla con el guía Baraka y comprueba el equipo antes de iniciar la ruta de aclimatación.", "Registra la altitud en dos estaciones y descansa en cada punto indicado por el guía.", "Regresa al campamento con el registro completo y revisa con Baraka las señales del clima."], 1492],
  [69, "El Gorila de Gabón", "Gabón y Congo", "Épica", [], "Completa #68: El Kilimanjaro", ["1 cámara de campo", "2 tarjetas de observación"], ["Consulta a la guardabosques Mireille sobre el grupo de gorilas que se monitorea desde el claro.", "Instala la cámara en el punto autorizado y registra señales de paso sin acercarte a los animales.", "Retira la cámara al terminar el turno y entrega las observaciones a Mireille."], 1518],
  [70, "El Orangután de Borneo", "Borneo y Sumatra", "Épica", [], "Completa #69: El Gorila de Gabón", ["2 cajas de alimento", "1 cuerda de rescate"], ["Habla con el cuidador Rahmat en el centro de conservación y recoge el protocolo de alimentación.", "Transporta las cajas por el corredor elevado y repara con la cuerda una pasarela dañada.", "Deja el alimento en el punto indicado, informa del arreglo y no ingreses al recinto de los orangutanes."], 1544],
  [71, "El Templo de Java", "Java", "Épica", [], "Completa #70: El Orangután de Borneo", ["3 calcos de relieve", "1 plano del templo"], ["Reúnete con el historiador Adi y recibe un plano de los corredores abiertos al público.", "Copia tres relieves de la galería exterior y relaciona sus símbolos con el catálogo histórico.", "Añade las referencias al plano y entrégalo a Adi antes de abandonar el recinto."], 1570],
  [72, "El Paraíso de Papúa", "Papúa Oeste", "Épica", [], "Completa #71: El Templo de Java", ["2 fichas de avistamiento", "1 cuaderno de campo"], ["Habla con la ornitóloga Meya y aprende a registrar aves sin perturbar sus nidos.", "Anota dos avistamientos desde los puestos de observación y dibuja sus marcas distintivas.", "Entrega el cuaderno a Meya para actualizar el registro de biodiversidad."], 1596],
  [73, "El Serengueti", "Tanzania", "Épica", [], "Completa #72: El Paraíso de Papúa", ["1 mapa de migración", "2 balizas de ruta"], ["Reúnete con el guardabosques Neema y revisa el mapa de migración de la temporada.", "Coloca dos balizas en los corredores de observación sin bloquear el paso de la fauna.", "Registra la dirección de la manada desde el mirador y devuelve el mapa a Neema."], 1622],
  [74, "Machu Picchu", "Perú", "Épica", [], "Completa #73: El Serengueti", ["1 credencial de acceso", "2 calcos de piedra"], ["Recoge la credencial de la guía Killa y permanece en los caminos habilitados del santuario.", "Documenta dos piedras talladas de la ruta superior sin tocarlas ni moverlas.", "Entrega los calcos y el registro de conservación a Killa en el punto de salida."], 1648],
  [75, "El Ave del Paraíso", "Papúa Nueva Guinea", "Épica", [], "Completa #74: Machu Picchu", ["1 lente de observación", "3 notas de campo"], ["Consulta al naturalista Toma sobre las horas de avistamiento del ave en el bosque protegido.", "Observa desde el puesto autorizado y anota tres comportamientos sin usar reclamos ni acercarte al nido.", "Entrega las notas a Toma para completar el censo de la temporada."], 1674],
  [76, "Las Cataratas de Kalandula", "Angola", "Épica", [], "Completa #75: El Ave del Paraíso", ["1 cuerda de seguridad", "1 pluviómetro portátil"], ["Habla con la guía Luzia y revisa el caudal antes de acercarte al mirador.", "Mide la lluvia en el puesto protegido y fija la cuerda en el sendero habilitado.", "Entrega el registro de caudal a Luzia y acompaña al equipo de regreso por la ruta señalizada."], 1700],
  [77, "El Desierto de Namib", "Namibia", "Épica", [], "Completa #76: Las Cataratas de Kalandula", ["2 frascos de arena", "1 mapa de dunas"], ["Reúnete con la geóloga Nandi en el campamento y recibe instrucciones para muestrear sin alterar las dunas.", "Llena dos frascos en puntos distintos y registra la orientación de las crestas en el mapa.", "Sella las muestras y entrega el mapa anotado a Nandi."], 1726],
  [78, "Las Cataratas Victoria", "Zambia y Malaui", "Épica", [], "Completa #77: El Desierto de Namib", ["1 cámara resistente al agua", "2 marcas de caudal"], ["Consulta al guardabosques Chanda sobre los senderos habilitados y el nivel del río.", "Registra dos marcas de caudal desde los miradores seguros y fotografía la señal de cada estación.", "Entrega las imágenes a Chanda y confirma que el sendero quede abierto solo en condiciones seguras."], 1752],
  [79, "La Isla de Mozambique", "Mozambique", "Épica", [], "Completa #78: Las Cataratas Victoria", ["1 plano costero", "3 fichas de archivo"], ["Reúnete con la archivista Amélia y recibe un plano para documentar las casas históricas de la isla.", "Localiza tres placas de archivo y copia sus datos sin retirar las piezas originales.", "Actualiza el plano con los edificios registrados y devuélvelo a Amélia."], 1776],
  [80, "El Salar de Uyuni", "Bolivia", "Épica", [], "Completa #79: La Isla de Mozambique", ["2 balizas reflectantes", "1 cuaderno de nivelación"], ["Habla con el cartógrafo Inti y comprueba el clima antes de entrar al salar.", "Coloca dos balizas alineadas con los puntos de referencia y registra la nivelación desde el puesto seguro.", "Recupera las balizas, completa el mapa del salar y entrega el cuaderno a Inti."], 1800],
  [81, "Las Ruinas de Zimbabue", "Zimbabue", "Épica", [], "Completa #80: El Salar de Uyuni", ["2 calcos de piedra", "1 mapa de conservación"], ["Reúnete con la conservadora Tariro y revisa el mapa de las estructuras abiertas al público.", "Documenta dos marcas de piedra sin mover los bloques ni entrar en zonas acordonadas.", "Entrega los calcos y señala en el mapa el muro que requiere protección."], 1800],
  [82, "El Outback Australiano", "Australia", "Épica", [], "Completa #81: Las Ruinas de Zimbabue", ["2 cantimploras", "1 brújula de ruta"], ["Habla con el guía Cooper y estudia la ruta entre el campamento y el puesto de radio.", "Comprueba las reservas de agua y confirma los tres puntos de referencia con la brújula.", "Acompaña a la patrulla hasta el puesto y registra el trayecto seguro en el mapa."], 1834],
  [83, "Los Lémures de Madagascar", "Madagascar", "Épica", [], "Completa #82: El Outback Australiano", ["1 cámara de observación", "3 fichas de avistamiento"], ["Recibe instrucciones de la bióloga Fara sobre las zonas de observación del bosque.", "Instala la cámara en el punto autorizado y registra tres avistamientos desde el sendero.", "Retira el equipo sin acercarte a los lémures y entrega las fichas a Fara."], 1868],
  [84, "El Uluru", "Territorio del Norte", "Épica", [], "Completa #83: Los Lémures de Madagascar", ["1 permiso de recorrido", "1 cuaderno de campo"], ["Habla con la guía Marli y revisa las normas para recorrer el área culturalmente protegida.", "Sigue el sendero autorizado y registra las marcas naturales desde los puntos de observación.", "Entrega el cuaderno a Marli y confirma que el grupo regresó sin abandonar la ruta."], 1902],
  [85, "El Arte Rupestre", "Tierra de Arnhem", "Épica", [], "Completa #84: El Uluru", ["2 láminas de registro", "1 estuche protector"], ["Solicita permiso a la custodia local para documentar los paneles indicados.", "Copia los contornos en las láminas sin tocar ni iluminar directamente las pinturas.", "Guarda los registros en el estuche y entrégalos a la custodia para su archivo."], 1936],
  [86, "El Delta del Okavango", "Botsuana", "Épica", [], "Completa #85: El Arte Rupestre", ["2 boyas de corriente", "1 carta de canales"], ["Reúnete con la navegante Kago y revisa qué canales pueden recorrerse durante la estación actual.", "Coloca las boyas desde la embarcación de apoyo y anota los cambios de corriente.", "Actualiza la carta con un paso seguro para la canoa y entrégasela a Kago."], 1970],
  [87, "El Cañón del Fish River", "Namibia Sur", "Épica", [], "Completa #86: El Delta del Okavango", ["1 cuerda de seguridad", "2 marcas reflectantes"], ["Habla con el guía Petrus y comprueba el estado del descenso antes de iniciar la caminata.", "Fija las marcas en los cruces autorizados y utiliza la cuerda en el tramo indicado.", "Regresa al mirador por el sendero señalizado y entrega el registro de ruta a Petrus."], 2004],
  [88, "El Cabo de Buena Esperanza", "Sudáfrica Oeste", "Épica", [], "Completa #87: El Cañón del Fish River", ["1 catalejo", "1 diario de mareas"], ["Consulta a la farera Zola sobre las señales marítimas visibles desde el cabo.", "Observa la costa desde el mirador y anota el orden de las señales y la dirección del oleaje.", "Entrega el diario actualizado a Zola para que la guardia revise la ruta de navegación."], 2038],
  [89, "Las Minas de Oro", "Sudáfrica Centro", "Épica", [], "Completa #88: El Cabo de Buena Esperanza", ["3 muestras de veta", "1 lámpara minera"], ["Reúnete con el geólogo Themba y recibe un mapa de los túneles autorizados para muestreo.", "Extrae tres muestras de las vetas señaladas y evita los soportes agrietados.", "Etiqueta cada muestra y entrega el mapa y la lámpara a Themba para su inspección."], 2072],
  [90, "La Patagonia", "Cono Sur", "Épica", [], "Completa #89: Las Minas de Oro", ["2 capas térmicas", "1 mapa de refugios"], ["Habla con la exploradora Amancay y revisa el pronóstico de viento antes de partir.", "Comprueba los refugios indicados en el mapa y anota cuál necesita provisiones.", "Regresa al campamento y entrega a Amancay una ruta actualizada para la siguiente expedición."], 2106],
  [91, "La Ruta de los Pingüinos", "Sudáfrica Sur", "Épica", [], "Completa #90: La Patagonia", ["2 fichas de conteo", "1 señal de sendero"], ["Recibe de la guardaparques Lindiwe una ruta que mantiene distancia de las colonias.", "Cuenta los pingüinos desde los puestos marcados y coloca una señal donde el sendero se bifurca.", "Entrega las fichas a Lindiwe y confirma que la ruta de visitantes no cruce la zona de anidación."], 2140],
  [92, "El Secreto de la Isla Free", "Isla Mundo Free", "Épica", [], "Completa #91: La Ruta de los Pingüinos", ["1 llave de acceso", "3 fragmentos de carta"], ["Consulta al guardián de la Isla Mundo Free sobre una cámara oculta en el faro antiguo.", "Reúne tres fragmentos de carta en los puntos señalados y ordénalos para revelar una clave.", "Abre la cámara con la llave, registra su contenido sin retirarlo y entrega la carta reconstruida al guardián."], 2174],
  [93, "El Comerciante de Groenlandia", "Groenlandia", "Épica", [], "Completa #92: El Secreto de la Isla Free", ["1 libro de intercambio", "3 paquetes de provisiones"], ["Habla con Ane, comerciante del puerto, y revisa qué suministros faltan en los puestos del norte.", "Compara los precios anotados en el libro y prepara tres paquetes con cantidades verificadas.", "Entrega los paquetes a los puestos convenidos y devuelve a Ane el libro firmado."], 2208],
  [94, "El Explorador Ártico", "Isla Ellesmere Norte", "Épica", [], "Completa #93: El Comerciante de Groenlandia", ["2 balizas de hielo", "1 registro meteorológico"], ["Reúnete con el cartógrafo Nuka y revisa los límites seguros del campamento ártico.", "Coloca dos balizas en las estaciones señaladas y registra viento y visibilidad.", "Vuelve por la ruta marcada y entrega el registro a Nuka para corregir el mapa."], 2242],
  [95, "El Oso Polar Blanco", "Isla Ellesmere Sur", "Épica", [], "Completa #94: El Explorador Ártico", ["1 cámara de campo", "2 señales de alerta"], ["Habla con la guardabosques Siku sobre las huellas recientes cerca de la estación.", "Observa al oso desde el refugio, registra su dirección y activa una señal para desviar a los viajeros.", "Entrega el registro a Siku y deja libre el corredor de fauna."], 2276],
  [96, "La Cueva de Cristal", "Isla Axel Heiberg", "Épica", [], "Completa #95: El Oso Polar Blanco", ["1 lámpara de espectro", "2 muestras de cristal"], ["Pide a la geóloga Eira un permiso y una lámpara para inspeccionar la entrada de la cueva.", "Toma dos pequeñas muestras de los fragmentos sueltos, sin romper las formaciones.", "Marca en el plano las zonas frágiles y devuelve la lámpara y las muestras a Eira."], 2310],
  [97, "El Rugido del Volcán", "Isla Devon", "Épica", [], "Completa #96: La Cueva de Cristal", ["1 medidor de vibración", "2 muestras de ceniza"], ["Consulta a la vulcanóloga Aputi sobre la actividad registrada en el sector.", "Instala el medidor en el puesto autorizado y recoge dos muestras de ceniza fría.", "Retírate si cambia la alerta y entrega los datos a Aputi desde el campamento."], 2344],
  [98, "Los Fósiles Antiguos", "Gran Eurasia", "Épica", [], "Completa #97: El Rugido del Volcán", ["2 moldes de fósil", "1 brocha fina"], ["Reúnete con el paleontólogo Lev y recibe el plano de los estratos que pueden documentarse.", "Limpia dos fósiles expuestos con la brocha y prepara moldes de sus contornos.", "Etiqueta la antigüedad estimada y entrega los moldes a Lev para el registro."], 2378],
  [99, "El Hielo Eterno", "Nueva Zembla Norte", "Épica", [], "Completa #98: Los Fósiles Antiguos", ["2 testigos de hielo", "1 caja térmica"], ["Habla con la investigadora Anya y recoge una caja para transportar testigos sin alterar su temperatura.", "Obtén dos muestras de los bloques desprendidos en la zona autorizada.", "Sella la caja y entrega a Anya las muestras y las lecturas del termómetro."], 2412],
  [100, "Los Renos Salvajes", "Nueva Zembla Sur", "Épica", [], "Completa #99: El Hielo Eterno", ["1 mapa de migración", "2 marcas de nieve"], ["Consulta al cuidador Mikhail sobre el corredor que utiliza la manada al acercarse la tormenta.", "Sigue rastros desde el refugio y coloca marcas visibles sin bloquear el paso de los renos.", "Actualiza el mapa y entrega a Mikhail la ubicación de los cruces seguros."], 2446],
  [101, "La Torre de Vigía", "Isla Somerset", "Heroica", [], "Completa #100: Los Renos Salvajes", ["2 placas de señal", "1 juego de herramientas"], ["Sube a la torre con la vigía Elsi y revisa qué placas quedaron ilegibles tras la nevada.", "Limpia las placas y reemplaza los pernos sueltos con el juego de herramientas.", "Prueba la señal desde el puesto de recepción y registra el alcance para Elsi."], 2480],
  [102, "El Lago Helado", "Isla Victoria", "Heroica", [], "Completa #101: La Torre de Vigía", ["1 sonda de hielo", "2 estacas de seguridad"], ["Habla con el guía Taq y estudia el mapa de grietas antes de acercarte al lago.", "Mide el espesor desde la orilla con la sonda y coloca estacas en la zona estable.", "Entrega las mediciones a Taq y cierra el paso donde el hielo no sea seguro."], 2514],
  [103, "El Kayak Perdido", "Isla Baffin Oeste", "Heroica", [], "Completa #102: El Lago Helado", ["1 remo de repuesto", "1 radio de emergencia"], ["Recibe de la rescatista Pipaluk la última posición conocida del kayak.", "Comprueba la costa desde el puesto de observación y comunica cualquier señal por radio.", "Ayuda a remolcar el kayak hasta el embarcadero cuando llegue el equipo y devuelve el remo."], 2548],
  [104, "La Aldea Inuit", "Isla Baffin Este", "Heroica", [], "Completa #103: El Kayak Perdido", ["3 cajas de suministros", "1 lista de entrega"], ["Habla con la coordinadora Ningiuk y revisa la lista de artículos solicitados por la aldea.", "Organiza tres cajas por destinatario y confirma que cada paquete esté sellado.", "Entrega las cajas en el centro comunitario y devuelve la lista firmada a Ningiuk."], 2582],
  [105, "El Vaquero Solitario", "Norteamérica Unida", "Heroica", [], "Completa #104: La Aldea Inuit", ["1 silla de montar", "2 señales de corral"], ["Encuentra al ranchero Cole junto al corral vacío y escucha dónde se separó su caballo.", "Sigue las huellas hasta el arroyo y coloca señales para guiar al animal de vuelta.", "Acompaña al caballo por el sendero abierto y devuelve la silla a Cole."], 2616],
  [106, "La Aurora Boreal", "Finlandia", "Heroica", [], "Completa #105: El Vaquero Solitario", ["1 sextante", "1 diario celeste"], ["Reúnete con la observadora Aino en el refugio y sincroniza el sextante con el horizonte.", "Registra tres lecturas de la aurora desde el punto protegido, sin abandonar el campamento.", "Entrega el diario celeste a Aino para completar el mapa de observación."], 2650],
  [107, "El Vikingo Legendario", "Suecia", "Heroica", [], "Completa #106: La Aurora Boreal", ["1 escudo ceremonial", "2 páginas de saga"], ["Habla con el historiador Erik sobre el escudo ceremonial hallado en la sala comunal.", "Compara las marcas del escudo con dos páginas de la saga y anota las diferencias.", "Devuelve el escudo a su soporte y presenta a Erik una traducción prudente de la inscripción."], 2684],
  [108, "Los Géiseres Hirvientes", "Islandia", "Heroica", [], "Completa #107: El Vikingo Legendario", ["1 medidor térmico", "2 fichas de erupción"], ["Consulta a la geóloga Freyja y recibe las zonas de observación permitidas.", "Mide dos ciclos de actividad desde las plataformas seguras y completa las fichas.", "Entrega los registros a Freyja y avisa al puesto si cambia el patrón del géiser."], 2718],
  [109, "El Fiordo Prohibido", "Noruega", "Heroica", [], "Completa #108: Los Géiseres Hirvientes", ["1 carta náutica", "2 boyas de aviso"], ["Habla con la capitana Ingrid y estudia por qué se cerró el brazo norte del fiordo.", "Coloca boyas desde una embarcación de apoyo para delimitar el paso rocoso.", "Actualiza la carta con la zona prohibida y entrega una copia a la capitanía."], 2752],
  [110, "El Detective Real", "Reino Unido", "Heroica", [], "Completa #109: El Fiordo Prohibido", ["1 expediente real", "3 declaraciones selladas"], ["Recibe del detective Morgan un expediente sobre una insignia desaparecida del archivo.", "Compara las declaraciones selladas con el registro de acceso y localiza la última custodia autorizada.", "Recupera la insignia del depósito indicado y entrega el informe a Morgan sin divulgar los testimonios."], 2786],
  [111, "El Águila de la Estepa", "Kazajistán", "Heroica", [], "Completa #110: El Detective Real", ["1 ficha de anillamiento", "2 marcas de vuelo"], ["Reúnete con la ornitóloga Aigerim y revisa el protocolo de seguimiento de rapaces.", "Observa el vuelo desde el refugio y completa las marcas sin acercarte al nido.", "Entrega la ficha de observación a Aigerim para actualizar el registro de migración."], 2820],
  [112, "El Ámbar Perdido", "Polonia y Bálticos", "Heroica", [], "Completa #111: El Águila de la Estepa", ["1 catálogo de colección", "2 recibos de mercado"], ["Consulta a la curadora Ewa sobre una pieza de ámbar ausente de su colección.", "Compara el catálogo con dos recibos de mercado y sigue el número de inventario.", "Verifica la pieza en el depósito de aduanas y devuelve el catálogo corregido a Ewa."], 2854],
  [113, "El Leprechaun Tramposo", "Irlanda", "Heroica", [], "Completa #112: El Ámbar Perdido", ["1 contrato de intercambio", "3 monedas marcadas"], ["Habla con la comerciante Niamh, que recibió un contrato con condiciones cambiantes.", "Compara las tres monedas marcadas con el libro de pagos y detecta la cláusula alterada.", "Presenta el contrato original a Niamh y acuerda la devolución registrada de las monedas."], 2888],
  [114, "La Torre Eiffel", "Francia y Benelux", "Heroica", [], "Completa #113: El Leprechaun Tramposo", ["1 plano de estructura", "4 pernos de repuesto"], ["Reúnete con la ingeniera Camille en el nivel de mantenimiento y recibe el plano autorizado.", "Inspecciona cuatro uniones accesibles y reemplaza los pernos indicados por el equipo técnico.", "Registra las piezas usadas y entrega el plano marcado a Camille antes de bajar."], 2922],
  [115, "El Trigo Dorado", "Ucrania y Bielorrusia", "Heroica", [], "Completa #114: La Torre Eiffel", ["3 muestras de semilla", "1 registro de cosecha"], ["Habla con la agrónoma Olena sobre una variedad de trigo que debe conservarse para la próxima siembra.", "Compara tres muestras y anota las condiciones de humedad en el registro.", "Entrega las semillas seleccionadas al banco agrícola y devuelve a Olena los datos de cosecha."], 2956],
  [116, "El Jinete de las Estepas", "Mongolia", "Heroica", [], "Completa #115: El Trigo Dorado", ["1 mapa de pastoreo", "2 estacas de campamento"], ["Reúnete con el guía Temuulen y revisa las rutas abiertas para el movimiento de los rebaños.", "Recorre el trazado a caballo a paso seguro y coloca estacas en los dos puntos de descanso.", "Actualiza el mapa de pastoreo y entrega la ruta a Temuulen."], 2990],
  [117, "El Reloj de Praga", "Europa Central", "Heroica", [], "Completa #116: El Jinete de las Estepas", ["1 rueda dentada", "1 registro horario"], ["Consulta a la relojera Jana sobre una rueda que interrumpe el mecanismo exterior.", "Observa un ciclo completo y anota en qué marca se detiene el reloj.", "Coloca la rueda de repuesto con supervisión técnica y registra el siguiente ciclo para Jana."], 3024],
  [118, "El Gladiador del Coliseo", "Italia", "Heroica", [], "Completa #117: El Reloj de Praga", ["1 escudo de práctica", "2 vendas de combate"], ["Habla con el instructor Lucio y recibe un escudo sin filo para la prueba de arena.", "Completa tres rondas de esquiva contra blancos de entrenamiento y recoge las vendas del puesto.", "Demuestra una guardia estable ante Lucio y devuelve el equipo al armero."], 3058],
  [119, "El Minotauro del Laberinto", "Balcanes y Grecia", "Heroica", [], "Completa #118: El Gladiador del Coliseo", ["1 hilo de guía", "3 placas de orientación"], ["Recibe de la cartógrafa Thalia el plano del laberinto y un hilo para marcar el regreso.", "Coloca las placas en las bifurcaciones indicadas y registra cada giro sin entrar al sector cerrado.", "Sigue el hilo hasta la salida y entrega a Thalia el plano corregido."], 3092],
  [120, "El Flamenco Andaluz", "Península Ibérica", "Heroica", [], "Completa #119: El Minotauro del Laberinto", ["1 catalejo", "2 fichas de avistamiento"], ["Habla con el guardabosques Rafael sobre el recuento de flamencos en la laguna.", "Observa desde dos miradores y registra la cantidad sin acercarte a las zonas de nidificación.", "Entrega las fichas a Rafael para ajustar el horario de visita del humedal."], 3126],
  [121, "El Baño Turco", "Turquía", "Heroica", [], "Completa #120: El Flamenco Andaluz", ["2 azulejos de repuesto", "1 mezcla de mortero"], ["Reúnete con la restauradora Leyla y revisa el mosaico suelto del antiguo baño.", "Prepara el mortero indicado y ajusta dos azulejos sin cubrir las inscripciones.", "Deja secar la reparación y entrega a Leyla el registro de materiales usados."], 3160],
  [122, "El Cerezo en Flor", "Japón", "Heroica", [], "Completa #121: El Baño Turco", ["3 etiquetas de brote", "1 cuaderno de temporada"], ["Consulta a la jardinera Hana sobre los cerezos que florecieron fuera de temporada.", "Etiqueta tres brotes y registra su ubicación y estado desde el sendero.", "Entrega el cuaderno a Hana para planificar el cuidado de los árboles."], 3194],
  [123, "La Alfombra Voladora", "Irán", "Heroica", [], "Completa #122: El Cerezo en Flor", ["1 telar portátil", "3 madejas de hilo teñido"], ["Habla con el tejedor Reza y recibe un telar para reparar una alfombra ceremonial.", "Alinea tres hilos de colores con el patrón del taller y asegura los bordes sueltos.", "Presenta la alfombra reparada a Reza para que la registre antes de devolverla a su propietario."], 3228],
  [124, "El Caballo de Guerra", "Afganistán", "Heroica", [], "Completa #123: La Alfombra Voladora", ["1 silla reforzada", "2 vendas para montura"], ["Consulta a la cuidadora Laila sobre la montura que participará en el desfile de veteranos.", "Ajusta la silla y revisa las vendas en el corral, con el animal acompañado por su cuidadora.", "Guía al caballo por el circuito vacío y devuelve el equipo a Laila."], 3262],
  [125, "La Rosa del Desierto", "Argelia", "Heroica", [], "Completa #124: El Caballo de Guerra", ["2 muestras de suelo", "1 cuaderno botánico"], ["Habla con la botánica Yamina sobre una rosa que solo crece en un sector protegido.", "Toma dos muestras de suelo fuera de las raíces y registra la humedad del terreno.", "Entrega el cuaderno a Yamina para determinar cómo conservar el jardín sin arrancar plantas."], 3296],
  [126, "El Cedro de Líbano", "Levante e Irak", "Heroica", [], "Completa #125: La Rosa del Desierto", ["1 cinta de medición", "2 placas de protección"], ["Reúnete con el guardabosques Karim y localiza el cedro marcado para seguimiento.", "Mide el tronco desde el perímetro permitido y fija dos placas sin perforar la corteza.", "Anota el estado del árbol y entrega el registro a Karim."], 3330],
  [127, "La Montaña Sagrada", "Pakistán", "Heroica", [], "Completa #126: El Cedro de Líbano", ["2 anclajes de cuerda", "1 mapa de ascenso"], ["Habla con la guía Sana y revisa el parte del tiempo antes de subir al mirador.", "Coloca los anclajes en los puntos autorizados y registra el estado del sendero.", "Regresa al campamento antes del cambio de clima y entrega a Sana el mapa actualizado."], 3364],
  [128, "El Mercado de Especias", "Marruecos", "Heroica", [], "Completa #127: La Montaña Sagrada", ["4 frascos de especias", "1 registro de procedencia"], ["Consulta a la comerciante Salima sobre un lote con etiquetas mezcladas.", "Compara cuatro frascos con el registro de procedencia y separa los que no coinciden.", "Devuelve cada frasco al puesto correcto y firma el inventario con Salima."], 3398],
  [129, "El Elefante Sagrado", "India", "Heroica", [], "Completa #128: El Mercado de Especias", ["1 mapa de corredor", "2 señales de paso"], ["Reúnete con la guardabosques Kavita y revisa el corredor utilizado por la manada.", "Coloca señales en los cruces para mantener despejada la ruta y registra huellas desde el puesto.", "Entrega el mapa actualizado a Kavita y avisa a los viajeros que eviten el corredor."], 3432],
  [130, "Las Ruinas Romanas", "Libia", "Heroica", [], "Completa #129: El Elefante Sagrado", ["2 placas de inventario", "1 plano arqueológico"], ["Habla con el arqueólogo Idris y revisa el plano de las ruinas abiertas para documentación.", "Copia dos inscripciones visibles en las placas sin mover los fragmentos del suelo.", "Marca los hallazgos en el plano y entrega el inventario a Idris para su custodia."], 3466],
  [131, "El Pozo de Petróleo", "Arabia Saudita", "Heroica", [], "Completa #130: Las Ruinas Romanas", ["1 medidor de presión", "2 sellos de válvula"], ["Recibe del ingeniero Faisal el protocolo para inspeccionar el pozo sin entrar en el perímetro de maquinaria.", "Comprueba la presión desde el panel exterior y sustituye los sellos de válvula indicados.", "Registra la lectura final y entrega el informe a Faisal antes de reabrir el área."], 3500],
  [132, "La Ballena Gris", "Baja California", "Heroica", [], "Completa #131: El Pozo de Petróleo", ["1 catalejo marino", "2 fichas de avistamiento"], ["Habla con la bióloga Mar y revisa las rutas marítimas de observación responsable.", "Registra dos avistamientos desde la embarcación autorizada y mantén la distancia indicada.", "Entrega las fichas a Mar para actualizar el horario de paso de las ballenas."], 3534],
  [133, "El Mariachi Errante", "México", "Heroica", [], "Completa #132: La Ballena Gris", ["1 partitura incompleta", "2 cuerdas de repuesto"], ["Busca al músico Julián en la plaza y escucha qué parte de la canción perdió durante el viaje.", "Recupera la partitura en el archivo del mercado y consigue dos cuerdas en el taller.", "Ayuda a Julián a completar la melodía y registra la nueva partitura para su grupo."], 3568],
  [134, "La Esfinge Guardiana", "Egipto", "Heroica", [], "Completa #133: El Mariachi Errante", ["3 fragmentos de inscripción", "1 cuaderno de traducción"], ["Consulta a la egiptóloga Dalia sobre las inscripciones que rodean la esfinge.", "Copia tres fragmentos desde el área habilitada y ordénalos por las marcas de orientación.", "Presenta una traducción preliminar a Dalia y devuelve los fragmentos al archivo de campo."], 3602],
  [135, "El Río Sagrado", "Bangladés y Birmania", "Heroica", [], "Completa #134: La Esfinge Guardiana", ["1 carta fluvial", "2 muestras de agua"], ["Reúnete con el navegante Min y revisa los pasos seguros junto al río.", "Recoge dos muestras en estaciones autorizadas y marca la corriente en la carta.", "Entrega las muestras selladas y la carta corregida a Min para el archivo de la expedición."], 3636],
  [136, "La Tormenta de Arena", "Sahara Occidental", "Legendaria", [], "Completa #135: El Río Sagrado", ["2 máscaras de filtro", "1 mapa de refugios"], ["Habla con la guía Leila y revisa las alertas de viento antes de salir del refugio.", "Comprueba dos refugios del mapa desde los puntos seguros y repón sus señales de emergencia.", "Regresa antes de que aumente el viento y entrega a Leila el mapa actualizado."], 3670],
  [137, "El Rascacielos Dorado", "Emiratos Árabes", "Legendaria", [], "Completa #136: La Tormenta de Arena", ["1 plano estructural", "3 sensores de vibración"], ["Consulta a la ingeniera Noor y recibe acceso al nivel técnico autorizado.", "Instala tres sensores en los soportes indicados y registra sus lecturas desde el panel.", "Entrega el plano anotado a Noor y espera su aprobación antes de retirar el equipo."], 3704],
  [138, "El Tren del Desierto", "Mauritania", "Legendaria", [], "Completa #137: El Rascacielos Dorado", ["1 llave de inspección", "2 señales ferroviarias"], ["Reúnete con el mecánico Amadou en el depósito y revisa el parte del tren detenido.", "Comprueba las señales y el mecanismo exterior sin entrar bajo el convoy.", "Confirma con Amadou que la vía está despejada y entrega la llave al jefe de estación."], 3738],
  [139, "La Ciudad de Barro", "Malí", "Legendaria", [], "Completa #138: El Tren del Desierto", ["3 ladrillos de barro", "1 plano de restauración"], ["Habla con la restauradora Binta y recibe el plano del muro que requiere reparación.", "Prepara tres ladrillos con la mezcla tradicional y completa las juntas señaladas.", "Registra los materiales utilizados y entrega el plano actualizado a Binta."], 3772],
  [140, "El Pájaro Flamenco", "Senegal y Gambia", "Legendaria", [], "Completa #139: La Ciudad de Barro", ["1 telescopio de campo", "3 fichas de avistamiento"], ["Consulta a la ornitóloga Fatou sobre el recorrido de observación de la bandada.", "Registra tres avistamientos desde los puestos designados y mantén libre la zona de descanso.", "Entrega las fichas a Fatou para cerrar el censo regional y actualizar el mapa de humedales."], 3800],
  [141, "El Incienso Sagrado", "Omán", "Legendaria", [], "Completa #140: El Pájaro Flamenco", ["3 resinas de incienso", "1 registro de cosecha"], ["Habla con la recolectora Huda y revisa las marcas de los árboles autorizados.", "Recoge tres resinas sin dañar la corteza y registra el origen de cada muestra.", "Entrega la resina al santuario y deja el registro con Huda para la siguiente cosecha."], 3800],
  [142, "La Jirafa del Sahel", "Níger", "Legendaria", [], "Completa #141: El Incienso Sagrado", ["1 cuaderno de avistamiento", "2 señales de ruta"], ["Reúnete con la guardabosques Mariama y consulta el último punto donde se vio la jirafa.", "Observa desde el puesto seguro y coloca señales para apartar a los viajeros del corredor.", "Entrega el cuaderno a Mariama con la dirección de desplazamiento de la manada."], 3843],
  [143, "El Lago Espejismo", "Chad", "Legendaria", [], "Completa #142: La Jirafa del Sahel", ["2 muestras de agua", "1 mapa de orillas"], ["Habla con el cartógrafo Idriss sobre los cambios del borde del lago.", "Toma dos muestras en estaciones autorizadas y marca la línea de agua observada.", "Compara las marcas con el mapa anterior y entrega la nueva carta a Idriss."], 3886],
  [144, "Las Pirámides Negras", "Sudán", "Legendaria", [], "Completa #143: El Lago Espejismo", ["2 calcos de inscripción", "1 plano de conservación"], ["Consulta a la arqueóloga Nura y revisa el perímetro abierto de las pirámides.", "Copia dos inscripciones visibles sin tocar los relieves y marca su posición en el plano.", "Entrega los calcos a Nura para que el archivo registre los símbolos."], 3929],
  [145, "El Río Mekong", "Indochina", "Legendaria", [], "Completa #144: Las Pirámides Negras", ["2 boyas de corriente", "1 carta fluvial"], ["Reúnete con el navegante Bao y revisa las zonas de paso antes de salir.", "Coloca las boyas desde la embarcación de apoyo y registra el sentido de la corriente.", "Actualiza la carta con el canal seguro y devuélvesela a Bao."], 3973],
  [146, "La Ciudad de Adobe", "Yemen", "Legendaria", [], "Completa #145: El Río Mekong", ["3 ladrillos de adobe", "1 plano de restauración"], ["Habla con la restauradora Amal y revisa el muro que perdió parte de su revestimiento.", "Prepara tres ladrillos con la mezcla indicada y repara las juntas marcadas.", "Anota los materiales utilizados y entrega el plano actualizado a Amal."], 4016],
  [147, "La Máscara Ritual", "Burkina Faso", "Legendaria", [], "Completa #146: La Ciudad de Adobe", ["1 máscara ceremonial", "2 fichas de archivo"], ["Consulta al custodio Kofi sobre la máscara que debe volver a su vitrina comunitaria.", "Compara sus motivos con dos fichas del archivo y registra su procedencia sin retirar adornos.", "Devuelve la máscara a su estuche y entrega las fichas corregidas a Kofi."], 4059],
  [148, "El Río Níger Profundo", "Nigeria", "Legendaria", [], "Completa #147: La Máscara Ritual", ["1 sonda fluvial", "2 señales reflectantes"], ["Habla con la capitana Ebi y recibe la ruta de medición del cauce.", "Mide dos puntos desde la barcaza de apoyo y señala los bajos con marcas reflectantes.", "Entrega las lecturas a Ebi para actualizar el paso de las embarcaciones."], 4102],
  [149, "El Café de Etiopía", "Etiopía y Eritrea", "Legendaria", [], "Completa #148: El Río Níger Profundo", ["5 granos de café", "1 ficha de tostado"], ["Reúnete con la productora Selam y compara los lotes que se secan en el patio.", "Selecciona cinco granos maduros y anota su parcela en la ficha.", "Entrega la muestra al tostador y devuelve a Selam el registro de calidad."], 4145],
  [150, "El Diamante Perdido", "Guinea y Sierra Leona", "Legendaria", [], "Completa #149: El Café de Etiopía", ["1 inventario de mina", "2 recibos de custodia"], ["Habla con el geólogo Sorie sobre una gema que no aparece en el inventario del depósito.", "Compara los recibos de custodia con el número del lote y localiza la última transferencia.", "Verifica la caja sellada junto al responsable del archivo y corrige el inventario."], 4188],
  [151, "El Salto Ángel", "Venezuela", "Legendaria", [], "Completa #150: El Diamante Perdido", ["1 mapa de sendero", "2 marcas reflectantes"], ["Consulta a la guía Yara sobre las condiciones de la ruta hasta el mirador.", "Coloca las marcas en cruces autorizados y registra el estado del sendero.", "Regresa al campamento y entrega el mapa actualizado a Yara."], 4231],
  [152, "El Camello Viajero", "Somalia", "Legendaria", [], "Completa #151: El Salto Ángel", ["1 alforja de viaje", "2 cantimploras"], ["Habla con el cuidador Abdi sobre el camello que debe llevar suministros al puesto exterior.", "Revisa la alforja, prepara el agua y guía al animal por la ruta señalada.", "Entrega la carga en el puesto y vuelve con Abdi para confirmar que el camello está descansando."], 4275],
  [153, "La Esmeralda Verde", "Colombia", "Legendaria", [], "Completa #152: El Camello Viajero", ["1 registro de procedencia", "2 muestras de roca"], ["Consulta a la gemóloga Lucía sobre una esmeralda cuyo origen no está documentado.", "Compara dos muestras con el libro de la mina y anota el lote correcto.", "Entrega el registro de procedencia a Lucía y deja la gema en su caja de custodia."], 4318],
  [154, "El Diamante Azul", "República Centroafricana", "Legendaria", [], "Completa #153: La Esmeralda Verde", ["1 lupa de tasación", "2 fichas de inventario"], ["Reúnete con el tasador Jean y revisa las fichas de una piedra azul sin clasificación.", "Examina la gema bajo la lupa y registra sus rasgos sin retirarla del soporte.", "Entrega las fichas completas a Jean para que la pieza permanezca bajo custodia."], 4361],
  [155, "El Cacao Dorado", "Costa de Marfil y Ghana", "Legendaria", [], "Completa #154: El Diamante Azul", ["4 mazorcas de cacao", "1 etiqueta de cooperativa"], ["Habla con la productora Ama sobre un lote que debe rastrearse hasta su cooperativa.", "Selecciona cuatro mazorcas maduras y copia el código de cosecha en la etiqueta.", "Entrega el lote al taller de fermentación y devuelve el comprobante a Ama."], 4404],
  [156, "La Línea Ecuatorial", "Ecuador", "Legendaria", [], "Completa #155: El Cacao Dorado", ["1 sextante calibrado", "1 cuaderno de lecturas"], ["Consulta al cartógrafo Mateo y calibra el sextante en el punto de referencia.", "Toma dos lecturas a ambos lados de la línea y anótalas en el cuaderno.", "Compara los datos con el mapa local y entrega el registro a Mateo."], 4447],
  [157, "El Volcán Activo", "Camerún", "Legendaria", [], "Completa #156: La Línea Ecuatorial", ["1 medidor de gases", "2 muestras de ceniza fría"], ["Reúnete con la vulcanóloga Binta y revisa la alerta vigente antes de salir.", "Toma las lecturas desde el puesto seguro y recoge dos muestras de ceniza fría.", "Regresa por la ruta marcada y entrega el informe a Binta."], 4490],
  [158, "El Chimpancé Sabio", "República Democrática del Congo", "Legendaria", [], "Completa #157: El Volcán Activo", ["1 cuaderno de campo", "2 tarjetas de observación"], ["Habla con la bióloga Amina sobre el grupo que se estudia desde la plataforma elevada.", "Registra dos comportamientos a distancia y anota cualquier señal de movimiento del grupo.", "Entrega las tarjetas a Amina y deja el sendero despejado para los cuidadores."], 4533],
  [159, "El Carnaval de Río", "Brasil", "Legendaria", [], "Completa #158: El Chimpancé Sabio", ["1 máscara de desfile", "3 cintas de colores"], ["Reúnete con la diseñadora Joana y recoge la máscara que necesita un último arreglo.", "Fija las cintas al soporte y comprueba que la decoración no obstaculice la visión.", "Devuelve la máscara al taller y ayuda a Joana a registrar el diseño del desfile."], 4576],
  [160, "El León de la Sabana", "Kenia y Uganda", "Legendaria", [], "Completa #159: El Carnaval de Río", ["1 mapa de avistamientos", "2 señales de desvío"], ["Consulta al guardabosques Baraka sobre el león visto cerca de una ruta de visitantes.", "Marca las huellas desde el refugio y coloca señales para desviar a los caminantes.", "Entrega el mapa a Baraka para que el equipo revise el corredor de fauna."], 4620],
  [161, "El Gorila Plateado", "Gabón y Congo", "Legendaria", [], "Completa #160: El León de la Sabana", ["1 cámara de campo", "2 tarjetas de censo"], ["Habla con la investigadora Mireille sobre el seguimiento del gorila desde el claro autorizado.", "Registra sus señales de paso con la cámara y completa dos tarjetas de censo.", "Retira el equipo sin aproximarte al grupo y entrega las tarjetas a Mireille."], 4663],
  [162, "El Orangután Errante", "Borneo y Sumatra", "Legendaria", [], "Completa #161: El Gorila Plateado", ["1 mapa de dosel", "2 fichas de avistamiento"], ["Reúnete con el cuidador Rahmat y consulta el corredor elevado que utiliza el orangután.", "Registra dos avistamientos desde las plataformas y señala los puentes que necesitan revisión.", "Entrega el mapa a Rahmat para mantener el corredor seguro y sin visitantes."], 4706],
  [163, "El Templo de Borobudur", "Java", "Legendaria", [], "Completa #162: El Orangután Errante", ["3 calcos de relieve", "1 plano de conservación"], ["Habla con el historiador Adi y revisa el plano de los niveles habilitados.", "Copia tres relieves desde la galería exterior sin tocar la piedra.", "Ordena los calcos por nivel y entrégalos a Adi para actualizar el archivo."], 4749],
  [164, "El Ave del Paraíso", "Papúa Oeste", "Legendaria", [], "Completa #163: El Templo de Borobudur", ["1 lente de campo", "3 notas de avistamiento"], ["Consulta a la ornitóloga Meya sobre la temporada de cortejo y los puestos de observación.", "Registra tres avistamientos sin usar reclamos ni acercarte a los nidos.", "Entrega las notas a Meya para completar el censo de la reserva."], 4792],
  [165, "El Kilimanjaro Helado", "Tanzania", "Legendaria", [], "Completa #164: El Ave del Paraíso", ["2 capas térmicas", "1 registro de altitud"], ["Habla con el guía Neema y comprueba el equipo antes de iniciar la ruta de aclimatación.", "Registra la altitud en las estaciones señaladas y descansa en cada refugio.", "Vuelve al campamento con el registro y entrégalo a Neema para revisar el clima."], 4835],
  [166, "La Ciudadela Inca", "Perú", "Legendaria", [], "Completa #165: El Kilimanjaro Helado", ["1 credencial de acceso", "2 calcos de piedra"], ["Recoge la credencial de la guía Killa y permanece en las rutas habilitadas.", "Documenta dos piedras talladas sin moverlas y marca su posición en el plano.", "Entrega los calcos y el registro de conservación a Killa al salir de la ciudadela."], 4878],
  [167, "El Cocodrilo Sagrado", "Papúa Nueva Guinea", "Legendaria", [], "Completa #166: La Ciudadela Inca", ["1 mapa de humedal", "2 señales de distancia"], ["Consulta a la guardabosques Kiri sobre las zonas de anidación del cocodrilo.", "Registra huellas desde la plataforma y coloca señales para mantener a los visitantes lejos.", "Entrega a Kiri el mapa actualizado sin acercarte al animal ni a sus nidos."], 4922],
  [168, "La Catarata de Kalandula", "Angola", "Legendaria", [], "Completa #167: El Cocodrilo Sagrado", ["1 pluviómetro portátil", "2 marcas de caudal"], ["Habla con la guía Luzia y consulta el nivel de agua antes de acercarte al mirador.", "Registra el caudal desde los puntos protegidos y anota la lluvia del día.", "Entrega las lecturas a Luzia y confirma que el sendero permanezca habilitado."], 4965],
  [169, "El Desierto del Namib", "Namibia", "Legendaria", [], "Completa #168: La Catarata de Kalandula", ["2 frascos de arena", "1 mapa de dunas"], ["Reúnete con la geóloga Nandi y revisa la ruta de muestreo autorizada.", "Recoge arena en dos puntos, registra la orientación de las dunas y sella los frascos.", "Devuelve el mapa y las muestras a Nandi sin alterar las crestas."], 5008],
  [170, "El Lago Malaui", "Zambia y Malaui", "Legendaria", [], "Completa #169: El Desierto del Namib", ["2 muestras de agua", "1 cuaderno de medición"], ["Habla con la bióloga Thoko y recibe el recorrido de muestreo de la orilla.", "Toma muestras en dos estaciones y registra la temperatura y la transparencia.", "Entrega los frascos sellados y el cuaderno a Thoko para actualizar el estudio."], 5051],
  [171, "La Isla de Coral", "Mozambique", "Legendaria", [], "Completa #170: El Lago Malaui", ["1 mapa de arrecife", "2 fichas de observación"], ["Consulta a la bióloga Amélia sobre los sectores del arrecife que pueden observarse.", "Registra dos zonas desde la embarcación de apoyo y evita tocar el coral.", "Entrega las fichas y marca en el mapa el área que necesita protección."], 5094],
  [172, "El Salar Espejo", "Bolivia", "Legendaria", [], "Completa #171: La Isla de Coral", ["2 balizas reflectantes", "1 cuaderno de nivelación"], ["Habla con el cartógrafo Inti y comprueba el clima antes de cruzar el salar.", "Alinea dos balizas desde el puesto seguro y anota la nivelación del terreno.", "Recupera las balizas y entrega a Inti el mapa actualizado."], 5137],
  [173, "Las Ruinas de Gran Zimbabue", "Zimbabue", "Legendaria", [], "Completa #172: El Salar Espejo", ["2 calcos de inscripción", "1 plano arqueológico"], ["Reúnete con la arqueóloga Tariro y revisa los sectores autorizados para documentación.", "Copia dos inscripciones sin mover piedras ni cruzar las zonas protegidas.", "Anota los hallazgos en el plano y entrega los calcos a Tariro."], 5180],
  [174, "El Canguro Boxeador", "Australia", "Legendaria", [], "Completa #173: Las Ruinas de Gran Zimbabue", ["1 mapa de huellas", "2 señales de corral"], ["Habla con el cuidador Cooper sobre un canguro que se acercó al corral de la estación.", "Sigue sus huellas desde el refugio y coloca señales para alejar a los visitantes.", "Registra el recorrido y acompaña al equipo a cerrar el acceso hasta que el animal se retire."], 5224],
  [175, "El Lémur Rey", "Madagascar", "Legendaria", [], "Completa #174: El Canguro Boxeador", ["1 cámara de campo", "2 tarjetas de avistamiento"], ["Consulta a la bióloga Fara sobre el grupo de lémures que se monitorea en el bosque.", "Instala la cámara en el punto autorizado y registra dos observaciones desde el sendero.", "Retira el equipo y entrega las tarjetas a Fara para actualizar el censo."], 5267],
  [176, "El Uluru Sagrado", "Territorio del Norte", "Legendaria", [], "Completa #175: El Lémur Rey", ["1 permiso de recorrido", "1 cuaderno de campo"], ["Habla con la guía Marli y repasa las normas culturales del recorrido autorizado.", "Anota las formaciones observables desde el sendero y respeta las áreas cerradas.", "Devuelve el permiso y el cuaderno a Marli para completar el registro de visita."], 5310],
  [177, "El Arte Aborigen", "Tierra de Arnhem", "Legendaria", [], "Completa #176: El Uluru Sagrado", ["2 láminas de registro", "1 estuche protector"], ["Solicita autorización a la custodia local para documentar las pinturas designadas.", "Copia los contornos en dos láminas sin tocar ni alterar las superficies.", "Guarda las láminas en el estuche y entrégalas a la custodia para su archivo."], 5353],
  [178, "El Delta Sagrado", "Botsuana", "Legendaria", [], "Completa #177: El Arte Aborigen", ["2 boyas de corriente", "1 carta de canales"], ["Reúnete con la navegante Kago y revisa las rutas permitidas en el delta.", "Coloca las boyas desde la embarcación de apoyo y registra la corriente en cada canal.", "Actualiza la carta con el paso seguro y devuélvesela a Kago."], 5396],
  [179, "El Cañón Fish River", "Namibia Sur", "Legendaria", [], "Completa #178: El Delta Sagrado", ["1 cuerda de seguridad", "2 marcas reflectantes"], ["Habla con el guía Petrus y comprueba el estado del sendero antes de descender.", "Fija las marcas en los puntos permitidos y utiliza la cuerda en el tramo indicado.", "Regresa al mirador por la ruta segura y entrega el parte a Petrus."], 5439],
  [180, "El Cabo de las Tormentas", "Sudáfrica Oeste", "Legendaria", [], "Completa #179: El Cañón Fish River", ["1 catalejo", "1 diario de mareas"], ["Consulta a la farera Zola sobre las señales meteorológicas de la costa.", "Observa el oleaje desde el puesto protegido y anota el orden de las señales.", "Entrega el diario a Zola para que la capitanía actualice la ruta marítima."], 5482],
  [181, "Las Minas de Diamantes", "Sudáfrica Centro", "Legendaria", [], "Completa #180: El Cabo de las Tormentas", ["3 muestras de roca", "1 registro de seguridad"], ["Reúnete con el geólogo Themba y revisa el plano de las galerías abiertas.", "Toma muestras de los fragmentos sueltos y evita las zonas marcadas como inestables.", "Etiqueta las rocas y entrega el registro de seguridad a Themba."], 5525],
  [182, "La Patagonia Salvaje", "Cono Sur", "Legendaria", [], "Completa #181: Las Minas de Diamantes", ["2 capas térmicas", "1 mapa de refugios"], ["Habla con la exploradora Amancay y revisa el pronóstico de viento.", "Comprueba los refugios señalados y deja provisiones en el que necesite apoyo.", "Regresa al campamento y entrega a Amancay un mapa con la ruta segura."], 5569],
  [183, "Los Pingüinos del Cabo", "Sudáfrica Sur", "Legendaria", [], "Completa #182: La Patagonia Salvaje", ["2 fichas de conteo", "1 señal de sendero"], ["Consulta a la guardaparques Lindiwe sobre el recuento de la colonia.", "Observa desde los puestos señalados y marca el cruce donde los visitantes deben desviarse.", "Entrega las fichas a Lindiwe y confirma que el sendero no atraviese los nidos."], 5612],
  [184, "El Invierno Eterno", "Groenlandia", "Legendaria", [], "Completa #183: Los Pingüinos del Cabo", ["2 balizas de hielo", "1 registro meteorológico"], ["Reúnete con el cartógrafo Nuka y revisa las alertas del campamento.", "Comprueba las balizas desde la ruta segura y registra el viento y la visibilidad.", "Vuelve al refugio y entrega el registro para actualizar el mapa de hielo."], 5655],
  [185, "El Monte Fuji", "Japón", "Legendaria", [], "Completa #184: El Invierno Eterno", ["1 mapa de ascenso", "2 marcas reflectantes"], ["Habla con la guía Aiko y consulta las condiciones del sendero de montaña.", "Coloca marcas en los cruces designados y registra el estado de los refugios.", "Regresa por la ruta oficial y entrega el mapa a Aiko."], 5698],
  [186, "El Amazonas Profundo", "Brasil", "Legendaria", [], "Completa #185: El Monte Fuji", ["3 muestras botánicas", "1 mapa de transecto"], ["Consulta a la bióloga Joana y revisa el transecto autorizado de la estación.", "Recoge tres muestras sin dañar las plantas y anota cada ubicación.", "Etiqueta el material y entrega el mapa y las muestras a Joana."], 5741],
  [187, "El Río Nilo Eterno", "Egipto", "Legendaria", [], "Completa #186: El Amazonas Profundo", ["1 carta fluvial", "2 muestras de agua"], ["Habla con el navegante Karim y compara la carta actual con el registro histórico.", "Toma muestras en dos estaciones seguras y anota el nivel del río.", "Entrega la carta corregida y los frascos sellados a Karim."], 5784],
  [188, "El Taj Mahal", "India", "Legendaria", [], "Completa #187: El Río Nilo Eterno", ["2 calcos ornamentales", "1 plano de conservación"], ["Reúnete con la restauradora Kavita y revisa las zonas habilitadas para el estudio.", "Documenta dos motivos ornamentales sin tocar las superficies de mármol.", "Entrega los calcos y el plano anotado a Kavita para su archivo."], 5827],
  [189, "El Castillo Encantado", "Reino Unido", "Legendaria", [], "Completa #188: El Taj Mahal", ["1 llave de archivo", "3 fichas de sala"], ["Habla con el archivista Morgan sobre las luces que aparecen en las salas cerradas del castillo.", "Usa la llave en el archivo autorizado y compara las fichas con el plano de habitaciones.", "Registra la causa de las luces en el informe y devuelve la llave a Morgan."], 5871],
  [190, "La Muralla China", "Gran Eurasia", "Legendaria", [], "Completa #189: El Castillo Encantado", ["1 plano de tramo", "3 marcas de restauración"], ["Consulta a la conservadora Mei sobre el tramo que necesita inspección.", "Recorre las zonas abiertas, marca tres puntos de desgaste y evita subir a secciones cerradas.", "Entrega el plano actualizado a Mei para organizar la restauración."], 5914],
  [191, "El Templo del Sol", "Perú", "Legendaria", [], "Completa #190: La Muralla China", ["2 calcos de inscripción", "1 registro ceremonial"], ["Habla con la guía Killa y recibe autorización para documentar el patio exterior.", "Copia dos inscripciones y registra la orientación de la luz sobre el altar.", "Entrega los calcos a Killa y devuelve el registro ceremonial al archivo."], 5957],
  [192, "El Guardián de los Mares", "Sudáfrica Sur", "Legendaria", [], "Completa #191: El Templo del Sol", ["1 carta marítima", "2 señales de rescate"], ["Reúnete con la capitana Zola y revisa el aviso de una criatura avistada cerca de la ruta marítima.", "Sigue las señales desde la embarcación de apoyo y guía a los barcos hacia el corredor seguro.", "Entrega el registro de avistamiento a Zola y confirma que el tráfico marítimo quedó protegido."], 6000]
];

const OFFICIAL_SKILLS = [
  "Ataque", "Fuerza", "Defensa", "Vida", "Estamina", "Rango", "Magia", "Slayer",
  "PK / PvP", "Minería", "Farming", "Herboristería", "Pesca", "Tala", "Fogata",
  "Herrería", "Artesanía", "Cocina", "Flechería", "Oración", "Dominio de Bestias", "Cultivo / Qi"
];

const FREE_SKILLS = [
  "Ataque", "Fuerza", "Defensa", "Vida", "Estamina", "Rango", "Magia",
  "Minería", "Pesca", "Tala", "Fogata", "Herrería", "Artesanía", "Cocina", "Oración"
];

const MEMBER_SKILLS = [
  "Slayer", "PK / PvP", "Farming", "Herboristería", "Flechería",
  "Dominio de Bestias", "Cultivo / Qi"
];

const SURFACE_BOSS_NAMES = [
  "Centinela de la Bruma", "Lobo de Ceniza", "Gólem de Basalto", "Sierpe de Cobre",
  "Custodia de Esporas", "Draco Ígneo Menor", "Caballero del Vado", "Cangrejo de Hierro",
  "Vigía del Roble", "Dracónido del Vendaval", "Oráculo de Sal", "Quimera de Junco", "Roc de Penumbra",
  "Centinela de Escarcha", "Manticora de Ámbar", "Dragón de Tormenta Azul", "Guardián de Granito",
  "Lanzaumbría", "Salamandra de Brasa", "Devorador de Raíces", "Basilisco del Ocaso",
  "Draco de Marea", "Caballero del Eclipse", "Coloso de Cristal", "Serpiente del Relámpago", "Custodio del Cenagal",
  "Araña de Hierro", "Dragón de Ceniza Roja", "Guardiana de los Ecos", "Vástago de Tempestad",
  "Karkadán de Obsidiana", "Centauro de Escoria", "Leviatán del Estuario", "Dracónido de Hielo Negro",
  "Espectro de la Caldera", "Custodio de Raíces Profundas", "Gólem del Crisol", "Wyrm de Cobalto", "Rey del Fango",
  "Dama Carmesí de las Ruinas", "Dragón de Viento Cortante", "Guardián de la Luna Rota", "Devorador de Carbón",
  "Coloso de Nácar", "Dragón de Llama Verde", "Hidra de las Tres Sombras", "Caballero de Hierro Antiguo",
  "Basilisco de la Cumbre", "Tejedor de Tormentas", "Sierpe de Cristal Vivo", "Juez del Abismo Menor", "Guardián del Umbral",
  "Dragón de Escarcha Profunda", "Reina del Fuego Azul", "Coloso de Sal Negra", "Acechador de Ceniza",
  "Draco del Rayo Solar", "Guardián de las Siete Runas", "Serpiente de Basalto", "Caballero del Alba Muerta",
  "Quimera de Humo", "Dragón de Marea Oscura", "Señor de los Espinos", "Vigía de la Falla", "Titán del Viento Gris",
  "Dragón de Roca Ancestral", "Emperatriz de los Ecos", "Leviatán de Ceniza", "Guardián de la Corona Rota",
  "Sierpe del Trueno Dorado", "Coloso de la Niebla", "Draco del Vacío Menor", "Fénix de Fractura",
  "Señor de los Dos Soles", "Guardián de la Tormenta Negra", "Dragón de Raíz Carmesí", "Devastador de Sal", "Heraldo de la Cumbre",
  "Dragón Ancestral de Hielo", "Reina de la Fractura", "Dragón de Fuego Blanco", "Coloso de la Noche Eterna",
  "Custodio del Sol Partido", "Dracónido de la Corona", "Leviatán Celeste", "Dragón de Obsidiana Viva",
  "Señor de los Relámpagos", "Guardián de las Cumbres", "Wyrm de la Aurora Carmesí", "Reina de las Raíces", "Vanguardia de Aether"
];

const DRAGON_SUPREMES = [
  "Ignis el Dragón Carmesí", "Glacivor el Dragón de Escarcha", "Zephyron el Dragón de la Tormenta",
  "Thalassyr el Dragón Abisal", "Terragor el Dragón de Piedra", "Varkhazar el Dragón de Ceniza",
  "Nymbrath el Dragón Umbrío", "Solmara el Dragón Solar", "Kaelthar el Dragón Ancestral",
  "Cindral el Dragón de Lava", "Auralis el Dragón de Luz", "Draevor el Dragón de Hierro",
  "Vyrmora la Reina Dracónica"
];

function generateSkillRequirements(id, category) {
  const ranges = category === "free"
    ? { count: id <= 8 ? 2 : 3, base: 1, span: 19 }
    : category === "member"
      ? { count: 3 + Math.min(4, Math.floor((id - 26) / 34)), base: 21, span: 164 }
      : { count: 3 + Math.min(2, Math.floor((id - 193) / 10)), base: 21, span: 60 };

  const pool = category === "free"
    ? FREE_SKILLS
    : category === "member"
      ? OFFICIAL_SKILLS
      : OFFICIAL_SKILLS;

  return Array.from({ length: ranges.count }, (_, index) => {
    const skillIndex = (id * 7 + index * 5) % pool.length;
    const progress = category === "free"
      ? (id - 1) / 24
      : category === "member"
        ? (id - 26) / 166
        : (id - 193) / 28;
    const level = Math.min(
      category === "free" ? 20 : 185,
      ranges.base + Math.round(progress * ranges.span) + (index % 3)
    );
    return `${pool[skillIndex]} Nv. ${level}`;
  });
}

function generateExpSkills(skillRequirements) {
  const count = skillRequirements.length >= 6 ? 3 : 2;
  return skillRequirements.slice(0, count).map((entry, index) => {
    const splitIndex = entry.lastIndexOf(" Nv. ");
    return {
      skill: entry.slice(0, splitIndex),
      exp: 150 + index * 75
    };
  });
}

function generateUnlock(id, category) {
  const unlocks = [
    "acceso a una cueva tier correspondiente",
    "una receta de píldora o poción oficial",
    "un plano de forja o artesanía",
    "una ruta de teletransporte desbloqueada",
    "una estación especial de entrenamiento",
    "un objeto cosmético único de la misión"
  ];
  return `Desbloquea ${unlocks[(id - (category === "member" ? 26 : category === "miniquest" ? 193 : 1)) % unlocks.length]}.`;
}

window.MISIONES_DATA.member = MEMBER_DRAFTS.map(([id, title, territory, difficulty, , prerequisite, resources, steps]) => {
  const skillRequirements = generateSkillRequirements(id, "member");
  const dragonita = Math.round(100 + ((id - 26) / 166) * 1400);
  const expSkills = generateExpSkills(skillRequirements);
  let bossName = null;
  if (id >= 26 && id <= 116) {
    bossName = SURFACE_BOSS_NAMES[id - 26];
  } else if (id >= 180 && id <= 192) {
    bossName = DRAGON_SUPREMES[id - 180];
  }
  const bossSteps = bossName
    ? [...steps, `Investiga al guardián real de la zona: ${bossName}; completa la misión sin alterar el nombre ni el territorio del boss.`]
    : steps;
  return {
    id,
    title,
    territory,
    difficulty,
    skillRequirements,
    requirements: [prerequisite],
    resources,
    steps: bossSteps,
    bossName,
    unlock: generateUnlock(id, "member"),
    rewards: { dragonita, exp: dragonita * 2, expSkills, questPoints: 1 }
  };
});

const MINIQUEST_DRAFTS = [
  [193, "Huevos de Pascua", "Reino Unido", "Muy fácil", [], "Ninguno", ["3 huevos decorados"], ["Habla con la organizadora Isla en la plaza y recoge la cesta de búsqueda.", "Encuentra tres huevos escondidos junto a los bancos del jardín y devuélvelos a Isla."], 150],
  [194, "El Gato Perdido", "Francia y Benelux", "Muy fácil", [], "Ninguno", ["1 ovillo de lana", "1 lata de comida"], ["Pregunta a Marcel por su gato y revisa los tejados accesibles desde el patio.", "Deja comida junto al callejón, atrae al gato con el ovillo y acompáñalo de vuelta con Marcel."], 188],
  [195, "La Carta de Amor", "Italia", "Muy fácil", [], "Ninguno", ["1 carta sellada"], ["Recoge la carta que dejó Lucia en la fuente de la plaza.", "Entrégala a Marco en la cafetería sin romper el sello y vuelve con Lucia para confirmar la entrega."], 225],
  [196, "El Anillo de Boda", "Venezuela", "Fácil", [], "Ninguno", ["1 anillo de plata", "1 paño limpio"], ["Habla con la joyera Ana sobre el anillo que cayó cerca del embarcadero.", "Busca entre las tablas señaladas, limpia el anillo y devuélveselo a Ana para que lo entregue a la pareja."], 263],
  [197, "La Moneda Antigua", "Colombia", "Fácil", [], "Ninguno", ["1 moneda antigua", "1 ficha de archivo"], ["Examina la moneda encontrada junto al puesto del mercado y pregunta al archivista Luis por su marca.", "Compara el sello con la ficha histórica y entrega la moneda al archivo para su registro."], 300],
  [198, "El Cuervo Mensajero", "Noruega", "Fácil", [], "Ninguno", ["1 tubo de mensaje", "2 semillas"], ["Recoge el tubo del mensajero Eirik y localiza al cuervo en el mirador del fiordo.", "Coloca semillas en el punto de entrenamiento, recupera el tubo y devuélvelo a Eirik."], 338],
  [199, "El Trébol de Cuatro Hojas", "Irlanda", "Fácil", [], "Ninguno", ["1 trébol de cuatro hojas"], ["Habla con Maeve en el prado y busca entre las plantas marcadas con cinta verde.", "Lleva un trébol intacto a Maeve para que lo prense en el libro de la aldea."], 375],
  [200, "El Pez Dorado", "Japón", "Fácil", [], "Ninguno", ["1 cebo de arroz", "1 pecera pequeña"], ["Pide una caña prestada al cuidador Kenji y coloca el cebo junto al estanque.", "Pesca el pez dorado sin dañarlo y trasládalo en la pecera al estanque de conservación."], 413],
  [201, "La Flor Exótica", "Brasil", "Fácil", [], "Ninguno", ["1 maceta", "1 muestra de tierra"], ["Habla con la jardinera Bia sobre una flor que apareció cerca del vivero.", "Recoge tierra del punto indicado, trasplanta la flor con cuidado y entrégala a Bia."], 450],
  [202, "El Pan Especial", "México", "Fácil", [], "Ninguno", ["2 medidas de harina", "1 frasco de miel"], ["Visita al panadero Tomás y recoge la receta familiar del mostrador.", "Prepara una pieza con la harina y la miel indicadas y llévasela a Tomás para la degustación."], 488],
  [203, "La Pluma de Fénix", "Egipto", "Fácil", [], "Ninguno", ["1 pluma roja", "1 estuche protector"], ["Pregunta a la cuidadora Nefru por la pluma que cayó junto al aviario.", "Recógela sin entrar al recinto y guárdala en el estuche para devolverla a Nefru."], 525],
  [204, "El Collar de Perlas", "India", "Fácil", [], "Ninguno", ["3 perlas", "1 hilo resistente"], ["Habla con la artesana Priya y revisa el cierre roto del collar familiar.", "Ensarta las tres perlas en el hilo nuevo y devuelve el collar a Priya para su aprobación."], 563],
  [205, "El Cuchillo de Caza", "Cono Sur", "Fácil", [], "Ninguno", ["1 hoja de cuchillo", "1 mango de madera"], ["Recoge del armero una hoja sin filo y un mango preparado para el taller.", "Fija el mango bajo supervisión del artesano y devuelve el cuchillo terminado al armero."], 600],
  [206, "La Brújula Rota", "Australia", "Fácil", [], "Ninguno", ["1 aguja magnética", "1 brújula averiada"], ["Entrega la brújula averiada al mecánico Jack y pregunta por la pieza que falta.", "Instala la aguja de repuesto, calibra el norte y devuelve la brújula funcional a Jack."], 638],
  [207, "El Mapa del Tesoro", "Isla Mundo Free", "Normal", [], "Acceso a Isla Mundo Free", ["1 mapa rasgado", "2 fragmentos de carta"], ["Habla con la cartógrafa Nara y junta dos fragmentos que encontró en la costa.", "Sigue las marcas hasta el cofre enterrado, recoge el recuerdo guardado y entrega el mapa completo a Nara."], 675],
  [208, "La Vela Mágica", "Finlandia", "Normal", [], "Ninguno", ["1 vela de cera", "2 hierbas aromáticas"], ["Recoge los ingredientes de la mesa de la alquimista Aino.", "Prepara una vela aromática con la cera y las hierbas y entrégasela a Aino para encenderla en el refugio."], 713],
  [209, "El Cristal de Hielo", "Islandia", "Normal", [], "Ninguno", ["1 fragmento de hielo azul", "1 caja aislante"], ["Habla con la investigadora Freyja y recibe una caja aislante para la muestra.", "Recoge un fragmento desprendido en la zona señalada y entrégalo a Freyja sin romperlo."], 750],
  [210, "El Yunque del Herrero", "Suecia", "Normal", [], "Ninguno", ["1 placa de hierro", "2 clavos"], ["Consulta al herrero Erik sobre el yunque que se soltó de su base.", "Fija la placa y los clavos con las herramientas del taller y avisa a Erik para que pruebe el soporte."], 788],
  [211, "El Báculo Astral", "Europa Central", "Normal", [], "Ninguno", ["1 vara de fresno", "1 cristal astral"], ["Reúnete con la astrónoma Klara y recibe las piezas para reparar el báculo del observatorio.", "Ajusta el cristal en la vara siguiendo las marcas del taller y entrega el báculo a Klara."], 825],
  [212, "La Poción Curativa", "Polonia y Bálticos", "Normal", [], "Ninguno", ["2 hojas curativas", "1 frasco vacío"], ["Pide a la boticaria Ewa la fórmula de una poción básica para el puesto de viajeros.", "Combina las hojas en el frasco según la receta y entrega la poción sellada a Ewa."], 863],
  [213, "El Libro de Hechizos", "Turquía", "Normal", [], "Ninguno", ["1 libro de hechizos", "2 marcadores de página"], ["Habla con el bibliotecario Cem sobre un libro que volvió con páginas desordenadas.", "Compara los símbolos, coloca los marcadores y devuelve el libro organizado a Cem."], 900],
  [214, "La Armadura Oxidada", "Reino Unido", "Normal", [], "Ninguno", ["1 placa de armadura", "1 aceite protector"], ["Lleva la placa oxidada al armero Morgan y pregunta si puede recuperarse.", "Límpiala con el aceite, ajusta la correa y devuelve la pieza restaurada a Morgan."], 938],
  [215, "El Escudo de Roble", "Norteamérica Unida", "Normal", [], "Ninguno", ["2 tablas de roble", "1 correa de cuero"], ["Habla con la carpintera Robin y recoge dos tablas curadas del almacén.", "Une las tablas con la correa siguiendo el patrón del taller y entrega el escudo a Robin."], 975],
  [216, "La Flecha de Plata", "Canadá (Isla Baffin)", "Normal", [], "Ninguno", ["1 punta de plata", "1 asta de flecha"], ["Recoge del artesano Pipaluk la punta de plata y el asta preparada.", "Monta la flecha en el banco de trabajo y entrégala a Pipaluk para guardarla en la vitrina, no para cazar."], 1013],
  [217, "El Amuleto de la Suerte", "Marruecos", "Normal", [], "Ninguno", ["1 amuleto de cobre", "1 hilo trenzado"], ["Habla con la joyera Salima y recibe el amuleto sin terminar de su taller.", "Pasa el hilo por el aro, asegura el nudo y devuelve el amuleto a Salima para que lo entregue a su dueña."], 1050],
  [218, "La Piel de Oso", "Groenlandia", "Normal", [], "Ninguno", ["1 piel sintética de práctica", "1 aguja de reparación"], ["Consulta a la costurera Ane sobre una capa de invierno que necesita un parche.", "Repara el borde con la piel sintética de práctica y devuelve la capa a Ane para su revisión."], 1088],
  [219, "El Hacha de Guerra", "Noruega", "Normal", [], "Ninguno", ["1 cabeza de hacha sin filo", "1 mango reforzado"], ["Habla con el armero Ingrid y recoge las piezas de entrenamiento del estante.", "Fija la cabeza sin filo al mango y entrega el arma de práctica a Ingrid para el inventario."], 1125],
  [220, "El Arco Largo", "Mongolia", "Normal", [], "Ninguno", ["1 arco de entrenamiento", "1 cuerda nueva"], ["Pide al arquero Temuulen un arco de entrenamiento que necesita cuerda.", "Ajusta la cuerda en el banco y prueba la tensión con una flecha roma antes de devolverlo."], 1163],
  [221, "La Espada Legendaria", "Japón", "Normal", [], "Ninguno", ["1 espada de entrenamiento", "1 funda protectora"], ["Reúnete con la maestra Aiko y recibe una espada ceremonial sin filo para la última prueba.", "Completa la secuencia de guardia en el dojo, guarda la espada en su funda y devuélvela a Aiko para cerrar el diario."], 1200]
];

window.MISIONES_DATA.miniquests = MINIQUEST_DRAFTS.map(([id, title, territory, difficulty, , prerequisite, resources, steps]) => {
  const skillRequirements = generateSkillRequirements(id, "miniquest");
  const dragonita = 100 + Math.round(((id - 193) / 28) * 300);
  const expSkills = generateExpSkills(skillRequirements);
  let bossName = null;
  const miniMemberTerritoryIndex = MEMBER_DRAFTS.findIndex((entry) => entry[2] === territory);
  if (miniMemberTerritoryIndex >= 0 && miniMemberTerritoryIndex < 91) {
    bossName = SURFACE_BOSS_NAMES[miniMemberTerritoryIndex];
  }
  return {
    id,
    title,
    territory,
    difficulty,
    skillRequirements,
    requirements: [prerequisite],
    resources,
    steps: bossName
      ? [...steps, `Relaciona la prueba con ${bossName}, boss guardián de ${territory}, sin cambiar su nombre ni territorio oficiales.`]
      : steps,
    bossName,
    unlock: generateUnlock(id, "miniquest"),
    rewards: { dragonita, exp: dragonita * 2, expSkills, questPoints: 1 }
  };
});

window.MISIONES_DATA.free.forEach((quest) => {
  quest.skillRequirements = generateSkillRequirements(quest.id, "free");
  quest.unlock = generateUnlock(quest.id, "free");
  quest.rewards.dragonita = Math.round(15 + ((quest.id - 1) / 24) * 65);
  quest.rewards.expSkills = generateExpSkills(quest.skillRequirements);
  quest.rewards.exp = quest.rewards.dragonita * 2;

  const freeZones = [
    "Costa", "Vado", "Sendero", "Puente", "Mercado", "Huerto", "Forja", "Mina",
    "Bahía", "Costa", "Faro", "Granero", "Archivo", "Camino", "Mina", "Pradera",
    "Ruinas", "Bosque", "Capilla", "Paso de Ceniza", "Atalaya", "Pueblo", "Acueducto",
    "Cumbre", "Fractura"
  ];
  quest.territory = `Isla Mundo Free — ${freeZones[quest.id - 1]}`;

  const freeBossesByQuest = {
    10: "Sierpe de las Mareas",
    15: "Gólem del Vado",
    20: "Vigía de las Ruinas",
    24: "Coloso de Bruma",
    25: "Vástago de Dragón de Fractura"
  };
  if (freeBossesByQuest[quest.id]) {
    quest.bossName = freeBossesByQuest[quest.id];
    quest.steps = [
      ...quest.steps,
      `Investiga y, si corresponde al cierre, enfrenta a ${freeBossesByQuest[quest.id]} en Isla Mundo Free.`
    ];
  }
});
