import { Head, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    UserIcon,
    CalendarIcon,
    MapPinIcon,
    HeartPulseIcon,
    StethoscopeIcon,
    PencilIcon,
    ArrowLeftIcon 
} from 'lucide-react';

const breadcrumbs = (patientName: string): BreadcrumbItem[] => [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Patients', href: '/patients' },
    { title: patientName },
];

interface User {
    id: number;
    name: string;
    email: string;
    adresse: string | null;
    dateNaissance: string | null;
    sexe: 'M' | 'F' | 'Autre' | null;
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
    patient: Patient;
}

const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Non renseigné';
    const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
};

const getSexeLabel = (sexe: string | null) => {
    switch(sexe) {
        case 'M': return 'Masculin';
        case 'F': return 'Féminin';
        case 'Autre': return 'Autre';
        default: return 'Non renseigné';
    }
};

export default function PatientShow({ patient }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs(patient.user.name)}>
            <Head title={`Détails patient - ${patient.user.name}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Button variant="outline" size="sm" asChild>
                        <Link href={route('patients.index')}>
                            <ArrowLeftIcon className="h-4 w-4 mr-2" />
                            Retour à la liste
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href={route('patients.edit', patient.id)}>
                            <PencilIcon className="h-4 w-4 mr-2" />
                            Modifier
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Informations personnelles */}
                    <Card className="md:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserIcon className="h-5 w-5" />
                                <span>Informations personnelles</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Nom complet</p>
                                <p className="mt-1 font-medium">{patient.user.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Email</p>
                                <p className="mt-1">{patient.user.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Sexe</p>
                                <p className="mt-1">{getSexeLabel(patient.user.sexe)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Date de naissance</p>
                                <p className="mt-1">
                                    {patient.user.dateNaissance 
                                        ? formatDate(patient.user.dateNaissance) 
                                        : 'Non renseignée'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Date d'inscription</p>
                                <p className="mt-1">{formatDate(patient.created_at)}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Adresse */}
                    <Card className="md:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPinIcon className="h-5 w-5" />
                                <span>Adresse</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                {patient.user.adresse || 'Aucune adresse renseignée'}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Historique médical */}
                    <Card className="md:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <StethoscopeIcon className="h-5 w-5" />
                                <span>Historique médical</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-line">
                                {patient.historique_medic || 'Aucun historique médical renseigné'}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Facteurs déclenchants */}
                    <Card className="md:col-span-3">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <HeartPulseIcon className="h-5 w-5" />
                                <span>Facteurs déclenchants</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-line">
                                {patient.facteurs_declenchants || 'Aucun facteur déclenchant renseigné'}
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}