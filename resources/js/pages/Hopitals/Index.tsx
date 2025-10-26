import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Building2Icon, EyeIcon, PencilIcon, PlusIcon } from 'lucide-react';

interface Hopital {
    id: number;
    nom: string;
    adresse: string;
    tel: string;
    email: string;
    image: string | null; // Ajout de l'attribut image
}

interface Props {
    hopitals: {
        data: Hopital[];
        links: any[];
    };
}

export default function HopitalIndex({ hopitals }: Props) {
    return (
        <AppLayout>
            <Head title="Gestion des hôpitaux" />

            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Hôpitaux</h1>
                    <Button asChild>
                        <Link href={route('hopitals.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Nouvel hôpital
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nom</TableHead>
                                <TableHead>Adresse</TableHead>
                                <TableHead>Téléphone</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {hopitals.data.map((hopital) => (
                                <TableRow key={hopital.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {hopital.image ? (
                                                <img
                                                    src={`/storage/${hopital.image}`}
                                                    alt={hopital.nom}
                                                    className="h-10 w-10 rounded-full object-cover"
                                                />
                                            ) : (
                                                <Building2Icon className="h-10 w-10 p-2 rounded-full bg-gray-100 text-gray-400" />
                                            )}
                                            {hopital.nom}
                                        </div>
                                    </TableCell>
                                    <TableCell className="max-w-[200px] truncate">{hopital.adresse}</TableCell>
                                    <TableCell>{hopital.tel}</TableCell>
                                    <TableCell>{hopital.email}</TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('hopitals.show', hopital.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('hopitals.edit', hopital.id)}>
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