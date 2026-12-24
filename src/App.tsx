import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Truck, 
  Plus, 
  Wrench, 
  ChevronRight,
  Clock,
  User as UserIcon,
  LayoutDashboard,
  Moon,
  Sun,
  Globe,
  Calculator,
  LogOut,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Vehicle, Client, UserRole, Language, TRANSLATIONS, VehicleCategory, VehicleStatus, Contrat } from './types';

// Mock Initial Data
const INITIAL_VEHICLES: Vehicle[] = [
  { id: 'v1', immatriculation: 'AB-123-CD', marque: 'Citadine Compact', categorie: 'Citadine', kilometrage: 45000, statut: 'Disponible', tarifJournalier: 45, type: 'Voiture', nombrePlaces: 5, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400' },
  { id: 'v2', immatriculation: 'EF-456-GH', marque: 'Berline Luxe', categorie: 'Berline', kilometrage: 12000, statut: 'Disponible', tarifJournalier: 85, type: 'Voiture', nombrePlaces: 5, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=400' },
  { id: 'v3', immatriculation: 'IJ-789-KL', marque: 'Utilitaire Pro', categorie: 'Utilitaire', kilometrage: 85000, statut: 'Disponible', tarifJournalier: 120, type: 'Camion', chargeUtile: 3.5, image: 'https://images.unsplash.com/photo-1586191582151-f73872dfd183?auto=format&fit=crop&q=80&w=400' },
];

const CATEGORY_PRICES: Record<VehicleCategory, number> = {
  'Citadine': 45,
  'Berline': 85,
  'Utilitaire': 120
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('Agent');
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState<Language>('fr');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'clientForm' | 'vehicleForm' | 'contracts'>('dashboard');
  
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('autoparc_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('autoparc_clients');
    return saved ? JSON.parse(saved) : [];
  });
  const [contracts, setContracts] = useState<Contrat[]>(() => {
    const saved = localStorage.getItem('autoparc_contracts');
    return saved ? JSON.parse(saved) : [];
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('autoparc_vehicles', JSON.stringify(vehicles));
    localStorage.setItem('autoparc_clients', JSON.stringify(clients));
    localStorage.setItem('autoparc_contracts', JSON.stringify(contracts));
  }, [vehicles, clients, contracts]);

  const handleRent = (vehicleId: string, clientId: string, days: number) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle || vehicle.statut !== 'Disponible') return;

    const newContract: Contrat = {
      id: Date.now().toString(),
      clientId,
      vehiculeId: vehicleId,
      dateDepart: new Date().toISOString(),
      nombreJours: days,
      tarifJournalier: vehicle.tarifJournalier,
      prixTotal: vehicle.tarifJournalier * days,
      statut: 'Actif'
    };

    setContracts([...contracts, newContract]);
    setVehicles(vehicles.map(v => v.id === vehicleId ? { ...v, statut: 'Loué' } : v));
  };

  const handleReturn = (contractId: string) => {
    const contract = contracts.find(c => c.id === contractId);
    if (!contract) return;

    setContracts(contracts.map(c => c.id === contractId ? { ...c, statut: 'Terminé' } : c));
    setVehicles(vehicles.map(v => v.id === contract.vehiculeId ? { ...v, statut: 'Disponible' } : v));
  };

  const handleRepair = (vehicleId: string) => {
    setVehicles(vehicles.map(v => v.id === vehicleId ? { ...v, statut: 'En Réparation' } : v));
  };

  const handleMarkAvailable = (vehicleId: string) => {
    setVehicles(vehicles.map(v => v.id === vehicleId ? { ...v, statut: 'Disponible' } : v));
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={(role) => { setUserRole(role); setIsLoggedIn(true); }} lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} />;
  }

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300",
      darkMode ? "bg-[#0f172a] text-slate-200" : "bg-[#f8fafc] text-slate-900",
      lang === 'ar' ? "rtl" : "ltr"
    )} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className={cn(
        "h-20 border-b flex items-center justify-between px-8 sticky top-0 z-50 backdrop-blur-md",
        darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white/80 border-slate-200"
      )}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Car size={24} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight text-navy-900 dark:text-white uppercase leading-none">{t.title}</h1>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">{userRole}</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={cn("text-sm font-semibold transition-colors", activeTab === 'dashboard' ? "text-navy-900 dark:text-white" : "text-slate-500 hover:text-navy-900")}
          >
            Dashboard
          </button>
          {userRole === 'Agent' && (
            <>
              <button 
                onClick={() => setActiveTab('clientForm')}
                className={cn("text-sm font-semibold transition-colors", activeTab === 'clientForm' ? "text-navy-900 dark:text-white" : "text-slate-500 hover:text-navy-900")}
              >
                {t.client}
              </button>
              <button 
                onClick={() => setActiveTab('vehicleForm')}
                className={cn("text-sm font-semibold transition-colors", activeTab === 'vehicleForm' ? "text-navy-900 dark:text-white" : "text-slate-500 hover:text-navy-900")}
              >
                {t.vehicles}
              </button>
            </>
          )}
          <button 
            onClick={() => setActiveTab('contracts')}
            className={cn("text-sm font-semibold transition-colors", activeTab === 'contracts' ? "text-navy-900 dark:text-white" : "text-slate-500 hover:text-navy-900")}
          >
            {t.contracts}
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="relative group">
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
              <Globe size={20} />
              <span className="text-xs uppercase font-bold">{lang}</span>
            </button>
            <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              {(['fr', 'en', 'ar'] as Language[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 first:rounded-t-xl last:rounded-b-xl uppercase font-bold">
                  {l}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => setIsLoggedIn(false)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="p-8 max-w-7xl mx-auto space-y-12">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
              {/* Simulation Zone */}
              <SimulationZone lang={lang} />

              {/* Gallery */}
              <section className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-navy-900 dark:text-white">{t.vehicles}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {vehicles.map(v => (
                    <VehicleCard 
                      key={v.id} 
                      vehicle={v} 
                      lang={lang} 
                      userRole={userRole}
                      clients={clients}
                      onRent={(clientId, days) => handleRent(v.id, clientId, days)}
                      onRepair={() => handleRepair(v.id)}
                      onMarkAvailable={() => handleMarkAvailable(v.id)}
                    />
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'clientForm' && (
            <motion.div key="client" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
              <ClientForm 
                lang={lang} 
                onSave={(client) => {
                  setClients([...clients, { ...client, id: Date.now().toString(), permisValide: true } as Client]);
                  setActiveTab('dashboard');
                }} 
                onCancel={() => setActiveTab('dashboard')}
              />
            </motion.div>
          )}

          {activeTab === 'vehicleForm' && (
            <motion.div key="vehicle" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
              <VehicleForm 
                lang={lang} 
                onSave={(vehicle) => {
                  setVehicles([...vehicles, { ...vehicle, id: Date.now().toString(), statut: 'Disponible', kilometrage: 0 } as Vehicle]);
                  setActiveTab('dashboard');
                }} 
                onCancel={() => setActiveTab('dashboard')}
              />
            </motion.div>
          )}

          {activeTab === 'contracts' && (
            <motion.div key="contracts" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <ContractsList 
                lang={lang} 
                contracts={contracts} 
                clients={clients} 
                vehicles={vehicles} 
                onReturn={handleReturn}
                userRole={userRole}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function LoginPage({ onLogin, lang, setLang, darkMode, setDarkMode }: { onLogin: (role: UserRole) => void, lang: Language, setLang: (l: Language) => void, darkMode: boolean, setDarkMode: (d: boolean) => void }) {
  const t = TRANSLATIONS[lang];
  const [selectedRole, setSelectedRole] = useState<UserRole>('Agent');

  return (
    <div className={cn(
      "min-h-screen flex items-center justify-center p-6 transition-colors duration-300",
      darkMode ? "bg-[#0f172a]" : "bg-[#f1f5f9]"
    )}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "w-full max-w-md p-10 rounded-3xl shadow-2xl border",
          darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
        )}
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center text-white mb-4 shadow-xl">
            <Car size={32} />
          </div>
          <h1 className={cn("text-2xl font-bold uppercase", darkMode ? "text-white" : "text-navy-900")}>{t.login}</h1>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(selectedRole); }}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">{t.username}</label>
            <input type="text" required className={cn(
              "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-navy-900 outline-none transition-all",
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
            )} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">{t.password}</label>
            <input type="password" required className={cn(
              "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-navy-900 outline-none transition-all",
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
            )} />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">{t.role}</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Agent', 'Client', 'Mécanicien'] as UserRole[]).map(r => (
                <button 
                  key={r}
                  type="button"
                  onClick={() => setSelectedRole(r)}
                  className={cn(
                    "py-2 rounded-lg text-[10px] font-bold uppercase transition-all border",
                    selectedRole === r 
                      ? "bg-navy-900 text-white border-navy-900" 
                      : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  {r === 'Mécanicien' ? t.mechanic : r === 'Agent' ? t.agent : t.client}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full bg-navy-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-navy-800 transition-all active:scale-95">
            {t.connect}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t dark:border-slate-800 flex justify-between items-center">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="flex gap-2">
            {(['fr', 'en', 'ar'] as Language[]).map(l => (
              <button key={l} onClick={() => setLang(l)} className={cn("px-2 py-1 rounded text-xs font-bold uppercase", lang === l ? "bg-navy-900 text-white" : "hover:bg-slate-100 dark:hover:bg-slate-800")}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function SimulationZone({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const [model, setModel] = useState<VehicleCategory>('Citadine');
  const [days, setDays] = useState(1);
  const [total, setTotal] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    if (days < 1) {
      setError(t.errorDays);
      setTotal(null);
      return;
    }
    setError(null);
    setTotal(CATEGORY_PRICES[model] * days);
  };

  return (
    <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border dark:border-slate-800">
      <div className="flex items-center gap-3 mb-8">
        <Calculator className="text-navy-900 dark:text-white" />
        <h2 className="text-2xl font-bold text-navy-900 dark:text-white">{t.simulation}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase opacity-60">{t.model}</label>
          <select 
            value={model} 
            onChange={(e) => setModel(e.target.value as VehicleCategory)}
            className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none"
          >
            <option value="Citadine">Citadine (45€/j)</option>
            <option value="Berline">Berline (85€/j)</option>
            <option value="Utilitaire">Utilitaire (120€/j)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase opacity-60">{t.days}</label>
          <input 
            type="number" 
            value={days} 
            onChange={(e) => setDays(parseInt(e.target.value))}
            className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none"
          />
        </div>
        <button 
          onClick={handleCalculate}
          className="bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all"
        >
          {t.calculate}
        </button>
      </div>

      {error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-xl flex items-center gap-2">
          <AlertTriangle size={18} />
          <span className="text-sm font-semibold">{error}</span>
        </motion.div>
      )}

      {total !== null && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="mt-8 p-6 bg-navy-900 text-white rounded-2xl flex justify-between items-center shadow-inner"
        >
          <span className="text-lg font-bold uppercase tracking-widest opacity-80">{t.total}</span>
          <span className="text-4xl font-black">{total}€</span>
        </motion.div>
      )}
    </section>
  );
}

function VehicleCard({ 
  vehicle, 
  lang, 
  userRole, 
  clients, 
  onRent, 
  onRepair, 
  onMarkAvailable 
}: { 
  vehicle: Vehicle, 
  lang: Language, 
  userRole: UserRole,
  clients: Client[],
  onRent: (clientId: string, days: number) => void,
  onRepair: () => void,
  onMarkAvailable: () => void,
  key?: string
}) {
  const t = TRANSLATIONS[lang];
  const [isRenting, setIsRenting] = useState(false);
  const [selectedClient, setSelectedClient] = useState('');
  const [rentalDays, setRentalDays] = useState(1);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border dark:border-slate-800 overflow-hidden group hover:shadow-2xl transition-all duration-500">
        <div className="h-56 overflow-hidden relative">
          <img 
            src={vehicle.image || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=400"} 
            alt={vehicle.marque} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-4 py-1 rounded-full text-sm font-black shadow-lg">
            {vehicle.tarifJournalier}€/j
          </div>
        </div>
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-1">{vehicle.marque}</h3>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-40">{vehicle.categorie}</span>
            </div>
            <div className={cn(
              "text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border",
              vehicle.statut === 'Disponible' ? "text-green-600 border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-900" : 
              vehicle.statut === 'Loué' ? "text-red-600 border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-900" :
              "text-orange-600 border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-900"
            )}>
              {vehicle.statut === 'Disponible' ? t.available : vehicle.statut === 'Loué' ? t.rented : t.repair}
            </div>
          </div>

          {isRenting ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <select 
                value={selectedClient} 
                onChange={(e) => setSelectedClient(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border dark:bg-slate-800 dark:border-slate-700 text-sm outline-none"
              >
                <option value="">{t.clientName}</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
              </select>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={rentalDays} 
                  onChange={(e) => setRentalDays(parseInt(e.target.value))}
                  className="w-20 px-4 py-2 rounded-xl border dark:bg-slate-800 dark:border-slate-700 text-sm outline-none"
                  placeholder={t.days}
                />
                <button 
                  onClick={() => { onRent(selectedClient, rentalDays); setIsRenting(false); }}
                  disabled={!selectedClient || rentalDays < 1}
                  className="flex-1 bg-navy-900 text-white rounded-xl font-bold text-sm disabled:opacity-50"
                >
                  {t.save}
                </button>
                <button 
                  onClick={() => setIsRenting(false)}
                  className="px-4 border rounded-xl font-bold text-sm"
                >
                  X
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              {vehicle.statut === 'Disponible' && (userRole === 'Agent' || userRole === 'Client') && (
                <button 
                  onClick={() => setIsRenting(true)}
                  className="flex-1 bg-navy-900 text-white py-3 rounded-2xl font-bold hover:bg-navy-800 transition-all"
                >
                  {t.rent}
                </button>
              )}
              {userRole === 'Mécanicien' && (
                vehicle.statut === 'En Réparation' ? (
                  <button 
                    onClick={onMarkAvailable}
                    className="flex-1 bg-green-600 text-white py-3 rounded-2xl font-bold hover:bg-green-700 transition-all"
                  >
                    {t.markAvailable}
                  </button>
                ) : (
                  <button 
                    onClick={onRepair}
                    className="flex-1 bg-orange-600 text-white py-3 rounded-2xl font-bold hover:bg-orange-700 transition-all"
                  >
                    {t.repairAction}
                  </button>
                )
              )}
              <button 
                onClick={() => setShowDetails(true)}
                className="flex-1 border-2 border-navy-900 dark:border-white py-3 rounded-2xl font-bold hover:bg-navy-900 hover:text-white dark:hover:bg-white dark:hover:text-navy-900 transition-all"
              >
                Détails
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showDetails && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowDetails(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border dark:border-slate-800"
            >
              <div className="h-64 relative">
                <img src={vehicle.image} alt={vehicle.marque} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <button 
                  onClick={() => setShowDetails(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur rounded-full flex items-center justify-center text-white transition-all"
                >
                  X
                </button>
              </div>
              <div className="p-10 space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-bold text-navy-900 dark:text-white mb-2">{vehicle.marque}</h2>
                    <span className="text-xs font-black uppercase tracking-widest opacity-40">{vehicle.categorie}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-black text-navy-900 dark:text-white">{vehicle.tarifJournalier}€</p>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Par jour</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t dark:border-slate-800">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Immatriculation</p>
                    <p className="font-bold text-lg">{vehicle.immatriculation}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Kilométrage</p>
                    <p className="font-bold text-lg">{vehicle.kilometrage} km</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Type</p>
                    <p className="font-bold text-lg">{vehicle.type}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">
                      {vehicle.type === 'Voiture' ? 'Places' : 'Charge Utile'}
                    </p>
                    <p className="font-bold text-lg">
                      {vehicle.type === 'Voiture' ? vehicle.nombrePlaces : `${vehicle.chargeUtile} t`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function ClientForm({ lang, onSave, onCancel }: { lang: Language, onSave: (c: Partial<Client>) => void, onCancel: () => void }) {
  const t = TRANSLATIONS[lang];
  return (
    <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl border dark:border-slate-800 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-navy-900 dark:text-white">{t.addClient}</h2>
      <form className="space-y-6" onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        onSave({
          nom: formData.get('nom') as string,
          telephone: formData.get('phone') as string,
          permisConduire: formData.get('license') as string
        });
      }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">{t.name}</label>
            <input name="nom" required className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">{t.phone}</label>
            <input name="phone" required className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase opacity-60">{t.license}</label>
          <input name="license" required className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none" />
        </div>
        <div className="flex gap-4 pt-4">
          <button type="submit" className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all">{t.save}</button>
          <button type="button" onClick={onCancel} className="flex-1 border dark:border-slate-700 py-4 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">{t.cancel}</button>
        </div>
      </form>
    </div>
  );
}

function VehicleForm({ lang, onSave, onCancel }: { lang: Language, onSave: (v: Partial<Vehicle>) => void, onCancel: () => void }) {
  const t = TRANSLATIONS[lang];
  return (
    <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl border dark:border-slate-800 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-navy-900 dark:text-white">{t.addVehicle}</h2>
      <form className="space-y-6" onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const categorie = formData.get('categorie') as VehicleCategory;
        onSave({
          marque: formData.get('marque') as string,
          immatriculation: formData.get('immatriculation') as string,
          categorie,
          tarifJournalier: CATEGORY_PRICES[categorie],
          type: categorie === 'Utilitaire' ? 'Camion' : 'Voiture'
        });
      }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">Marque / Modèle</label>
            <input name="marque" required className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase opacity-60">Immatriculation</label>
            <input name="immatriculation" required className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase opacity-60">{t.model}</label>
          <select name="categorie" className="w-full px-4 py-3 rounded-xl border dark:bg-slate-800 dark:border-slate-700 outline-none">
            <option value="Citadine">Citadine</option>
            <option value="Berline">Berline</option>
            <option value="Utilitaire">Utilitaire</option>
          </select>
        </div>
        <div className="flex gap-4 pt-4">
          <button type="submit" className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all">{t.save}</button>
          <button type="button" onClick={onCancel} className="flex-1 border dark:border-slate-700 py-4 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">{t.cancel}</button>
        </div>
      </form>
    </div>
  );
}

function ContractsList({ 
  lang, 
  contracts, 
  clients, 
  vehicles, 
  onReturn,
  userRole
}: { 
  lang: Language, 
  contracts: Contrat[], 
  clients: Client[], 
  vehicles: Vehicle[], 
  onReturn: (id: string) => void,
  userRole: UserRole
}) {
  const t = TRANSLATIONS[lang];
  const activeContracts = contracts.filter(c => c.statut === 'Actif');

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-navy-900 dark:text-white">{t.contracts}</h2>
      {activeContracts.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border dark:border-slate-800 opacity-60">
          <Clock className="mx-auto mb-4 opacity-20" size={48} />
          <p className="font-bold uppercase tracking-widest">{t.noContracts}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {activeContracts.map(c => {
            const client = clients.find(cl => cl.id === c.clientId);
            const vehicle = vehicles.find(v => v.id === c.vehiculeId);
            return (
              <div key={c.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border dark:border-slate-800 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                    <UserIcon size={24} className="text-navy-900 dark:text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase tracking-widest opacity-40">{t.clientName}</p>
                    <p className="font-bold text-lg">{client?.nom || 'Inconnu'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                    <Car size={24} className="text-navy-900 dark:text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase tracking-widest opacity-40">{t.vehicles}</p>
                    <p className="font-bold text-lg">{vehicle?.marque || 'Inconnu'}</p>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm font-black uppercase tracking-widest opacity-40">{t.total}</p>
                  <p className="font-bold text-2xl text-navy-900 dark:text-white">{c.prixTotal}€</p>
                </div>
                {userRole === 'Agent' && (
                  <button 
                    onClick={() => onReturn(c.id)}
                    className="bg-navy-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-navy-800 transition-all"
                  >
                    {t.return}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
