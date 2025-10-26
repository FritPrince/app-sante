import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserIcon, HospitalIcon, StethoscopeIcon, CheckIcon, XIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface User {
    id: number;
    name: string;
}

interface Hopital {
    id: number;
    nom: string;
}

interface Professionnel {
    id: number;
    user: User;
    hopital: Hopital;
    specialite: string;
    disponible: boolean;
}

interface Props {
    professionnel: Professionnel;
}

export default function ProfessionnelShow({ professionnel }: Props) {
    return (
        <AppLayout>
            <Head title={professionnel.user.name} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">{professionnel.user.name}</h1>
                    <div className="flex space-x-2">
                        <Button variant="outline" asChild>
                            <Link href={route('professionnels.edit', professionnel.id)}>
                                Modifier
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={route('professionnels.index')}>
                                Retour
                            </Link>
                        </Button>
                        <Button asChild>
    <Link href={route('professionnels.patients', professionnel.id)}>
        Gérer les patients
    </Link>
</Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Informations du professionnel</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-4">
                            <UserIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Nom</h3>
                                <p className="text-sm text-gray-600">{professionnel.user.name}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <HospitalIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Hôpital</h3>
                                <p className="text-sm text-gray-600">{professionnel.hopital.nom}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <StethoscopeIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Spécialité</h3>
                                <p className="text-sm text-gray-600">{professionnel.specialite}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            {professionnel.disponible ? (
                                <CheckIcon className="h-5 w-5 mt-0.5 text-green-500" />
                            ) : (
                                <XIcon className="h-5 w-5 mt-0.5 text-red-500" />
                            )}
                            <div>
                                <h3 className="font-medium">Statut</h3>
                                <Badge variant={professionnel.disponible ? 'default' : 'destructive'}>
                                    {professionnel.disponible ? 'Disponible' : 'Indisponible'}
                                </Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}