import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    HeartPulseIcon, 
    ActivityIcon, 
    ThermometerIcon, 
    AirVentIcon,
    UserIcon,
    CalendarIcon,
    PencilIcon,
    ArrowLeftIcon
} from 'lucide-react';

interface Patient {
    id: number;
    user: {
        name: string;
    };
}

interface DonneePhysiologique {
    id: number;
    timestamp: string;
    frequence_cardiaque: number;
    saturation_oxygene: number;
    activite_physique: number;
    qualite_air: number;
    temperature: number;
    patient: Patient;
}

interface Props {
    donnee: DonneePhysiologique;
}

const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export default function DonneePhysiologiqueShow({ donnee }: Props) {
    const isFreqNormal = donnee.frequence_cardiaque >= 60 && donnee.frequence_cardiaque <= 100;
    const isSaturationNormal = donnee.saturation_oxygene >= 95;

    return (
        <AppLayout>
            <Head title={`Détails donnée physiologique`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Button variant="outline" asChild>
                        <Link href={route('donnees-physiologiques.index')}>
                            <ArrowLeftIcon className="h-4 w-4 mr-2" />
                            Retour
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href={route('donnees-physiologiques.edit', donnee.id)}>
                            <PencilIcon className="h-4 w-4 mr-2" />
                            Modifier
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserIcon className="h-5 w-5" />
                                <span>Patient</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium">{donnee.patient.user.name}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarIcon className="h-5 w-5" />
                                <span>Date et heure</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{formatDateTime(donnee.timestamp)}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <HeartPulseIcon className="h-5 w-5" />
                                <span>Fréquence cardiaque</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <p className="text-2xl font-bold">{donnee.frequence_cardiaque} bpm</p>
                                <Badge variant={isFreqNormal ? 'default' : 'destructive'}>
                                    {isFreqNormal ? 'Normal' : 'Anormal'}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                                Normale: 60-100 bpm
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ActivityIcon className="h-5 w-5" />
                                <span>Saturation en O₂</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <p className="text-2xl font-bold">{donnee.saturation_oxygene}%</p>
                                <Badge variant={isSaturationNormal ? 'default' : 'destructive'}>
                                    {isSaturationNormal ? 'Normal' : 'Bas'}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                                Normale: ≥95%
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ThermometerIcon className="h-5 w-5" />
                                <span>Température</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">{donnee.temperature}°C</p>
                            <p className="text-sm text-muted-foreground mt-2">
                                Normale: 36.1°C - 37.2°C
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ActivityIcon className="h-5 w-5" />
                                <span>Activité physique</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-4">
                                <p className="text-2xl font-bold">{donnee.activite_physique}%</p>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div 
                                        className="bg-blue-600 h-2.5 rounded-full" 
                                        style={{ width: `${donnee.activite_physique}%` }}
                                    ></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <AirVentIcon className="h-5 w-5" />
                                <span>Qualité de l'air</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-4">
                                <p className="text-2xl font-bold">{donnee.qualite_air}%</p>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div 
                                        className="bg-green-600 h-2.5 rounded-full" 
                                        style={{ width: `${donnee.qualite_air}%` }}
                                    ></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}