import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { EyeIcon, PencilIcon } from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
    adresse: string | null;
    dateNaissance: string | null;
    sexe: string | null;
    created_at: string;
}

interface Patient {
    id: number;
    user_id: number;
    historique_medic: string | null;
    facteurs_declenchants: string | null;
    created_at: string;
    updated_at: string;
    user: User;
}

interface Props {
    patients: {
        data: Patient[];
        links: any[];
    };
}

// Fonction de formatage de date
const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
};

export default function PatientIndex({ patients }: Props) {
    return (
        <AppLayout>
            <Head title="Liste des patients" />
            
            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold">Gestion des Patients</h2>
                                <Link 
                                    href={route('patients.create')}
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                >
                                    Ajouter un Patient
                                </Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Nom
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Email
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Adresse
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Date de Naissance
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Inscrit le
                                            </th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {patients.data.map((patient) => (
                                            <tr key={patient.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                            {patient.user.name}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500 dark:text-gray-300">
                                                        {patient.user.email}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500 dark:text-gray-300">
                                                        {patient.user.adresse || 'Non renseigné'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500 dark:text-gray-300">
                                                        {patient.user.dateNaissance ? formatDate(patient.user.dateNaissance) : 'Non renseigné'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500 dark:text-gray-300">
                                                        {formatDate(patient.created_at)}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex justify-end space-x-2">
                                                        <Link
                                                            href={route('patients.show', patient.id)}
                                                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1"
                                                            title="Voir"
                                                        >
                                                            <EyeIcon className="h-5 w-5" />
                                                        </Link>
                                                        <Link
                                                            href={route('patients.edit', patient.id)}
                                                            className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 p-1"
                                                            title="Modifier"
                                                        >
                                                            <PencilIcon className="h-5 w-5" />
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {patients.links.length > 3 && (
                                <div className="mt-4">
                                    <nav className="flex justify-between">
                                        {patients.links[0].url && (
                                            <Link
                                                href={patients.links[0].url}
                                                className="px-4 py-2 border rounded-md text-sm font-medium"
                                            >
                                                &laquo; Précédent
                                            </Link>
                                        )}
                                        <div className="hidden md:flex space-x-2">
                                            {patients.links.slice(1, -1).map((link, index) => (
                                                <Link
                                                    key={index}
                                                    href={link.url || '#'}
                                                    className={`px-4 py-2 border rounded-md text-sm font-medium ${
                                                        link.active ? 'bg-blue-50 border-blue-500 text-blue-600' : ''
                                                    }`}
                                                >
                                                    {link.label}
                                                </Link>
                                            ))}
                                        </div>
                                        {patients.links[patients.links.length - 1].url && (
                                            <Link
                                                href={patients.links[patients.links.length - 1].url}
                                                className="px-4 py-2 border rounded-md text-sm font-medium"
                                            >
                                                Suivant &raquo;
                                            </Link>
                                        )}
                                    </nav>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}