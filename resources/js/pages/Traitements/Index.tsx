import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PillIcon, CalendarIcon, EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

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
}

interface Props {
    traitements: {
        data: Traitement[];
        links: any[];
    };
}

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
};

const getStatusVariant = (statut: string) => {
    switch(statut) {
        case 'En cours': return 'default';
        case 'Terminé': return 'destructive';
        case 'À venir': return 'outline';
        default: return 'secondary';
    }
};

export default function TraitementIndex({ traitements }: Props) {
    return (
        <AppLayout>
            <Head title="Gestion des traitements" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Traitements médicaux</h1>
                    <Button asChild>
                        <Link href={route('traitements.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Nouveau traitement
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Médicament</TableHead>
                                <TableHead>Patient</TableHead>
                                <TableHead>Posologie</TableHead>
                                <TableHead>Période</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {traitements.data.map((traitement) => (
                                <TableRow key={traitement.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <PillIcon className="h-4 w-4 text-blue-500" />
                                            {traitement.medoc}
                                        </div>
                                    </TableCell>
                                    <TableCell>{traitement.patient.user.name}</TableCell>
                                    <TableCell>{traitement.posologie}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <CalendarIcon className="h-4 w-4 text-gray-500" />
                                            {formatDate(traitement.date_deb)} - {formatDate(traitement.date_fin)}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(traitement.statut)}>
                                            {traitement.statut}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('traitements.show', traitement.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('traitements.edit', traitement.id)}>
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