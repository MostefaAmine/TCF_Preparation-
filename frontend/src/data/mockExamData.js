export const EXAM_DURATION_SECONDS = 90 * 60; // 90 minutes (01:30:00)
export const LOW_TIME_THRESHOLD_SECONDS = 5 * 60; // 5 minutes warning

export const CANDIDATE_EXAM_INFO = {
  nom: 'Benali',
  prenom: 'Yasmine',
  dateExamen: '01/01/2027',
  typeExamen: 'TCF Tout Public',
  numeroExamen: 'TCF-2027-04819',
};

export const EXAM_SECTION_TITLE = 'Compréhension orale';

const BASE_QUESTIONS = [
  {
    prompt:
      "Selon l'enregistrement, quelle est la principale raison du changement de programme ?",
    options: [
      'Un retard imprévu dans la livraison du matériel technique.',
      "L'indisponibilité de l'intervenant principal suite à un contretemps.",
      'Une modification des horaires imposée par la direction du centre.',
      'Le nombre insuffisant de participants inscrits pour cette séance.',
    ],
  },
  {
    prompt:
      "D'après le dialogue, que décide finalement de faire la cliente ?",
    options: [
      "Annuler sa réservation et demander un remboursement complet.",
      'Reporter son rendez-vous à la semaine suivante.',
      "Accepter la proposition alternative proposée par l'employé.",
      'Contacter le service clientèle par courrier électronique.',
    ],
  },
  {
    prompt:
      "Quel conseil le présentateur donne-t-il aux auditeurs concernant les transports ?",
    options: [
      "D'éviter le centre-ville pendant toute la matinée.",
      'De privilégier les lignes de tramway jusqu’à nouvel ordre.',
      'De réserver leurs billets à l’avance sur internet.',
      'De partir plus tôt en raison de travaux sur la voie principale.',
    ],
  },
  {
    prompt:
      'Quel sentiment exprime la personne interrogée à propos de son nouveau poste ?',
    options: [
      'Une certaine appréhension face aux responsabilités demandées.',
      'Une grande satisfaction quant à l’ambiance de son équipe.',
      'Une déception liée aux horaires de travail irréguliers.',
      'Un souhait de changer rapidement de secteur d’activité.',
    ],
  },
  {
    prompt:
      "Selon l'annonce diffusée en gare, où les voyageurs doivent-ils se rendre ?",
    options: [
      'Au guichet central situé près de la sortie nord.',
      'Sur le quai numéro quatre avant le départ.',
      "À l'espace d'accueil réservé aux correspondances.",
      'Dans le hall principal pour valider leur titre de transport.',
    ],
  },
  {
    prompt:
      "Quel est l'objectif principal de la nouvelle initiative présentée dans ce reportage ?",
    options: [
      'Réduire la consommation énergétique des bâtiments publics.',
      'Encourager les habitants à participer aux activités culturelles.',
      'Faciliter l’accès des étudiants aux bibliothèques municipales.',
      'Améliorer la circulation des vélos dans les quartiers périphériques.',
    ],
  },
];

export const MOCK_QUESTIONS = Array.from({ length: 30 }, (_, index) => {
  const template = BASE_QUESTIONS[index % BASE_QUESTIONS.length];
  return {
    id: index + 1,
    number: index + 1,
    section: EXAM_SECTION_TITLE,
    prompt: template.prompt,
    options: template.options.map((text, optionIndex) => ({
      key: String.fromCharCode(65 + optionIndex), // A, B, C, D
      text,
    })),
  };
});
