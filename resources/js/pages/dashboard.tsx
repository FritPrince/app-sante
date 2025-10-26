import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { 
  ActivityIcon,
  HeartPulseIcon,
  CalendarCheckIcon,
  AlertCircleIcon,
  UserIcon,
  ClockIcon,
  ArrowUpIcon,
  TrendingUpIcon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

interface Props {
    stats: {
        patients: number;
        rdv_today: number;
        alertes_recentes: number;
        evolution_patients: number;
    };
    latestData: any[];
    upcomingAppointments: any[];
    criticalPatients: any[];
}

const StatCard = ({ title, value, icon, trend, className = '' }: { title: string; value: number; icon: React.ReactNode; trend?: number; className?: string }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className={`rounded-xl p-6 shadow-lg ${className}`}
    >
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-gray-600">{title}</p>
                <p className="text-3xl font-bold mt-2">{value}</p>
            </div>
            <div className="p-3 rounded-full bg-white bg-opacity-20">
                {icon}
            </div>
        </div>
        {trend !== undefined && (
            <div className={`mt-4 flex items-center ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {trend >= 0 ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowUpIcon className="h-4 w-4 transform rotate-180" />}
                <span className="ml-1 text-sm">{Math.abs(trend)}%</span>
            </div>
        )}
    </motion.div>
);

const PatientStatusCard = ({ patient }: { patient: any }) => { 
    const patientName = patient?.user?.name || 'Nom inconnu';
    const condition = patient?.condition || 'Condition inconnue';
    const heartRate = patient?.frequence_cardiaque ?? '--';
    const oxygenLevel = patient?.saturation_oxygene ?? '--';
    const temperature = patient?.temperature ?? '--';
    
    <motion.div 
        whileHover={{ scale: 1.02 }}
        className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-700"
    >
        <div className="flex items-center space-x-3">
            <div className={`h-3 w-3 rounded-full ${patient.status === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
            <div>
                <h3 className="font-medium">{patientName}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{patient.condition}</p>
            </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div>
                <p className="text-xs text-gray-500">BPM</p>
                <p className={`font-semibold ${patient.frequence_cardiaque > 100 ? 'text-red-500' : ''}`}>
                    {patient.frequence_cardiaque}
                </p>
            </div>
            <div>
                <p className="text-xs text-gray-500">O2</p>
                <p className={`font-semibold ${patient.saturation_oxygene < 90 ? 'text-red-500' : ''}`}>
                    {patient.saturation_oxygene}%
                </p>
            </div>
            <div>
                <p className="text-xs text-gray-500">Temp</p>
                <p className="font-semibold">{patient.temperature}°C</p>
            </div>
        </div>
    </motion.div>
};

export default function Dashboard({ stats, latestData, upcomingAppointments, criticalPatients }: Props) {
    return (
        <AppLayout>
            <Head title="Tableau de bord" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">Tableau de bord</h1>
                        <p className="text-gray-500">Vue d'ensemble du système de surveillance</p>
                    </div>
                    <Badge variant="outline" className="border-green-500 text-green-500">
                        <TrendingUpIcon className="h-4 w-4 mr-1" />
                        Système opérationnel
                    </Badge>
                </div>

                {/* Cartes de statistiques */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard 
                        title="Patients suivis" 
                        value={stats.patients} 
                        icon={<UserIcon className="h-5 w-5 text-blue-500" />}
                        trend={stats.evolution_patients}
                        className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10"
                    />
                    
                    <StatCard 
                        title="RDV aujourd'hui" 
                        value={stats.rdv_today} 
                        icon={<CalendarCheckIcon className="h-5 w-5 text-purple-500" />}
                        className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/10"
                    />
                    
                    <StatCard 
                        title="Alertes critiques" 
                        value={stats.alertes_recentes} 
                        icon={<AlertCircleIcon className="h-5 w-5 text-red-500" />}
                        className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-900/10"
                    />
                    
                    <StatCard 
                        title="Actifs maintenant" 
                        value={criticalPatients.length} 
                        icon={<ActivityIcon className="h-5 w-5 text-green-500" />}
                        className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10"
                    />
                </div>

                {/* Grille principale */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Patients critiques */}
                    <div className="lg:col-span-1">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
                >
                    <h2 className="flex items-center text-lg font-semibold mb-4">
                        <HeartPulseIcon className="h-5 w-5 text-red-500 mr-2" />
                        Patients critiques
                    </h2>
                    <div className="space-y-3">
                        {criticalPatients.length > 0 ? (
                            criticalPatients.map(patient => (
                                <PatientStatusCard 
                                    key={patient.id} 
                                    patient={patient} 
                                />
                            ))
                        ) : (
                            <p className="text-gray-500 text-center py-4">
                                Aucun patient critique actuellement
                            </p>
                        )}
                    </div>
                </motion.div>
            </div>

                    {/* Dernières données et rendez-vous */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Dernières données physiologiques */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
                        >
                            <h2 className="flex items-center text-lg font-semibold mb-4">
                                <ActivityIcon className="h-5 w-5 text-blue-500 mr-2" />
                                Dernières données physiologiques
                            </h2>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead>
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">BPM</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">O2</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Temp</th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Heure</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                        {latestData.map((data) => (
                                            <tr key={data.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="text-sm font-medium">{data.patient.user.name}</div>
                                                    </div>
                                                </td>
                                                <td className={`px-4 py-3 whitespace-nowrap text-sm ${data.frequence_cardiaque > 100 ? 'text-red-500 font-bold' : ''}`}>
                                                    {data.frequence_cardiaque}
                                                </td>
                                                <td className={`px-4 py-3 whitespace-nowrap text-sm ${data.saturation_oxygene < 90 ? 'text-red-500 font-bold' : ''}`}>
                                                    {data.saturation_oxygene}%
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm">{data.temperature}°C</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(data.timestamp).toLocaleTimeString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>

                        {/* Prochains rendez-vous */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700"
                        >
                            <h2 className="flex items-center text-lg font-semibold mb-4">
                                <ClockIcon className="h-5 w-5 text-purple-500 mr-2" />
                                Prochains rendez-vous
                            </h2>
                            <div className="space-y-4">
                                {upcomingAppointments.map((rdv) => (
                                    <div key={rdv.id} className="flex items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-700/30 rounded-lg transition-colors">
                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                            <CalendarCheckIcon className="h-5 w-5 text-purple-500" />
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium">{rdv.patient.user.name}</p>
                                                <span className={`px-2 py-1 rounded-full text-xs ${
                                                    rdv.statut === 'confirme' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                                                    rdv.statut === 'annule' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                                                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                                }`}>
                                                    {rdv.statut.replace('_', ' ')}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between mt-1">
                                                <p className="text-sm text-gray-500">avec Dr. {rdv.professionnel.user.name}</p>
                                                <p className="text-sm font-medium">
                                                    {new Date(rdv.date_heure).toLocaleString('fr-FR', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}