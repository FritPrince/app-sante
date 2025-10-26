import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, WatchIcon, UserIcon, PencilIcon, ArrowLeftIcon } from 'lucide-react';

interface Patient {
    id: number;
    user: {
        name: string;
    };
}

interface Bracelet {
    id: number;
    modele: string;
    date_activation: string;
    date_expir: string;
    patient: Patient;
    created_at: string;
    updated_at: string;
}

interface Props {
    bracelet: Bracelet;
}

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

const getStatus = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    return expiry < today ? 'expiré' : 'actif';
};

export default function BraceletShow({ bracelet }: Props) {
    return (
        <AppLayout>
            <Head title={`Détails bracelet - ${bracelet.modele}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Button variant="outline" asChild>
                        <Link href={route('bracelets.index')}>
                            <ArrowLeftIcon className="h-4 w-4 mr-2" />
                            Retour
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href={route('bracelets.edit', bracelet.id)}>
                            <PencilIcon className="h-4 w-4 mr-2" />
                            Modifier
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <WatchIcon className="h-5 w-5" />
                                <span>Informations du bracelet</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Modèle</p>
                                <p className="mt-1 font-medium">{bracelet.modele}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Statut</p>
                                <div className="mt-1">
                                    <Badge variant={getStatus(bracelet.date_expir) === 'actif' ? 'default' : 'destructive'}>
                                        {getStatus(bracelet.date_expir)}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <UserIcon className="h-5 w-5" />
                                <span>Patient associé</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium">{bracelet.patient.user.name}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarIcon className="h-5 w-5" />
                                <span>Dates importantes</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Date d'activation</p>
                                <p className="mt-1">{formatDate(bracelet.date_activation)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Date d'expiration</p>
                                <p className="mt-1">{formatDate(bracelet.date_expir)}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}