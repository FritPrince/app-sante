import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PillIcon, CalendarIcon, UserIcon, PencilIcon, ArrowLeftIcon } from 'lucide-react';

interface Patient {
    id: number;
    user: {
        name: string;
    };
}

interface Traitement {
    id: number;
    medoc: string;
    posologie: string;
    date_deb: string;
    date_fin: string;
    patient: Patient;
    statut: string;
    created_at: string;
}

interface Props {
    traitement: Traitement;
}

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

const getStatusVariant = (statut: string) => {
    switch(statut) {
        case 'En cours': return 'default';
        case 'Terminé': return 'destructive';
        case 'À venir': return 'outline';
        default: return 'secondary';
    }
};

export default function TraitementShow({ traitement }: Props) {
    return (
        <AppLayout>
            <Head title={`Détails traitement - ${traitement.medoc}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Button variant="outline" asChild>
                        <Link href={route('traitements.index')}>
                            <ArrowLeftIcon className="h-4 w-4 mr-2" />
                            Retour
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href={route('traitements.edit', traitement.id)}>
                            <PencilIcon className="h-4 w-4 mr-2" />
                            Modifier
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <PillIcon className="h-5 w-5" />
                                <span>Médicament</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium text-lg">{traitement.medoc}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserIcon className="h-5 w-5" />
                                <span>Patient</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium">{traitement.patient.user.name}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Posologie</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-line">{traitement.posologie}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarIcon className="h-5 w-5" />
                                <span>Période de traitement</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <p className="text-sm text-muted-foreground">Date début</p>
                                <p>{formatDate(traitement.date_deb)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Date fin</p>
                                <p>{formatDate(traitement.date_fin)}</p>
                            </div>
                            <div className="mt-4">
                                <Badge variant={getStatusVariant(traitement.statut)}>
                                    {traitement.statut}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}