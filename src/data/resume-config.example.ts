import type { ResumeConfig } from './types';

/**
 * This is an example configuration file.
 * Copy this file to `resume-config.ts` and fill in your own information.
 *
 * All text fields that support multiple languages use the `LocalizedString` format:
 * { en: "English text", fr: "Texte français" }
 *
 * Add as many languages as you need — just make sure to list them in `languages.available`.
 */
export const resumeConfig: ResumeConfig = {
  // ===== PERSONAL INFO =====
  personal: {
    name: 'Cyrielle Coulais',
    // Auto-detected: just drop your photo or profile image in public/images/ (any .jpg, .png, .webp)
    // You can also set a specific path here to override auto-detection:
    photo: '/images/profile.png',
    photoBackEmoji: '👩‍💻', // Shown when clicking the photo (3D flip)
    title: {
      en: 'QA Analyst | Software Quality Assurance',
      fr: 'Analyste en assurance qualité logicielle',
    },
    titleSpecialized: {
      en: 'QA Analyst and software developer with 5+ years of experience on web and mobile products: designing and executing functional, regression, integration, and API tests, validating features, and investigating issues.',
      fr: 'Analyste QA et développeuse logicielle, avec plus de 5 ans d’expérience sur des produits web et mobiles : conception et exécution de tests fonctionnels, de régression, d’intégration et d’API, validation des fonctionnalités et analyse des anomalies.',
    },
    location: 'Montréal, Québec',
  },

  // ===== SEO (used in <head> meta tags) =====
  seo: {
    title: 'Cyrielle C — QA Analyst',
    description:
      'Interactive resume of Cyrielle C, QA Analyst specializing in web and mobile software quality.',
  },

  // ===== LANGUAGES =====
  languages: {
    default: 'fr',
    available: ['en', 'fr'],
    labels: {
      en: 'EN',
      fr: 'FR',
    },
  },

  // ===== CONTACT =====
  contact: [
    { type: 'email', label: 'cyriellecoul@gmail.com' },
    { type: 'phone', label: '+1 514 442 2470' },

    { type: 'portfolio', label: 'Portfolio', href: 'https://cyriellecoul.github.io/devPortfolio/' },
    { type: 'linkedin', label: 'Cyrielle C', href: 'https://www.linkedin.com/in/cyrielle-c/' },

    { type: 'location', label: 'Montréal, Québec' },
  ],

  // ===== SKILLS =====
  skills: [
    {
      title: { en: 'Quality Assurance & Testing', fr: 'Assurance qualité et tests' },
      type: 'bullets',
      items: [
        {
          name: {
            en: 'Functional, regression, and integration testing on web and mobile platforms',
            fr: 'Tests fonctionnels, de régression et d’intégration sur des plateformes web et mobiles',
          },
        },
        {
          name: {
            en: 'Diagnosis and tracking of issues across all environments',
            fr: 'Diagnostic et suivi des anomalies dans tous les environnements',
          },
        },
        {
          name: {
            en: 'Testing REST API requests',
            fr: 'Tests des requêtes API REST',
          },
        },
        {
          name: {
            en: 'Analysis of requirements and acceptance criteria',
            fr: 'Analyse des besoins et des critères d’acceptation',
          },
        },
        {
          name: {
            en: 'Writing and improving technical documentation',
            fr: 'Rédaction et évolution de la documentation technique',
          },
        },
      ],
    },
    {
      title: {
        en: 'QA, Collaboration & Delivery Tools',
        fr: 'Outils QA, collaboration et livraison',
      },
      type: 'badges',
      items: [
        { name: 'Jira', featured: true },
        { name: 'Confluence', featured: true },
        { name: 'Postman', featured: true },
        { name: 'BrowserStack', featured: true },
        { name: 'Git', color: '#15803D', featured: true },
        { name: 'Agile/Scrum', featured: true },
        { name: 'Docker', featured: true },
        { name: 'SQL', featured: true },
        { name: 'GitHub' },
        { name: 'Bitbucket' },
        { name: 'SourceTree' },
        { name: 'Code Review' },
        { name: 'Pull Requests' },
        { name: 'Figma' },
        { name: 'Ngrok' },
      ],
    },
    {
      title: { en: 'Mobile', fr: 'Mobile' },
      type: 'badges',
      items: [
        { name: 'Kotlin' },
        { name: 'Jetpack Compose' },
        { name: 'Java' },
        { name: 'React Native' },
        { name: 'Objective-C', color: '#C2410C' },
        { name: 'Android Studio' },
        { name: 'Xcode' },
      ],
    },
    {
      title: { en: 'Web & Backend', fr: 'Web & Back-End' },
      type: 'badges',
      items: [
        { name: 'JavaScript' },
        { name: 'Node.js' },
        { name: 'REST APIs', featured: true },
        { name: 'React', color: '#0E7490' },
        { name: 'CSS' },
        { name: 'MongoDB' },
        { name: 'HTML' },
        { name: 'Angular' },
      ],
    },
    {
      title: { en: 'Languages', fr: 'Langues' },
      type: 'languages',
      items: [
        { name: { en: 'French', fr: 'Français' }, level: { en: 'Native', fr: 'Natif' } },
        { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Advanced', fr: 'Avancé' } },
      ],
    },
  ],

  // ===== PROFESSIONAL EXPERIENCES =====
  experiences: [
    {
      id: 'company-a',
      company: { en: 'Cofomo - *Consulting for ARTM*', fr: "Cofomo - *Consultante pour l'ARTM*" },
      role: { en: 'Android Developer', fr: 'Développeuse Android' },
      type: { en: 'Montréal', fr: 'Montréal' },
      period: { en: '06/2026 - 12/2026', fr: '06/2026 - 12/2026' },
      logo: 'images/logo-chrono.svg',
      description: {
        en: 'Contributed to the **development and improvement of the new version of Chrono**, a public transit app for Greater Montreal.\nThis version includes a **payment system for the OPUS card**.',
        fr: "Contribution au **développement et à l'amélioration** de la nouvelle version de **Chrono**, l'application de transport collectif de la région métropolitaine de Montréal.\nCette version propose notamment un **système de paiement pour la carte OPUS**, un outil de planification de trajets amélioré et une meilleure expérience utilisateur.",
      },
      techs: [
        'Analyse des besoins',
        'Autonomie',
        'Implication active',
        'Gestion des risques',
        "Intégration d'API REST",
        'Développement Android',
        'Documentation technique',
        'Diagnostic & Résolution de problèmes',
        'Tests fonctionnels & automatisés',
      ],
      isHighlighted: true,
      detailsOpen: true,
      details: {
        context1: {
          en: '',
          fr: '',
        },
        context2: {
          en: '',
          fr: '',
        },
        tasks: {
          en: [
            '**Contributed to the evolution of new features** by participating in meetings and suggesting improvements.',
            '**Native Android development** (Kotlin and Jetpack Compose), and **analysis and prevention of production issues** during code reviews.',
            '**Identified differences** between iOS and Android to ensure a consistent experience across both platforms.',
            '**Collaborated with product, design, QA, and back-end teams** to clarify requirements and validate features.',
            '**Regular demonstrations of releases** to keep the entire company informed of changes to the application.',
          ],
          fr: [
            "**Participation à l'évolution des nouvelles fonctionnalités** en m'impliquant dans les meetings et en suggérant des améliorations.",
            '**Développement natif Android** (Kotlin et Jetpack Compose), **analyse et prévention des anomalies en production** lors des revues de code.',
            '**Identification des différences** entre iOS et Android pour assurer une expérience similaire sur les deux plateformes.',
            '**Collaboration avec les équipes responsables produit, design, QA et back-end** pour clarifier les besoins et valider les fonctionnalités.',
            "**Démonstrations régulières des versions** pour que toute l'entreprise soit informée des évolutions de l'application.",
          ],
        },
        features: {
          en: [],
          fr: [],
        },
        env: {
          en: '',
          fr: '',
        },
      },
    },
    {
      id: 'company-b',
      company: { en: 'mPhase', fr: 'mPhase' },
      role: {
        en: 'QA Analyst & Software Developer',
        fr: 'Analyste QA, Développeuse Web et Mobile',
      },
      type: { en: 'Montréal', fr: 'Montréal' },
      period: { en: '02/2021 - 10/2025', fr: '02/2021 - 10/2025' },
      logo: '/MY_CV/images/mtransport-logo.svg',
      description: {
        en: 'Contributed within a small **Agile/Scrum** team to school transportation platforms used by **more than 10,000 people**.',
        fr: 'Participation, au sein d’une petite équipe **Agile/Scrum**, à l’évolution de plateformes destinées au transport scolaire et utilisées par **plus de 10 000 personnes**.',
      },
      techs: [
        'Tests fonctionnels',
        'Tests de régression',
        'Intégration et tests d’API REST',
        'Suivi des retours utilisateurs',
        'Développement continu des compétences',
        'Rédaction de documentation',
        'Rigueur',
        'Suivi de projets',
      ],
      isHighlighted: true,
      detailsOpen: true,
      details: {
        context1: {
          en: '',
          fr: '',
        },
        context2: {
          en: '',
          fr: '',
        },
        tasks: {
          en: [
            'Designed and executed **functional, regression, and integration tests**, alongside **REST API tests** using Postman and Ngrok.',
            'Helped define **client needs**, **acceptance criteria**, and **task priorities**.',
            'Regularly updated **internal technical documentation on Confluence**.',
            'Verified **consistency across front-end and mobile platforms**, including the **user interface** and **data sent and received**.',
          ],
          fr: [
            'Création et exécution de **tests fonctionnels, de régression et d’intégration**, en complément de **tests d’API REST** réalisés avec Postman et Ngrok.',
            'Participation à la définition des **besoins clients**, aux **critères d’acceptation** et aux **niveaux de priorité des tâches**.',
            "Mise à jour récurrente d'une **documentation technique interne sur Confluence**.",
            'Vérification de la **cohérence entre les plateformes front-end et mobiles**, autant au niveau de l’**interface utilisateur** que pour les **données envoyées et reçues**.',
          ],
        },
        features: {
          en: [],
          fr: [],
        },
        env: {
          en: '',
          fr: '',
        },
      },
    },
    {
      id: 'company-c',
      company: { en: 'Communauto', fr: 'Communauto' },
      role: { en: 'Vehicle Operations Specialist', fr: 'Agente de route' },
      type: { en: 'Montréal', fr: 'Montréal' },
      period: { en: '02/2018 - 09/2019', fr: '02/2018 - 09/2019' },
      logo: '/MY_CV/images/commu-logo.svg',
      description: {
        en: '**Managed technical aspects of the vehicle fleet**: including inspections, transfers to car wash or charging stations, and equipping vehicles with missing essentials.',
        fr: "**Gestion technique de la flotte automobile** : inspections, transferts vers les stations de lavage ou de recharge, ajout d'équipements de base manquants...",
      },
      techs: [
        "Travail d'équipe",
        'Adaptabilité/Flexibilité',
        'Suivi de projets',
        'Autonomie',
        'Rigueur',
        'Résolution de problèmes',
      ],
      isHighlighted: true,
      detailsOpen: true,
      details: {
        context1: {
          en: '',
          fr: '',
        },
        tasks: {
          en: [
            '**Monitored and checked technical issues** affecting the vehicle fleet while updating **data in real time** through the internal application.',
            'Proposed solutions to improve **team operations and efficiency**.',
          ],
          fr: [
            '**Suivi et vérification des enjeux techniques** de la flotte automobile tout en mettant à jour les **données en temps réel** via l’application interne.',
            "Proposition de solutions pour **améliorer le fonctionnement et l'efficacité** de l’équipe.",
          ],
        },
        training: {
          en: [],
          fr: [],
        },
        env: {
          en: '',
          fr: '',
        },
      },
    },
  ],

  // ===== PROJECTS (optional) =====
  projects: [
    {
      id: 'project-chrono',
      title: {
        en: 'Chrono - Public Transit App',
        fr: 'Chrono - Application de transport collectif',
      },
      description: {
        en: 'Native Android app for Greater Montreal transit users to plan trips, track bus arrivals in real time, and reload OPUS cards by phone.',
        fr: 'Application Android native permettant aux usagers du transport collectif de la région métropolitaine de Montréal de planifier leurs déplacements, suivre l’arrivée des autobus en temps réel et recharger leur carte OPUS avec leur téléphone.',
      },
      techs: ['Kotlin', 'Jetpack Compose', 'Android Studio'],
      url: 'https://www.artm.quebec/',
      googlePlay:
        'https://play.google.com/store/apps/details?id=quebec.artm.chrono&hl=fr_CA&utm_source=swm&utm_medium=header&utm_campaign=click',
    },
    {
      id: 'project-a',
      title: { en: 'mTransport - Driver Application', fr: 'mTransport - Application Conducteur' },
      description: {
        en: 'This application, developed natively is a valuable tool for school bus drivers to determine the correct route, locate scheduled stops along a route, and check the presence of students (expected, absent, or already on board).',
        fr: 'Application développée en natif constitue une aide précieuse pour les conducteur·rice·s de véhicules scolaire afin de déterminer la direction à prendre, localiser les arrêts prévus sur un trajet et connaître la présence des élèves (attendus, absents ou déjà à bord), ect.',
      },
      techs: ['Java', 'Android Studio', 'Objective-C', 'Xcode', 'Node.js', 'REST APIs'],
      url: 'https://www.mtransport.ca/',
      googlePlay:
        'https://play.google.com/store/apps/details?id=ca.mphase.mtransport_driver&pcampaignid=web_share&pli=1',
      appleStore: 'https://apps.apple.com/ca/app/mtransport-driver/id1273216576',
    },
    {
      id: 'project-b',
      title: { en: 'mTransport - Parent Application', fr: 'mTransport - Application Parent' },
      description: {
        en: "Initially developed natively and then recently using React Native, this application allows parents to track their children's journeys, receive real-time notifications, and access information on routes and schedules.",
        fr: "Développée à la base en native puis récemment en React Native, cette application permet aux parents de suivre les trajets de leurs enfants, de recevoir des notifications en temps réel et d'accéder à des informations sur les itinéraires et les horaires.",
      },
      techs: [
        'React Native',
        'Java',
        'Android Studio',
        'Objective-C',
        'Xcode',
        'Node.js',
        'REST APIs',
      ],
      url: 'https://www.mtransport.ca/fr/avantages',
      googlePlay:
        'https://play.google.com/store/apps/details?id=ca.mphase.mtransport&pcampaignid=web_share',
      appleStore: 'https://apps.apple.com/ca/app/mtransport-parent/id1152483902',
    },
    {
      id: 'project-c',
      title: { en: 'mTransport - Portal Web', fr: 'mTransport - Portail Web' },
      description: {
        en: 'Transport - Web Portal is a complete platform that includes many tools that allow dispatchers to track the vehicle fleet in real time on a map',
        fr: 'Transport - Portail Web est une plateforme complète qui comprend beaucoup d’outils permettant aux répartiteur·rice·s de pouvoir suivre en temps réel la flotte automobile sur une carte. Elle facilite, entre autres, la planification des trajets et l’affectation des conducteur·rice·s.',
      },
      techs: ['Angular', 'JavaScript', 'Node.js', 'REST APIs', 'HTML', 'CSS'],
      url: 'https://portail.mtransport.ca/#!/',
    },
  ],

  // ===== EDUCATION =====
  education: [
    {
      school: { en: 'Intern trainings', fr: 'Formations internes' },
      degree: {
        en: '• AI for developers\n• OWASP application security best practices\n• Enterprise data security (Techno Compétences)',
        fr: '• IA pour les développeur·euse·s\n• Bonnes pratiques OWASP en sécurité applicative\n• Sécurité des données en entreprise',
      },
      city: { en: 'Montreal, CA', fr: 'Montréal, CA' },
      period: '03/2025 - 12/2026',
    },
    {
      school: { en: 'Collège Ahuntsic', fr: 'Collège Ahuntsic' },
      degree: {
        en: 'AEC in Mobile Application Development',
        fr: "AEC - Développement d'applications mobiles",
      },
      city: { en: 'Montreal, CA', fr: 'Montréal, CA' },
      period: '2020 - 2021',
    },
    {
      school: { en: 'Saint Gabriel Campus', fr: 'Campus Saint Gabriel' },
      degree: {
        en: 'BTS - International Trade & Logistics',
        fr: 'BTS - Commerce International & Logistique',
      },
      city: { en: 'St. Laurent, FR', fr: 'St. Laurent, FR' },
      period: '2007 - 2010',
    },
  ],

  // ===== HOBBIES (optional) =====
  hobbies: [
    {
      title: { en: 'A favorite subject?', fr: 'Un sujet de prédilection ?' },
      details: [
        {
          en: 'The city of Montreal and which means of transport to choose to go from point A to B optimally.',
          fr: 'La ville de Montréal et les moyens de transport à choisir pour se déplacer de A à B de manière optimale.',
        },
      ],
    },
    {
      title: { en: 'Arts', fr: 'Arts' },
      details: [
        {
          en: 'In all its forms: exhibitions, museums, circus, music, theater, etc.)',
          fr: 'Sous toutes ses formes : expositions, musées, cirque, musique, théâtre, etc.',
        },
      ],
    },
    {
      title: { en: 'Sports', fr: 'Sports' },
      details: [{ en: 'Balle Molle, Squash & Handball', fr: 'Balle Molle, Squash & Handball' }],
    },
  ],

  // ===== PDF (optional) =====
  // Auto-detected: just drop your PDF files in public/cv/fr/ and public/cv/en/
  // The download button will appear automatically — no config needed!
  // Uncomment below only if you need to override the auto-detection:
  pdf: {
    label: { en: 'Download PDF', fr: 'Télécharger le PDF' },
    path: { en: '/cv/en/CV_Cyrielle_EN.pdf', fr: '/cv/fr/CV_Cyrielle_FR.pdf' },
  },

  // ===== THEME =====
  theme: {
    preset: 'grass',
  },

  // ===== UI LABELS =====
  labels: {
    sections: {
      contact: { en: 'CONTACT', fr: 'CONTACT' },
      skills: { en: 'SKILLS', fr: 'COMPÉTENCES' },
      experience: { en: 'PROFESSIONAL EXPERIENCE', fr: 'EXPÉRIENCES PROFESSIONNELLES' },
      education: { en: 'EDUCATION', fr: 'FORMATION' },
      projects: { en: 'SOFTWARE PROJECTS', fr: 'PROJETS LOGICIELS' },
      hobbies: { en: 'HOBBIES', fr: 'LOISIRS' },
    },
    experience: {
      mainTasks: { en: 'Main tasks:', fr: 'Tâches principales :' },
      mainFeatures: { en: 'Key features:', fr: 'Fonctionnalités majeures développées :' },
      moreTasks: { en: 'more tasks...', fr: 'autres tâches...' },
      training: { en: 'Training:', fr: 'Formations :' },
      techEnv: { en: 'Tech environment:', fr: 'Env. technique :' },
      technologies: { en: 'Technologies', fr: 'Technologies' },
    },
    actions: {
      clickHint: { en: '', fr: '' },
      switchTheme: { en: 'Toggle dark mode', fr: 'Changer le thème' },
      downloadPdf: { en: 'Download PDF', fr: 'Télécharger le PDF' },
    },
  },
};
