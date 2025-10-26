import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, ClockIcon, UserIcon, StethoscopeIcon, EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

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
}

interface Props {
    rendezVous: {
        data: RendezVousMedical[];
        links: any[];
    };
}

const getStatusVariant = (statut: string) => {
    switch(statut) {
        case 'confirme': return 'default';
        case 'annule': return 'destructive';
        case 'en_attente': return 'outline';
        default: return 'secondary';
    }
};

const formatDateTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export default function RendezVousIndex({ rendezVous }: Props) {
    return (
        <AppLayout>
            <Head title="Gestion des rendez-vous médicaux" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Rendez-vous médicaux</h1>
                    <Button asChild>
                        <Link href={route('rendez-vous.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Nouveau rendez-vous
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Patient</TableHead>
                                <TableHead>Professionnel</TableHead>
                                <TableHead>Date/Heure</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rendezVous.data.map((rdv) => (
                                <TableRow key={rdv.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <UserIcon className="h-4 w-4 text-blue-500" />
                                            {rdv.patient.user.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <StethoscopeIcon className="h-4 w-4 text-green-500" />
                                            {rdv.professionnel.user.name} ({rdv.professionnel.specialite})
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <CalendarIcon className="h-4 w-4 text-gray-500" />
                                            <ClockIcon className="h-4 w-4 text-gray-500" />
                                            {formatDateTime(rdv.date_heure)}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(rdv.statut)}>
                                            {rdv.statut === 'en_attente' && 'En attente'}
                                            {rdv.statut === 'confirme' && 'Confirmé'}
                                            {rdv.statut === 'annule' && 'Annulé'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('rendez-vous.show', rdv.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('rendez-vous.edit', rdv.id)}>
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