/* ===========================================================
   Aguachica Tourism App — Content Data
   All bilingual copy and experience data lives here.
   Edit this file to update text without touching the HTML.
   =========================================================== */

const UI = {
  en: {
    navHome: "Home",
    navRoutes: "Full Map",
    navAbout: "About",
    navCredits: "Credits",
    heroEyebrow: "Local tourism guide",
    heroTitle: "Discover Aguachica, Cesar",
    heroLede: "An invitation to explore Aguachica: its routes, its culture, and its flavors, through the eyes of someone who truly lives it.",
    heroCta: "Explore the sections",
    sectionsTitle: "Explore by category",
    contextMapTitle: "Where is Aguachica?",
    contextMapText: "Aguachica is a municipality in the department of Cesar, Colombia, located in the inter-Andean valley of the Magdalena Medio, west of the Serranía de los Motilones. It is the second most populated municipality in the department and an important cattle-ranching and commercial center in the southeastern Colombian Caribbean. Its territory combines a mountainous zone to the north, part of the Cordillera Oriental foothills, with a lowland plain to the south watered by the Lebrija and Magdalena rivers.",
    viewFullMap: "View the full route map",
    viewOnMap: "View on map",
    backToSection: "Back to sections",
    experiencesIn: "Experiences in this subsection",
    photoPlaceholder: "Photo to be added",
    footerRights: "Student project — Aplicaciones Multimedia, UNAD.",
    footerCredits: "Credits & references",
    routesTitle: "All routes on one map",
    routesText: "Every experience featured in this guide, plotted together. Use it to plan your own route through Aguachica.",
    aboutTitle: "About this guide",
    creditsTitle: "Credits & References",
  },
  es: {
    navHome: "Inicio",
    navRoutes: "Mapa completo",
    navAbout: "Acerca de",
    navCredits: "Créditos",
    heroEyebrow: "Guía de turismo local",
    heroTitle: "Descubre Aguachica, Cesar",
    heroLede: "Una invitación a recorrer Aguachica: sus rutas, su cultura y sus sabores, a través de los ojos de quien la habita de verdad.",
    heroCta: "Explorar las secciones",
    sectionsTitle: "Explora por categoría",
    contextMapTitle: "¿Dónde queda Aguachica?",
    contextMapText: "Aguachica es un municipio del departamento de Cesar, Colombia, ubicado en el valle interandino del Magdalena Medio y occidente de la Serranía de los Motilones. Es el segundo municipio más poblado del departamento e importante centro ganadero y comercial al suroriente del Caribe colombiano. Su territorio combina una zona montañosa al norte, en las estribaciones de la Cordillera Oriental, con una planicie al sur regada por los ríos Lebrija y Magdalena.",
    viewFullMap: "Ver el mapa completo de rutas",
    viewOnMap: "Ver en el mapa",
    backToSection: "Volver a las secciones",
    experiencesIn: "Experiencias en esta subsección",
    photoPlaceholder: "Foto por agregar",
    footerRights: "Proyecto estudiantil — Aplicaciones Multimedia, UNAD.",
    footerCredits: "Créditos y referencias",
    routesTitle: "Todas las rutas en un solo mapa",
    routesText: "Todas las experiencias de esta guía, ubicadas juntas. Úsalo para planear tu propia ruta por Aguachica.",
    aboutTitle: "Acerca de esta guía",
    creditsTitle: "Créditos y Referencias",
  }
};

/* Aguachica approximate city center — used as the base point for maps.
   NOTE: individual experience coordinates below are approximate placeholders
   scattered around the center for demo purposes. Replace with the real
   coordinates of each place (right-click the spot in Google Maps > copy
   coordinates) before publishing. */
const AGUACHICA_CENTER = { lat: 8.3125, lng: -73.6269 };

const SECTIONS = [
  {
    id: "nature",
    en: { title: "Nature & Viewpoints", desc: "Green spaces and panoramic spots around the city." },
    es: { title: "Naturaleza y miradores", desc: "Espacios verdes y miradores panorámicos de la ciudad." },
    subsections: [
      {
        id: "cerro-cruz",
        page: "sections/cerro-cruz.html",
        en: { title: "Cerro de la Cruz" },
        es: { title: "Cerro de la Cruz" },
        coords: { lat: 8.31984128834644, lng: -73.61052200565084 },
        experiences: [
          {
            image: "../images/mirador2.jpg",
            en: { title: "Panoramic viewpoint",
              text: "Cerro de la Cruz is Aguachica’s most famous viewpoint, overlooking the city and offering a sweeping panoramic view of the surrounding valley. Locals and visitors flock there at sunset to watch the sky turn vibrant colors over the Magdalena Medio region, making it one of the city’s most photographed scenes." },
            es: { title: "Mirador panorámico",
              text: "El Cerro de la Cruz es el mirador más reconocido de Aguachica, situándose sobre la ciudad y ofreciendo una amplia panorámica del valle que la rodea. Locales y visitantes llegan al atardecer para ver cómo el cielo se tiñe de colores sobre el Magdalena Medio, convirtiéndolo en uno de los escenarios más capturados por las cámaras de la ciudad." }
          },
          {
            image: "../images/cruz2.jpg",
            en: { title: "Fiesta de la Santa Cruz",
              text: "On May 3, Cerro de la Cruz becomes the epicenter of the Fiesta de la Santa Cruz, one of Aguachica’s most deeply rooted religious and traditional celebrations. On this day, families and pilgrims climb to the summit together, combining devotion with a festive community atmosphere that has become a cornerstone of the local calendar for generations." },
            es: { title: "Fiesta de la Santa Cruz",
              text: "El 3 de mayo, el Cerro de la Cruz se transforma en el epicentro de la Fiesta de la Santa Cruz, una de las celebraciones religiosas y tradicionales más arraigadas de Aguachica. Durante esta fecha, familias y peregrinos ascienden juntos a la cima, uniendo la devoción con un ambiente de fiesta comunitaria que se ha convertido en un pilar del calendario local a lo largo de generaciones." }
          },
          {
            image: "../images/mirador.jpg",
            en: { title: "Photography spot",
              text: "Thanks to its height, Cerro de la Cruz is a favorite spot for photographers looking to capture the full silhouette of Aguachica alongside the mountains that surround it. This visual composition not only highlights the beauty of the landscape but also symbolizes the close relationship between the city and its natural surroundings." },
            es: { title: "Punto fotográfico",
              text: "Gracias a su altura, el Cerro de la Cruz es un lugar favorito para fotógrafos que buscan capturar el perfil completo de Aguachica junto a las montañas que la rodean. Esta composición visual no solo destaca la belleza del paisaje, sino que también simboliza la estrecha relación que existe entre la ciudad y su entorno natural." }
          }
        ]
      },
      {
        id: "bosque-aguil",
        page: "sections/bosque-aguil.html",
        en: { title: "El Agüil Forest" },
        es: { title: "Bosque El Agüil" },
        coords: { lat: 8.313568659409228, lng: -73.6228054657195 },
        experiences: [
          {
            image: "../images/bosque-aguil.jpg",
            en: { title: "Nature trail",
              text: "Located just a few minutes from downtown Aguachica, Bosque El Agüil is a 6-hectare urban green space that serves as one of the city’s main “lungs.” This forest is home to more than 70 species of native trees and features shaded trails, making it a peaceful retreat where residents and tourists can unwind and enjoy nature. <strong>Hours: Monday to Saturday, 4:30 a.m. to 10:00 p.m.; Sundays, 5:00 a.m. to 12:00 noon.</strong>" },
            es: { title: "Sendero natural",
              text: "Situado a tan solo unos minutos del centro de Aguachica, el Bosque El Agüil es un espacio verde urbano de 6 hectáreas que funciona como uno de los principales pulmones de la ciudad. Este bosque protege más de 70 especies de árboles nativos y ofrece senderos sombreados, lo que lo convierte en un refugio de paz donde residentes y turistas pueden desconectar y disfrutar de la naturaleza. <strong>Horario: lunes a sábado, de 4:30 a. m. a 10:00 p. m.; domingos, de 5:00 a. m. a 12:00 p. m.</strong>" }
          },
          {
            image: "../images/bosque3.jpg",
            en: { title: "Birdwatching",
              text: "The forest’s rich biodiversity makes it a promising spot for birdwatching, attracting nature lovers who hope to spot native species in a peaceful setting. The early morning hours usually offer the best opportunities to see birds moving through the foliage before the heat of the day sets in." },
            es: { title: "Observación de aves",
              text: "La rica biodiversidad del bosque lo convierte en un lugar prometedor para la observación de aves, atrayendo a los amantes de la naturaleza que buscan avistar especies nativas en un entorno tranquilo. Las primeras horas de la mañana suelen ofrecer las mejores oportunidades para ver aves moviéndose entre el follaje antes de que llegue el calor del día." }
          },
          {
            image: "../images/bosque2.jpg",
            en: { title: "Environmental education space",
              text: "Beyond its role as a nature reserve, El Agüil is a key destination for environmental education, allowing students and tourists to connect directly with native species. It serves as an outdoor classroom that reflects the public’s renewed interest in preserving the region’s natural heritage." },
            es: { title: "Espacio de educación ambiental",
              text: "Más allá de su rol como reserva, El Agüil es un destino clave para la educación ambiental, permitiendo que alumnos y turistas se conecten directamente con las especies nativas. Funciona como un aula al aire libre que refleja el interés renovado de la población por conservar el legado natural de la región." }
          }
        ]
      }
    ]
  },
  {
    id: "parks",
    en: { title: "Parks & Urban Spaces", desc: "Gathering points and everyday city life." },
    es: { title: "Parques y espacios urbanos", desc: "Puntos de encuentro y vida cotidiana de la ciudad." },
    subsections: [
      {
        id: "parque-sanroque",
        page: "sections/parque-sanroque.html",
        en: { title: "San Roque Park" },
        es: { title: "Parque San Roque" },
        coords: { lat: 8.310282225104979, lng: -73.62369393320009 },
        experiences: [
          {
            image: "../images/plaza-parque.jpg",
            en: { title: "The city's main plaza",
              text: "San Roque Park is Aguachica’s central square and the traditional heart of the city’s social life. Surrounded by shops, restaurants, and constant daily activity, it has served for generations as a natural gathering place for locals and a starting point for anyone wishing to explore downtown Aguachica." },
            es: { title: "La plaza principal de la ciudad",
              text: "El Parque San Roque es la plaza central de Aguachica y el corazón tradicional de la vida social de la ciudad. Rodeado de comercios, restaurantes y actividad diaria constante, ha servido por generaciones como el punto de encuentro natural de los locales y el punto de partida para quien quiera explorar el centro de Aguachica." }
          },
          {
            image: "../images/iglesia-sanroque.jpg",
            en: { title: "Parroquia de San Roque",
              text: "The park is dominated by the Parish Church of San Roque, a historic church built in the mid-19th century and renovated in 1945. As the church that gives the city its name, it defines the square’s identity and remains the focal point of Aguachica’s most important patron saint festivities. <strong>Mass times: Monday to Saturday, 6:30 a.m., 12:00 noon, 5:00 p.m. and 7:00 p.m.; Sundays, 7:00, 8:30 and 10:00 a.m., 12:00 noon, 5:00 p.m. and 7:00 p.m.</strong>" },
            es: { title: "Parroquia de San Roque",
              text: "El parque está presidido por la Parroquia de San Roque, una iglesia histórica construida a mediados del siglo XIX y renovada en 1945. Como el templo que le da nombre a la ciudad, define la identidad de la plaza y sigue siendo el punto central de las festividades patronales más relevantes de Aguachica. <strong>Eucaristías: lunes a sábado, 6:30 a. m., 12:00 m., 5:00 p. m. y 7:00 p. m.; domingos, 7:00, 8:30 y 10:00 a. m., 12:00 m., 5:00 y 7:00 p. m.</strong>" }
          },
          {
            image: "../images/atardecer-parque.jpg",
            en: { title: "Evening stroll",
              text: "As evening falls, the park fills with families, vendors, and groups of friends who gather after work. This is the perfect time to experience the true daily rhythm of Aguachica, far from the more conventional tourist routes." },
            es: { title: "Paseo al atardecer",
              text: "Al caer la tarde, el parque se llena de familias, vendedores y grupos de amigos que se reúnen después del trabajo. Este momento ofrece la oportunidad perfecta para experimentar el verdadero pulso cotidiano de Aguachica, lejos de las rutas turísticas más convencionales." }
          }
        ]
      },
      {
        id: "ciudadela-paz",
        page: "sections/ciudadela-paz.html",
        en: { title: "Ciudadela de la Paz Park" },
        es: { title: "Parque Ciudadela de la Paz" },
        coords: { lat: 8.31250742610347, lng: -73.63467791303675 },
        experiences: [
          {
            image: "../images/ciudadela.jpg",
            en: { title: "Space for family and friends",
              text: "Ciudadela de la Paz Park is one of the largest green spaces in Aguachica, popular for family gatherings, picnics, and informal soccer games. Its open layout and fresh air make it a favorite destination on Sundays, when locals flock there in large numbers to spend the day outdoors." },
            es: { title: "Un espacio para la familia y los amigos",
              text: "El Parque Ciudadela de la Paz es uno de los espacios verdes más amplios de Aguachica, popular para reuniones familiares, picnics y partidos informales de fútbol. Su diseño abierto y aire fresco lo convierten en un destino favorito los domingos, cuando los locales llegan en gran número a pasar el día al aire libre." }
          },
          {
            imageNote: true,
            image: "../images/cometas.jpg",
            en: { title: "Kite day",
              text: "Every year, the park hosts the beloved “Kite Day,” one of Aguachica’s most joyful festivals. On that day, the sky above the Ciudadela is filled with multicolored kites flown by families and friends, transforming the park into a vast canvas of color that celebrates the city’s community spirit." },
            es: { title: "Día de las cometas",
              text: "Cada año, el parque acoge el querido “Día de las Cometas,” una de las fiestas más alegres de Aguachica. Ese día, el cielo sobre la Ciudadela se viste de cometas multicolores que familias y amigos hacen volar, convirtiendo el parque en un gran lienzo de color que celebra la identidad comunitaria de la ciudad." }
          },
          {
            imageNote: true,
            image: "../images/votacion.jpg",
            en: { title: "Born from a community vote",
              text: "The Ciudadela de la Paz came into being following a public consultation led by a former mayor, a process that also spurred the creation of educational institutions in the area. For many residents, this space embodies a symbol of civic pride and community-driven growth." },
            es: { title: "Fruto de una votación comunitaria",
              text: "La Ciudadela de la Paz surgió tras una consulta popular liderada por un exalcalde, un proceso que también impulsó la creación de instituciones educativas en la zona. Para muchos residentes, este espacio encarna un símbolo de orgullo cívico y de un crecimiento impulsado directamente por la comunidad." }
          }
        ]
      }
    ]
  },
  {
    id: "culture",
    en: { title: "Culture & Heritage", desc: "History, faith, and local identity." },
    es: { title: "Cultura y patrimonio", desc: "Historia, fe e identidad local." },
    subsections: [
      {
        id: "centro-cultural",
        page: "sections/centro-cultural.html",
        en: { title: "Eladio Vargas Cultural Center" },
        es: { title: "Centro Cultural Eladio Vargas" },
        coords: { lat: 8.311093350325976, lng: -73.6239488026391 },
        experiences: [
          {
            image: "../images/centro-cultural.jpg",
            en: { title: "A photographic archive of the city",
              text: "Behind San Roque Park lies the Eladio Vargas Cultural Center, home to a historic photography collection that documents the transformation of Aguachica and its main church. Walking through its galleries of sepia-toned and black-and-white images is like stepping into the city’s visual memory."},
            es: { title: "Un archivo fotográfico de la ciudad",
              text: "Detrás del Parque San Roque se encuentra el Centro Cultural Eladio Vargas, hogar de una colección fotográfica histórica que documenta la transformación de Aguachica y de su iglesia principal. Recorrer sus salas de imágenes en sepia y blanco y negro es adentrarse en la memoria visual de la ciudad."}
          },
          {
            image: "../images/grupo-folclorico.jpg",
            en: { title: "Home of the Grupo Folclórico Buturama",
              text: "The center is home to the Buturama Folk Group, founded in 1980 to honor the region's early settlers and officially designated a historical and cultural heritage site on June 7, 2005. Its members keep traditional music, dance, and costumes alive through performances at festivals throughout the year." },
            es: { title: "Sede del Grupo Folclórico Buturama",
              text: "El centro es sede del Grupo Folclórico Buturama, fundado en 1980 en homenaje a los antiguos pobladores de la región y declarado oficialmente patrimonio histórico y cultural el 7 de junio de 2005. Sus integrantes mantienen viva la música, la danza y el vestuario tradicional a través de presentaciones en festivales durante todo el año." }
          },
          {
            image: "../images/muro-centrocultural.jpg",
            en: { title: "A living space for cultural education",
              text: "Since its founding on August 7, 1992, the Eladio Vargas Cultural Center has served as a space for artistic training for the youth of Aguachica. By offering music and art classes, the center ensures that local traditions endure through active practice, preventing them from becoming mere museum pieces. In this way, it serves simultaneously as a guardian of historical memory and as a breeding ground where the local culture continues to evolve." },
            es: { title: "Un espacio vivo de formación cultural",
              text: "Desde su fundación el 7 de agosto de 1992, el Centro Cultural Eladio Vargas ha sido un espacio de formación artística para los jóvenes de Aguachica. Al ofrecer clases de música y arte, el centro asegura que las tradiciones locales perduren mediante la práctica activa, evitando que se conviertan en simples piezas de museo. Así, funciona simultáneamente como un guardián de la memoria histórica y como un semillero donde la cultura ciudadana continúa evolucionando." }
          }
        ]
      },
      {
        id: "fiestas-san-roque",
        page: "sections/fiestas-san-roque.html",
        en: { title: "San Roque Patron Saint Festival" },
        es: { title: "Fiestas Patronales de San Roque" },
        coords: { lat: 8.30984163094434, lng: -73.62797696676817 },
        experiences: [
          {
            image: "../images/sanroque.jpg",
            en: { title: "A patron saint with deep roots",
              text: "San Roque de Montpellier, the patron saint of Aguachica, is honored every August 16. The community has adopted this date not only as a religious holiday but also as the town’s symbolic anniversary, linking its origins to the historic Hacienda San Roque that once stood on this land." },
            es: { title: "Un patrono con raíces profundas",
              text: "San Roque de Montpellier, patrono de Aguachica, es honrado cada 16 de agosto. La comunidad ha adoptado esta fecha no solo como festividad religiosa, sino también como el aniversario simbólico de la ciudad, vinculando sus orígenes con la histórica Hacienda San Roque que antiguamente ocupaba estos terrenos." }
          },
          {
            image: "../images/baile.jpg",
            en: { title: "Two weeks of celebration",
              text: "From August 7 to 20, Aguachica celebrates its patron saint festivities with a unique blend of devotion and festivity. During this time, the Novena to the patron saint, San Roque, takes place alongside sports tournaments, live music concerts, and colorful carnival-style street celebrations, bringing the entire city together in a tradition that is renewed each year." },
            es: { title: "Dos semanas de celebración",
              text: "Del 7 al 20 de agosto, Aguachica celebra sus fiestas patronales con una mezcla única de devoción y festividad. Durante estas jornadas, la Novena al Patrono San Roque convive con torneos deportivos, conciertos de música en vivo y coloridas celebraciones callejeras de estilo carnaval, logrando convocar a toda la ciudad en una tradición que se renueva cada año." }
          },
          {
            imageNote: true,
            image: "../images/fiestas.jpg",
            en: { title: "The heart of the celebration",
              text: "The celebrations center on a parade through the city's Calle 5, culminating in cultural performances at the Polideportivo Las Ferias, the main venue of the patron saint festivities. August 16 is also the city's birthday, combining religious devotion with civic pride on a single date deeply rooted in Aguachica's calendar." },
            es: { title: "El corazón de la fiesta",
              text: "Las celebraciones se centran en el desfile que recorre la calle 5 de la ciudad, culminando en las presentaciones culturales del Polideportivo Las Ferias, escenario principal de las fiestas patronales. El 16 de agosto también es el cumpleaños de la ciudad, uniendo la devoción religiosa con el orgullo cívico en una sola fecha profundamente arraigada en el calendario de Aguachica." }
          }
        ]
      }
    ]
  },
  {
    id: "food",
    en: { title: "Gastronomy & Commerce", desc: "Flavors and everyday commercial life." },
    es: { title: "Gastronomía y comercio", desc: "Sabores y vida comercial de la ciudad." },
    subsections: [
      {
        id: "restaurante-sanroque",
        page: "sections/restaurante-sanroque.html",
        en: { title: "San Roque Restaurant" },
        es: { title: "Restaurante San Roque" },
        coords: { lat: 8.309716169716802, lng: -73.62418480940055 },
        experiences: [
          {
            image: "../images/muro-sanroque2.jpg",
            en: { title: "A place with history on its walls",
              text: "Located across from San Roque Park, this restaurant decorates its walls with old photographs of the city, including a picture of San Roque himself, connecting each meal with a visual reminder of Aguachica’s history and identity." },
            es: { title: "Un lugar con historia en sus paredes",
              text: "Frente al Parque San Roque, este restaurante adorna sus paredes con antiguas fotografías de la ciudad, incluida una imagen del propio San Roque, conectando cada comida con un recordatorio visual de la historia e identidad de Aguachica." }
          },
          {
            image: "../images/comida-sanroque.jpg",
            en: { title: "All-day dining",
              text: "Restaurante San Roque serves breakfast, lunch, and dinner, making it a reliable stop for tourists passing through and locals alike at any time of the day. Its central location means it's rarely far from wherever your route through the city takes you. <strong>Hours: every day, 8:00 a.m. to 10:00 p.m.</strong>" },
            es: { title: "Servicio todo el día",
              text: "El Restaurante San Roque ofrece desayuno, almuerzo y cena, siendo una parada confiable tanto para turistas de paso como para locales a cualquier hora del día. Su ubicación central hace que rara vez esté lejos de donde te lleve tu recorrido por la ciudad. <strong>Horario: todos los días, de 8:00 a. m. a 10:00 p. m.</strong>" }
          },
          {
            image: "../images/muro-sanroque2.jpg",
            en: { title: "A cozy, welcoming atmosphere",
              text: "The warm, welcoming atmosphere of the restaurant, combined with its central location facing the main park, makes it a comfortable place to rest, recharge, and enjoy local flavors in the middle of a day spent exploring Aguachica." },
            es: { title: "Un ambiente cálido y acogedor",
              text: "El ambiente cálido y acogedor del restaurante, junto con su ubicación central frente al parque principal, lo convierte en un lugar cómodo para descansar, recargar energías y disfrutar de sabores locales en medio de un día explorando Aguachica." }
          }
        ]
      },
      {
        id: "platos-tipicos",
        page: "sections/platos-tipicos.html",
        en: { title: "Traditional dishes" },
        es: { title: "Platos típicos" },
        coords: { lat: 8.308261437875332, lng: -73.61713539100326 },
        experiences: [
          {
            image: "../images/sancocho.jpg",
            en: { title: "Sancocho, the dish that brings everyone together",
              text: "Considered the region’s signature dish, sancocho made with goat or Creole chicken is simmered with cassava, plantains, and corn on the cob. In Aguachica, it’s more than just a meal: sharing sancocho is a tradition that brings families and friends together around the table." },
            es: { title: "Sancocho, el plato que reúne a todos",
              text: "Considerado el plato insignia de la región, el sancocho de chivo o gallina criolla se prepara a fuego lento con yuca, plátano y mazorca. En Aguachica es más que una comida: compartir sancocho es una tradición que reúne a familias y amigos alrededor de la mesa." }
          },
          {
            image: "../images/viuda-bocachico.jpg",
            en: { title: "Bocachico stew",
              text: "Typical of the river towns along the Magdalena Medio, viudo de bocachico is a slow-cooked river fish stew made with yucca, potato, and green plantain. Its rich, comforting broth reflects the deep connection between Aguachica's cuisine and the rivers that surround it." },
            es: { title: "Viuda de bocachico",
              text: "Típico de los pueblos ribereños del Magdalena Medio, el viudo de bocachico es cocinado lentamente con yuca, papa y plátano verde. Su caldo espeso y reconfortante refleja la profunda conexión entre la cocina de Aguachica y los ríos que la rodean." }
          },
          {
            image: "../images/papas-rellenas.jpg",
            en: { title: "Doña Ángela's Fried Foods",
              text: "Doña Ángela’s food stand has been a beloved staple of Aguachica’s street food scene for over 40 years, renowned for its delicious fried foods such as empanadas, stuffed potatoes, and carimañolas. This spot is a testament to everyday culinary traditions—the ones that don’t appear in tourist guides but define the culinary identity of the town’s residents. <strong>Hours: every day, from 6:00 a.m.</strong>" },
            es: { title: "Los fritos de Doña Ángela",
              text: "El puesto de Doña Ángela lleva más de 40 años siendo un referente afectivo de la comida callejera en Aguachica, reconocido por sus deliciosos fritos como empanadas, papas rellenas y carimañolas. Este espacio es un testimonio de las costumbres culinarias del día a día, esas que no aparecen en las guías turísticas pero que definen la identidad alimentaria de los habitantes. <strong>Horario: todos los días, desde las 6:00 a. m.</strong>" }
          }
        ]
      }
    ]
  }
];

/* Flat lookup used by subsection pages: content.js exposes helpers
   so each HTML page only needs to say which subsection id it renders. */
function getSubsectionById(id) {
  for (const section of SECTIONS) {
    for (const sub of section.subsections) {
      if (sub.id === id) return { section, sub };
    }
  }
  return null;
}
function getNextSubsection(id) {
  const flatList = [];
  for (const section of SECTIONS) {
    for (const sub of section.subsections) {
      flatList.push({ section, sub });
    }
  }
  const idx = flatList.findIndex(item => item.sub.id === id);
  if (idx === -1) return null;
  const nextIdx = (idx + 1) % flatList.length; // vuelve al primero al llegar al final
  return flatList[nextIdx];
}
function renderPageTitle(sub) {
  const lang = getLang();
  const h1 = document.getElementById("page-title");
  if (h1) h1.textContent = sub[lang].title;
  document.title = sub[lang].title + " — " + (lang === "en" ? "Aguachica Tourism" : "Turismo en Aguachica");
}