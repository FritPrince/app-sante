import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { UserIcon, HospitalIcon, StethoscopeIcon, EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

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
    professionnels: {
        data: Professionnel[];
        links: any[];
    };
}

const getDisponibiliteVariant = (disponible: boolean) => {
    return disponible ? 'default' : 'destructive';
};

export default function ProfessionnelIndex({ professionnels }: Props) {
    return (
        <AppLayout>
            <Head title="Gestion des professionnels" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Professionnels de santé</h1>
                    <Button asChild>
                        <Link href={route('professionnels.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Nouveau professionnel
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nom</TableHead>
                                <TableHead>Hôpital</TableHead>
                                <TableHead>Spécialité</TableHead>
                                <TableHead>Disponibilité</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {professionnels.data.map((professionnel) => (
                                <TableRow key={professionnel.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <UserIcon className="h-4 w-4 text-blue-500" />
                                            {professionnel.user.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <HospitalIcon className="h-4 w-4 text-green-500" />
                                            {professionnel.hopital.nom}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <StethoscopeIcon className="h-4 w-4 text-purple-500" />
                                            {professionnel.specialite}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={getDisponibiliteVariant(professionnel.disponible)}>
                                            {professionnel.disponible ? 'Disponible' : 'Indisponible'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('professionnels.show', professionnel.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('professionnels.edit', professionnel.id)}>
                                                <PencilIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AppLayout>
    );
}