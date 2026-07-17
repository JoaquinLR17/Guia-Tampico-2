import React, { useState } from "react";
import {
  Home, Hotel, Compass, UtensilsCrossed, Info, Landmark, Trees,
  Sandwich, ChefHat, PartyPopper, Palmtree, Moon, Route,
  MapPin, Clock, DollarSign, Lightbulb, ShieldCheck, Sparkles,
  Heart, Sun, Waves, Sunset, Mountain, Anchor, Car, Star, ArrowUpRight
} from "lucide-react";

/* ============================================================
   DATA
   ============================================================ */

const mapsLink = (name, address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((address || name) + (address ? "" : " Tampico, Tamaulipas"))}`;

/* ---------- EVENTOS DE LA BODA ---------- */
const EVENTOS_BODA = [
  {
    nombre: "Aurora Rooftop", emoji: "🌇", favorito: true, foto: "/images/evento-aurora-rooftop.jpg",
    detalle: "Una terraza al aire libre dentro de Plaza Laguna, con vista abierta hacia la Laguna del Carpintero. Luces cálidas, brisa de atardecer y un ambiente moderno y relajado — el marco ideal para celebrar en Tampico.",
    categoria: "Evento",
    color: "coral",
    icon: PartyPopper,
    fecha: "Hora: 5:30 PM",
    dressCode: "Cocktail",
    zona: "Plaza Laguna, Tampico",
    direccion: "Aurora Rooftop, Plaza Laguna, Tampico, Tamaulipas",
    nota: "Plaza Laguna está frente a la Laguna del Carpintero, en Blvd. Fidel Velázquez y Alfredo Gochicoa. Recomendamos llegar con algunos minutos extra, ya que la plaza tiene buen movimiento por las tardes.",
    tiemposHoteles: [
      { hotel: "City Express Plus (Av. Hidalgo)", tiempo: "~10-15 min" },
      { hotel: "Soleare Hotel Boutique (Playa Miramar)", tiempo: "~20-25 min" },
      { hotel: "Velamar (Playa Miramar)", tiempo: "~20-25 min" },
    ],
  },
];

/* ---------- HOSPEDAJE ---------- */
const OPCIONES_HOSPEDAJE = [
  {
    nombre: "Soleare Hotel Boutique",
    tipo: "Hotel boutique frente al mar",
    color: "azul",
    resumen: "Hotel boutique sobre Playa Miramar, con playa privada, alberca con vista al mar y un ambiente íntimo — la opción con más vista y más 'vacacional' de las tres.",
    pros: ["Frente al mar, con acceso directo a la playa y alberca con vista al Golfo", "Ambiente boutique, cuidado en los detalles", "La mayoría de las habitaciones tienen balcón con vista al mar"],
    contras: ["La opción más alejada de Plaza Laguna y del Centro Histórico", "Precio más alto que las otras dos opciones"],
    precio: "$$$$",
    tiempoAurora: "~20-25 min en coche",
    foto: "/images/hospedaje-soleare.jpg",
    direccion: "Soleare Hotel Boutique, Blvd. Costero 303, Playa Miramar, Tampico, Tamaulipas",
  },
  {
    nombre: "Airbnb en Velamar",
    tipo: "Departamento en residencial de playa",
    color: "verde",
    resumen: "Residencial de playa exclusivo sobre Playa Miramar, con torres de departamentos, alberca y club de playa — ideal si prefieren la privacidad y el espacio de un depa sobre la comodidad de un hotel tradicional.",
    pros: ["Frente al mar, dentro de un residencial privado con seguridad 24h", "Espacios más grandes, buena opción para familias o grupos", "Acceso a alberca y club de playa del residencial"],
    contras: ["Depende de disponibilidad y del anfitrión específico en Airbnb", "Tan alejado de Plaza Laguna como Soleare"],
    precio: "$$$",
    tiempoAurora: "~20-25 min en coche",
    foto: "/images/hospedaje-velamar.jpg",
    direccion: "Residencial Velamar, Playa Miramar, Tampico, Tamaulipas",
  },
  {
    nombre: "City Express Plus by Marriott Tampico",
    tipo: "Hotel de negocios, zona más central",
    color: "naranja",
    resumen: "Hotel moderno y funcional sobre Av. Hidalgo, en una zona comercial más céntrica — la opción más práctica para quienes prefieren estar cerca de Plaza Laguna y moverse fácil por la ciudad.",
    pros: ["Ubicación más central, la más cercana a Plaza Laguna", "Alberca, gimnasio y desayuno continental incluido", "Buena relación precio-comodidad"],
    contras: ["Sin vista al mar, a unos 20-25 min de Playa Miramar", "Comparte estacionamiento con la plaza comercial donde se ubica"],
    precio: "$$",
    tiempoAurora: "~10-15 min en coche",
    foto: "/images/hospedaje-cityexpress.jpg",
    direccion: "City Express Plus by Marriott Tampico, Av. Hidalgo 2005-A, Col. Smith, Tampico, Tamaulipas",
  },
];

const HOSPEDAJE_AVISO = "Estas son las tres opciones que más nos gustan, pero no tenemos tarifa de grupo cerrada con ninguna todavía. Reserven con tiempo, sobre todo si viajan en fechas de fin de año.";

/* ---------- QUÉ HACER ---------- */
const QUE_HACER = [
  {
    categoria: "Centro Histórico y museos",
    color: "azul",
    icon: Landmark,
    lugares: [
      {
        nombre: "Centro Histórico", emoji: "🏛️", favorito: true,
        descripcion: "El corazón antiguo de Tampico: calles empedradas, plazas y fachadas de principios del siglo XX que hoy conviven con cafés, comercios y el ajetreo diario del puerto.",
        porQue: "Es el punto de partida ideal para entender la ciudad — casi todo lo demás del centro se recorre caminando desde aquí.",
        tiempo: "2-3 horas", costo: "Gratis (caminando)",
        tiempos: [{ zona: "Desde Centro", tiempo: "5-10 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Tampico ha sido fundada en cinco ocasiones distintas a lo largo de su historia, por eso su casco antiguo mezcla capas de distintas épocas.",
        tip: "Ve por la mañana o al atardecer — al mediodía el calor húmedo puede ser intenso para caminar.",
        foto: "/images/plaza-de-armas.jpg",
        direccion: "Plaza de Armas, Tampico, Tamaulipas",
      },
      {
        nombre: "Museo de la Aduana", emoji: "🏗️",
        descripcion: "El edificio de la antigua Aduana Marítima, construido en 1902 sobre la orilla del Río Pánuco, alberga hoy el Museo La Victoria de Tampico de 1829, con el cañón histórico y objetos de la batalla que marcó al puerto.",
        porQue: "Es la mejor forma de entender por qué Tampico fue, durante décadas, uno de los puertos más importantes de México.",
        tiempo: "45 min - 1 hora", costo: "Entrada simbólica (~$20-30 MXN)",
        tiempos: [{ zona: "Desde Centro", tiempo: "10-15 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "El edificio se construyó con herrería traída de Francia y madera de Luisiana, EE. UU. — parte de por qué luce tan distinto al resto de la arquitectura local.",
        tip: "Abre de martes a domingo, 9:00 am-1:00 pm; combínalo con una caminata por el malecón del río, justo enfrente.",
        foto: "/images/aduana-maritima.jpg",
        direccion: "Museo La Victoria de Tampico 1829, Antigua Aduana Marítima, Tampico, Tamaulipas",
      },
      {
        nombre: "Turibús", emoji: "🚌",
        descripcion: "Recorrido de dos pisos por los puntos más emblemáticos de Tampico y Ciudad Madero: Centro Histórico, Mercado Municipal, Laguna del Carpintero, Museo Barco y Playa Miramar, con audioguía en varios idiomas.",
        porQue: "La forma más cómoda de tener un primer panorama de la ciudad completa sin preocuparse por manejar ni estacionarse.",
        tiempo: "~2 horas (recorrido completo)", costo: "$95 MXN adultos / $70 MXN niños e INAPAM",
        tiempos: [{ zona: "Sale desde Plaza de la Libertad (Centro)", tiempo: "—" }],
        nota: "Es el primer Turibús que opera en Tamaulipas, y Tampico es apenas la séptima ciudad del país en tenerlo.",
        tip: "Corre de martes a domingo; revisen el horario de salidas antes de planear el resto del día alrededor de él.",
        foto: "/images/turibus.jpg",
        direccion: "Turibús Tampico, Plaza de la Libertad, Tampico, Tamaulipas",
      },
      {
        nombre: "Mercado Municipal", emoji: "🧺",
        descripcion: "El mercado tradicional del centro (Manuel Ávila Camacho), con puestos de fruta, especias, dulces regionales y fondas de comida casera — parada fija del recorrido del Turibús.",
        porQue: "Una probada real y sin filtro de la vida cotidiana tampiqueña, más allá de lo turístico.",
        tiempo: "30-45 min", costo: "Gratis entrar (compras aparte)",
        tiempos: [{ zona: "Desde Centro", tiempo: "5-10 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Desde aquí también salen los recorridos en lancha por el Río Pánuco y el Canal de la Cortadura.",
        tip: "Buen lugar para comprar dulces regionales o café para llevar de regreso a casa.",
        foto: "/images/mercado-municipal.jpg",
        direccion: "Mercado Municipal Manuel Ávila Camacho, Tampico, Tamaulipas",
      },
      {
        nombre: "Museo Huasteca", emoji: "🏺",
        descripcion: "Dentro del Espacio Cultural Metropolitano (METRO), reúne cerca de 30 colecciones arqueológicas y etnográficas sobre los pueblos huastecos —tének, nahuas, otomíes y más— desde la época prehispánica hasta hoy.",
        porQue: "La mejor forma de entender la identidad cultural de toda la región, más allá de la propia Tampico.",
        tiempo: "1-1.5 horas", costo: "$80 MXN general / gratis los domingos",
        tiempos: [{ zona: "Desde Centro", tiempo: "10-15 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Resguarda cerca de 2,000 piezas provenientes de Tamaulipas, Veracruz, San Luis Potosí, Hidalgo, Puebla y Querétaro.",
        tip: "Abre de martes a domingo; si pueden ir en domingo, la entrada es gratuita.",
        foto: "/images/museo-huasteca.jpg",
        direccion: "Museo de la Cultura Huasteca, Blvd. Adolfo López Mateos s/n, Col. Obrera, Tampico, Tamaulipas",
      },
      {
        nombre: "Museo Barco (Barco Museo del Niño)", emoji: "🚢",
        descripcion: "Museo interactivo con forma de barco pensado para niños, con exhibiciones prácticas de ciencia y tecnología dentro de una réplica temática.",
        porQue: "La opción perfecta si viajan con niños y quieren un plan distinto entre tanto museo tradicional.",
        tiempo: "1-1.5 horas", costo: "Entrada accesible (consultar tarifa vigente)",
        tiempos: [{ zona: "Desde Centro", tiempo: "10-15 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Es una de las paradas fijas del recorrido del Turibús por el centro de Tampico.",
        tip: "Buena opción para combinar con la Laguna del Carpintero, que está a unos minutos caminando.",
        foto: "/images/museo-barco.jpg",
        direccion: "Barco Museo del Niño, Tampico, Tamaulipas",
      },
    ],
  },
  {
    categoria: "Naturaleza, lagunas y parques",
    color: "verde",
    icon: Trees,
    lugares: [
      {
        nombre: "Laguna del Carpintero", emoji: "🐊", favorito: true,
        descripcion: "Laguna urbana en pleno centro de la ciudad, con senderos, malecón peatonal, tirolesa y paseos en lancha entre manglares donde viven cocodrilos, iguanas, garzas y pelícanos en libertad.",
        porQue: "Es el símbolo natural de Tampico: naturaleza y ciudad conviven a minutos de todo.",
        tiempo: "1.5-2.5 horas", costo: "Gratis caminar / lancha desde $60 MXN adultos, $40 MXN niños",
        tiempos: [{ zona: "Desde Centro", tiempo: "5-10 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Es hogar de una población de cocodrilos de pantano (Crocodylus moreletii) que vive en libertad dentro de su hábitat delimitado.",
        tip: "El paseo en lancha corre todos los días, con horario extendido de viernes a domingo hasta las 7 pm.",
        foto: "/images/laguna-carpintero.jpg",
        direccion: "Laguna del Carpintero, Tampico, Tamaulipas",
      },
      {
        nombre: "Paseo La Cortadura", emoji: "🛶",
        descripcion: "Canal artificial y paseo peatonal que conecta la Laguna del Carpintero con el Río Pánuco, rodeado de manglar rojo y negro.",
        porQue: "Una escapada corta y verde, ideal para una caminata tranquila o para combinar con un paseo en lancha.",
        tiempo: "45 min - 1 hora", costo: "Gratis",
        tiempos: [{ zona: "Desde Centro", tiempo: "10-15 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Los manglares que lo rodean son refugio de aves acuáticas, cangrejos y peces — el mismo ecosistema que protege a la Laguna del Carpintero.",
        tip: "Buena opción para ir en bici; también es una de las paradas del recorrido del Turibús.",
        foto: "/images/paseo-cortadura.jpg",
        direccion: "Paseo La Cortadura, Tampico, Tamaulipas",
      },
      {
        nombre: "Parque Fray Andrés de Olmos", emoji: "🌳",
        descripcion: "Parque urbano con amplias áreas verdes y espejos de agua dentro de la ciudad, uno de los pulmones naturales de Tampico.",
        porQue: "Un respiro tranquilo si buscan naturaleza sin salir del área urbana.",
        tiempo: "45 min - 1 hora", costo: "Gratis",
        tiempos: [{ zona: "Desde Centro", tiempo: "10-15 min" }, { zona: "Desde Playa Miramar", tiempo: "15-20 min" }],
        nota: "Es una de las paradas del recorrido del Turibús por la zona de naturaleza de la ciudad.",
        tip: "Buena opción para una caminata o trote temprano, antes de que suba el calor.",
        foto: "/images/parque-fray-andres.jpg",
        direccion: "Parque Fray Andrés de Olmos, Tampico, Tamaulipas",
      },
      {
        nombre: "Casa de la Naturaleza", emoji: "🦋",
        descripcion: "Espacio dedicado a la educación ambiental, con exhibiciones sobre la flora y fauna de los ecosistemas de manglar y laguna que rodean a Tampico.",
        porQue: "Ayuda a entender por qué la ciudad tiene tanta vida silvestre tan cerca del centro — cocodrilos, aves y manglares incluidos.",
        tiempo: "30-45 min", costo: "Gratis o entrada simbólica (consultar horario vigente)",
        tiempos: [{ zona: "Desde Centro", tiempo: "10-15 min" }, { zona: "Desde Playa Miramar", tiempo: "20-25 min" }],
        nota: "Forma parte del mismo circuito de naturaleza que recorre el Turibús, junto con el Parque Fray Andrés de Olmos.",
        tip: "Combínenla con una visita a la Laguna del Carpintero o al Paseo La Cortadura, están cerca entre sí.",
        foto: "/images/casa-naturaleza.jpg",
        direccion: "Casa de la Naturaleza, Tampico, Tamaulipas",
      },
    ],
  },
  {
    categoria: "Playa, escolleras y mar",
    color: "naranja",
    icon: Waves,
    lugares: [
      {
        nombre: "Playa Miramar", emoji: "🏖️", favorito: true,
        descripcion: "La playa principal de la zona, con un malecón amplio para caminar, ciclovía y restaurantes de mariscos frente al mar.",
        porQue: "El plan de playa más cómodo y completo, con todo a la mano.",
        tiempo: "Medio día", costo: "Gratis (consumo aparte)",
        tiempos: [{ zona: "Desde Playa Miramar", tiempo: "0-5 min" }, { zona: "Desde Centro", tiempo: "20-25 min" }],
        nota: "El malecón de Playa Miramar conecta directamente con las Escolleras y el Faro, caminando por la orilla.",
        tip: "El atardecer sobre el malecón es de lo mejor que pueden ver en Tampico.",
        foto: "/images/playa-miramar.jpg",
        direccion: "Playa Miramar, Tampico, Tamaulipas",
      },
      {
        nombre: "Escolleras", emoji: "🌊", favorito: true,
        descripcion: "Un malecón de más de un kilómetro construido sobre el mar, que marca la desembocadura del Río Pánuco y separa Tamaulipas de Veracruz. Se camina o se recorre en bici hasta el faro, al final.",
        porQue: "Una de las postales más features de la zona: mar de un lado, río del otro, y barcos entrando y saliendo del puerto.",
        tiempo: "1-1.5 horas", costo: "Gratis",
        tiempos: [{ zona: "Desde Playa Miramar", tiempo: "5-10 min" }, { zona: "Desde Centro", tiempo: "20-25 min" }],
        nota: "Al final del malecón viven varios mapaches, y en días tranquilos es común ver delfines (aquí les dicen 'toninas') cerca de la orilla.",
        tip: "El atardecer y el anochecer son los mejores momentos — hay restaurantes y bares abiertos cerca del muelle para cerrar la noche.",
        foto: "/images/escolleras.jpg",
        direccion: "Las Escolleras, Playa Miramar, Ciudad Madero, Tamaulipas",
      },
      {
        nombre: "Faro", emoji: "🗼",
        descripcion: "El Faro de la Barra, en la punta de las Escolleras, guía a los barcos que entran al puerto desde 1883. Con 209 escalones, es de los faros más altos del país medidos desde tierra.",
        porQue: "El cierre perfecto de la caminata por las Escolleras, con vista abierta al Golfo de México.",
        tiempo: "20-30 min (parte de la caminata por las Escolleras)", costo: "Gratis (exterior)",
        tiempos: [{ zona: "Desde Playa Miramar", tiempo: "10-15 min" }, { zona: "Desde Centro", tiempo: "25-30 min" }],
        nota: "Fue inaugurado por órdenes del general Porfirio Díaz, días antes de establecerse la primera línea telegráfica entre Tampico y la Huasteca veracruzana.",
        tip: "En buen clima, su luz se alcanza a ver desde varios kilómetros mar adentro — ideal para fotos al atardecer.",
        foto: "/images/faro-tampico.jpg",
        direccion: "Faro de la Barra, Escolleras, Ciudad Madero, Tamaulipas",
      },
    ],
  },
  {
    categoria: "Experiencias en el agua y cruce a Veracruz",
    color: "dorado",
    icon: Anchor,
    lugares: [
      {
        nombre: "Paseo en lancha o yate (Ríos Tamesí y Pánuco)", emoji: "🚤",
        descripcion: "Recorridos en lancha o yate que salen desde el centro y navegan el Río Pánuco —pasando bajo el Puente Tampico y frente a la antigua Aduana— o hacia el Río Tamesí y la Laguna del Chairel, con opción de pesca deportiva en el Golfo.",
        porQue: "Ver Tampico desde el agua cambia por completo la perspectiva de la ciudad — es como conocerla dos veces.",
        tiempo: "40 min - 2 horas según el recorrido", costo: "Variable; recorridos cortos desde ~$150-250 MXN por persona",
        tiempos: [{ zona: "Salida desde Mercado Municipal (Centro)", tiempo: "—" }],
        nota: "En el recorrido por el Pánuco es común ver manglares, cocodrilos en su hábitat y buques de gran calado entrando al puerto.",
        tip: "Reserven con anticipación con operadores locales; confirmen que la lancha cuente con chalecos salvavidas antes de subir.",
        foto: "/images/paseo-lancha-panuco.jpg",
        direccion: "Jaibos Tours Tampico, Mercado Municipal, Tampico, Tamaulipas",
      },
      {
        nombre: "Comer en La Ribera, Veracruz", emoji: "🦀", favorito: true,
        descripcion: "Zona restaurantera de mariscos justo al cruzar el Río Pánuco, ya en el estado de Veracruz, con varias marisquerías frente al agua especializadas en cazuelas, jaiba y pescado fresco.",
        porQue: "El plan perfecto para combinar comida y paisaje — cruzar a otro estado solo para comer es una experiencia en sí misma.",
        tiempo: "Medio día (incluyendo el cruce)", costo: "$$-$$$ según el restaurante",
        tiempos: [{ zona: "Desde Centro (cruzando en lancha)", tiempo: "~20-30 min en total" }, { zona: "Desde Playa Miramar (por carretera/puente)", tiempo: "~35-45 min" }],
        nota: "Es zona de Veracruz, no de Tamaulipas — muchos visitantes ni notan que cruzaron de estado.",
        tip: "Se puede llegar por carretera cruzando el Puente Tampico, o de forma más local en las lanchas de los pasos tradicionales del río.",
        foto: "/images/la-ribera-veracruz.jpg",
        direccion: "La Ribera, Pueblo Viejo, Veracruz",
      },
      {
        nombre: "Cruzar el Pánuco en lancha (Paso del Humo)", emoji: "⛴️",
        descripcion: "Cruce tradicional en lancha que conecta Tampico con Pueblo Viejo, Veracruz, operando casi sin interrupciones desde hace casi un siglo. Lanchas de fibra de vidrio cruzan el río en minutos, evitando el puente.",
        porQue: "Es una tradición local genuina — así cruza el río la gente de Tampico desde hace generaciones, no es un paseo turístico armado.",
        tiempo: "5-10 min el cruce (súmenlo al tiempo de la comida del otro lado)", costo: "Tarifa simbólica por persona (~$15-25 MXN, varía por paso)",
        tiempos: [{ zona: "Embarcadero cercano al Centro", tiempo: "5-10 min" }],
        nota: "Es uno de varios pasos de lancha distintos que conectan el sur de Tamaulipas con el norte de Veracruz a lo largo del río.",
        tip: "Combínenlo con la comida en La Ribera: crucen en lancha, coman frente al agua y regresen de la misma forma.",
        foto: "/images/paso-del-humo.jpg",
        direccion: "Paso del Humo, Isleta Pérez, Tampico, Tamaulipas",
      },
    ],
  },
];

/* ---------- ESCAPADAS ---------- */
const ESCAPADAS = [
  {
    categoria: "Escapadas de un fin de semana",
    color: "dorado",
    icon: Mountain,
    lugares: [
      {
        nombre: "Huasteca Potosina", emoji: "💦", favorito: true,
        descripcion: "Región de ríos turquesa, pozas cristalinas y cascadas escondidas entre selva, a caballo entre San Luis Potosí y el sur de Tamaulipas. Incluye paradas como Tamasopo, Minas Viejas, Puente de Dios y el pueblo mágico de Xilitla.",
        porQue: "El cambio de paisaje más grande que pueden tener cerca de Tampico: de costa a selva y cascadas en un mismo viaje.",
        tiempo: "Fin de semana completo (2-3 días recomendado)", costo: "$$-$$$ (hospedaje + entradas a cada balneario, ~$60-150 MXN por persona cada uno)",
        tiempos: [{ zona: "Desde Tampico (a Ciudad Valles)", tiempo: "~3-3.5 horas (~280 km)" }],
        nota: "Finales de diciembre e inicios de enero son de las mejores fechas para ir: la temporada de lluvias ya terminó, así que los ríos recuperan su color turquesa característico, el clima es fresco y agradable —sin el calor húmedo del verano— y hay bastante menos gente que en Semana Santa o vacaciones de verano.",
        tip: "Elijan solo 2-3 puntos si van un fin de semana — la región es grande y conviene no correr entre balnearios.",
        foto: "/images/huasteca-potosina.jpg",
        direccion: "Ciudad Valles, San Luis Potosí",
      },
      {
        nombre: "Biosfera El Cielo", emoji: "☁️", favorito: true,
        descripcion: "Reserva de la Biosfera con más de 144,000 hectáreas de bosque de niebla, selva tropical y bosque de pino-encino, declarada Reserva de la Humanidad por la UNESCO. Es hogar de cientos de especies de aves y mariposas.",
        porQue: "Es la joya natural menos conocida de Tamaulipas — una experiencia completamente distinta a la costa, a un par de horas de Tampico.",
        tiempo: "Día completo, o fin de semana si quieren adentrarse hasta Alta Cima o San José", costo: "Entrada variable por punto; considera guía local y transporte 4x4 para las zonas altas",
        tiempos: [{ zona: "Desde Tampico (a Gómez Farías)", tiempo: "~2-2.5 horas (~200 km)" }],
        nota: "Gómez Farías es el último poblado con carretera pavimentada — de ahí en adelante el camino es de terracería y se recomienda transporte 4x4 o guía local.",
        tip: "Contraten un guía en Gómez Farías: conocen los senderos y los mejores puntos según la temporada.",
        foto: "/images/biosfera-el-cielo.jpg",
        direccion: "Gómez Farías, Tamaulipas",
      },
      {
        nombre: "Ruta de Aldama (Cenotes y El Zacatón)", emoji: "🕳️",
        descripcion: "Ruta de cenotes de aguas turquesa y esmeralda en el municipio de Aldama, con El Zacatón —el cenote inundado más profundo del mundo, con más de 330 metros— junto con Poza Verde, La Pilita, El Caracol y la caverna Los Cuarteles.",
        porQue: "Un tesoro natural único en México: la NASA ha usado El Zacatón para probar robots submarinos, y muy pocos turistas fuera de Tamaulipas lo conocen.",
        tiempo: "Día completo", costo: "~$60 MXN por persona por acceso a los cenotes",
        tiempos: [{ zona: "Desde Tampico (a El Nacimiento, Aldama)", tiempo: "~1.5 horas (~120 km)" }],
        nota: "El Zacatón fue usado por la NASA para probar robots de exploración submarina, y en los años 90 fue escenario de un intento de récord mundial de buceo en cuevas.",
        tip: "Los últimos kilómetros son de terracería — un vehículo alto o 4x4 ayuda mucho; lleven traje de baño y calzado para andar sobre roca.",
        foto: "/images/ruta-aldama-zacaton.jpg",
        direccion: "El Nacimiento, Aldama, Tamaulipas",
      },
    ],
  },
];

/* ---------- QUÉ COMER ---------- */
const QUE_COMER = [
  {
    categoria: "Comida local",
    color: "naranja",
    icon: Sandwich,
    lugares: [
      {
        nombre: "El Itacate", emoji: "🥐", favorito: true,
        especialidad: "Bisquets y desayunos caseros",
        descripcion: "Panadería y restaurante familiar con más de 40 años de tradición en Tampico y Ciudad Madero, famosa sobre todo por sus bisquets recién horneados y su pan dulce.",
        quePedir: "Bisquets con mantequilla o mermelada, y algo de su repostería para llevar.",
        precio: "$$", ambiente: "Familiar y cálido, concurrido en desayunos de fin de semana.",
        foto: "/images/comida-el-itacate.jpg",
        direccion: "El Itacate, Lomas de Rosales No. 110, Tampico, Tamaulipas",
      },
      {
        nombre: "Tacos Ana", emoji: "🌮", favorito: true,
        especialidad: "Tacos sudados",
        descripcion: "Clásico tampiqueño desde 1999: tacos sudados con una masa propia e inconfundible, en variedades como carne, chicharrón, huevo verde o papas.",
        quePedir: "Orden surtida para probar varios guisos, o de chicharrón si son fans de lo crujiente.",
        precio: "$", ambiente: "Puesto/local sencillo, para comer rápido o llevar.",
        foto: "/images/comida-tacos-ana.jpg",
        direccion: "Tacos Ana, Calle Canadá, Tampico, Tamaulipas",
      },
      {
        nombre: "El Lindero", emoji: "🫓",
        especialidad: "Cocina regional huasteca",
        descripcion: "Restaurante familiar especializado en cocina regional de la Huasteca tampiqueña: cecina, enchiladas bañadas en distintas salsas y buenos desayunos.",
        quePedir: "Cecina con enchiladas, o prueben las empipianadas y encacahuatadas para variar de salsa.",
        precio: "$$", ambiente: "Acogedor y familiar, con música en vivo los viernes por la noche.",
        foto: "/images/comida-el-lindero.jpg",
        direccion: "El Lindero, Av. Universidad 26-A, Tampico, Tamaulipas",
      },
      {
        nombre: "Gorditas Ayuntamiento", emoji: "🫔",
        especialidad: "Gorditas de comal",
        descripcion: "Un clásico del Centro Histórico desde 1999: gorditas artesanales de comal, bocoles y tacos de harina con guisos caseros.",
        quePedir: "Gorditas de chicharrón prensado o carnitas, y unos bocoles para acompañar.",
        precio: "$", ambiente: "Casual y de barrio, ideal para desayunar o almorzar rápido.",
        foto: "/images/comida-gorditas-ayuntamiento.jpg",
        direccion: "Gorditas Ayuntamiento, Centro Histórico, Tampico, Tamaulipas",
      },
      {
        nombre: "Tacos Tío Cono", emoji: "🐖",
        especialidad: "Cochinita pibil",
        descripcion: "Taquería tradicional enfocada en cochinita pibil: cerdo marinado en achiote y cocido lentamente hasta deshacerse, servido con salsas caseras y cebolla morada.",
        quePedir: "Tacos de cochinita pibil, la especialidad de la casa.",
        precio: "$", ambiente: "Taquería sencilla, sin pretensiones.",
        foto: "/images/comida-tacos-tio-cono.jpg",
        direccion: "Tacos Tío Cono, Tampico, Tamaulipas",
      },
      {
        nombre: "Barbacoa Ban-Comer", emoji: "🍖",
        especialidad: "Barbacoa",
        descripcion: "Local especializado en barbacoa estilo norteño, una opción clásica para un almuerzo contundente de fin de semana.",
        quePedir: "Tacos o consomé de barbacoa.",
        precio: "$", ambiente: "Informal, típico de puesto de barbacoa de fin de semana.",
        foto: "/images/comida-ban-comer.jpg",
        direccion: "Barbacoa Ban-Comer, Tampico, Tamaulipas",
      },
      {
        nombre: "Gorditas Corona", emoji: "🫓",
        especialidad: "Gorditas",
        descripcion: "Segunda dirección para gorditas en la ciudad, con el mismo espíritu de comal y guisos caseros que Gorditas Ayuntamiento, en otro punto de Tampico.",
        quePedir: "Gorditas surtidas, para comparar guisos con las de Ayuntamiento.",
        precio: "$", ambiente: "Sencillo y de barrio.",
        foto: "/images/comida-gorditas-corona.jpg",
        direccion: "Gorditas Corona, Tampico, Tamaulipas",
      },
      {
        nombre: "El Siberianito", emoji: "🍧",
        especialidad: "Nieves y antojo frío",
        descripcion: "Punto clásico tampiqueño para un antojo frío —nieves, raspados o paletas— ideal para el calor húmedo de la ciudad.",
        quePedir: "Pregunten por el sabor más popular del día.",
        precio: "$", ambiente: "Puesto o local sencillo, de paso.",
        foto: "/images/comida-el-siberianito.jpg",
        direccion: "El Siberianito, Tampico, Tamaulipas",
      },
      {
        nombre: "Tortas de la Barda (René y su hijo Cepillín)", emoji: "🥖", favorito: true,
        especialidad: "Torta de la Barda",
        descripcion: "El puesto más tradicional de tortas de la barda, el sándwich insignia de Tampico: bolillo con frijoles, jamón, queso de puerco, queso amarillo, carne deshebrada, chorizo y chicharrón en salsa verde. Nació en 1928 junto a la barda de la Aduana.",
        quePedir: "La torta de la barda completa, acompañada de un agua de jobito o huapilla.",
        precio: "$", ambiente: "Puesto tradicional junto a la Plaza Hijas de Tampico, abierto las 24 horas.",
        foto: "/images/comida-tortas-barda.jpg",
        direccion: "René y su hijo Cepillín, Plaza Hijas de Tampico, Héroe de Nacozari S/N, Zona Centro, Tampico, Tamaulipas",
      },
      {
        nombre: "Tacos y Tortas de Cecina", emoji: "🥩",
        especialidad: "Cecina",
        descripcion: "Especialistas en cecina —carne de res salada y oreada al sol— servida en tacos o tortas, uno de los sabores más representativos de la Huasteca tamaulipeca.",
        quePedir: "Tacos o torta de cecina con las salsas de la casa.",
        precio: "$", ambiente: "Informal, de taquería de barrio.",
        foto: "/images/comida-cecina.jpg",
        direccion: "Tacos y Tortas de Cecina, Tampico, Tamaulipas",
      },
      {
        nombre: "Los Curricanes", emoji: "🎣",
        especialidad: "Mariscos",
        descripcion: "Local de mariscos frescos con nombre inspirado en el 'curricán', la técnica de pesca de arrastre — buena señal de que el pescado es protagonista.",
        quePedir: "Pregunten por el pescado del día o un buen coctel de camarón.",
        precio: "$$", ambiente: "Casual, tipo marisquería de barrio.",
        foto: "/images/comida-los-curricanes.jpg",
        direccion: "Los Curricanes, Tampico, Tamaulipas",
      },
      {
        nombre: "El Porvenir", emoji: "🍲",
        especialidad: "Jaiba a la Frank",
        descripcion: "Restaurante histórico de mariscos, cuna de la Jaiba a la Frank —inventada aquí en 1955 por el chef Ángel García— y de las jaibas rellenas.",
        quePedir: "La Jaiba a la Frank, sin duda; si quieren comparar, pidan también unas jaibas rellenas.",
        precio: "$$", ambiente: "Sencillo y familiar.",
        foto: "/images/comida-el-porvenir.jpg",
        direccion: "El Porvenir, Tampico, Tamaulipas",
      },
      {
        nombre: "1000 Caguamas", emoji: "🍺",
        especialidad: "Cervezas y botanas",
        descripcion: "Bar-restaurante informal centrado en cerveza bien fría y botanas — como su nombre lo dice, el lugar para una tarde relajada con caguamas.",
        quePedir: "Una caguama bien fría y las botanas de la casa.",
        precio: "$", ambiente: "Bar informal, buen ambiente para grupos.",
        foto: "/images/comida-1000-caguamas.jpg",
        direccion: "1000 Caguamas, Tampico, Tamaulipas",
      },
      {
        nombre: "Mahi Mahi (La Marisquería)", emoji: "🐟",
        especialidad: "Mariscos",
        descripcion: "Marisquería bien valorada por locales, con buen servicio y pescados y mariscos frescos preparados de forma sencilla.",
        quePedir: "Pescado a la plancha o un buen coctel de mariscos.",
        precio: "$$-$$$", ambiente: "Marisquería casual, buena para comida en familia.",
        foto: "/images/comida-mahi-mahi.jpg",
        direccion: "La Marisquería Mahi Mahi, Tampico, Tamaulipas",
      },
      {
        nombre: "El Chachalaco", emoji: "🦐",
        especialidad: "Mariscos",
        descripcion: "Marisquería tampiqueña desde 1998, con más de dos décadas sirviendo pescados y mariscos frescos a precios accesibles.",
        quePedir: "Camarones a la plancha o un ceviche fresco.",
        precio: "$", ambiente: "Casual y sin pretensiones, ideal para una comida de mariscos entre semana.",
        foto: "/images/comida-el-chachalaco.jpg",
        direccion: "El Chachalaco, Av. Tamaulipas, Tampico, Tamaulipas",
      },
      {
        nombre: "El Muelle", emoji: "🦀", favorito: true,
        especialidad: "Mariscos",
        descripcion: "Marisquería popular y siempre llena los fines de semana, con una amplia variedad de mariscos locales y platos más elaborados como langosta.",
        quePedir: "Algo de su variedad de mariscos locales, o la langosta si buscan darse un gusto.",
        precio: "$$-$$$", ambiente: "Animado, sobre todo en fin de semana — conviene llegar temprano o reservar.",
        foto: "/images/comida-el-muelle.jpg",
        direccion: "El Muelle, Tampico, Tamaulipas",
      },
    ],
  },
  {
    categoria: "Restaurantes",
    color: "azul",
    icon: ChefHat,
    lugares: [
      {
        nombre: "Kurai", emoji: "🍣",
        especialidad: "Buffet japonés y asiático",
        descripcion: "Restaurante de comida asiática con formato buffet, sushi y platillos chinos y japoneses en un ambiente contemporáneo. Tiene varias sucursales en la ciudad.",
        quePedir: "El buffet completo para probar variedad, o algún roll especial de la carta.",
        precio: "$$", ambiente: "Casual y familiar, se llena los fines de semana.",
        foto: "/images/rest-kurai.jpg",
        direccion: "Kurai, Tampico, Tamaulipas",
      },
      {
        nombre: "Sancho Panza", emoji: "🌮",
        especialidad: "Tacos tampiqueños",
        descripcion: "Taquería consentida de Tampico, con buen ambiente, cerveza fría y música en vivo por las noches.",
        quePedir: "Tacos surtidos y una michelada para acompañar.",
        precio: "$$", ambiente: "Animado e informal, bueno para ir en grupo por la noche.",
        foto: "/images/rest-sancho-panza.jpg",
        direccion: "Sancho Panza, Tampico, Tamaulipas",
      },
      {
        nombre: "Basílico", emoji: "🍝",
        especialidad: "Fusión italiana, mexicana y steakhouse",
        descripcion: "Restaurante que fusiona cocina italiana, mexicana y de asador en un mismo menú, con una propuesta más elaborada que la comida de calle.",
        quePedir: "Algún corte de la sección steakhouse o una pasta de la carta italiana.",
        precio: "$$$", ambiente: "Elegante y contemporáneo, buena opción para una cena especial.",
        foto: "/images/rest-basilico.jpg",
        direccion: "Basílico, Tampico, Tamaulipas",
      },
      {
        nombre: "Puerta 27", emoji: "🥩", favorito: true,
        especialidad: "Steakhouse mexicano",
        descripcion: "Restaurante de cortes y cocina mexicana elevada, justo al lado de Basílico — se puede pedir de ambos menús si están en el mismo grupo.",
        quePedir: "Algún corte de la casa, bien recomendado por los comensales habituales.",
        precio: "$$-$$$", ambiente: "Íntimo y algo reducido en espacio, ideal para cenas en pareja o grupos pequeños.",
        foto: "/images/rest-puerta-27.jpg",
        direccion: "Puerta 27, Tampico, Tamaulipas",
      },
      {
        nombre: "7 Leguas", emoji: "🍔",
        especialidad: "Hamburguesas",
        descripcion: "Un clásico tampiqueño de hamburguesas caseras: pan horneado en casa, carne de buena calidad y una mayonesa especial de la casa. También tienen hot dogs y tacos.",
        quePedir: "La hamburguesa con queso, y el pay de limón de postre.",
        precio: "$", ambiente: "Casual, familiar y rápido — ideal para una comida sin complicaciones.",
        foto: "/images/rest-7-leguas.jpg",
        direccion: "Hamburguesas 7 Leguas, Tampico, Tamaulipas",
      },
      {
        nombre: "Marushas", emoji: "🍔",
        especialidad: "Hamburguesas",
        descripcion: "Otro clásico tampiqueño de comida rápida tipo hamburguesas, tradicional de la ciudad desde hace años.",
        quePedir: "Hamburguesa clásica con papas.",
        precio: "$", ambiente: "Informal y rápido, bueno para llevar.",
        foto: "/images/rest-marushas.jpg",
        direccion: "Marusha's, Tampico, Tamaulipas",
      },
      {
        nombre: "El Asador Terraza", emoji: "🥂", favorito: true,
        especialidad: "Cortes y mixología",
        descripcion: "Steakhouse con concepto moderno: cortes de primera, coctelería de autor y una extensa carta de vinos, en un espacio con terraza y buen ambiente nocturno.",
        quePedir: "Algún corte premium de la casa, acompañado de un coctel de mixología.",
        precio: "$$$", ambiente: "Elegante, con terraza y buen ambiente para cenas especiales.",
        foto: "/images/rest-asador-terraza.jpg",
        direccion: "El Asador Terraza, Av. Hidalgo 2005, Plaza Altavista, Tampico, Tamaulipas",
      },
    ],
  },
];

/* ---------- COSAS QUE TIENES QUE PROBAR ---------- */
const COSAS_QUE_PROBAR = [
  {
    nombre: "Bocoles", emoji: "🫓", foto: "/images/probar-bocoles.jpg",
    queEs: "Antojito de masa de maíz gruesa, en forma de bolita aplanada, cocido en comal y luego relleno o cubierto con frijol refrito, queso o chicharrón.",
    origen: "Herencia de la cocina huasteca, presente tanto en el sur de Tamaulipas como en zonas de San Luis Potosí y Veracruz.",
    sabor: "Masa tostada y ligeramente crujiente por fuera, suave por dentro, con el relleno salado de frijol o chicharrón como protagonista.",
    porQueTipico: "Es de los antojitos más antiguos y arraigados de la región — un desayuno o merienda de toda la vida en Tampico.",
    dondeProbar: "Gorditas Ayuntamiento",
    direccion: "Gorditas Ayuntamiento, Centro Histórico, Tampico, Tamaulipas",
  },
  {
    nombre: "Torta de la Barda", emoji: "🥖", foto: "/images/probar-torta-barda.jpg", favorito: true,
    queEs: "Torta gigante en bolillo con capas de frijoles refritos, jamón, queso de puerco, queso amarillo, queso blanco, carne deshebrada, chorizo y chicharrón en salsa verde.",
    origen: "Nació en 1928 junto a la barda de la antigua Aduana de Tampico, de donde toma su nombre — ahí surgieron los primeros puestos, frente a lo que hoy es la Plaza Hijas de Tampico.",
    sabor: "Salada, jugosa y contundente — combina texturas suaves y crujientes en cada mordida.",
    porQueTipico: "Es el sándwich insignia de la ciudad: casi cualquier tampiqueño la ha comido, a cualquier hora del día o de la noche.",
    dondeProbar: "René y su hijo Cepillín",
    direccion: "René y su hijo Cepillín, Plaza Hijas de Tampico, Tampico, Tamaulipas",
  },
  {
    nombre: "Jaibas Rellenas", emoji: "🦀", foto: "/images/probar-jaiba-rellena.jpg", favorito: true,
    queEs: "Carne de jaiba sazonada, mezclada con pan molido y especias, gratinada y servida de vuelta dentro de su propio caparazón.",
    origen: "Platillo costero típico del Golfo de México, muy presente en la cocina de Tampico gracias a la abundancia de jaiba en el Río Pánuco y sus lagunas.",
    sabor: "Sabor a mar suave, con un toque gratinado y especiado que realza la dulzura natural de la jaiba.",
    porQueTipico: "Es una de las entradas más pedidas en cualquier marisquería tampiqueña — casi obligatoria antes del plato fuerte.",
    dondeProbar: "El Muelle",
    direccion: "El Muelle, Tampico, Tamaulipas",
  },
  {
    nombre: "Jaiba a la Frank", emoji: "🧈", foto: "/images/probar-jaiba-frank.jpg", favorito: true,
    queEs: "Pulpa de jaiba salteada en mantequilla con crema ácida, queso crema o manchego, ajo, sal y pimienta, servida sobre tortillas de queso.",
    origen: "Inventada en 1955 por el chef Ángel García en el restaurante El Porvenir de Tampico, que sigue siendo el lugar donde nació la receta.",
    sabor: "Cremoso y mantecoso, con el sabor dulce de la jaiba como protagonista sobre una base de queso derretido.",
    porQueTipico: "Es uno de los platillos más representativos de la cocina tampiqueña a nivel nacional — nació aquí y sigue siendo motivo de orgullo local.",
    dondeProbar: "El Porvenir",
    direccion: "El Porvenir, Av. Hidalgo, Tampico, Tamaulipas",
  },
  {
    nombre: "Gorditas", emoji: "🫔", foto: "/images/probar-gorditas.jpg",
    queEs: "Tortitas de masa de maíz gruesa, cocidas en comal y rellenas o cubiertas con guisos como chicharrón prensado, carnitas o frijol.",
    origen: "Antojito tradicional de todo el centro y noreste de México, con variantes propias en la Huasteca tamaulipeca.",
    sabor: "Masa tostada por fuera y suave por dentro; el guiso marca el tono, salado y untuoso con chicharrón, más terroso con frijol.",
    porQueTipico: "Son parte del desayuno o la merienda de cualquier tampiqueño — se encuentran en puestos de barrio por toda la ciudad.",
    dondeProbar: "Gorditas Ayuntamiento o Gorditas Corona",
    direccion: "Gorditas Ayuntamiento, Centro Histórico, Tampico, Tamaulipas",
  },
  {
    nombre: "Enchiladas con Cecina de El Lindero", emoji: "🌶️", foto: "/images/probar-enchiladas-cecina.jpg",
    queEs: "Enchiladas bañadas en salsa —verde, empipianada, encacahuatada o encremada, según se pida— acompañadas de cecina asada.",
    origen: "Receta de casa de El Lindero, restaurante familiar especializado en cocina regional de la Huasteca tampiqueña.",
    sabor: "La salsa aporta el toque especiado o cremoso según la variedad elegida, mientras la cecina suma un sabor salado y ahumado que equilibra el plato.",
    porQueTipico: "Combina dos íconos de la cocina regional —enchiladas y cecina— en un solo plato, algo que pocos lugares hacen tan bien como El Lindero.",
    dondeProbar: "El Lindero",
    direccion: "El Lindero, Av. Universidad 26-A, Tampico, Tamaulipas",
  },
  {
    nombre: "Tacos de Cecina", emoji: "🌮", foto: "/images/probar-tacos-cecina.jpg",
    queEs: "Tacos de cecina de res —carne salada y oreada al sol— asada y servida en tortilla con salsas y limón.",
    origen: "La cecina es una técnica de conservación de carne muy arraigada en la Huasteca, región que comparte Tampico con el sur de Tamaulipas, el norte de Veracruz y San Luis Potosí.",
    sabor: "Salado, ligeramente ahumado y con una textura firme que se suaviza al asarse en el comal.",
    porQueTipico: "Es uno de los tacos más pedidos en la ciudad — sencillo, pero con un sabor que solo da la técnica tradicional de la cecina.",
    dondeProbar: "Tacos y Tortas de Cecina",
    direccion: "Tacos y Tortas de Cecina, Tampico, Tamaulipas",
  },
];

/* ---------- VIDA NOCTURNA ---------- */
const VIDA_NOCTURNA = [
  {
    categoria: "Bares y rest-bares",
    color: "coral",
    icon: Moon,
    lugares: [
      {
        nombre: "Otro Trago", emoji: "🍹", favorito: true,
        especialidad: "Música en vivo, karaoke y DJ",
        descripcion: "Rest-bar en la Zona Dorada con terraza y salón climatizado, ambiente relajado que se anima conforme avanza la noche.",
        quePedir: "Los boneless con salsas de la casa, un 'Baby Mango' —su coctel más pedido— y reserven mesa si van en grupo grande.",
        precio: "$$ (~$300-400 MXN por persona)", ambiente: "Rest-bar",
        foto: "/images/noche-otro-trago.jpg",
        direccion: "Otro Trago, C. Márquez de Guadalupe 101, Zona Dorada, Tampico, Tamaulipas",
      },
      {
        nombre: "Chetos (Cd. Madero)", emoji: "🍺",
        especialidad: "Ambiente de bar de barrio, música variada",
        descripcion: "Bar informal de Ciudad Madero, uno de los puntos clásicos para empezar la noche con ambiente relajado y sin tanta formalidad.",
        quePedir: "Una cerveza bien fría o un cóctel sencillo — buena opción como previa antes de ir a un antro.",
        precio: "$", ambiente: "Bar",
        foto: "/images/noche-chetos.jpg",
        direccion: "Cheto's, Ciudad Madero, Tamaulipas",
      },
      {
        nombre: "Las Glorias del Santo", emoji: "🦐",
        especialidad: "Ambiente tranquilo, música de fondo",
        descripcion: "Bar-restaurante de mariscos en Ciudad Madero, con ambiente relajado, ideal para una noche tranquila platicando entre amigos.",
        quePedir: "El filete americano o el pescado, acompañado de una piña colada o una michelada.",
        precio: "$$ (~$300-400 MXN por persona)", ambiente: "Bar-restaurante",
        foto: "/images/noche-glorias-santo.jpg",
        direccion: "Las Glorias del Santo, Ciudad Madero, Tamaulipas",
      },
      {
        nombre: "Ricos Restaurante Bar", emoji: "⚓", favorito: true,
        especialidad: "Música en vivo (salsa, cumbias) y DJ",
        descripcion: "Bar frente al mar en las Escolleras, justo donde el río se une al Golfo — buen ambiente al aire libre con vista al puerto y a los barcos entrando y saliendo.",
        quePedir: "Lleguen temprano (~8 pm); a las 10 pm ya suele estar lleno. Pidan una jarra de limonada o una margarita con mezcal.",
        precio: "$$", ambiente: "Bar-restaurante frente al mar",
        foto: "/images/noche-ricos.jpg",
        direccion: "Ricos Restaurante Bar, Escollera Norte s/n, La Barra, Ciudad Madero, Tamaulipas",
      },
      {
        nombre: "La Dorada", emoji: "✨",
        especialidad: "Consultar programación del lugar",
        descripcion: "Otra opción de la vida nocturna tampiqueña para una noche de copas y buen ambiente.",
        quePedir: "Confirmen horario y tipo de música antes de ir, ya que puede variar según la noche.",
        precio: "$$", ambiente: "Bar",
        foto: "/images/noche-la-dorada.jpg",
        direccion: "La Dorada, Tampico, Tamaulipas",
      },
    ],
  },
  {
    categoria: "Antros",
    color: "azul",
    icon: Sunset,
    lugares: [
      {
        nombre: "Byblos", emoji: "🪩", favorito: true,
        especialidad: "Éxitos del momento, DJ y ocasionalmente electrónica",
        descripcion: "El antro más histórico e icónico de Tampico, abierto desde 1988 y considerado durante años entre los mejores clubes del país. Tres niveles, tres barras, pista de baile, pantallas gigantes y luces láser.",
        quePedir: "Reserven mesa con anticipación si van en grupo grande; ha recibido conciertos de artistas como Soda Stereo, Fobia y Alejandra Guzmán.",
        precio: "$$-$$$", ambiente: "Antro / discoteca",
        foto: "/images/noche-byblos.jpg",
        direccion: "Byblos, Rotaria 1 Petrolera, Tampico, Tamaulipas",
      },
      {
        nombre: "Nest", emoji: "🐦",
        especialidad: "Pop, reguetón y DJ",
        descripcion: "Uno de los antros más populares del momento entre el público joven, con mesas VIP, buena producción de luces y ambiente de fiesta hasta la madrugada.",
        quePedir: "Reserven mesa con anticipación, sobre todo en fin de semana — se llena rápido y el servicio de mesa tiene costo aparte.",
        precio: "$$$ (~$900-1,000 MXN por persona con mesa)", ambiente: "Antro",
        foto: "/images/noche-nest.jpg",
        direccion: "Nest, Tampico, Tamaulipas",
      },
    ],
  },
];

/* ---------- ITINERARIOS ---------- */
const ITINERARIOS = [
  {
    dia: "Miércoles 30",
    titulo: "Llegada y descanso",
    resumen: "Un día tranquilo para instalarse y bajarle al viaje antes de que empiece lo fuerte.",
    color: "azul",
    bloques: [
      { hora: "Tarde", actividad: "Check-in", nota: "En el hotel que hayan elegido — ver sección Hospedaje." },
      { hora: "Tarde", actividad: "Descanso", nota: "Buen momento para relajarse después del viaje." },
      { hora: "Noche", actividad: "Cena", nota: "Cualquier opción de la sección Qué comer." },
      { hora: "Noche", actividad: "Bar", nota: "Una copa tranquila para cerrar el primer día — ver sección Vida nocturna." },
    ],
  },
  {
    dia: "Jueves 31",
    titulo: "Turismo y la boda",
    resumen: "El gran día: un poco de ciudad en la mañana, la recepción en la tarde y Año Nuevo por la noche.",
    color: "coral",
    bloques: [
      { hora: "Mañana", actividad: "Desayuno: gorditas, tacos y bocoles", nota: "Gorditas Ayuntamiento o Tacos Ana — ver sección Hay que probar." },
      { hora: "Mañana", actividad: "Turibús", nota: "Recorrido de ~2 horas por los puntos más emblemáticos de la ciudad." },
      { hora: "Mediodía", actividad: "Comida en El Lindero", nota: "Prueben la cecina con enchiladas, su platillo insignia." },
      { hora: "5:30 PM", actividad: "Recepción — Aurora Rooftop", nota: "Dress code: Cocktail. Ver sección Eventos para todos los detalles." },
      { hora: "Noche", actividad: "Celebración de Año Nuevo", nota: "¡Feliz Año Nuevo! El cierre perfecto para un día así de especial." },
    ],
  },
  {
    dia: "Viernes 1",
    titulo: "Playa y descanso",
    resumen: "Un día para recuperarse del festejo y disfrutar el mar — con un brunch familiar de por medio.",
    color: "naranja",
    bloques: [
      { hora: "Mañana", actividad: "Mañana libre", nota: "Para descansar del festejo de la noche anterior." },
      { hora: "Mediodía", actividad: "Brunch en casa de los papás de Joaquín", nota: "Con barbacoa de Ban-Comer." },
      { hora: "Tarde", actividad: "Playa Miramar", nota: null },
      { hora: "Tarde", actividad: "Escolleras", nota: "Caminata hasta el Faro, con vista al mar y al río." },
      { hora: "Tarde", actividad: "Faro", nota: "209 escalones y vista abierta al Golfo de México." },
      { hora: "Tarde", actividad: "Aliens", nota: "Un punto curioso y muy fotografiado sobre las Escolleras — pregunten a los locales, lo reconocen de inmediato." },
      { hora: "Tarde", actividad: "Mapaches", nota: "Al final de las Escolleras viven varios mapaches — un clásico para los niños (y no tan niños)." },
      { hora: "Noche", actividad: "Bar", nota: "Ver sección Vida nocturna para opciones." },
      { hora: "Noche", actividad: "Cena de tacos y tortas locales", nota: "Tortas de la Barda es parada obligada." },
    ],
  },
  {
    dia: "Sábado 2",
    titulo: "Centro y despedida",
    resumen: "Un último recorrido por el Centro Histórico y la Laguna del Carpintero antes de la tarde libre.",
    color: "verde",
    bloques: [
      { hora: "Mañana", actividad: "Buffet en Fiesta Inn", nota: null },
      { hora: "Mañana", actividad: "Centro Histórico", nota: "Plaza de Armas, la Catedral y el resto del casco antiguo." },
      { hora: "Mediodía", actividad: "Restaurante de mariscos", nota: "Ver sección Qué comer para opciones." },
      { hora: "Tarde", actividad: "Laguna del Carpintero", nota: null },
      { hora: "Tarde", actividad: "Cocodrilario", nota: "Dentro de la misma Laguna del Carpintero." },
      { hora: "Tarde", actividad: "Mirador", nota: null },
      { hora: "Tarde", actividad: "Tarde libre", nota: "Para maletas, descanso o una última vuelta a su lugar favorito antes de partir." },
    ],
  },
];

/* ---------- CONSIDERACIONES ---------- */
const CONSIDERACIONES = [
  { icon: Sun, color: "naranja", titulo: "Clima", texto: "En invierno el clima en Tampico puede cambiar de un día para otro — de calor húmedo a un frente frío en cuestión de horas. Unos días antes de la boda les compartiremos el pronóstico más actualizado, para que sepan exactamente qué empacar." },
  { icon: Car, color: "verde", titulo: "Movilidad", texto: "Tampico es una ciudad sencilla para manejar: calles amplias, tráfico moderado y trayectos cortos entre zonas. Si llegan en avión, les recomendamos rentar un automóvil — les dará libertad para moverse entre el Centro, la playa y los eventos sin depender de horarios de terceros." },
  { icon: ShieldCheck, color: "azul", titulo: "Seguridad", texto: "Hoy en día Tampico es una ciudad tranquila, muy distinta a la percepción que pudo existir hace algunos años. Como en cualquier ciudad, basta con las precauciones normales: cuidar sus pertenencias en zonas concurridas y usar transporte confiable de noche." },
];

const DESPEDIDA = "Tampico se disfruta con calma. Entre su gastronomía, su gente y el ritmo pausado del mar y el río, cada visita adquiere un aire propio — sin prisas, sin apuros. Ojalá esta ciudad les regale tantos buenos momentos como nos ha regalado a nosotros, y que se vayan con ganas de volver. Gracias por acompañarnos.";

const TABS = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "eventos", label: "Eventos", icon: Heart },
  { id: "hospedaje", label: "Hospedaje", icon: Hotel },
  { id: "quehacer", label: "Qué hacer", icon: Compass },
  { id: "escapadas", label: "Escapadas", icon: Palmtree },
  { id: "quecomer", label: "Qué comer", icon: UtensilsCrossed },
  { id: "queprobar", label: "Hay que probar", icon: Sparkles },
  { id: "vidanocturna", label: "Vida nocturna", icon: Moon },
  { id: "itinerarios", label: "Itinerarios", icon: Route },
  { id: "consideraciones", label: "Consideraciones", icon: ShieldCheck },
];
/* ============================================================
   PRIMITIVE COMPONENTS
   ============================================================ */

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="section-header">
      {eyebrow && <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <svg className="tide-rule" viewBox="0 0 70 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,5 C6,0 12,10 18,5 C24,0 30,10 36,5 C42,0 48,10 54,5 C60,0 66,10 70,5" />
      </svg>
    </div>
  );
}

function CategoryBlock({ categoria, color, icon: Icon, children }) {
  return (
    <div className="category-block">
      <div className={`category-title cat-${color}`}>
        <span className="category-icon"><Icon size={17} strokeWidth={2.25} /></span>
        <h3>{categoria}</h3>
      </div>
      <div className="card-grid">{children}</div>
    </div>
  );
}

function CardPhoto({ emoji, color, foto }) {
  const [failed, setFailed] = useState(false);
  if (foto && !failed) {
    return (
      <div className="tide-photo">
        <img src={foto} alt="" loading="lazy" onError={() => setFailed(true)} />
        <span className={`tide-tag cat-${color}`} aria-hidden="true">{emoji || "✦"}</span>
      </div>
    );
  }
  return (
    <div className={`tide-photo tide-photo-empty cat-${color}`}>
      <span className="tide-photo-emoji" role="img" aria-hidden="true">{emoji || "✦"}</span>
    </div>
  );
}

function PlaceCard({ p, color }) {
  return (
    <div className={`tide-card cat-${color}`}>
      {p.favorito && <span className="tide-ribbon"><Star size={11} strokeWidth={2.5} /> Favorito</span>}
      <CardPhoto emoji={p.emoji} color={color} foto={p.foto} />
      <div className="tide-body">
        <h3 className="tide-title">{p.nombre}</h3>
        <p className="tide-desc">{p.descripcion}</p>
        <p className="tide-highlight"><Lightbulb size={14} strokeWidth={2.25} /> {p.porQue}</p>
        <div className="tide-meta">
          <span><Clock size={13} /> {p.tiempo}</span>
          <span><DollarSign size={13} /> {p.costo}</span>
        </div>
        {p.tiempos && (
          <div className="tide-tiempos">
            {p.tiempos.map((t) => <span key={t.zona}>{t.zona}: <b>{t.tiempo}</b></span>)}
          </div>
        )}
        <p className="tide-tip">{p.tip}</p>
        {p.nota && <p className="tide-nota">{p.nota}</p>}
        <a className="tide-link" href={mapsLink(p.nombre, p.direccion)} target="_blank" rel="noopener noreferrer">
          Ver en Google Maps <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}

function RestaurantCard({ r, color }) {
  return (
    <div className={`tide-card tide-card-compact cat-${color}`}>
      {r.favorito && <span className="tide-ribbon"><Star size={11} strokeWidth={2.5} /> Favorito</span>}
      <CardPhoto emoji={r.emoji} color={color} foto={r.foto} />
      <div className="tide-body">
        {r.especialidad && <span className="tide-eyebrow-tag">{r.especialidad}</span>}
        <h3 className="tide-title">{r.nombre}</h3>
        <p className="tide-desc">{r.descripcion || r.tipo}</p>
        <p className="tide-highlight"><Lightbulb size={14} strokeWidth={2.25} /> {r.quePedir || r.porQue}</p>
        {r.nota && <p className="tide-nota">{r.nota}</p>}
        <div className="tide-meta">
          <span className="precio">{r.precio}</span>
          <span>{r.ambiente || r.idealPara}</span>
        </div>
        <a className="tide-link" href={mapsLink(r.nombre, r.direccion)} target="_blank" rel="noopener noreferrer">
          Ver en Google Maps <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}

function ProbarCard({ d, color = "dorado" }) {
  return (
    <div className={`tide-card tide-card-compact cat-${color}`}>
      {d.favorito && <span className="tide-ribbon"><Star size={11} strokeWidth={2.5} /> Favorito</span>}
      <CardPhoto emoji={d.emoji} color={color} foto={d.foto} />
      <div className="tide-body">
        <h3 className="tide-title">{d.nombre}</h3>
        <p className="tide-desc">{d.queEs}</p>
        {d.origen && <p className="tide-dato"><b>Origen</b>{d.origen}</p>}
        {d.sabor && <p className="tide-dato"><b>Sabor</b>{d.sabor}</p>}
        <p className="tide-highlight"><Lightbulb size={14} strokeWidth={2.25} /> {d.porQueTipico}</p>
        <a className="tide-link" href={mapsLink(d.dondeProbar, d.direccion)} target="_blank" rel="noopener noreferrer">
          Dónde probarlo <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}

/* ============================================================
   SECTIONS
   ============================================================ */

function InicioSection({ go }) {
  return (
    <div className="inicio">
      <div className="inicio-grid">
        {TABS.filter((t) => t.id !== "inicio").map((t) => (
          <button key={t.id} className="inicio-card" onClick={() => go(t.id)}>
            <t.icon size={26} strokeWidth={2} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function EventosSection() {
  return (
    <div>
      <SectionHeader eyebrow="Con motivo de nuestra boda" title="Eventos de la boda" subtitle="Fechas y sedes de nuestra celebración — los iremos actualizando conforme se confirmen los detalles." />
      <div className="card-grid">
        {EVENTOS_BODA.map((e) => (
          <div key={e.nombre} className={`tide-card cat-${e.color}`}>
            {e.favorito && <span className="tide-ribbon"><Star size={11} strokeWidth={2.5} /> Favorito</span>}
            <CardPhoto emoji={e.emoji} color={e.color} foto={e.foto} />
            <div className="tide-body">
              <span className="tide-eyebrow-tag">{e.categoria}</span>
              <h3 className="tide-title">{e.nombre}</h3>
              <p className="tide-desc">{e.detalle}</p>
              <div className="tide-meta">
                <span><Clock size={13} /> {e.fecha}</span>
                {e.dressCode && <span className="evento-dresscode">{e.dressCode}</span>}
              </div>
              <p className="tide-tip"><MapPin size={13} style={{ display: "inline", marginRight: 4 }} />{e.zona}</p>
              {e.tiemposHoteles && (
                <div className="tide-tiempos">
                  {e.tiemposHoteles.map((th) => (
                    <span key={th.hotel}>{th.hotel}: <b>{th.tiempo}</b></span>
                  ))}
                </div>
              )}
              {e.nota && <p className="tide-nota">{e.nota}</p>}
              {e.direccion && (
                <a className="tide-link" href={mapsLink(e.nombre, e.direccion)} target="_blank" rel="noopener noreferrer">
                  Ver en Google Maps <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HospedajeSection() {
  return (
    <div>
      <SectionHeader eyebrow="Dónde quedarse" title="Opciones de hospedaje" subtitle="Tres opciones que nos gustan, cada una con un perfil distinto." />
      <div className="aviso-card">
        <Info size={16} strokeWidth={2.25} />
        <p>{HOSPEDAJE_AVISO}</p>
      </div>
      <div className="zonas-grid">
        {OPCIONES_HOSPEDAJE.map((h) => (
          <div key={h.nombre} className={`zona-card cat-${h.color}`}>
            {h.foto && <img className="zona-hotel-foto" src={h.foto} alt="" loading="lazy" />}
            <span className="zona-tipo">{h.tipo}</span>
            <h3>{h.nombre}</h3>
            <p className="zona-resumen">{h.resumen}</p>
            <div className="zona-cols">
              <div><span className="zona-label pros">A favor</span><ul>{h.pros.map((p) => <li key={p}>{p}</li>)}</ul></div>
              <div><span className="zona-label contras">Considerar</span><ul>{h.contras.map((p) => <li key={p}>{p}</li>)}</ul></div>
            </div>
            <div className="zona-meta">
              <span className="zona-precio">{h.precio}</span>
              <span><Clock size={13} /> {h.tiempoAurora} a Aurora Rooftop</span>
            </div>
            <a className="tide-link" href={mapsLink(h.nombre, h.direccion)} target="_blank" rel="noopener noreferrer">
              Ver en Google Maps <ArrowUpRight size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

function LugaresPorCategoria({ data }) {
  return (
    <>
      {data.map((cat) => (
        <CategoryBlock key={cat.categoria} categoria={cat.categoria} color={cat.color} icon={cat.icon}>
          {cat.lugares.map((p) => <PlaceCard key={p.nombre} p={p} color={cat.color} />)}
        </CategoryBlock>
      ))}
      <p className="favoritos-nota">★ <b>Marcados con estrella:</b> nuestros lugares favoritos, los que más recomendamos.</p>
    </>
  );
}

function QueHacerSection() {
  return (
    <div>
      <SectionHeader eyebrow="Actividades y experiencias" title="Qué hacer en Tampico" subtitle="De lagunas y manglares al Centro Histórico y la playa." />
      <LugaresPorCategoria data={QUE_HACER} />
    </div>
  );
}

function EscapadasSection() {
  return (
    <div>
      <SectionHeader eyebrow="Si tienen días extra" title="Escapadas" subtitle="Desde playas cercanas hasta una escapada de fin de semana a la Huasteca Potosina." />
      <LugaresPorCategoria data={ESCAPADAS} />
    </div>
  );
}

function QueComerSection() {
  return (
    <div>
      <SectionHeader eyebrow="Para comer y beber" title="Qué comer" subtitle="De marisquerías frente al mar a la cocina tradicional tampiqueña." />
      {QUE_COMER.map((cat) => (
        <CategoryBlock key={cat.categoria} categoria={cat.categoria} color={cat.color} icon={cat.icon}>
          {cat.lugares.map((r) => <RestaurantCard key={r.nombre} r={r} color={cat.color} />)}
        </CategoryBlock>
      ))}
      <p className="favoritos-nota">★ <b>Marcados con estrella:</b> nuestros lugares favoritos, los que más recomendamos.</p>
    </div>
  );
}

function QueProbarSection() {
  return (
    <div>
      <SectionHeader eyebrow="Sabores de Tampico" title="Cosas que tienes que probar" subtitle="Platillos que representan la cocina costera de Tamaulipas — no te vayas sin probarlos." />
      <div className="card-grid">
        {COSAS_QUE_PROBAR.map((d) => <ProbarCard key={d.nombre} d={d} color="dorado" />)}
      </div>
    </div>
  );
}

function VidaNocturnaSection() {
  return (
    <div>
      <SectionHeader eyebrow="Para cerrar el día" title="Vida nocturna" subtitle="Del malecón y la Zona Dorada a las cantinas del Centro Histórico." />
      {VIDA_NOCTURNA.map((cat) => (
        <CategoryBlock key={cat.categoria} categoria={cat.categoria} color={cat.color} icon={cat.icon}>
          {cat.lugares.map((r) => <RestaurantCard key={r.nombre} r={r} color={cat.color} />)}
        </CategoryBlock>
      ))}
      <p className="favoritos-nota">★ <b>Marcados con estrella:</b> nuestros lugares favoritos, los que más recomendamos.</p>
    </div>
  );
}

function ItinerariosSection() {
  return (
    <div>
      <SectionHeader eyebrow="Para organizar el viaje" title="Itinerarios sugeridos" subtitle="Una propuesta de días para aprovechar Tampico alrededor de la boda." />
      <div className="aviso-card">
        <Info size={16} strokeWidth={2.25} />
        <p>Estos itinerarios son únicamente una sugerencia basada en nuestros lugares favoritos. Si prefieren modificar actividades, descansar más o descubrir otros sitios, siéntanse completamente libres de hacerlo.</p>
      </div>
      <div className="itinerarios-grid">
        {ITINERARIOS.map((d) => (
          <div key={d.dia} className={`itinerario-card cat-${d.color}`}>
            <div className="itinerario-head">
              <span className="itinerario-dia">{d.dia}</span>
              <h3>{d.titulo}</h3>
              <p>{d.resumen}</p>
            </div>
            <div className="itinerario-timeline">
              {d.bloques.map((b, i) => (
                <div key={i} className="itinerario-item">
                  <span className="itinerario-hora">{b.hora}</span>
                  <div className="itinerario-item-body">
                    <p className="itinerario-actividad">{b.actividad}</p>
                    {b.nota && <p className="itinerario-nota">{b.nota}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConsideracionesSection() {
  return (
    <div>
      <SectionHeader eyebrow="Antes de llegar" title="Consideraciones" subtitle="Lo esencial para moverse por Tampico sin sorpresas." />
      <div className="info-grid">
        {CONSIDERACIONES.map((it) => (
          <div key={it.titulo} className={`info-card cat-${it.color}`}>
            <div className="info-icon"><it.icon size={22} strokeWidth={2} /></div>
            <h3>{it.titulo}</h3>
            <p>{it.texto}</p>
          </div>
        ))}
      </div>
      <div className="despedida-card">
        <Heart size={26} strokeWidth={2} className="despedida-icon" />
        <h3>Antes de irse...</h3>
        <p>{DESPEDIDA}</p>
      </div>
    </div>
  );
}

/* ============================================================
   APP
   ============================================================ */

export default function App() {
  const [tab, setTab] = useState("inicio");

  return (
    <div className="app-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

        :root {
          --deep: #0B3D4C; --teal: #147D80; --gold: #D9A441; --coral: #F0664B;
          --sand: #FBF2E1; --foam: #FFFFFF; --line: #E7DCC2;
          --ink: #0B3D4C; --ink-soft: #4C6E74;
          --azul: #1C7EA6; --verde: #2F8F6F; --naranja: #E8863C; --dorado: #D9A441;
        }
        * { box-sizing: border-box; }
        .app-root { font-family: 'Inter', sans-serif; background: var(--sand); color: var(--ink); min-height: 100vh; padding-bottom: 88px; -webkit-font-smoothing: antialiased; }
        .app-root :focus-visible { outline: 3px solid var(--teal); outline-offset: 2px; }
        h1, h2, h3, h4 { font-family: 'Instrument Serif', serif; font-weight: 400; margin: 0; }
        .content-wrap { max-width: 1080px; margin: 0 auto; padding: 30px 20px 20px; }

        @media (prefers-reduced-motion: reduce) {
          .hero-band, .wave-svg, .tide-card, .inicio-card { animation: none !important; transition: none !important; }
        }

        /* ---------- HERO ---------- */
        .hero-band { position: relative; background: linear-gradient(120deg, var(--deep), var(--teal) 48%, var(--coral) 105%); background-size: 220% 220%; animation: tideShift 20s ease-in-out infinite; padding: 56px 20px 80px; text-align: center; overflow: hidden; }
        @keyframes tideShift { 0%, 100% { background-position: 0% 40%; } 50% { background-position: 100% 60%; } }
        .hero-eyebrow { position: relative; z-index: 2; display: inline-flex; align-items: center; gap: 6px; font-family: 'Space Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--sand); background: rgba(255,255,255,0.14); padding: 6px 12px; border-radius: 999px; margin-bottom: 18px; }
        .hero-band h1 { position: relative; z-index: 2; font-family: 'Instrument Serif', serif; font-style: italic; font-size: clamp(38px, 7vw, 68px); line-height: 1.05; color: var(--sand); margin-bottom: 12px; }
        .hero-sub { position: relative; z-index: 2; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 19px; color: var(--gold); margin: 0 0 10px; }
        .hero-copy { position: relative; z-index: 2; max-width: 520px; margin: 0 auto; font-size: 15.5px; line-height: 1.6; color: rgba(255,255,255,0.85); }
        .hero-wave { position: absolute; left: 0; right: 0; bottom: -2px; height: 46px; overflow: hidden; z-index: 1; }
        .wave-svg { position: absolute; bottom: 0; left: 0; width: 200%; height: 46px; animation: waveDrift 22s linear infinite; }
        .wave-svg.back { fill: rgba(251,242,225,0.35); animation-duration: 34s; animation-direction: reverse; }
        .wave-svg.front { fill: var(--sand); }
        @keyframes waveDrift { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        .inicio { padding-top: 4px; }
        .inicio-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        @media (min-width: 560px) { .inicio-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 860px) { .inicio-grid { grid-template-columns: repeat(5, 1fr); } }
        .inicio-card { display: flex; flex-direction: column; align-items: center; gap: 10px; background: var(--foam); border: 1px solid var(--line); border-radius: 16px; padding: 24px 10px; cursor: pointer; font-family: 'Inter', sans-serif; font-size: 13.5px; font-weight: 600; color: var(--ink); transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease; }
        .inicio-card:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(11,61,76,0.12); border-color: var(--teal); }
        .inicio-card svg { color: var(--teal); }

        /* ---------- SECTION HEADER ---------- */
        .section-header { margin-bottom: 26px; }
        .eyebrow { display: inline-flex; align-items: center; gap: 6px; font-family: 'Space Mono', monospace; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--teal); margin-bottom: 8px; }
        .eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--coral); display: inline-block; }
        .section-header h2 { font-style: italic; font-size: clamp(26px, 3.6vw, 36px); color: var(--ink); }
        .section-subtitle { color: var(--ink-soft); font-size: 14.5px; margin: 8px 0 0; }
        .tide-rule { width: 70px; height: 10px; margin-top: 14px; color: var(--teal); }
        .tide-rule path { stroke: currentColor; stroke-width: 1.6; fill: none; }

        /* ---------- CATEGORY BLOCK ---------- */
        .category-block { margin-bottom: 36px; }
        .category-title { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1px solid var(--line); }
        .category-icon { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: var(--foam); border: 1.5px solid currentColor; flex-shrink: 0; }
        .category-title h3 { font-size: 19px; font-style: italic; color: var(--ink); }
        .category-title.cat-coral { color: var(--coral); }
        .category-title.cat-naranja { color: var(--naranja); }
        .category-title.cat-azul { color: var(--azul); }
        .category-title.cat-dorado { color: var(--dorado); }
        .category-title.cat-verde { color: var(--verde); }
        .card-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 620px) { .card-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 980px) { .card-grid { grid-template-columns: repeat(3, 1fr); } }

        /* ---------- TIDE CARD ---------- */
        .tide-card { position: relative; border-radius: 20px; overflow: hidden; background: var(--foam); border: 1px solid var(--line); border-top: 4px solid var(--line); display: flex; flex-direction: column; transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .tide-card:hover { transform: translateY(-4px); box-shadow: 0 16px 30px rgba(11,61,76,0.14); }
        .tide-card.cat-coral { border-top-color: var(--coral); }
        .tide-card.cat-naranja { border-top-color: var(--naranja); }
        .tide-card.cat-azul { border-top-color: var(--azul); }
        .tide-card.cat-dorado { border-top-color: var(--dorado); }
        .tide-card.cat-verde { border-top-color: var(--verde); }
        .tide-ribbon { position: absolute; top: 12px; left: 12px; z-index: 4; display: flex; align-items: center; gap: 4px; background: var(--gold); color: #fff; font-family: 'Space Mono', monospace; font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em; padding: 4px 9px; border-radius: 999px; box-shadow: 0 2px 6px rgba(11,61,76,0.22); }
        .favoritos-nota { display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--ink-soft); margin: 4px 2px 0; }
        .favoritos-nota b { color: var(--gold); }

        .tide-photo { position: relative; height: 150px; background: var(--sand); overflow: visible; }
        .tide-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .tide-photo-empty { display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg, var(--sand), #F2E6CC); }
        .tide-photo-emoji { font-size: 38px; line-height: 1; }
        .tide-tag { position: absolute; left: 16px; bottom: -16px; z-index: 3; width: 40px; height: 40px; border-radius: 50%; background: var(--foam); border: 2px solid var(--line); display: flex; align-items: center; justify-content: center; font-size: 17px; box-shadow: 0 4px 10px rgba(11,61,76,0.18); }
        .tide-tag.cat-coral { border-color: var(--coral); }
        .tide-tag.cat-naranja { border-color: var(--naranja); }
        .tide-tag.cat-azul { border-color: var(--azul); }
        .tide-tag.cat-dorado { border-color: var(--dorado); }
        .tide-tag.cat-verde { border-color: var(--verde); }
        .tide-card-compact .tide-photo { height: 122px; }
        .tide-card-compact .tide-photo-emoji { font-size: 30px; }
        .tide-card-compact .tide-tag { width: 34px; height: 34px; font-size: 14px; bottom: -14px; }

        .tide-body { padding: 28px 18px 18px; flex: 1; display: flex; flex-direction: column; gap: 9px; }
        .tide-card-compact .tide-body { padding-top: 24px; gap: 7px; }
        .tide-eyebrow-tag { font-family: 'Space Mono', monospace; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--teal); }
        .tide-title { font-size: 20px; font-style: italic; color: var(--ink); line-height: 1.2; }
        .tide-card-compact .tide-title { font-size: 18px; }
        .tide-desc { font-size: 14px; line-height: 1.55; color: var(--ink); margin: 0; }
        .tide-highlight { display: flex; gap: 6px; font-size: 13px; line-height: 1.5; color: var(--ink-soft); margin: 0; }
        .tide-highlight svg { flex-shrink: 0; margin-top: 2px; color: var(--gold); }
        .tide-dato { font-size: 12.5px; line-height: 1.5; color: var(--ink); margin: 0; }
        .tide-dato b { display: block; font-family: 'Space Mono', monospace; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--teal); margin-bottom: 2px; }
        .tide-nota { font-size: 11.5px; line-height: 1.5; color: var(--ink-soft); background: var(--sand); border-radius: 8px; padding: 7px 10px; margin: 0; }
        .tide-meta { display: flex; gap: 14px; font-size: 12.5px; color: var(--ink-soft); font-family: 'Space Mono', monospace; flex-wrap: wrap; }
        .tide-meta span { display: flex; align-items: center; gap: 4px; }
        .tide-meta .precio { font-weight: 700; color: var(--coral); }
        .tide-tiempos { display: flex; flex-direction: column; gap: 2px; font-size: 11.5px; background: var(--sand); border-radius: 8px; padding: 8px 10px; color: var(--ink-soft); }
        .tide-tip { font-size: 12.5px; line-height: 1.5; color: var(--ink-soft); margin: 0; border-left: 2px solid var(--line); padding-left: 8px; }
        .tide-link { margin-top: auto; padding-top: 10px; display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; color: var(--teal); text-decoration: none; border-top: 1px solid var(--line); }
        .tide-link:hover { color: var(--coral); }
        .evento-dresscode { font-family: 'Space Mono', monospace; font-weight: 700; text-transform: uppercase; letter-spacing: 0.03em; color: var(--coral); background: #FDE4DC; padding: 2px 8px; border-radius: 999px; font-size: 11px; }

        /* ---------- HOSPEDAJE ---------- */
        .aviso-card { display: flex; align-items: flex-start; gap: 10px; background: #F7E9CE; border: 1px solid #E8D2A0; border-radius: 12px; padding: 12px 16px; margin-bottom: 20px; }
        .aviso-card svg { color: var(--gold); flex-shrink: 0; margin-top: 1px; }
        .aviso-card p { font-size: 13px; line-height: 1.55; color: var(--ink); margin: 0; }
        .zonas-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 720px) { .zonas-grid { grid-template-columns: repeat(2, 1fr); } }
        .zona-card { background: var(--foam); border: 1px solid var(--line); border-radius: 20px; padding: 24px; border-top: 4px solid var(--line); }
        .zona-card.cat-azul { border-top-color: var(--azul); }
        .zona-card.cat-verde { border-top-color: var(--verde); }
        .zona-card.cat-naranja { border-top-color: var(--naranja); }
        .zona-tipo { display: block; font-family: 'Space Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink-soft); margin-bottom: 4px; }
        .zona-card h3 { font-size: 21px; font-style: italic; margin-bottom: 8px; }
        .zona-resumen { font-size: 14px; color: var(--ink-soft); margin: 0 0 16px; }
        .zona-hotel-foto { width: 100%; height: 130px; object-fit: cover; border-radius: 12px; margin-bottom: 14px; display: block; }
        .zona-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
        .zona-label { display: block; font-family: 'Space Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; font-weight: 700; }
        .zona-label.pros { color: var(--verde); }
        .zona-label.contras { color: var(--naranja); }
        .zona-cols ul { margin: 0; padding-left: 16px; font-size: 13px; line-height: 1.6; color: var(--ink); }
        .zona-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12.5px; color: var(--ink-soft); background: var(--sand); border-radius: 8px; padding: 8px 10px; margin: 14px 0 12px; }
        .zona-meta span { display: flex; align-items: center; gap: 4px; }
        .zona-precio { font-weight: 700; color: var(--coral); font-family: 'Space Mono', monospace; }

        /* ---------- INFO / CONSIDERACIONES ---------- */
        .info-grid { display: grid; grid-template-columns: 1fr; gap: 18px; }
        @media (min-width: 640px) { .info-grid { grid-template-columns: repeat(2, 1fr); } }
        .info-card { background: var(--foam); border: 1px solid var(--line); border-radius: 18px; padding: 22px; border-top: 4px solid var(--line); }
        .info-card.cat-azul { border-top-color: var(--azul); }
        .info-card.cat-naranja { border-top-color: var(--naranja); }
        .info-card.cat-dorado { border-top-color: var(--dorado); }
        .info-card.cat-verde { border-top-color: var(--verde); }
        .info-icon { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; border: 1.5px solid currentColor; }
        .info-card.cat-azul .info-icon { color: var(--azul); }
        .info-card.cat-naranja .info-icon { color: var(--naranja); }
        .info-card.cat-dorado .info-icon { color: var(--dorado); }
        .info-card.cat-verde .info-icon { color: var(--verde); }
        .info-card h3 { font-size: 17px; font-style: italic; color: var(--ink); margin-bottom: 6px; }
        .info-card p { font-size: 13.5px; line-height: 1.55; color: var(--ink-soft); margin: 0; }
        .despedida-card { margin-top: 24px; position: relative; background: linear-gradient(120deg, var(--deep), var(--teal) 60%, var(--coral) 130%); border-radius: 22px; padding: 40px 28px; text-align: center; overflow: hidden; }
        .despedida-icon { color: var(--gold); margin-bottom: 14px; }
        .despedida-card h3 { font-size: 22px; font-style: italic; color: var(--sand); margin-bottom: 12px; }
        .despedida-card p { font-size: 15.5px; line-height: 1.7; color: rgba(255,255,255,0.92); max-width: 580px; margin: 0 auto; }

        /* ---------- ITINERARIOS ---------- */
        .itinerarios-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 720px) { .itinerarios-grid { grid-template-columns: repeat(2, 1fr); } }
        .itinerario-card { background: var(--foam); border: 1px solid var(--line); border-radius: 20px; padding: 22px; border-top: 4px solid var(--line); }
        .itinerario-card.cat-azul { border-top-color: var(--azul); }
        .itinerario-card.cat-verde { border-top-color: var(--verde); }
        .itinerario-card.cat-coral { border-top-color: var(--coral); }
        .itinerario-card.cat-naranja { border-top-color: var(--naranja); }
        .itinerario-card.cat-dorado { border-top-color: var(--dorado); }
        .itinerario-dia { display: inline-block; font-family: 'Space Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-soft); margin-bottom: 4px; }
        .itinerario-head h3 { font-size: 20px; font-style: italic; margin-bottom: 6px; }
        .itinerario-head p { font-size: 13px; color: var(--ink-soft); line-height: 1.5; margin: 0 0 16px; }
        .itinerario-timeline { display: flex; flex-direction: column; gap: 12px; border-top: 1px solid var(--line); padding-top: 14px; }
        .itinerario-item { display: flex; gap: 10px; }
        .itinerario-hora { flex-shrink: 0; width: 76px; font-family: 'Space Mono', monospace; font-size: 11px; font-weight: 700; color: var(--ink-soft); padding-top: 2px; }
        .itinerario-actividad { font-size: 13.5px; font-weight: 600; color: var(--ink); margin: 0; }
        .itinerario-nota { font-size: 12px; color: var(--ink-soft); margin: 2px 0 0; }

        /* ---------- TAB BAR (dock) ---------- */
        .tabbar { position: fixed; bottom: 0; left: 0; right: 0; z-index: 50; background: var(--deep); border-top: none; display: flex; justify-content: center; padding: 6px 8px; box-shadow: 0 -8px 24px rgba(11,61,76,0.28); overflow-x: auto; }
        .tabbar-inner { display: flex; align-items: center; gap: 2px; max-width: 760px; width: 100%; justify-content: space-between; }
        .tabbar-brand { display: none; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 19px; color: var(--sand); margin-right: 20px; white-space: nowrap; }
        .tab-btn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: none; border: none; padding: 9px 2px 7px; cursor: pointer; font-family: 'Inter', sans-serif; font-size: 9px; font-weight: 600; color: rgba(251,242,225,0.55); border-radius: 10px; transition: color 0.15s ease, background 0.15s ease; white-space: nowrap; }
        .tab-btn:hover { background: rgba(255,255,255,0.06); color: rgba(251,242,225,0.85); }
        .tab-btn.active { color: var(--gold); }
        .tab-btn.active svg { color: var(--gold); }

        @media (min-width: 860px) {
          .tabbar { top: 0; bottom: auto; border-bottom: none; }
          .app-root { padding-bottom: 20px; padding-top: 68px; }
          .tabbar-inner { max-width: 1200px; justify-content: flex-start; gap: 2px; }
          .tabbar-brand { display: block; }
          .tab-btn { flex: none; flex-direction: row; padding: 10px 13px; font-size: 12px; }
        }
      `}</style>

      <nav className="tabbar">
        <div className="tabbar-inner">
          <span className="tabbar-brand">Guía Tampico</span>
          {TABS.map((t) => (
            <button key={t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <t.icon size={19} strokeWidth={2.25} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {tab === "inicio" && (
        <div className="hero-band">
          <span className="hero-eyebrow"><PartyPopper size={16} /> Con motivo de nuestra boda</span>
          <h1>Guía Tampico</h1>
          <p className="hero-sub">María José y Joaquín Roberto</p>
          <p className="hero-copy">Nuestros lugares favoritos para descubrir Tampico.</p>
          <div className="hero-wave" aria-hidden="true">
            <svg className="wave-svg back" viewBox="0 0 2400 46" preserveAspectRatio="none">
              <path d="M0,26 C100,4 200,44 300,26 C400,4 500,44 600,26 C700,4 800,44 900,26 C1000,4 1100,44 1200,26 C1300,4 1400,44 1500,26 C1600,4 1700,44 1800,26 C1900,4 2000,44 2100,26 C2200,4 2300,44 2400,26 L2400,46 L0,46 Z" />
            </svg>
            <svg className="wave-svg front" viewBox="0 0 2400 46" preserveAspectRatio="none">
              <path d="M0,32 C100,14 200,40 300,32 C400,14 500,40 600,32 C700,14 800,40 900,32 C1000,14 1100,40 1200,32 C1300,14 1400,40 1500,32 C1600,14 1700,40 1800,32 C1900,14 2000,40 2100,32 C2200,14 2300,40 2400,32 L2400,46 L0,46 Z" />
            </svg>
          </div>
        </div>
      )}

      <div className="content-wrap">
        {tab === "inicio" && <InicioSection go={setTab} />}
        {tab === "eventos" && <EventosSection />}
        {tab === "hospedaje" && <HospedajeSection />}
        {tab === "quehacer" && <QueHacerSection />}
        {tab === "escapadas" && <EscapadasSection />}
        {tab === "quecomer" && <QueComerSection />}
        {tab === "queprobar" && <QueProbarSection />}
        {tab === "vidanocturna" && <VidaNocturnaSection />}
        {tab === "itinerarios" && <ItinerariosSection />}
        {tab === "consideraciones" && <ConsideracionesSection />}
      </div>
    </div>
  );
}
