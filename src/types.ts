export type VehicleStatus = 'Disponible' | 'Loué' | 'En Réparation';
export type VehicleCategory = 'Citadine' | 'Berline' | 'Utilitaire';

export interface BaseVehicle {
  id: string;
  immatriculation: string;
  marque: string;
  categorie: VehicleCategory;
  kilometrage: number;
  statut: VehicleStatus;
  tarifJournalier: number;
  image?: string;
}

export interface Voiture extends BaseVehicle {
  type: 'Voiture';
  nombrePlaces: number;
}

export interface Camion extends BaseVehicle {
  type: 'Camion';
  chargeUtile: number;
}

export type Vehicle = Voiture | Camion;

export interface Client {
  id: string;
  nom: string;
  telephone: string;
  permisConduire: string;
  permisValide: boolean;
}

export interface Contrat {
  id: string;
  clientId: string;
  vehiculeId: string;
  dateDepart: string;
  nombreJours: number;
  tarifJournalier: number;
  prixTotal: number;
  statut: 'Actif' | 'Terminé';
}

export type UserRole = 'Agent' | 'Client' | 'Mécanicien';
export type Language = 'fr' | 'en' | 'ar';

export const TRANSLATIONS = {
  fr: {
    title: "AutoParc - Location de Voitures",
    login: "Connexion",
    username: "Nom d'utilisateur",
    password: "Mot de passe",
    connect: "Se connecter",
    client: "Client",
    vehicles: "Véhicules",
    simulation: "Simulation de Devis",
    model: "Modèle",
    days: "Nombre de jours",
    calculate: "Calculer le devis",
    total: "Prix Total",
    available: "Disponible",
    rented: "Loué",
    repair: "En Réparation",
    errorDays: "Le nombre de jours doit être au moins 1.",
    addClient: "Ajouter un Client",
    addVehicle: "Ajouter un Véhicule",
    name: "Nom",
    phone: "Téléphone",
    license: "Permis de conduire",
    save: "Enregistrer",
    cancel: "Annuler",
    darkMode: "Mode Sombre",
    language: "Langue",
    rent: "Louer",
    return: "Retourner",
    contracts: "Contrats",
    clientName: "Nom du Client",
    startDate: "Date de Début",
    status: "Statut",
    active: "Actif",
    finished: "Terminé",
    mechanic: "Mécanicien",
    agent: "Agent",
    role: "Rôle",
    repairAction: "Réparer",
    markAvailable: "Rendre Disponible",
    noContracts: "Aucun contrat actif."
  },
  en: {
    title: "AutoParc - Car Rental",
    login: "Login",
    username: "Username",
    password: "Password",
    connect: "Connect",
    client: "Client",
    vehicles: "Vehicles",
    simulation: "Quote Simulation",
    model: "Model",
    days: "Number of days",
    calculate: "Calculate quote",
    total: "Total Price",
    available: "Available",
    rented: "Rented",
    repair: "In Repair",
    errorDays: "Number of days must be at least 1.",
    addClient: "Add Client",
    addVehicle: "Add Vehicle",
    name: "Name",
    phone: "Phone",
    license: "Driving License",
    save: "Save",
    cancel: "Cancel",
    darkMode: "Dark Mode",
    language: "Language",
    rent: "Rent",
    return: "Return",
    contracts: "Contracts",
    clientName: "Client Name",
    startDate: "Start Date",
    status: "Status",
    active: "Active",
    finished: "Finished",
    mechanic: "Mechanic",
    agent: "Agent",
    role: "Role",
    repairAction: "Repair",
    markAvailable: "Mark Available",
    noContracts: "No active contracts."
  },
  ar: {
    title: "أوتو بارك - تأجير السيارات",
    login: "تسجيل الدخول",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    connect: "دخول",
    client: "عميل",
    vehicles: "مركبات",
    simulation: "محاكاة التكلفة",
    model: "الطراز",
    days: "عدد الأيام",
    calculate: "احسب التكلفة",
    total: "السعر الإجمالي",
    available: "متاح",
    rented: "مؤجر",
    repair: "قيد الإصلاح",
    errorDays: "يجب أن يكون عدد الأيام 1 على الأقل.",
    addClient: "إضافة عميل",
    addVehicle: "إضافة مركبة",
    name: "الاسم",
    phone: "الهاتف",
    license: "رخصة القيادة",
    save: "حفظ",
    cancel: "إلغاء",
    darkMode: "الوضع الليلي",
    language: "اللغة",
    rent: "تأجير",
    return: "إرجاع",
    contracts: "العقود",
    clientName: "اسم العميل",
    startDate: "تاريخ البدء",
    status: "الحالة",
    active: "نشط",
    finished: "منتهي",
    mechanic: "ميكانيكي",
    agent: "وكيل",
    role: "الدور",
    repairAction: "إصلاح",
    markAvailable: "جعله متاحاً",
    noContracts: "لا توجد عقود نشطة."
  }
};
