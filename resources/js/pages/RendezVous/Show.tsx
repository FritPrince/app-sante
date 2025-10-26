import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarIcon, ClockIcon, UserIcon, StethoscopeIcon, CheckIcon, XIcon, Clock3Icon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface User {
    id: number;
    name: string;
}

interface Patient {
    id: number;
    user: User;
}

interface Professionnel {
    id: number;
    user: User;
    specialite: string;
}

interface RendezVousMedical {
    id: number;
    date_heure: string;
    statut: string;
    patient: Patient;
    professionnel: Professionnel;
    created_at: string;
    updated_at: string;
}

interface Props {
    rendezVous: RendezVousMedical;
}

const formatDateTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export default function RendezVousShow({ rendezVous }: Props) {
    return (
        <AppLayout>
            <Head title={`Rendez-vous du ${formatDateTime(rendezVous.date_heure)}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Détails du rendez-vous</h1>
                    <div className="flex space-x-2">
                        <Button variant="outline" asChild>
                            <Link href={route('rendez-vous.edit', rendezVous.id)}>
                                Modifier
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={route('rendez-vous.index')}>
                                Retour
                            </Link>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarIcon className="h-6 w-6 text-primary" />
                            <span>Rendez-vous du {formatDateTime(rendezVous.date_heure)}</span>
                            <Badge variant={
                                rendezVous.statut === 'confirme' ? 'default' :
                                rendezVous.statut === 'annule' ? 'destructive' : 'outline'
                            } className="ml-2">
                                {rendezVous.statut === 'en_attente' && 'En attente'}
                                {rendezVous.statut === 'confirme' && 'Confirmé'}
                                {rendezVous.statut === 'annule' && 'Annulé'}
                            </Badge>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-4">
                            <UserIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Patient</h3>
                                <p className="text-sm text-gray-600">{rendezVous.patient.user.name}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <StethoscopeIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Professionnel</h3>
                                <p className="text-sm text-gray-600">
                                    {rendezVous.professionnel.user.name} ({rendezVous.professionnel.specialite})
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Clock3Icon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Date et heure</h3>
                                <p className="text-sm text-gray-600">{formatDateTime(rendezVous.date_heure)}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            {rendezVous.statut === 'confirme' ? (
                                <CheckIcon className="h-5 w-5 mt-0.5 text-green-500" />
                            ) : (
                                <XIcon className="h-5 w-5 mt-0.5 text-red-500" />
                            )}
                            <div>
                                <h3 className="font-medium">Statut</h3>
                                <Badge variant={
                                    rendezVous.statut === 'confirme' ? 'default' :
                                    rendezVous.statut === 'annule' ? 'destructive' : 'outline'
                                }>
                                    {rendezVous.statut === 'en_attente' && 'En attente'}
                                    {rendezVous.statut === 'confirme' && 'Confirmé'}
                                    {rendezVous.statut === 'annule' && 'Annulé'}
                                </Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}