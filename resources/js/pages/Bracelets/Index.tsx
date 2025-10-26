import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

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
}

interface Props {
    bracelets: {
        data: Bracelet[];
        links: any[];
    };
}

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
};

const getStatus = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    return expiry < today ? 'expiré' : 'actif';
};

export default function BraceletIndex({ bracelets }: Props) {
    return (
        <AppLayout>
            <Head title="Gestion des bracelets" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Gestion des bracelets</h1>
                    <Button asChild>
                        <Link href={route('bracelets.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Ajouter un bracelet
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Modèle</TableHead>
                                <TableHead>Patient</TableHead>
                                <TableHead>Date activation</TableHead>
                                <TableHead>Date expiration</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bracelets.data.map((bracelet) => (
                                <TableRow key={bracelet.id}>
                                    <TableCell>{bracelet.modele}</TableCell>
                                    <TableCell>{bracelet.patient.user.name}</TableCell>
                                    <TableCell>{formatDate(bracelet.date_activation)}</TableCell>
                                    <TableCell>{formatDate(bracelet.date_expir)}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatus(bracelet.date_expir) === 'actif' ? 'default' : 'destructive'}>
                                            {getStatus(bracelet.date_expir)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('bracelets.show', bracelet.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('bracelets.edit', bracelet.id)}>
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