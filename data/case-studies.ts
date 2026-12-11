/**
 * Case study copy for /work/<slug>. Every statement here was checked against the project's
 * own source (README, config, key modules) or the existing portfolio text. No metrics, quotes
 * or results are claimed: none could be verified.
 */

export type Locale = "en" | "fr" | "es"
export type Tri = Record<Locale, string>

export interface CaseBlock { h: Tri; p: Tri }

export interface CaseStudy {
  brief: Tri
  built: CaseBlock[]
  how: CaseBlock[]
  /** One plain line of technologies, same in every language. */
  stack: string
  /** Concept projects say so, plainly. */
  concept?: boolean
  /** No public link, say so instead of leaving a gap. */
  privateWork?: boolean
}

const t = (en: string, es: string, fr: string): Tri => ({ en, es, fr })
const b = (h: Tri, p: Tri): CaseBlock => ({ h, p })

export const CASE_LABELS = {
  brief: t("The brief", "El encargo", "Le contexte"),
  built: t("What I built", "Lo que hice", "Ce que j'ai réalisé"),
  how: t("How it's built", "Cómo está hecho", "Comment c'est fait"),
  stack: t("Stack", "Stack", "Stack"),
  live: t("See it live", "Verlo en línea", "Voir en ligne"),
  privateNote: t(
    "This project is private, so there is no public link.",
    "Este proyecto es privado, por eso no hay enlace público.",
    "Ce projet est privé, il n'y a donc pas de lien public.",
  ),
  conceptNote: t(
    "Concept project: self-initiated, not client work, and the company in it does not exist.",
    "Proyecto de demostración: lo hice por iniciativa propia, no es un encargo de un cliente, y la empresa que aparece no existe.",
    "Projet de démonstration : je l'ai réalisé de ma propre initiative, ce n'est pas une commande client, et l'entreprise présentée n'existe pas.",
  ),
  prev: t("Previous project", "Proyecto anterior", "Projet précédent"),
  next: t("Next project", "Proyecto siguiente", "Projet suivant"),
  nav: t("Project navigation", "Navegación entre proyectos", "Navigation entre les projets"),
  screens: t("Screens", "Pantallas", "Écrans"),
  prevScreen: t("Previous screen", "Pantalla anterior", "Écran précédent"),
  nextScreen: t("Next screen", "Pantalla siguiente", "Écran suivant"),
  screenN: t("Screen", "Pantalla", "Écran"),
  notFound: t("Project not found", "Proyecto no encontrado", "Projet introuvable"),
} as const

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "materia-prima": {
    brief: t(
      "Materia Prima is an independent digital gastronomy magazine from the Canary Islands, launched from zero. It needed a site its editors run on their own: publish, organise, send the newsletter, with no developer in the loop and no SaaS subscription to keep paying.",
      "Materia Prima es una revista digital independiente de gastronomía de Canarias, lanzada desde cero. Necesitaba una web que sus editoras manejaran solas: publicar, organizar y enviar el boletín sin depender de un desarrollador ni de una suscripción a un SaaS.",
      "Materia Prima est un magazine gastronomique indépendant des îles Canaries, créé de zéro. Il lui fallait un site que la rédaction gère seule : publier, organiser, envoyer la newsletter, sans dépendre d'un développeur et sans abonnement à payer.",
    ),
    built: [
      b(
        t("A reading experience for a magazine", "Una lectura pensada para una revista", "Une lecture pensée pour un magazine"),
        t(
          "A bilingual site in Spanish and English with a home page, category pages, article pages and an about page. Read time is calculated for every article, and the search understands what a query means, beyond its exact words.",
          "Una web bilingüe en español e inglés con portada, páginas de categoría, páginas de artículo y una página sobre la revista. El tiempo de lectura se calcula solo y el buscador entiende lo que significa la consulta, más allá de las palabras exactas.",
          "Un site bilingue espagnol et anglais avec une page d'accueil, des pages de catégorie, des pages d'article et une page de présentation. Le temps de lecture est calculé automatiquement et la recherche comprend le sens de la requête, au-delà des mots exacts.",
        ),
      ),
      b(
        t("A dashboard the editors actually use", "Un panel que las editoras usan de verdad", "Un tableau de bord que la rédaction utilise vraiment"),
        t(
          "Articles are written in a rich editor with inline images (full, large, medium or small width, with captions) and YouTube embeds. Categories, tags, contributors and comments are managed in the same place, and all the admin screens are in Spanish.",
          "Los artículos se escriben en un editor de texto enriquecido con imágenes dentro del texto (ancho completo, grande, mediano o pequeño, con pie de foto) y vídeos de YouTube. Categorías, etiquetas, autoras y comentarios se gestionan en el mismo sitio, y todo el panel está en español.",
          "Les articles s'écrivent dans un éditeur de texte enrichi, avec des images dans le texte (pleine largeur, grande, moyenne ou petite, avec légende) et vidéos YouTube. Les catégories, les mots-clés, les contributrices et les commentaires se gèrent au même endroit, et toute l'administration est en espagnol.",
        ),
      ),
      b(
        t("Newsletter, ads and a site that follows the seasons", "Boletín, publicidad y una web que sigue las estaciones", "Newsletter, publicité et un site qui suit les saisons"),
        t(
          "Subscribers and newsletters live in the dashboard, with sending in daily batches. Ads and sponsors are managed there too, and the accent colour of the public site follows the season, automatically by month or pinned by hand. An analytics view inside the admin reads Google Analytics.",
          "Los suscriptores y los boletines se gestionan en el panel, con envío en tandas diarias. La publicidad y los patrocinios también se gestionan ahí, y el color de acento de la web sigue la estación, de forma automática según el mes o fijado a mano. Una vista de analítica dentro del panel lee Google Analytics.",
          "Les abonnés et les newsletters se gèrent dans le tableau de bord, avec un envoi par lots quotidiens. La publicité et les sponsors aussi, et la couleur d'accent du site suit la saison, automatiquement selon le mois ou fixée à la main. Une page de statistiques dans l'administration affiche les données de Google Analytics.",
        ),
      ),
    ],
    how: [
      b(
        t("One codebase, one container", "Un solo código, un solo contenedor", "Un seul code, un seul conteneur"),
        t(
          "Payload CMS 3 runs inside the Next.js app: the public site and the admin at /admin are the same project and ship as one Docker container. There is no separate CMS to host, secure or keep in sync.",
          "Payload CMS 3 funciona dentro de la app de Next.js: la web pública y el panel en /admin son el mismo proyecto y se despliegan en un único contenedor Docker. No hay un CMS aparte que alojar, proteger o sincronizar.",
          "Payload CMS 3 tourne dans l'application Next.js : le site public et l'administration sur /admin forment un seul projet, livré dans un seul conteneur Docker. Pas de CMS séparé à héberger, sécuriser ou synchroniser.",
        ),
      ),
      b(
        t("Content survives every deploy", "El contenido sobrevive a cada despliegue", "Le contenu survit à chaque déploiement"),
        t(
          "The database is SQLite through libSQL, and both the database file and the uploaded images sit on named Docker volumes. A push to main rebuilds the image and restarts the container, and the volumes stay untouched. Local and production databases are fully independent.",
          "La base de datos es SQLite con libSQL, y tanto el fichero de la base como las imágenes subidas están en volúmenes Docker con nombre. Un push a main reconstruye la imagen y reinicia el contenedor sin tocar los volúmenes. Las bases local y de producción son totalmente independientes.",
          "La base est du SQLite via libSQL, et le fichier de base comme les images envoyées sont sur des volumes Docker nommés. Un push sur main reconstruit l'image et redémarre le conteneur sans toucher aux volumes. Les bases locale et de production sont totalement indépendantes.",
        ),
      ),
      b(
        t("Search without a search service", "Búsqueda sin servicio de búsqueda", "Une recherche sans service de recherche"),
        t(
          "Queries and articles are turned into vectors by a small multilingual model (multilingual-e5-small) running on the server, and results are ranked by cosine similarity. It works across Spanish and English and adds no external service.",
          "Las consultas y los artículos se convierten en vectores con un modelo multilingüe pequeño (multilingual-e5-small) que corre en el servidor, y los resultados se ordenan por similitud del coseno. Funciona entre español e inglés y no añade ningún servicio externo.",
          "Les requêtes et les articles sont transformés en vecteurs par un petit modèle multilingue (multilingual-e5-small) qui tourne sur le serveur, et les résultats sont classés par similarité cosinus. Cela fonctionne entre espagnol et anglais et n'ajoute aucun service externe.",
        ),
      ),
      b(
        t("Images and mail", "Imágenes y correo", "Images et e-mail"),
        t(
          "Every upload is converted to WebP by Sharp. Newsletters are sent through MailerSend in batches of up to 100, and the next batch unlocks after 24 hours. Hosting is a private VPS behind Apache.",
          "Cada imagen subida se convierte a WebP con Sharp. Los boletines salen por MailerSend en tandas de hasta 100 y la siguiente tanda se desbloquea a las 24 horas. El alojamiento es un VPS privado detrás de Apache.",
          "Chaque image envoyée est convertie en WebP par Sharp. Les newsletters partent via MailerSend par lots de 100 maximum, et le lot suivant se débloque après 24 heures. L'hébergement est un VPS privé derrière Apache.",
        ),
      ),
    ],
    stack: "Next.js 16, React 19, Payload CMS 3, SQLite (libSQL), Lexical, Tailwind CSS 4, GSAP, Lenis, MailerSend, Sharp, Docker",
  },

  "fronton-king": {
    brief: t(
      "Gran Canaria Frontón King is the final stop of the IBC World Tour bodyboard championship, held in Gáldar. The event has a fourteen-day waiting period of which only six days are run, and the organisers decide the evening before. Spectators, riders and sponsors all ask the same thing: is it on today?",
      "Gran Canaria Frontón King es la última parada del campeonato mundial de bodyboard IBC World Tour, en Gáldar. El evento tiene un periodo de espera de catorce días de los que solo se disputan seis, y los organizadores deciden la tarde anterior. Espectadores, riders y patrocinadores preguntan lo mismo: ¿hay competición hoy?",
      "Gran Canaria Frontón King est la dernière étape du championnat du monde de bodyboard IBC World Tour, à Gáldar. L'événement s'étale sur une période d'attente de quatorze jours, dont six seulement sont courus, et les organisateurs décident la veille au soir. Spectateurs, riders et sponsors posent tous la même question : est-ce qu'on court aujourd'hui ?",
    ),
    built: [
      b(
        t("A championship website in five languages", "Una web del campeonato en cinco idiomas", "Un site du championnat en cinq langues"),
        t(
          "The public site covers the programme, the riders, a travel guide with an interactive map and registration. It is the front door for the event, and it is separate from the app on purpose.",
          "La web pública cubre el programa, los riders, una guía de viaje con mapa interactivo y la inscripción. Es la puerta de entrada al evento y está separada de la app a propósito.",
          "Le site public couvre le programme, les riders, un guide de voyage avec carte interactive et l'inscription. C'est la porte d'entrée de l'événement, séparée de l'application volontairement.",
        ),
      ),
      b(
        t("An app that answers “is it on today?”", "Una app que responde «¿hay competición hoy?»", "Une application qui répond à « est-ce qu'on court aujourd'hui ? »"),
        t(
          "The home screen gives the verdict first, with the reasons behind it, then the heat in the water, the running order and the scores. Push notifications reach people when a day is confirmed and before each slot, so nobody refreshes a page for two weeks.",
          "La pantalla de inicio da primero el veredicto, con sus motivos, y después la serie en el agua, el orden de salida y las puntuaciones. Las notificaciones push llegan cuando se confirma un día y antes de cada tramo, así nadie tiene que refrescar una página durante dos semanas.",
          "L'écran d'accueil donne d'abord le verdict, avec ses raisons, puis la série dans l'eau, l'ordre de passage et les scores. Les notifications push arrivent quand une journée est confirmée et avant chaque créneau, personne n'a donc à rafraîchir une page pendant deux semaines.",
        ),
      ),
      b(
        t("Three doors, one back office", "Tres puertas y un panel interno", "Trois entrées et un back-office"),
        t(
          "Visitors browse freely, riders see their own heat and results, and sponsors get their own area and QR challenges. A public photo gallery is moderated before anything shows, and there is a prediction game for the wait between heats. Staff run all of it from a back office.",
          "Los visitantes navegan libremente, los riders ven su serie y sus resultados, y los patrocinadores tienen su zona y retos con QR. Una galería pública de fotos se modera antes de mostrar nada, y hay un juego de predicciones para la espera entre series. El equipo lo gestiona todo desde un panel interno.",
          "Les visiteurs naviguent librement, les riders voient leur série et leurs résultats, et les sponsors ont leur espace et des défis par QR code. Une galerie photo publique est modérée avant d'afficher quoi que ce soit, et un jeu de pronostics occupe l'attente entre les séries. L'équipe gère tout depuis un back-office.",
        ),
      ),
    ],
    how: [
      b(
        t("The verdict is computed, then a human can override it", "El veredicto se calcula y una persona puede corregirlo", "Le verdict est calculé, puis un humain peut le corriger"),
        t(
          "A conditions engine pulls swell, wind and tide forecasts, stores a snapshot, and applies the organisers' own thresholds (swell direction and period, offshore wind, tide window, daylight). The evaluation is pure functions with no network or React, so it is easy to test, and it always returns the reasons next to the verdict.",
          "Un motor de condiciones recoge las previsiones de oleaje, viento y marea, guarda una captura y aplica los umbrales de los propios organizadores (dirección y periodo del oleaje, viento terral, ventana de marea, luz del día). La evaluación son funciones puras, sin red ni React, fáciles de probar, y siempre devuelve los motivos junto al veredicto.",
          "Un moteur de conditions récupère les prévisions de houle, de vent et de marée, enregistre un instantané et applique les seuils des organisateurs eux-mêmes (direction et période de houle, vent offshore, fenêtre de marée, lumière du jour). L'évaluation est faite de fonctions pures, sans réseau ni React, faciles à tester, et renvoie toujours les raisons avec le verdict.",
        ),
      ),
      b(
        t("Scores without burning the API quota", "Resultados sin gastar la cuota de la API", "Des scores sans épuiser le quota de l'API"),
        t(
          "The official scoreboard is embedded as an iframe, so a thousand visitors cost nothing. Our own server syncs heats every three minutes, only on competition days, and everything else (programme, standings, fantasy) reads from our database. If the scoring service goes down, the last known data is still there, and a result typed by hand is marked provisional until the official one arrives.",
          "El marcador oficial se incrusta en un iframe, así que mil visitantes no cuestan nada. Nuestro servidor sincroniza las series cada tres minutos, solo los días de competición, y todo lo demás (programa, clasificaciones, fantasy) se lee de nuestra base de datos. Si el servicio de puntuación cae, quedan los últimos datos, y un resultado escrito a mano se marca como provisional hasta que llega el oficial.",
          "Le tableau officiel est intégré en iframe : mille visiteurs ne coûtent rien. Notre serveur synchronise les séries toutes les trois minutes, uniquement les jours de compétition, et tout le reste (programme, classements, fantasy) lit notre base. Si le service de scoring tombe, les dernières données restent disponibles, et un résultat saisi à la main est marqué provisoire jusqu'à l'arrivée du résultat officiel.",
        ),
      ),
      b(
        t("Three kinds of login, on purpose", "Tres tipos de acceso, a propósito", "Trois types de connexion, et c'est voulu"),
        t(
          "Staff and sponsors sign in with a magic link and a role on their profile. Riders have no email account: they search their name and enter a five-digit PIN, hashed with the rider id, and the device is remembered. Internal API routes answer 404 instead of 401 so they do not advertise themselves.",
          "El personal y los patrocinadores entran con un enlace mágico y un rol en su perfil. Los riders no tienen cuenta de correo: buscan su nombre e introducen un PIN de cinco dígitos, cifrado con el id del rider, y el dispositivo se recuerda. Las rutas internas de la API responden 404 en lugar de 401 para no anunciarse.",
          "L'équipe et les sponsors se connectent par lien magique, avec un rôle associé à leur profil. Les riders n'ont pas de compte e-mail : ils cherchent leur nom et saisissent un code PIN à cinq chiffres, haché avec l'identifiant du rider, et l'appareil est mémorisé. Les routes internes de l'API répondent 404 plutôt que 401 pour ne pas s'annoncer.",
        ),
      ),
      b(
        t("Built for a cliff with bad 4G", "Hecho para un acantilado con mala cobertura", "Pensé pour une falaise avec une mauvaise 4G"),
        t(
          "It is an installable PWA. Photos taken without signal wait in a local queue (IndexedDB) and a service worker sends them when the connection returns, even with the app closed. Screens update live through Postgres Realtime, so a result entered by an operator changes what a spectator is already looking at.",
          "Es una PWA instalable. Las fotos hechas sin cobertura esperan en una cola local (IndexedDB) y un service worker las envía cuando vuelve la conexión, incluso con la app cerrada. Las pantallas se actualizan en vivo con Postgres Realtime, así que un resultado introducido por un operador cambia lo que el espectador ya tiene delante.",
          "C'est une PWA installable. Les photos prises sans réseau attendent dans une file locale (IndexedDB) et un service worker les envoie au retour de la connexion, même application fermée. Les écrans se mettent à jour en direct grâce à Postgres Realtime : un résultat saisi par un opérateur change ce que le spectateur a déjà sous les yeux.",
        ),
      ),
      b(
        t("Demo data and hosting", "Datos de demo y alojamiento", "Données de démo et hébergement"),
        t(
          "Real event data and demo data live in two database schemas, switched by cookie and disabled in production. Supabase is self-hosted, and the app runs in Docker on a private VPS behind Apache, redeployed by a self-hosted GitHub Actions runner.",
          "Los datos reales del evento y los de demostración están en dos esquemas de base de datos, que se cambian con una cookie y están desactivados en producción. Supabase está autoalojado y la app corre en Docker en un VPS privado detrás de Apache, redesplegada por un runner de GitHub Actions propio.",
          "Les données réelles de l'événement et les données de démo sont dans deux schémas de base de données séparés. On passe de l'un à l'autre par un cookie, et cette bascule est désactivée en production. Supabase est auto-hébergé et l'application tourne dans Docker sur un VPS privé derrière Apache, redéployée par un runner GitHub Actions auto-hébergé.",
        ),
      ),
    ],
    stack: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, next-intl, Supabase (self-hosted), PostgreSQL, Web Push, MapLibre, GSAP, Lenis, Vitest, Playwright, Docker",
  },

  "binter-montajes-app": {
    brief: t(
      "Binter Canarias installation teams put up advertising campaigns across the Canary Islands. They needed one tool to coordinate that work between the field and the office.",
      "Los equipos de montaje de Binter Canarias instalan campañas publicitarias por todas las islas. Necesitaban una sola herramienta para coordinar ese trabajo entre el terreno y la oficina.",
      "Les équipes d'installation de Binter Canarias posent des campagnes publicitaires dans tout l'archipel. Elles avaient besoin d'un seul outil pour coordonner ce travail entre le terrain et le bureau.",
    ),
    built: [
      b(
        t("Check-ins, photos and incidents from the phone", "Registros, fotos e incidencias desde el móvil", "Pointages, photos et incidents depuis le téléphone"),
        t(
          "Installers check in on site, upload photos of the work and report incidents without leaving the app.",
          "Los montadores se registran en el sitio, suben fotos del trabajo y comunican incidencias sin salir de la app.",
          "Les installateurs pointent sur place, envoient des photos du travail et signalent les incidents sans quitter l'application.",
        ),
      ),
      b(
        t("A three-tier approval workflow", "Un flujo de aprobación en tres niveles", "Un circuit de validation à trois niveaux"),
        t(
          "What the teams report goes through three levels of approval before it counts as done, so the office sees which jobs are still waiting on someone.",
          "Lo que comunican los equipos pasa por tres niveles de aprobación antes de darse por cerrado, y la oficina ve qué trabajos siguen esperando a alguien.",
          "Ce que les équipes remontent passe par trois niveaux de validation avant d'être considéré comme terminé, et le bureau voit quels travaux attendent encore quelqu'un.",
        ),
      ),
      b(
        t("Live updates and maps", "Actualizaciones en vivo y mapas", "Mises à jour en direct et cartes"),
        t(
          "Changes reach the office as they happen, and the work is placed on a map of the islands.",
          "Los cambios llegan a la oficina a medida que ocurren, y el trabajo se sitúa en un mapa de las islas.",
          "Les changements arrivent au bureau en temps réel, et le travail est placé sur une carte des îles.",
        ),
      ),
    ],
    how: [
      b(
        t("A PWA that keeps working offline", "Una PWA que sigue funcionando sin conexión", "Une PWA qui fonctionne sans connexion"),
        t(
          "The app is installable and a Workbox service worker keeps it usable when coverage drops, which happens on installation sites.",
          "La app se instala y un service worker de Workbox la mantiene utilizable cuando se pierde la cobertura, algo habitual en los montajes.",
          "L'application s'installe et un service worker Workbox la garde utilisable quand la couverture disparaît, ce qui arrive sur les chantiers.",
        ),
      ),
      b(
        t("A TypeScript front end on a Node API", "Un front en TypeScript sobre una API de Node", "Un front en TypeScript sur une API Node"),
        t(
          "React 19 with Vite and Zustand on the client, Node.js with Express and PostgreSQL on the server, JWT for sessions and Socket.io for the live channel.",
          "React 19 con Vite y Zustand en el cliente; Node.js con Express y PostgreSQL en el servidor, JWT para las sesiones y Socket.io para el canal en vivo.",
          "React 19 avec Vite et Zustand côté client ; Node.js avec Express et PostgreSQL côté serveur, JWT pour les sessions et Socket.io pour le canal en direct.",
        ),
      ),
    ],
    stack: "React 19, TypeScript, Vite, Tailwind CSS 4, Zustand, GSAP, Leaflet, Node.js, Express, PostgreSQL, Socket.io, JWT, Workbox",
    privateWork: true,
  },

  "bea-miranda": {
    brief: t(
      "Bea Miranda is a food journalist trained at the Basque Culinary Center. Her work was spread across social networks and other people's platforms. She wanted one place of her own for her career, her magazine and her newsletter, where brands and media could write to her directly.",
      "Bea Miranda es periodista gastronómica, formada en el Basque Culinary Center. Su trabajo estaba repartido entre redes sociales y plataformas de terceros. Quería un sitio propio para su trayectoria, su revista y su newsletter, donde marcas y medios pudieran escribirle directamente.",
      "Bea Miranda est journaliste gastronomique, formée au Basque Culinary Center. Son travail était dispersé entre les réseaux sociaux et des plateformes tierces. Elle voulait un lieu à elle pour son parcours, sa revue et sa newsletter, où les marques et les médias puissent lui écrire directement.",
    ),
    built: [
      b(
        t("A site that reads like print", "Una web que se lee como una revista", "Un site qui se lit comme un imprimé"),
        t(
          "The home page is a numbered index, like the contents page of a magazine, and leads to her story, her publications and the ways to work with her. The whole site is in Spanish and English.",
          "La portada es un índice numerado, como el sumario de una revista, y lleva a su historia, sus publicaciones y las formas de trabajar con ella. Toda la web está en español e inglés.",
          "La page d'accueil est un index numéroté, comme le sommaire d'une revue, qui mène à son histoire, à ses publications et aux façons de travailler avec elle. Tout le site est en espagnol et en anglais.",
        ),
      ),
      b(
        t("Two ways to get in touch", "Dos maneras de estar en contacto", "Deux façons de garder le contact"),
        t(
          "The contact form goes straight to her inbox, and readers can join her newsletter, Cuadernos en Crudo, from any page.",
          "El formulario de contacto llega directamente a su correo, y los lectores pueden apuntarse a su newsletter, Cuadernos en Crudo, desde cualquier página.",
          "Le formulaire de contact arrive directement dans sa boîte mail, et les lecteurs peuvent s'abonner à sa newsletter, Cuadernos en Crudo, depuis n'importe quelle page.",
        ),
      ),
      b(
        t("Her visitor figures, without the jargon", "Sus visitas, sin tecnicismos", "Ses statistiques de visite, sans jargon"),
        t(
          "A private panel shows how many people visit, what they read, how they found her and where they are. She can pick any dates and download the figures as Excel or PDF, for instance to show a sponsor.",
          "Un panel privado enseña cuánta gente entra, qué lee, cómo ha llegado y desde dónde. Puede elegir las fechas que quiera y descargar los datos en Excel o PDF, por ejemplo para enseñárselos a un patrocinador.",
          "Un espace privé montre combien de personnes viennent, ce qu'elles lisent, comment elles sont arrivées et d'où elles viennent. Elle choisit les dates qu'elle veut et télécharge les chiffres en Excel ou en PDF, par exemple pour les montrer à un sponsor.",
        ),
      ),
    ],
    how: [
      b(
        t("No password and no database", "Sin contraseña y sin base de datos", "Ni mot de passe ni base de données"),
        t(
          "She signs in to the panel with a link sent by email. The link is signed and lasts fifteen minutes, so the server can check it without storing anything.",
          "Entra al panel con un enlace que recibe por correo. El enlace va firmado y caduca a los quince minutos, así que el servidor puede comprobarlo sin guardar nada.",
          "Elle se connecte au panneau avec un lien reçu par e-mail. Le lien est signé et expire au bout de quinze minutes : le serveur peut le vérifier sans rien stocker.",
        ),
      ),
      b(
        t("Figures from Google Analytics, shown simply", "Datos de Google Analytics, explicados de forma sencilla", "Les chiffres de Google Analytics, en plus simple"),
        t(
          "The panel reads Google Analytics from the server, so the access keys never reach the browser. Visitors are only counted once they accept cookies.",
          "El panel consulta Google Analytics desde el servidor, así que las claves de acceso nunca llegan al navegador. Solo se cuentan las visitas de quien acepta las cookies.",
          "Le panneau interroge Google Analytics depuis le serveur, les clés d'accès n'arrivent donc jamais dans le navigateur. Les visites ne sont comptées qu'après acceptation des cookies.",
        ),
      ),
      b(
        t("Quiet motion", "Movimiento discreto", "Un mouvement discret"),
        t(
          "GSAP and Lenis handle soft reveals, page transitions and smooth scrolling, and visitors who ask their device for less motion get less of it.",
          "GSAP y Lenis se encargan de las apariciones suaves, las transiciones entre páginas y el scroll, y quien pide menos movimiento en su dispositivo lo tiene.",
          "GSAP et Lenis gèrent les apparitions en douceur, les transitions entre les pages et le défilement, et les visiteurs qui demandent moins d'animations sur leur appareil en ont moins.",
        ),
      ),
    ],
    stack: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis, React Hook Form, Nodemailer, Google Analytics Data API, Docker",
  },
  "dosxdosgrupoimagen-web": {
    brief: t(
      "Dos × Dos Grupo Imagen is a design studio that needed its corporate site redone, and a way for its own team to publish portfolio pieces and blog posts without asking a developer each time.",
      "Dos × Dos Grupo Imagen es un estudio de diseño que necesitaba rehacer su web corporativa y una forma de que su propio equipo publicara piezas de portafolio y artículos sin pedírselo a un desarrollador cada vez.",
      "Dos × Dos Grupo Imagen est un studio de design qui voulait refaire son site vitrine, avec un moyen pour son équipe de publier réalisations et articles sans solliciter un développeur à chaque fois.",
    ),
    built: [
      b(
        t("A full redesign of the corporate site", "Un rediseño completo de la web corporativa", "Une refonte complète du site vitrine"),
        t(
          "Home, portfolio and blog rebuilt from scratch, with GSAP animation and smooth scrolling.",
          "Portada, portafolio y blog rehechos desde cero, con animación GSAP y scroll suave.",
          "Accueil, portfolio et blog reconstruits de zéro, avec animations GSAP et défilement fluide.",
        ),
      ),
      b(
        t("An admin panel for the team", "Un panel de administración para el equipo", "Une interface d'administration pour l'équipe"),
        t(
          "The team writes in a rich editor and publishes portfolio pieces and posts on its own, then the public pages refresh by themselves.",
          "El equipo escribe en un editor de texto enriquecido y publica piezas y artículos por su cuenta, y las páginas públicas se actualizan solas.",
          "L'équipe écrit dans un éditeur de texte enrichi et publie seule ses réalisations et ses articles ; les pages publiques se mettent ensuite à jour toutes seules.",
        ),
      ),
      b(
        t("Leads, SEO and analytics", "Contactos, SEO y analítica", "Contacts, SEO et statistiques"),
        t(
          "The contact form and satisfaction surveys post to Zoho, pages carry JSON-LD structured data, and a custom analytics panel reads Google Analytics 4.",
          "El formulario de contacto y las encuestas de satisfacción envían a Zoho, las páginas llevan datos estructurados JSON-LD y un panel de analítica propio lee Google Analytics 4.",
          "Le formulaire de contact et les enquêtes de satisfaction envoient vers Zoho, les pages portent des données structurées JSON-LD et un tableau de bord de statistiques sur mesure affiche les données de Google Analytics 4.",
        ),
      ),
    ],
    how: [
      b(
        t("Static pages that refresh on demand", "Páginas estáticas que se refrescan bajo demanda", "Des pages statiques rafraîchies à la demande"),
        t(
          "The public site is statically generated. Publishing in the admin fires a hook that invalidates a cache tag, and only the affected pages regenerate on the next request, with no rebuild. A one-hour revalidation is the safety net.",
          "La web pública se genera de forma estática. Al publicar en el panel se dispara un hook que invalida una etiqueta de caché y solo se regeneran las páginas afectadas en la siguiente petición, sin reconstruir. Una revalidación cada hora actúa de red de seguridad.",
          "Le site public est généré statiquement. Publier dans l'administration déclenche un hook qui invalide une étiquette de cache, et seules les pages concernées se régénèrent à la requête suivante, sans reconstruire le site. Une revalidation toutes les heures sert de filet de sécurité.",
        ),
      ),
      b(
        t("Payload CMS inside the Next.js app", "Payload CMS dentro de la app de Next.js", "Payload CMS dans l'application Next.js"),
        t(
          "Content lives in Payload 3 on SQLite, with a Lexical editor. Media goes to local storage in development and to S3 in production, chosen by environment variables with no code change. The app ships as a Docker container.",
          "El contenido se guarda en Payload 3 sobre SQLite, con editor Lexical. Los archivos van a disco en desarrollo y a S3 en producción, según variables de entorno y sin cambiar código. La app se despliega como contenedor Docker.",
          "Le contenu est stocké dans Payload 3, sur SQLite, avec un éditeur Lexical. Les médias vont sur disque en développement et sur S3 en production, selon des variables d'environnement, sans changer le code. L'application est livrée en conteneur Docker.",
        ),
      ),
    ],
    stack: "Next.js 15, TypeScript, Payload CMS 3, SQLite, Lexical, SCSS Modules, GSAP, Lenis, Google Analytics 4, Tag Manager, Zoho, Docker",
  },

  "dosxdos-montadores-app": {
    brief: t(
      "Dos × Dos Grupo Imagen sends installation teams out across the islands every day. They needed their routes, jobs, notifications and reports in their pocket, in sync with the office, and working in places where there is no signal.",
      "Dos × Dos Grupo Imagen manda cada día equipos de montaje por las islas. Necesitaban llevar en el bolsillo sus rutas, trabajos, notificaciones e informes, sincronizados con la oficina y funcionando donde no hay cobertura.",
      "Dos × Dos Grupo Imagen envoie chaque jour des équipes d'installation à travers les îles. Elles avaient besoin de leurs tournées, travaux, notifications et rapports dans la poche, synchronisés avec le bureau, et utilisables là où il n'y a pas de réseau.",
    ),
    built: [
      b(
        t("Routes and jobs for the day and the week", "Rutas y trabajos del día y de la semana", "Tournées et travaux du jour et de la semaine"),
        t(
          "Each installer sees the routes assigned to them by island, the jobs on each route, a weekly view, a history of finished work and a map.",
          "Cada montador ve las rutas que tiene asignadas por isla, los trabajos de cada ruta, una vista semanal, el historial de lo terminado y un mapa.",
          "Chaque installateur voit les tournées qui lui sont attribuées par île, les travaux de chaque tournée, une vue hebdomadaire, l'historique du travail terminé et une carte.",
        ),
      ),
      b(
        t("Closing a job on site", "Cerrar un trabajo en el sitio", "Clôturer un travail sur place"),
        t(
          "On site they check in with GPS, take photos as evidence, capture a signature on the screen, write notes, report incidents and log expenses with a photo of the receipt.",
          "En el sitio se registran con GPS, hacen fotos como prueba, recogen una firma en la pantalla, escriben notas, comunican incidencias y apuntan gastos con foto del ticket.",
          "Sur place, ils pointent par GPS, prennent des photos comme preuve, recueillent une signature à l'écran, écrivent des notes, signalent les incidents et saisissent leurs frais avec la photo du ticket.",
        ),
      ),
      b(
        t("Notifications and a link with logistics", "Notificaciones y un enlace con logística", "Notifications et lien avec la logistique"),
        t(
          "Push notifications and an in-app notification centre carry last-minute changes. The app also reports the worker's position every two minutes, so logistics can see who is where when a late job needs assigning.",
          "Las notificaciones push y un centro de avisos dentro de la app llevan los cambios de última hora. La app también envía la posición del montador cada dos minutos, para que logística sepa quién está dónde cuando hay que repartir un trabajo urgente.",
          "Les notifications push et un centre de notifications dans l'application portent les changements de dernière minute. L'application remonte aussi la position de l'installateur toutes les deux minutes, pour que la logistique sache qui est où quand il faut attribuer un travail urgent.",
        ),
      ),
    ],
    how: [
      b(
        t("Offline first, with a local database", "Primero sin conexión, con base de datos local", "D'abord hors ligne, avec une base locale"),
        t(
          "Routes, jobs, history and notifications are cached in an on-device SQLite database. Online, the app calls the API and overwrites the cache. Offline, it reads the cache and shows an offline banner. The cache fills as people use the app, so what they have opened once is there when the signal is gone.",
          "Rutas, trabajos, historial y notificaciones se guardan en una base SQLite en el propio dispositivo. Con conexión, la app llama a la API y sobrescribe la caché. Sin conexión, lee la caché y muestra un aviso de modo sin red. La caché se llena con el uso, así que lo que se abrió una vez sigue ahí cuando se pierde la señal.",
          "Tournées, travaux, historique et notifications sont mis en cache dans une base SQLite sur l'appareil. En ligne, l'application appelle l'API et écrase le cache. Hors ligne, elle lit le cache et affiche un bandeau hors connexion. Le cache se remplit à l'usage : ce qui a été ouvert une fois est là quand le réseau disparaît.",
        ),
      ),
      b(
        t("Writes wait in a queue", "Las escrituras esperan en una cola", "Les écritures attendent dans une file"),
        t(
          "Photos, signatures, notes, status updates and expenses made offline go into pending tables. An upload queue sends them in order when the connection returns, also from a background task, retries up to three times, and flags what failed. A server error page is never treated as a saved answer, so queued work stays queued until the server really accepts it.",
          "Fotos, firmas, notas, cambios de estado y gastos hechos sin conexión van a tablas de pendientes. Una cola de subida los envía en orden cuando vuelve la conexión, también desde una tarea en segundo plano, reintenta hasta tres veces y marca lo que falla. Una página de error del servidor nunca se toma por una respuesta guardada, así que el trabajo en cola sigue en cola hasta que el servidor lo acepta de verdad.",
          "Photos, signatures, notes, changements de statut et frais saisis hors ligne vont dans des tables d'attente. Une file d'envoi les transmet dans l'ordre au retour de la connexion, aussi depuis une tâche d'arrière-plan, réessaie jusqu'à trois fois et signale ce qui échoue. Une page d'erreur du serveur n'est jamais prise pour une réponse enregistrée : le travail en file reste en file tant que le serveur ne l'a pas vraiment accepté.",
        ),
      ),
      b(
        t("A position that does not vanish", "Una posición que no desaparece", "Une position qui ne disparaît pas"),
        t(
          "Location is sent on a two-minute timer, not on distance travelled. A distance threshold only fires when the phone moves, which made someone parked at a job look like they had gone home. Two minutes is also a balance against battery drain.",
          "La ubicación se envía por temporizador de dos minutos, no por distancia recorrida. Un umbral de distancia solo se dispara si el móvil se mueve, y eso hacía que alguien parado en un montaje pareciera haberse ido a casa. Dos minutos es además un equilibrio con el consumo de batería.",
          "La position est envoyée sur un minuteur de deux minutes, pas selon la distance parcourue. Un seuil de distance ne se déclenche que si le téléphone bouge, ce qui faisait paraître rentré chez lui quelqu'un arrêté sur un chantier. Deux minutes est aussi un compromis avec la batterie.",
        ),
      ),
      b(
        t("Shipping without waiting for the stores", "Publicar sin esperar a las tiendas", "Livrer sans attendre les stores"),
        t(
          "The app is React Native with Expo, built and published with EAS. JavaScript-only changes go out as over-the-air updates in about a minute, gated by a fingerprint of the native layer so an update only reaches builds it is compatible with. Native changes need a new build.",
          "La app es React Native con Expo, compilada y publicada con EAS. Los cambios solo de JavaScript salen como actualizaciones por aire en aproximadamente un minuto, protegidas por una huella de la capa nativa para que una actualización solo llegue a las versiones con las que es compatible. Los cambios nativos exigen una compilación nueva.",
          "L'application est en React Native avec Expo, compilée et publiée avec EAS. Les changements purement JavaScript partent en mise à jour à distance en environ une minute, protégés par une empreinte de la couche native pour qu'une mise à jour n'atteigne que les builds compatibles. Les changements natifs demandent un nouveau build.",
        ),
      ),
    ],
    stack: "React Native, Expo, TypeScript, TanStack Query, Zustand, SQLite, MMKV, react-native-maps, expo-location, expo-notifications, EAS Update, Jest",
  },

  "energia-solar-canarias": {
    brief: t(
      "Energía Solar Canarias installs solar plants for self-consumption in the Canary Islands. Every inverter maker has its own portal, API and vocabulary, so an installer with a mixed fleet ends up with several tabs open, and a customer has to learn the portal of whatever brand they were given.",
      "Energía Solar Canarias instala plantas solares de autoconsumo en Canarias. Cada fabricante de inversores tiene su propio portal, su propia API y su propio vocabulario, así que un instalador con parque mixto acaba con varias pestañas abiertas y el cliente tiene que aprender el portal de la marca que le tocó.",
      "Energía Solar Canarias installe des centrales solaires d'autoconsommation aux Canaries. Chaque fabricant d'onduleurs a son portail, son API et son vocabulaire, si bien qu'un installateur avec un parc mixte finit avec plusieurs onglets ouverts et qu'un client doit apprendre le portail de la marque qu'on lui a posée.",
    ),
    built: [
      b(
        t("One panel for the whole fleet", "Un solo panel para todo el parque", "Un seul tableau de bord pour tout le parc"),
        t(
          "The company team sees every plant whatever the brand: list, map, alerts, charts and equipment, plus client management in an admin CRM. I built the front end, and the API behind it is a PHP backend written by a colleague at Galaga.",
          "El equipo de la empresa ve todas las plantas sea cual sea la marca: listado, mapa, alertas, gráficas y equipos, además de la gestión de clientes en un CRM de administración. Yo hice el front, y la API que hay detrás es un backend en PHP escrito por un compañero de Galaga.",
          "L'équipe de l'entreprise voit toutes les centrales quelle que soit la marque : liste, carte, alertes, graphiques et équipements, plus la gestion des clients dans un CRM d'administration. J'ai développé le front ; l'API derrière est un backend PHP écrit par un collègue de Galaga.",
        ),
      ),
      b(
        t("A customer app that shows only their plant", "Una app de cliente que solo muestra su planta", "Une application client qui n'affiche que sa centrale"),
        t(
          "Customers get an installable PWA in Spanish or English, with their production, battery state and savings, without knowing or caring which inverter is on the roof.",
          "El cliente tiene una PWA instalable en español o inglés, con su producción, el estado de la batería y su ahorro, sin saber ni tener que saber qué inversor hay en su tejado.",
          "Le client dispose d'une PWA installable en espagnol ou en anglais, avec sa production, l'état de sa batterie et ses économies, sans savoir ni avoir à savoir quel onduleur est sur son toit.",
        ),
      ),
      b(
        t("Native apps on iOS and Android", "Apps nativas en iOS y Android", "Applications natives iOS et Android"),
        t(
          "The web app is also delivered as native iOS and Android apps that wrap it in a WebView, so customers find it in the stores.",
          "La app web también se entrega como apps nativas de iOS y Android que la envuelven en un WebView, para que los clientes la encuentren en las tiendas.",
          "L'application web est aussi livrée en applications natives iOS et Android qui l'enveloppent dans une WebView, pour que les clients la trouvent dans les stores.",
        ),
      ),
    ],
    how: [
      b(
        t("The front end never talks to a manufacturer", "El front nunca habla con un fabricante", "Le front ne parle jamais à un fabricant"),
        t(
          "There is one API, one authentication scheme and one response format, and the brand is just a query parameter. All the mess (vocabulary, OAuth tokens, rate limits, errors that arrive with a 200) stays in the backend, so a new brand does not mean a new screen design.",
          "Hay una sola API, un solo esquema de autenticación y un solo formato de respuesta, y la marca es solo un parámetro de la consulta. Todo el desorden (vocabulario, tokens OAuth, límites de uso, errores que llegan con un 200) se queda en el backend, así que una marca nueva no significa un diseño de pantalla nuevo.",
          "Il y a une seule API, un seul schéma d'authentification et un seul format de réponse, et la marque n'est qu'un paramètre de requête. Tout le désordre (vocabulaire, jetons OAuth, limites de débit, erreurs qui arrivent avec un 200) reste dans le backend : une nouvelle marque n'implique pas une nouvelle conception d'écran.",
        ),
      ),
      b(
        t("Sign-in by emailed link", "Acceso con un enlace por correo", "Connexion par lien envoyé par e-mail"),
        t(
          "The customer types their email and gets a link that signs them in, so there is no password to remember. Whoever prefers one can switch it on in the settings. The client-side route guards are there for experience only: the real checks on admin and plant access happen on the server.",
          "El cliente escribe su correo y recibe un enlace que le da acceso, así que no hay contraseña que recordar. Quien prefiera tener una puede activarla en los ajustes. Las guardas de ruta del cliente son solo para la experiencia: las comprobaciones reales de acceso a administración y a cada planta ocurren en el servidor.",
          "Le client saisit son e-mail et reçoit un lien qui le connecte : aucun mot de passe à retenir. Ceux qui en préfèrent un peuvent l'activer dans les réglages. Les gardes de route côté client ne servent qu'à l'expérience : les vraies vérifications d'accès à l'administration et à chaque centrale se font côté serveur.",
        ),
      ),
      b(
        t("Offline-aware PWA", "PWA preparada para ir sin conexión", "PWA prête pour le hors ligne"),
        t(
          "React Query keeps the last readings on the device, so the app opens with data straight away. A Serwist service worker caches the app itself, never the API, and shows an offline page when there is no network.",
          "React Query guarda las últimas lecturas en el dispositivo, así que la app se abre ya con datos. Un service worker de Serwist guarda en caché la propia app, nunca la API, y muestra una página sin conexión cuando no hay red.",
          "React Query garde les dernières mesures sur l'appareil, si bien que l'application s'ouvre déjà avec des données. Un service worker Serwist met en cache l'application elle-même, jamais l'API, et affiche une page hors ligne quand il n'y a pas de réseau.",
        ),
      ),
    ],
    stack: "Next.js 16, React 19, TypeScript, Tailwind CSS, Zustand, TanStack Query, MapLibre, Recharts, GSAP, next-intl, Serwist (PWA), WebView (iOS and Android)",
  },

  "galaga-agency-website": {
    brief: t(
      "Galaga Agency is a digitalisation and marketing agency that connects physical spaces with digital channels. Its website had to show it, not just claim it: a rebuild from scratch where the pages themselves are part of the pitch.",
      "Galaga Agency es una agencia de digitalización y marketing que conecta los espacios físicos de las marcas con sus canales digitales. Su web tenía que demostrarlo, no limitarse a contarlo: una reconstrucción desde cero en la que las propias páginas forman parte del argumento.",
      "Galaga Agency est une agence de digitalisation et de marketing qui relie les espaces physiques des marques à leurs canaux numériques. Son site devait le prouver, pas se contenter de l'affirmer : une reconstruction de zéro où les pages elles-mêmes font partie du discours.",
    ),
    built: [
      b(
        t("3D objects on every page", "Objetos 3D en cada página", "Des objets 3D sur les pages"),
        t(
          "Each main page opens with its own 3D object, drawn live in the browser with Three.js, and the content arrives with scroll animations built in GSAP.",
          "Cada página principal se abre con su propio objeto 3D, dibujado en vivo en el navegador con Three.js, y el contenido entra con animaciones de scroll hechas con GSAP.",
          "Chaque page principale s'ouvre sur son propre objet 3D, dessiné en direct dans le navigateur avec Three.js, et le contenu arrive avec des animations au défilement en GSAP.",
        ),
      ),
      b(
        t("A private statistics panel", "Un panel de estadísticas privado", "Un tableau de statistiques privé"),
        t(
          "Behind a login, the team sees visits, countries on a map, the most read pages, devices and social media, for any period it picks. The report downloads as PDF or CSV.",
          "Tras un acceso privado, el equipo ve las visitas, los países en un mapa, las páginas más leídas, los dispositivos y las redes sociales, en el periodo que elija. El informe se descarga en PDF o CSV.",
          "Derrière un accès privé, l'équipe voit les visites, les pays sur une carte, les pages les plus lues, les appareils et les réseaux sociaux, sur la période de son choix. Le rapport se télécharge en PDF ou en CSV.",
        ),
      ),
      b(
        t("A bilingual site with its case studies", "Una web bilingüe con sus casos de éxito", "Un site bilingue avec ses études de cas"),
        t(
          "Spanish and English, with the agency's services, its projects one by one and a contact page where visitors pick the service they need.",
          "Español e inglés, con los servicios de la agencia, sus proyectos uno a uno y una página de contacto donde se elige el servicio que se necesita.",
          "Espagnol et anglais, avec les services de l'agence, ses projets un par un et une page de contact où l'on choisit le service dont on a besoin.",
        ),
      ),
    ],
    how: [
      b(
        t("The figures read by people, not analysts", "Cifras para personas, no para analistas", "Des chiffres pour tout le monde"),
        t(
          "The panel asks Google Analytics for the data on the server and shows it as plain questions: where visitors come from, what they read, whether they come back.",
          "El panel pide los datos a Google Analytics desde el servidor y los muestra como preguntas sencillas: de dónde vienen las visitas, qué leen, si vuelven.",
          "Le tableau demande les données à Google Analytics depuis le serveur et les présente sous forme de questions simples : d'où viennent les visiteurs, ce qu'ils lisent, s'ils reviennent.",
        ),
      ),
      b(
        t("LinkedIn without a connection", "LinkedIn sin conexión directa", "LinkedIn sans connexion directe"),
        t(
          "The team uploads the statistics file LinkedIn gives them, and the panel turns it into the same charts, filtered by the same dates.",
          "El equipo sube el archivo de estadísticas que da LinkedIn y el panel lo convierte en los mismos gráficos, filtrados por las mismas fechas.",
          "L'équipe dépose le fichier de statistiques fourni par LinkedIn, et le tableau en fait les mêmes graphiques, filtrés sur les mêmes dates.",
        ),
      ),
    ],
    stack: "Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, react-three-fiber, GSAP, Recharts, Google Analytics 4, Tag Manager",
  },

  "reloj-laboral-galaga": {
    brief: t(
      "Spanish companies have had to keep a digital record of working hours since the 2025 labour rules. Galaga Agency built a time-tracking platform for that: employees clock in, administrators supervise, and an official inspector can verify compliance.",
      "Las empresas españolas deben llevar un registro digital de la jornada según la normativa laboral de 2025. Galaga Agency desarrolló para ello una plataforma de control horario: los empleados fichan, los administradores supervisan y un inspector de trabajo puede comprobar el cumplimiento.",
      "Les entreprises espagnoles doivent tenir un registre numérique du temps de travail selon la réglementation de 2025. Galaga Agency a développé pour cela une plateforme de pointage : les salariés pointent, les administrateurs supervisent et un inspecteur du travail peut vérifier la conformité.",
    ),
    built: [
      b(
        t("Three areas, three roles", "Tres áreas, tres roles", "Trois espaces, trois rôles"),
        t(
          "Separate dashboards for employees, admins and official inspectors. The inspector portal is read-oriented and keeps its own access log.",
          "Paneles separados para empleados, administradores e inspectores de trabajo. El portal del inspector está pensado para consultar y guarda su propio registro de accesos.",
          "Des tableaux de bord séparés pour les salariés, les administrateurs et les inspecteurs du travail. Le portail de l'inspecteur est orienté consultation et tient son propre journal d'accès.",
        ),
      ),
      b(
        t("Clocking, absences and vacation", "Fichaje, ausencias y vacaciones", "Pointage, absences et congés"),
        t(
          "Clock in and out with location, absence and holiday requests with an approval flow, vacation quotas and teleworking, with real-time updates.",
          "Fichaje de entrada y salida con ubicación, solicitudes de ausencias y vacaciones con flujo de aprobación, cupos de vacaciones y teletrabajo, con actualizaciones en tiempo real.",
          "Pointage d'entrée et de sortie avec localisation, demandes d'absence et de congé avec circuit de validation, quotas de congés et télétravail, avec mises à jour en temps réel.",
        ),
      ),
      b(
        t("Corrections you can trace", "Correcciones con rastro", "Des corrections traçables"),
        t(
          "Time corrections go through a request flow and leave an audit trail. Monthly reports can be exported as PDF and contested by the employee.",
          "Las correcciones horarias pasan por un flujo de solicitud y dejan un rastro de auditoría. Los informes mensuales se exportan en PDF y el empleado puede impugnarlos.",
          "Les corrections d'horaires passent par une demande et laissent une piste d'audit. Les rapports mensuels s'exportent en PDF et l'employé peut les contester.",
        ),
      ),
    ],
    how: [
      b(
        t("Rules enforced by scheduled jobs", "Reglas aplicadas por tareas programadas", "Des règles appliquées par des tâches planifiées"),
        t(
          "At 23:00 people still clocked in get an email asking if they are still working, and at 23:30 anyone who did not confirm is clocked out automatically. A retention job removes records after four years, the legal retention period.",
          "A las 23:00 quien sigue fichado recibe un correo preguntando si sigue trabajando, y a las 23:30 se ficha la salida de quien no haya confirmado. Una tarea de retención elimina los registros pasados cuatro años, el plazo legal de conservación.",
          "À 23 h, ceux qui sont encore pointés reçoivent un e-mail demandant s'ils travaillent toujours, et à 23 h 30 la sortie de ceux qui n'ont pas confirmé est enregistrée automatiquement. Une tâche de rétention supprime les enregistrements après quatre ans, la durée légale de conservation.",
        ),
      ),
      b(
        t("Geofence alerts over WebSockets", "Alertas de geovalla por WebSocket", "Alertes de géorepérage par WebSocket"),
        t(
          "Clocking in or out outside the office radius creates an alert, and admins receive it live through Socket.io.",
          "Fichar fuera del radio de la oficina crea una alerta que los administradores reciben en vivo por Socket.io.",
          "Pointer en dehors du rayon du bureau crée une alerte que les administrateurs reçoivent en direct via Socket.io.",
        ),
      ),
      b(
        t("A typed PERN stack with hardening", "Un stack PERN tipado y reforzado", "Une stack PERN typée et durcie"),
        t(
          "Express and PostgreSQL in TypeScript, JWT with refresh tokens, role-based access control, rate limiting and Helmet. The same web app is wrapped in Android and iOS shells.",
          "Express y PostgreSQL en TypeScript, JWT con tokens de refresco, control de acceso por roles, límite de peticiones y Helmet. La misma app web va envuelta en contenedores para Android e iOS.",
          "Express et PostgreSQL en TypeScript, JWT avec jetons de rafraîchissement, contrôle d'accès par rôles, limitation de débit et Helmet. La même application web est enveloppée dans des coques Android et iOS.",
        ),
      ),
    ],
    stack: "React 19, TypeScript, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, Socket.io, GSAP, Vitest, Jest",
  },

  "areco-web": {
    brief: t(
      "ARECO is a world leader in fresh-produce preservation through nebulization. It wanted a dedicated site for the Spanish-speaking market that its own team could keep up to date without a developer.",
      "ARECO es un líder mundial en conservación de productos frescos mediante nebulización. Quería un sitio dedicado al mercado hispanohablante que su propio equipo pudiera mantener al día sin un desarrollador.",
      "ARECO est un leader mondial de la conservation des produits frais par nébulisation. Elle voulait un site dédié au marché hispanophone que sa propre équipe puisse tenir à jour sans développeur.",
    ),
    built: [
      b(
        t("Every section editable from a studio", "Cada sección editable desde un estudio", "Chaque section modifiable depuis un studio"),
        t(
          "Hero, sectors, stats, testimonials, support and calls to action are each backed by a Sanity schema, along with the layout, SEO fields and the legal pages.",
          "Cabecera, sectores, cifras, testimonios, asistencia y llamadas a la acción tienen cada uno su esquema en Sanity, igual que el layout, los campos SEO y las páginas legales.",
          "En-tête, secteurs, chiffres, témoignages, assistance et appels à l'action ont chacun leur schéma Sanity, tout comme la mise en page, les champs SEO et les pages légales.",
        ),
      ),
      b(
        t("Motion that carries the story", "Movimiento que sostiene el relato", "Un mouvement qui porte le récit"),
        t(
          "GSAP ScrollTrigger for parallax, counters, marquees and video carousels, with smooth scrolling.",
          "GSAP ScrollTrigger para el parallax, los contadores, las marquesinas y los carruseles de vídeo, con scroll suave.",
          "GSAP ScrollTrigger pour la parallaxe, les compteurs, les bandeaux défilants et les carrousels vidéo, avec défilement fluide.",
        ),
      ),
      b(
        t("A contact form that reaches the team", "Un formulario de contacto que llega al equipo", "Un formulaire de contact qui parvient à l'équipe"),
        t(
          "The contact form sends through Resend from a server route.",
          "El formulario de contacto envía con Resend desde una ruta del servidor.",
          "Le formulaire de contact envoie via Resend depuis une route serveur.",
        ),
      ),
    ],
    how: [
      b(
        t("The studio lives inside the site", "El estudio va dentro de la web", "Le studio est intégré au site"),
        t(
          "Sanity Studio is mounted at /studio in the same Next.js app, so there is one project to deploy. Pages read content with GROQ queries mapped to UI props, and published changes are served immediately while drafts are not.",
          "Sanity Studio está montado en /studio dentro de la misma app de Next.js, así que hay un solo proyecto que desplegar. Las páginas leen el contenido con consultas GROQ convertidas en props de interfaz, y los cambios publicados se sirven al instante mientras que los borradores no.",
          "Sanity Studio est monté sur /studio dans la même application Next.js, il n'y a donc qu'un projet à déployer. Les pages lisent le contenu via des requêtes GROQ transformées en props d'interface, et les changements publiés sont servis immédiatement tandis que les brouillons ne le sont pas.",
        ),
      ),
      b(
        t("Fallbacks so a page is never empty", "Respaldos para que una página nunca quede vacía", "Des valeurs de repli pour qu'une page ne soit jamais vide"),
        t(
          "Default content is centralised in one folder, and every query falls back to it field by field.",
          "El contenido por defecto está centralizado en una carpeta y cada consulta recurre a él campo por campo.",
          "Le contenu par défaut est centralisé dans un dossier et chaque requête y retombe champ par champ.",
        ),
      ),
      b(
        t("Tested on seven devices", "Probada en siete dispositivos", "Testé sur sept appareils"),
        t(
          "End-to-end tests run every page on seven device profiles (desktop, tablet and phone in Chrome, iPhone and iPad in Safari's engine) and check for HTTP errors, console errors, a single h1 and serious accessibility issues with axe. It runs as a Docker container.",
          "Las pruebas de extremo a extremo recorren cada página en siete perfiles de dispositivo (escritorio, tableta y móvil en Chrome, iPhone y iPad con el motor de Safari) y comprueban errores HTTP, errores de consola, un único h1 y problemas graves de accesibilidad con axe. Se despliega como contenedor Docker.",
          "Des tests de bout en bout parcourent chaque page sur sept profils d'appareil (bureau, tablette et mobile dans Chrome, iPhone et iPad avec le moteur de Safari) et vérifient les erreurs HTTP, les erreurs console, un seul h1 et les problèmes d'accessibilité graves avec axe. L'application est livrée en conteneur Docker.",
        ),
      ),
    ],
    stack: "Next.js 16, React 19, TypeScript, Sanity, Tailwind CSS, GSAP, Lenis, Resend, Playwright, Docker",
  },

  "charpente-menuiserie-durand": {
    brief: t(
      "Charpente Menuiserie Durand is a French carpentry business that had no presence online at all. It needed a site that makes it findable by people nearby who are looking for a carpenter.",
      "Charpente Menuiserie Durand es una carpintería francesa que no tenía ninguna presencia en internet. Necesitaba una web que permitiera encontrarla a quien busca un carpintero cerca.",
      "Charpente Menuiserie Durand est une entreprise de charpente et menuiserie française qui n'avait aucune présence en ligne. Il lui fallait un site qui la fasse apparaître auprès des gens des environs qui cherchent un charpentier.",
    ),
    built: [
      b(
        t("A page for each trade", "Una página por cada oficio", "Une page par métier"),
        t(
          "Roof frames, carports, terraces, cladding: each service has its own page with photos of finished jobs, which open full screen and swipe on a phone.",
          "Cubiertas, cocheras, terrazas, revestimientos: cada servicio tiene su propia página con fotos de trabajos terminados, que se abren a pantalla completa y se pasan con el dedo en el móvil.",
          "Charpentes, carports, terrasses, bardages : chaque service a sa page avec les photos de chantiers terminés, qui s'ouvrent en plein écran et défilent au doigt sur téléphone.",
        ),
      ),
      b(
        t("Built to be found locally", "Hecha para encontrarse en el entorno local", "Conçu pour être trouvé localement"),
        t(
          "Technical SEO with the right structured-data schemas, so search engines understand what the business is and where it works.",
          "SEO técnico con los esquemas de datos estructurados adecuados, para que los buscadores entiendan qué es el negocio y dónde trabaja.",
          "SEO technique avec les bons schémas de données structurées, pour que les moteurs de recherche comprennent ce qu'est l'entreprise et où elle intervient.",
        ),
      ),
      b(
        t("A contact form without a backend", "Un formulario de contacto sin backend", "Un formulaire de contact sans backend"),
        t(
          "Enquiries go straight to the owner's inbox through EmailJS.",
          "Las consultas llegan directamente al correo del dueño a través de EmailJS.",
          "Les demandes arrivent directement dans la boîte du dirigeant via EmailJS.",
        ),
      ),
    ],
    how: [
      b(
        t("Small on purpose", "Pequeña a propósito", "Petit, et c'est voulu"),
        t(
          "A Next.js and Tailwind site deployed on Vercel. With no backend to run, there is nothing for the business to maintain, host or pay for beyond the domain.",
          "Una web con Next.js y Tailwind desplegada en Vercel. Sin backend que mantener, el negocio no tiene nada que administrar ni alojar aparte del dominio.",
          "Un site Next.js et Tailwind déployé sur Vercel. Sans backend à faire tourner, l'entreprise n'a rien à maintenir ni à héberger en dehors du domaine.",
        ),
      ),
    ],
    stack: "Next.js, React, Tailwind CSS, Framer Motion, EmailJS, Vercel",
  },

  "phoenix-on-the-beach": {
    brief: t(
      "Phoenix on the Beach is a three-day CrossFit competition at Playa de Melenara, in Gran Canaria. The organisers needed a bilingual event site, and a way to run teams, heats and results themselves without touching code.",
      "Phoenix on the Beach es una competición de CrossFit de tres días en la playa de Melenara, en Gran Canaria. Los organizadores necesitaban una web del evento bilingüe y una forma de gestionar equipos, series y resultados ellos mismos sin tocar código.",
      "Phoenix on the Beach est une compétition de CrossFit de trois jours à la plage de Melenara, à Grande Canarie. Les organisateurs voulaient un site bilingue pour l'événement et un moyen de gérer eux-mêmes équipes, séries et résultats sans toucher au code.",
    ),
    built: [
      b(
        t("The public event site", "La web pública del evento", "Le site public de l'événement"),
        t(
          "Live leaderboard updates, heat grids, a countdown, and a library of movement standards with videos, in Spanish and English.",
          "Clasificación que se actualiza en vivo, cuadrícula de series, cuenta atrás y una biblioteca de estándares de movimientos con vídeos, en español e inglés.",
          "Classement mis à jour en direct, grille des séries, compte à rebours et bibliothèque de standards de mouvements avec vidéos, en espagnol et en anglais.",
        ),
      ),
      b(
        t("An admin panel for the organisers", "Un panel para los organizadores", "Une administration pour les organisateurs"),
        t(
          "Behind a password, they manage teams, heats, leaderboards, schedules, sponsors, movement standards and the photo gallery.",
          "Tras una contraseña, gestionan equipos, series, clasificaciones, horarios, patrocinadores, estándares de movimientos y la galería de fotos.",
          "Derrière un mot de passe, ils gèrent équipes, séries, classements, horaires, sponsors, standards de mouvements et galerie photo.",
        ),
      ),
      b(
        t("Motion with a point of view", "Movimiento con intención", "Un mouvement avec un parti pris"),
        t(
          "An ink-curtain page transition and GSAP scroll reveals, with smooth scrolling.",
          "Una transición de página tipo cortina de tinta y revelados de scroll con GSAP, con scroll suave.",
          "Une transition de page en rideau d'encre et des révélations au défilement avec GSAP, avec défilement fluide.",
        ),
      ),
    ],
    how: [
      b(
        t("Supabase as the backend", "Supabase como backend", "Supabase comme backend"),
        t(
          "Supabase holds the data and powers the admin and the live leaderboard, so there is no custom server to run during the event.",
          "Supabase guarda los datos y sostiene el panel y la clasificación en vivo, de modo que no hay un servidor propio que atender durante el evento.",
          "Supabase stocke les données et alimente l'administration et le classement en direct : aucun serveur à surveiller pendant l'événement.",
        ),
      ),
      b(
        t("Two languages from the start", "Dos idiomas desde el principio", "Deux langues dès le départ"),
        t(
          "Routing and copy go through next-intl, so Spanish and English share the same pages.",
          "El enrutado y los textos pasan por next-intl, así que español e inglés comparten las mismas páginas.",
          "Le routage et les textes passent par next-intl : l'espagnol et l'anglais partagent les mêmes pages.",
        ),
      ),
    ],
    stack: "Next.js, TypeScript, Tailwind CSS, Supabase, GSAP, Lenis, next-intl",
  },

  halden: {
    brief: t(
      "Halden is a concept: a fictional private aviation company at Paris Le Bourget, built to push scroll-driven storytelling. The aircraft, prices and services are invented. It is not a real company and not client work.",
      "Halden es un concepto: una empresa ficticia de aviación privada en París Le Bourget, creada para llevar al límite el relato guiado por el scroll. Las aeronaves, los precios y los servicios son inventados. No es una empresa real ni un encargo de un cliente.",
      "Halden est un concept : une compagnie d'aviation privée fictive basée à Paris Le Bourget, conçue pour pousser le récit guidé par le défilement. Les appareils, les prix et les services sont inventés. Ce n'est ni une vraie entreprise ni une commande client.",
    ),
    built: [
      b(
        t("One flight, told by scrolling", "Un vuelo contado con el scroll", "Un vol raconté par le défilement"),
        t(
          "The page tells a single nonstop flight from Paris to Sydney as one continuous film that plays as you scroll, with a flight clock and an altimeter that climbs to 15,500 m and back to zero. A cabin log follows the nineteen hours aboard, and the page turns dark while it is night outside.",
          "La página cuenta un único vuelo sin escalas de París a Sídney como una película continua que avanza al hacer scroll, con un reloj de vuelo y un altímetro que sube hasta 15.500 m y vuelve a cero. Un diario de cabina sigue las diecinueve horas a bordo, y la página se oscurece mientras fuera es de noche.",
          "La page raconte un seul vol sans escale de Paris à Sydney sous forme de film continu qui avance au défilement, avec une horloge de vol et un altimètre qui monte à 15 500 m puis revient à zéro. Un journal de cabine suit les dix-neuf heures à bord, et la page passe au sombre tant qu'il fait nuit dehors.",
        ),
      ),
      b(
        t("A globe and a departure board", "Un globo y un panel de salidas", "Un globe et un tableau des départs"),
        t(
          "A live three.js dotted globe with route arcs, a split-flap departure board, and a membership picker that prices charter, jet card and share by hours flown a year.",
          "Un globo de puntos en three.js, en vivo, con arcos de ruta, un panel de salidas de láminas giratorias y un selector que calcula el precio de chárter, tarjeta de horas y copropiedad según las horas de vuelo al año.",
          "Un globe de points en three.js, en direct, avec des arcs de routes, un tableau des départs à palettes, et un sélecteur qui chiffre l'affrètement, la carte d'heures et la copropriété selon les heures de vol par an.",
        ),
      ),
      b(
        t("A boarding pass for a booking form", "Una tarjeta de embarque como formulario de reserva", "Une carte d'embarquement en guise de formulaire"),
        t(
          "The booking form is a boarding pass, with a hand-built airport search, calendar and passenger counter. The whole site is one typeface on paper and ink, with no accent colour: the only colour is the footage. On phones the film is printed on a dark ground with the flight readout under the navigation.",
          "El formulario de reserva es una tarjeta de embarque, con buscador de aeropuertos, calendario y contador de pasajeros hechos a mano. Todo el sitio usa una sola tipografía sobre papel y tinta, sin color de acento: el único color es el de las imágenes. En los móviles la película va sobre un fondo oscuro, con los datos de vuelo bajo la navegación.",
          "Le formulaire de réservation est une carte d'embarquement, avec recherche d'aéroport, calendrier et compteur de passagers faits main. Tout le site tient en une seule typographie sur papier et encre, sans couleur d'accent : la seule couleur vient des images. Sur mobile, le film est posé sur un fond sombre, avec les données de vol sous la navigation.",
        ),
      ),
    ],
    how: [
      b(
        t("Chained clips, cut into frames", "Clips encadenados, cortados en fotogramas", "Des clips enchaînés, découpés en images"),
        t(
          "Six AI-generated 1080p clips from Gemini Omni are chained, each starting on the last frame of the previous one, so the footage reads as one camera move. A script generates them and cuts each into numbered JPEG frames.",
          "Seis clips generados con IA en 1080p desde Gemini Omni se encadenan, cada uno empezando en el último fotograma del anterior, para que el material parezca un solo movimiento de cámara. Un script los genera y corta cada uno en fotogramas JPEG numerados.",
          "Six clips 1080p générés par IA avec Gemini Omni sont enchaînés, chacun commençant sur la dernière image du précédent, pour que le film se lise comme un seul mouvement de caméra. Un script les génère et découpe chacun en images JPEG numérotées.",
        ),
      ),
      b(
        t("A frame player driven by scroll", "Un reproductor de fotogramas movido por el scroll", "Un lecteur d'images piloté par le défilement"),
        t(
          "A canvas plays the frames from a 0 to 1 scroll position. It loads coarse to fine, so the whole timeline can be scrubbed early, and blends neighbouring frames so the motion stays continuous. If the portrait cut is missing, the page falls back to the landscape one.",
          "Un canvas reproduce los fotogramas según una posición de scroll de 0 a 1. Carga de grueso a fino, de modo que toda la línea de tiempo se puede recorrer pronto, y mezcla fotogramas vecinos para que el movimiento sea continuo. Si falta el corte vertical, la página recurre al horizontal.",
          "Un canvas joue les images selon une position de défilement de 0 à 1. Il charge du grossier au fin, si bien que toute la timeline se parcourt vite, et mélange les images voisines pour que le mouvement reste continu. Si la coupe portrait manque, la page retombe sur la coupe paysage.",
        ),
      ),
      b(
        t("Everything else is conventional on purpose", "Todo lo demás es convencional a propósito", "Tout le reste est classique, et c'est voulu"),
        t(
          "Vite, React 19 and TypeScript, GSAP ScrollTrigger with Lenis, and Tailwind CSS 4. The aircraft model comes from a Blender script, and a single verify command runs the type check, the linter and a production build.",
          "Vite, React 19 y TypeScript, GSAP ScrollTrigger con Lenis y Tailwind CSS 4. El modelo de la aeronave sale de un script de Blender, y un único comando de verificación ejecuta la comprobación de tipos, el linter y una compilación de producción.",
          "Vite, React 19 et TypeScript, GSAP ScrollTrigger avec Lenis et Tailwind CSS 4. Le modèle de l'appareil vient d'un script Blender, et une seule commande de vérification lance le contrôle des types, le linter et un build de production.",
        ),
      ),
    ],
    stack: "Vite, React 19, TypeScript, Tailwind CSS 4, GSAP ScrollTrigger, Lenis, three.js, Gemini Omni, Blender",
    concept: true,
  },

  cinder: {
    brief: t(
      "Cinder is a concept: a fictional smash-burger counter in Corralejo old town, Fuerteventura, built as a restaurant site a real owner could use, running on one film. The restaurant, address, producers, prices and hours are invented. It is not a real restaurant and not client work.",
      "Cinder es un concepto: un local ficticio de smash burgers en el casco antiguo de Corralejo, Fuerteventura, construido como la web que podría usar un dueño real, sobre una sola película. El restaurante, la dirección, los productores, los precios y los horarios son inventados. No es un restaurante real ni un encargo de un cliente.",
      "Cinder est un concept : un comptoir de smash burgers fictif dans la vieille ville de Corralejo, à Fuerteventura, conçu comme le site qu'un vrai restaurateur pourrait utiliser, porté par un seul film. Le restaurant, l'adresse, les producteurs, les prix et les horaires sont inventés. Ce n'est ni un vrai restaurant ni une commande client.",
    ),
    built: [
      b(
        t("The whole page is one film", "Toda la página es una película", "Toute la page est un film"),
        t(
          "Five chained clips (the smash on the flat-top, the build, the layers lifting apart, the cut, the pass) play behind the content as you scroll. The CINDER letters open into the footage, and island producers are labelled on the burger.",
          "Cinco clips encadenados (el aplastado en la plancha, el montaje, las capas separándose, el corte, el pase) se reproducen tras el contenido al hacer scroll. Las letras CINDER se abren hacia la imagen y los productores de la isla se etiquetan sobre la hamburguesa.",
          "Cinq clips enchaînés (le steak écrasé sur la plancha, le montage, les couches qui se séparent, la découpe, le passe) défilent derrière le contenu. Les lettres CINDER s'ouvrent sur les images et les producteurs de l'île sont étiquetés sur le burger.",
        ),
      ),
      b(
        t("A site a restaurant could actually use", "Una web que un restaurante podría usar", "Un site qu'un restaurant pourrait vraiment utiliser"),
        t(
          "A kitchen ticket prints the order with rubber stamps, and the menu, delivery and click-and-collect links, opening hours and a map sit over the film. It is in English, Spanish and French.",
          "Un ticket de cocina imprime el pedido con sellos de goma, y la carta, los enlaces de reparto y recogida, los horarios y un mapa se colocan sobre la película. Está en inglés, español y francés.",
          "Un ticket de cuisine imprime la commande avec des tampons, et la carte, les liens de livraison et de vente à emporter, les horaires et un plan passent par-dessus le film. Le site est en anglais, espagnol et français.",
        ),
      ),
      b(
        t("Honest about what is placeholder", "Claro sobre lo que es de relleno", "Franc sur ce qui est factice"),
        t(
          "Delivery, gift card and social links point at generic pages, and the enquiry and newsletter forms validate but send nothing. That is stated in the project, not hidden.",
          "Los enlaces de reparto, tarjeta regalo y redes apuntan a páginas genéricas, y los formularios de consulta y boletín validan pero no envían nada. Está dicho en el propio proyecto, no escondido.",
          "Les liens de livraison, de carte cadeau et de réseaux pointent vers des pages génériques, et les formulaires de demande et de newsletter valident mais n'envoient rien. C'est écrit dans le projet, pas caché.",
        ),
      ),
    ],
    how: [
      b(
        t("Frame sequences, one canvas per clip", "Secuencias de fotogramas, un canvas por clip", "Des séquences d'images, un canvas par clip"),
        t(
          "Each Gemini Omni clip is cut to 15 fps frames at 1600 px wide and played on its own canvas, with an eased playhead and neighbouring frames blended. Loading goes coarse to fine, and the first frame of every clip is primed so no part of the film is ever blank.",
          "Cada clip de Gemini Omni se corta en fotogramas a 15 fps y 1600 px de ancho y se reproduce en su propio canvas, con cabezal suavizado y mezcla de fotogramas vecinos. La carga va de grueso a fino y el primer fotograma de cada clip se precarga para que ninguna parte de la película quede en blanco.",
          "Chaque clip Gemini Omni est découpé en images à 15 i/s et 1600 px de large, puis joué sur son propre canvas, avec une tête de lecture adoucie et un mélange des images voisines. Le chargement va du grossier au fin et la première image de chaque clip est préchargée pour qu'aucune partie du film ne soit vide.",
        ),
      ),
      b(
        t("Tall screens get their own timing", "Las pantallas altas tienen su propio ritmo", "Les écrans en hauteur ont leur propre rythme"),
        t(
          "Scroll spans live in one constants file, with a longer span for upright screens where the sheets run longer. Some clips fill the screen, while the burger clip is drawn at a set size over a blurred backdrop.",
          "Los tramos de scroll están en un único fichero de constantes, con un tramo más largo para pantallas verticales donde las hojas se alargan. Algunos clips llenan la pantalla, y el de la hamburguesa se dibuja a tamaño fijo sobre un fondo desenfocado.",
          "Les durées de défilement sont dans un seul fichier de constantes, avec une durée plus longue pour les écrans en hauteur où les feuilles s'allongent. Certains clips remplissent l'écran, tandis que celui du burger est dessiné à taille fixe sur un fond flouté.",
        ),
      ),
      b(
        t("Small pure helpers, tested", "Pequeñas funciones puras, con pruebas", "De petites fonctions pures, testées"),
        t(
          "The film timeline, the ticket clock, island opening hours and enquiry validation are pure helpers covered by Vitest. The language comes from the visitor's earlier choice or their browser languages, with English as fallback.",
          "La línea de tiempo de la película, el reloj del ticket, el horario según la hora de la isla y la validación de consultas son funciones puras con pruebas en Vitest. El idioma sale de la elección previa del visitante o de los idiomas de su navegador, con inglés por defecto.",
          "La timeline du film, l'horloge du ticket, les horaires à l'heure de l'île et la validation des demandes sont des fonctions pures couvertes par Vitest. La langue vient du choix précédent du visiteur ou des langues de son navigateur, avec l'anglais par défaut.",
        ),
      ),
    ],
    stack: "Vite, React 19, TypeScript, Tailwind CSS 4, GSAP ScrollTrigger, Lenis, Gemini Omni, Vitest",
    concept: true,
  },
}

/** One project's long text in one language: what the case study page shows under the summary. */
export interface CaseStudyText {
  sections: { title: string; paragraph?: string; blocks?: { title: string; text: string }[] }[]
}

export function getCaseStudyText(slug: string, locale: Locale): CaseStudyText | null {
  const study = CASE_STUDIES[slug]
  if (!study) return null
  const inLocale = (blocks: CaseBlock[]) => blocks.map((block) => ({ title: block.h[locale], text: block.p[locale] }))
  return {
    sections: [
      { title: CASE_LABELS.brief[locale], paragraph: study.brief[locale] },
      { title: CASE_LABELS.built[locale], blocks: inLocale(study.built) },
      { title: CASE_LABELS.how[locale], blocks: inLocale(study.how) },
    ],
  }
}
