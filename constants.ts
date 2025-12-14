import { NewsItem, StatItem, TeamMember, FacilityItem, TestimonialItem } from './types';

export const SCHOOL_NAME = "Complexe Scolaire Les Technocrates";
export const SLOGAN = "Travail – Discipline – Réussite";
export const ADDRESS = "Magnabougou, Bamako-Mali";
export const CONTACT_EMAIL = "contact@technocrates-mali.edu";
export const CONTACT_PHONE = "+223 70 00 00 00";

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: "Journée de l'Excellence",
    date: "12 Décembre 2024",
    description: "Célébration de nos meilleurs élèves et remise de prix pour les performances académiques exceptionnelles.",
    imageUrl: "https://picsum.photos/seed/excellence/600/400"
  },
  {
    id: 2,
    title: "Sortie au Musée National",
    date: "28 Novembre 2024",
    description: "Une visite éducative enrichissante pour découvrir l'histoire et la culture du Mali.",
    imageUrl: "https://picsum.photos/seed/museum/600/400"
  },
  {
    id: 3,
    title: "Sensibilisation à l'hygiène",
    date: "10 Octobre 2024",
    description: "Ateliers pratiques et conférences sur l'importance de l'hygiène et de la santé à l'école.",
    imageUrl: "https://picsum.photos/seed/hygiene/600/400"
  },
  {
    id: 4,
    title: "Rentrée scolaire 2024-2025",
    date: "18 Septembre 2024",
    description: "Accueil chaleureux des nouveaux et anciens élèves pour une nouvelle année de succès.",
    imageUrl: "https://picsum.photos/seed/rentree/600/400"
  }
];

export const STATS_DATA: StatItem[] = [
  { id: 1, value: 520, label: "Étudiants" },
  { id: 2, value: 38, label: "Enseignants" },
  { id: 3, value: 96, label: "Réussite au DEF", suffix: "%" },
  { id: 4, value: 2, label: "Sorties / Trimestre" },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  { id: 1, name: "Mme. Traoré Aminata", role: "Directrice Générale", imageUrl: "https://picsum.photos/seed/director/300/300" },
  { id: 2, name: "M. Diarra Moussa", role: "Directeur Adjoint", imageUrl: "https://picsum.photos/seed/deputy/300/300" },
  { id: 3, name: "M. Koné Bakary", role: "Responsable Pédagogique", imageUrl: "https://picsum.photos/seed/pedagogical/300/300" },
];

export const FACILITIES: FacilityItem[] = [
  { id: 1, name: "Salles de Classe", count: "22", iconName: "School" },
  { id: 2, name: "Bibliothèque", count: "450+ Livres", iconName: "BookOpen" },
  { id: 3, name: "Laboratoire de Sciences", count: "Équipé", iconName: "FlaskConical" },
  { id: 4, name: "Salle Informatique", count: "18 PC", iconName: "Monitor" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  { id: 1, name: "Famille Coulibaly", role: "Parents d'élève", text: "Une école qui allie tradition et modernité. Nos enfants s'y épanouissent pleinement." },
  { id: 2, name: "A. Maïga", role: "Ancien élève", text: "La rigueur apprise aux Technocrates m'a servi tout au long de mon parcours universitaire." },
];