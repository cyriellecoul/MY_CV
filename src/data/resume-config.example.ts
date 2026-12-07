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
      en: 'Android Software Developer',
      fr: 'Développeuse Logiciel Android',
    },
    titleSpecialized: {
      en: '+ 5 years of experience in software development',
      fr: '+ de 5 ans d’expérience en développement logiciel',
    },
    location: 'Montréal, Québec',
  },

  // ===== SEO (used in <head> meta tags) =====
  seo: {
    title: 'Cyrielle C — Software Developer',
    description: 'Interactive resume of Cyrielle C, Software Developer.',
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
      title: { en: 'Languages', fr: 'Langues' },
      type: 'languages',
      items: [
        { name: { en: 'French', fr: 'Français' }, level: { en: 'Native', fr: 'Natif' } },
        { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Advanced', fr: 'Avancé' } },
      ],
    },
    // {
    //   title: { en: 'Quality Assurance & Testing', fr: 'Assurance qualité et tests' },
    //   type: 'bullets',
    //   items: [
    //     { name: { en: 'Functional, regression, and exploratory testing (web & mobile)', fr: 'Tests fonctionnels, de régression et exploratoires (web et mobile)' } },
    //     { name: { en: 'Test case design, execution, and defect tracking', fr: 'Conception, exécution des cas de test et suivi des anomalies' } },
    //     { name: { en: 'Automated testing using Selenium WebDriver', fr: 'Tests automatisés avec Selenium WebDriver' } },
    //     { name: { en: 'API testing with Postman', fr: 'Tests d’API avec Postman' } },
    //     { name: { en: 'Test management and bug tracking using Jira', fr: 'Gestion des tests et suivi des anomalies avec Jira' } },
    //   ]
    // },
    {
      title: { en: 'Tools & Tech Stack', fr: 'Outils & Tech Stack' },
      type: 'badges',
      items: [
        { name: 'Kotlin' },
        { name: 'Jetpack Compose' },
        { name: 'Android Studio' },
        { name: 'Java' },
        { name: 'Git' },
        { name: 'Code Review' },
        { name: 'Pull Requests' },
        { name: 'GitHub' },
        { name: 'Agile/Scrum' },
        { name: 'Jira' },
        { name: 'Confluence' },
        { name: 'Postman' },
        { name: 'REST APIs' },
        { name: 'Ngrok' },
        { name: 'MongoDB' },
        { name: 'JavaScript' },
        { name: 'Node.js' },
        { name: 'SQL' },
        { name: 'Figma' },
        { name: 'Bitbucket' },
        { name: 'Angular' },
        { name: 'Xcode' },
        { name: 'SourceTree' },
        { name: 'Docker' },
        { name: 'Objective-C' },
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'React' },
        { name: 'React Native' },
      ],
    },
  ],

  // ===== PROFESSIONAL EXPERIENCES =====
  experiences: [
    {
      id: 'company-a',
      company: { en: 'Cofomo - Consulting for ARTM', fr: "Cofomo - Consultante pour l'ARTM" },
      role: { en: 'Android Developer', fr: 'Développeuse Android' },
      type: { en: 'Montréal', fr: 'Montréal' },
      period: { en: '06/2026 - 12/2026', fr: '06/2026 - 12/2026' },
      logo: 'images/logo-chrono.svg',
      description: {
        en: 'Design, development, and testing of the latest native Android version of **Chrono**.',
        fr: 'Conception, développement et tests de la dernière version native Android de **Chrono**.',
      },
      techs: [
        'Développement Android',
        'Implication active',
        'Analyse des besoins',
        'Diagnostic & Résolution de problèmes',
        'Tests fonctionnels et automatisés',
        'Documentation technique',
        'Autonomie',
        'Gestion des risques',
      ],
      isHighlighted: true,
      detailsOpen: true,
      details: {
        context1: {
          en: '',
          fr: '',
        },
        context2: {
          en: '**Chrono** enables public transit users in the Greater Montreal area to plan trips, track bus arrivals in real time, and top up OPUS cards using their phones.',
          fr: "**Chrono** permet aux usagers du transport collectif de la région métropolitaine de Montréal de planifier leurs déplacements, de suivre l'arrivée des autobus en temps réel et de recharger leur carte OPUS avec leur téléphone.",
        },
        tasks: {
          en: [
            '**Design, develop, and maintain** the application to deliver an optimal user experience.',
            'Implement **quality, optimized code** while respecting **development best practices** and keeping up with the evolution of languages, technologies, and standards.',
            '**Ensure production environment stability**, **remain attentive to** user needs and challenges, and quickly resolve failures.',
            'Collaborate with **cross-functional teams** (product, design, QA, backend) and **demonstrate** the latest features developed.',
            '**Participate in code reviews**, contribute to documentation improvement, and support **knowledge transfer**.',
          ],
          fr: [
            "**Concevoir, développer et maintenir** l'application pour offrir une expérience utilisateur optimale.",
            "Implémenter du **code de qualité**, optimisé et facile à maintenir, en respectant les **bonnes pratiques de développement** et en suivant l'évolution des langages, technologies et standards.",
            "**Assurer la stabilité** des environnements de production, **être à l'écoute** des besoins et des enjeux rencontrés par les utilisateurs·ices, et intervenir rapidement pour résoudre les problèmes.",
            'Collaborer avec les **équipes multidisciplinaires** (produit, design, QA, backend) et faire des démos des dernières fonctionnalités développées.',
            "**Participer aux revues de code**, à l\'amélioration de la documentation et au transfert de connaissances.",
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
      role: { en: 'Software Developer & QA Analyst', fr: 'Développeuse logiciels & Analyste QA' },
      type: { en: 'Montréal', fr: 'Montréal' },
      period: { en: '02/2021 - 10/2025', fr: '02/2021 - 10/2025' },
      logo: '/MY_CV/images/mtransport-logo.svg',
      description: {
        en: 'Product development, implementation, and testing of a web platform and its associated applications used by more than 10,000 users.',
        fr: 'Conception, développement et tests d’une plateforme web et de ses applications associées utilisées par plus de 10 000 utilisateurs·rices.',
      },
      techs: [
        "Esprit d'analyse",
        'Analyse des besoins',
        'Rédaction de documentation',
        'Rigueur',
        'Suivi de projets',
        'Souci du détail',
      ],
      isHighlighted: true,
      details: {
        context1: {
          en: '',
          fr: '',
        },
        context2: {
          en: 'At mPhase, I worked within a team of 10 developers in an Agile/Scrum environment with time-boxed sprints, utilizing a CI/CD pipeline (GitHub Actions, Sentry), and conducting code reviews and branch checkouts for every pull request.',
          fr: "À mPhase, j'ai travaillé avec une équipe de 10 développeur·euse·s appliquant la méthodologie Agile/Scrum basée sur des sprints d'une durée définie, pipeline CI/CD avec GitHub Actions et Sentry, code review et checkout sur chaque PR.",
        },
        tasks: {
          en: [
            'Designed **front-end and mobile solutions** with multidisciplinary teams, helping define client needs and acceptance criteria.',
            'Participated in **code reviews** and **pull request validation** within an Agile/Scrum team.',
            'Designed and executed **functional, regression, and integration tests**, and tested **REST APIs** with the back-end team.',
            'Wrote **technical documentation** and presented **feature demos** to the team to share progress and gather feedback.',
          ],
          fr: [
            'Conception de **solutions front-end et mobiles** avec des équipes multidisciplinaires, de la définition des besoins clients aux critères d’acceptation.',
            'Participation aux **revues de code** et à la validation des **pull requests** au sein d’une équipe Agile/Scrum.',
            'Conception et exécution de **tests fonctionnels, de régression et d’intégration**, ainsi que de **tests d’API REST** avec l’équipe back-end.',
            'Rédaction de **documentation technique** et **démos** à l’équipe dans le but de partager l’avancement des fonctionnalités et de recueillir les commentaires de l’équipe.',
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
      role: { en: 'Road agent', fr: 'Agente de route' },
      type: { en: 'Montréal', fr: 'Montréal' },
      period: { en: '02/2018 - 09/2019', fr: '02/2018 - 09/2019' },
      logo: '/MY_CV/images/commu-logo.svg',
      description: {
        en: 'Managed technical aspects of the vehicle fleet, including inspections, transfers to car wash or charging stations, and equipping vehicles with missing essentials.',
        fr: "Gestion technique de la flotte automobile : inspections, transferts vers les stations de lavage ou de recharge, ajout d'équipements de base manquants...",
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
      details: {
        context1: {
          en: 'Leading car-sharing company in Canada, operating over 4,500 self-service vehicles in 6 cities."',
          fr: 'Leader de l’autopartage au Canada avec plus de 4500 véhicules en libre-service dans 6 villes.',
        },
        tasks: {
          en: [
            'Coordinated daily activity tracking with the logistics team using the internal application.',
            'Proposed solutions to improve team coordination and operations.',
          ],
          fr: [
            'Coordination quotidienne du suivi des activités avec l’équipe logistique à l’aide de l’application interne.',
            'Proposition de solutions pour améliorer la coordination et le fonctionnement de l’équipe.',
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
      degree: { en: 'BTS - International Trade', fr: 'BTS - Commerce International' },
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
          fr: 'Sous toutes ses formes : expositions, musées, cirque, musique, théâtre, etc.)',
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
