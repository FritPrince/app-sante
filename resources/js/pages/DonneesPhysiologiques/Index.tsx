import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { HeartPulseIcon, ActivityIcon, ThermometerIcon, EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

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
    donnees: {
        data: DonneePhysiologique[];
        links: any[];
    };
}

const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR');
};

const getFreqCardiaqueStatus = (freq: number) => {
    if (freq < 60) return 'low';
    if (freq > 100) return 'high';
    return 'normal';
};

export default function DonneePhysiologiqueIndex({ donnees }: Props) {
    return (
        <AppLayout>
            <Head title="Données physiologiques" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Données physiologiques</h1>
                    <Button asChild>
                        <Link href={route('donnees-physiologiques.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Nouvelle entrée
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Patient</TableHead>
                                <TableHead>Date/Heure</TableHead>
                                <TableHead className="text-right">Fréq. cardiaque</TableHead>
                                <TableHead className="text-right">Sat. O₂</TableHead>
                                <TableHead className="text-right">Activité</TableHead>
                                <TableHead className="text-right">Température</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {donnees.data.map((donnee) => (
                                <TableRow key={donnee.id}>
                                    <TableCell>{donnee.patient.user.name}</TableCell>
                                    <TableCell>{formatDateTime(donnee.timestamp)}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <HeartPulseIcon className="h-4 w-4 text-gray-500" />
                                            <Badge variant={getFreqCardiaqueStatus(donnee.frequence_cardiaque)}>
                                                {donnee.frequence_cardiaque} bpm
                                            </Badge>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={donnee.saturation_oxygene < 95 ? 'destructive' : 'default'}>
                                            {donnee.saturation_oxygene}%
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <ActivityIcon className="h-4 w-4 text-gray-500" />
                                            {donnee.activite_physique}%
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <ThermometerIcon className="h-4 w-4 text-gray-500" />
                                            {donnee.temperature}°C
                                        </div>
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('donnees-physiologiques.show', donnee.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('donnees-physiologiques.edit', donnee.id)}>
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