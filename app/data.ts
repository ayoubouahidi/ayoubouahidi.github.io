export const categories = [
  ["Web", "Web"],
  ["Mobile", "Mobile"],
  ["AI / ML", "IA / ML"],
  ["Systems & 42", "Systèmes & 42"],
];
export const projects = [
  {
    name: "Campus Hub",
    previewId: 0,
    repo: "campus_hub",
    cat: 0,
    stack: "Next.js · Django REST · PostgreSQL",
    desc: [
      "A shared event calendar and live RSVP platform for the clubs of 1337.",
      "Un calendrier partagé et des inscriptions en temps réel pour les clubs de 1337.",
    ],
    detail: [
      "Two web clients share a Django API. Club boards publish events while students browse and RSVP. WebSockets propagate changes to open pages. As Product Owner of a four-person team, I set priorities and validated deliveries. My backend work covered 42 OAuth, email verification, club-scoped permissions and dashboard audit logs.",
      "Deux clients web partagent une API Django. Les clubs publient leurs événements et les étudiants réservent leur place. Les WebSockets diffusent les changements. Product Owner d’une équipe de quatre, je définissais les priorités et validais les livraisons. Mon travail backend portait sur OAuth 42, la vérification par email, les permissions par club et le journal d’audit.",
    ],
  },
  {
    "name": "FHAMNI",
    previewId: 3,
    "repo": null,
    "cat": 2,
    "stack": "Kotlin · TensorFlow Lite · MobileNetV2",
    "desc": [
      "Offline Arabic sign language recognition on Android.",
      "Reconnaissance hors ligne de la langue des signes arabe sur Android."
    ],
    "detail": [
      "For my final project at FSBM, I converted a MobileNetV2 model to TensorFlow Lite for inference on a smartphone. The Kotlin application recognizes 31 sign classes without sending images to a server.",
      "Pour mon PFE à la FSBM, j’ai converti un modèle MobileNetV2 en TensorFlow Lite pour l’inférence sur smartphone. L’application Kotlin reconnaît 31 classes de signes sans envoyer les images à un serveur."
    ]
  },
  {
    name: "Inception",
    previewId: 1,
    repo: "inception",
    cat: 3,
    stack: "Docker Compose · NGINX · MariaDB",
    desc: [
      "A WordPress infrastructure assembled from three custom Debian containers.",
      "Une infrastructure WordPress composée de trois conteneurs Debian personnalisés.",
    ],
    detail: [
      "I built separate images for NGINX, PHP-FPM with WordPress, and MariaDB. Only NGINX exposes a host port. A Compose bridge carries service traffic, while bind-backed volumes keep site files and database records across container rebuilds.",
      "J’ai construit des images distinctes pour NGINX, WordPress avec PHP-FPM et MariaDB. Seul NGINX expose un port. Un réseau bridge relie les services et les volumes conservent les fichiers et la base lors des reconstructions.",
    ],
  },
  {
    name: "ft_irc",
    previewId: 2,
    repo: "ft_irc",
    cat: 3,
    stack: "C++ · TCP/IP · epoll",
    desc: [
      "A socket-level IRC server for channels and private conversations.",
      "Un serveur IRC sur sockets pour les salons et les conversations privées.",
    ],
    detail: [
      "The networking loop tracks clients with epoll. A command dispatcher handles registration, JOIN, PRIVMSG and operator actions. When a socket accepts only part of a reply, a per-client buffer keeps the rest until the socket becomes writable.",
      "La boucle réseau suit les clients avec epoll. Le répartiteur traite l’inscription, JOIN, PRIVMSG et les commandes opérateur. En cas d’écriture partielle, un tampon conserve les octets restants jusqu’à la prochaine disponibilité de la socket.",
    ],
  },

  {
    "name": "Vigour",
    previewId: 4,
    "repo": null,
    "cat": 0,
    "stack": "Vue.js · Laravel",
    "desc": [
      "A commerce and private-session booking platform for Hamza Breezy.",
      "Une boutique et une plateforme de réservation de sessions privées pour Hamza Breezy."
    ],
    "detail": [
      "From June to September 2026, I developed the Vue.js frontend for a Laravel commerce platform. The interface brings together digital and physical products, affiliation and private-session booking.",
      "De juin à septembre 2026, j’ai développé le frontend Vue.js d’une plateforme e-commerce Laravel réunissant produits numériques et physiques, affiliation et réservation de sessions privées."
    ]
  }

];
export const skills = [
  [
    "Frontend Development",
    "Développement frontend",
    "Next.js, Vue.js, JavaScript, TypeScript, HTML/CSS",
  ],
  [
    "Backend Development",
    "Développement backend",
    "Django REST Framework, Laravel, Python, PHP, OAuth 2.0",
  ],
  [
    "Mobile Development",
    "Développement mobile",
    "Flutter, Dart, Kotlin, Android, Firebase",
  ],
  [
    "Artificial Intelligence & ML",
    "Intelligence artificielle et ML",
    "CNN, MobileNetV2, TensorFlow Lite, NumPy, scikit-learn",
  ],
  [
    "DevOps & Infrastructure",
    "DevOps et infrastructure",
    "Docker, Compose, CI/CD, Git",
  ],
  ["Databases", "Bases de données", "PostgreSQL, Firestore, MariaDB"],
  [
    "Systems & Networking",
    "Systèmes et réseaux",
    "C, C++, TCP/IP, sockets, epoll",
  ],
];
export const timeline = [
  [
    "Oct 2026",
    "Campus Hub · 1337",
    "Product Owner and identity backend developer.",
    "Product Owner et développement du backend d’identité.",
  ],
  [
    "2025 — 2026",
    "FSBM · Casablanca",
    "Licence d’Excellence in Artificial Intelligence. Final project: FHAMNI, offline Arabic sign language recognition with MobileNetV2 on Android.",
    "Licence d’Excellence en intelligence artificielle. PFE : FHAMNI, reconnaissance hors ligne de la langue des signes arabe avec MobileNetV2 sur Android.",
  ],
  [
    "04 — 06 / 2025",
    "FCES · Safi",
    "Mobile development internship. Built a Flutter solar monitoring dashboard with Firestore and Firebase alerts.",
    "Stage en développement mobile. Tableau de suivi solaire Flutter avec Firestore et alertes Firebase.",
  ],
  [
    "09 / 2024 →",
    "1337 / UM6P · Benguerir",
    "Architecte en Technologie du Numérique. Systems and networking in the 42 curriculum.",
    "Architecte en Technologie du Numérique. Systèmes et réseaux dans le cursus 42.",
  ],
  [
    "07 / 2024 →",
    "Freelance",
    "Custom web and mobile applications. Built the Vue.js frontend for Vigour, a Laravel commerce platform, from June to September 2026.",
    "Applications web et mobiles sur mesure. Développement du frontend Vue.js de Vigour, plateforme e-commerce Laravel, de juin à septembre 2026.",
  ],
  [
    "07 / 2023 — 2025",
    "NTIC · Safi",
    "Mobile application development.",
    "Développement d’applications mobiles.",
  ],
];
