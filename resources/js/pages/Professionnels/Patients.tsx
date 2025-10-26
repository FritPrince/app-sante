import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserIcon, XIcon } from 'lucide-react';

interface UserData {
    id: number;
    name: string;
}

interface ProfessionnelData {
    id: number;
    user?: UserData;
}

interface PatientData {
    id: number;
    user?: UserData;
}

interface Props {
    professionnel: ProfessionnelData;
    patients: {
        data: PatientData[];
        links: any[];
    };
    allPatients: PatientData[];
}

export default function ProfessionnelPatients({ professionnel, patients, allPatients }: Props) {
    const { data, setData, post, processing, reset } = useForm({
        patient_id: ''
    });

    const { reload } = usePage();

    const safeProfessionnel = {
        ...professionnel,
        user: professionnel.user || { id: 0, name: 'Professionnel inconnu' }
    };

    const safePatients = patients.data.map(patient => ({
        ...patient,
        user: patient.user || { id: 0, name: 'Patient inconnu' }
    }));

    const safeAllPatients = allPatients.map(patient => ({
        ...patient,
        user: patient.user || { id: 0, name: 'Patient inconnu' }
    }));

    const handleAttach = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('professionnels.patients.attach', safeProfessionnel.id), {
            onSuccess: () => {
                reset();
                reload(); // Recharge les données
            }
        });
    };

    return (
        <AppLayout>
            <Head title={`Patients de ${safeProfessionnel.user.name}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">
                        Patients suivis par {safeProfessionnel.user.name}
                    </h1>
                    <Button variant="outline" asChild>
                        <Link href={route('professionnels.index')}>Retour</Link>
                    </Button>
                </div>

                <div className="space-y-4">
                    {safeAllPatients.length > 0 ? (
                        <form onSubmit={handleAttach} className="flex gap-4">
                            <Select 
                                value={data.patient_id}
                                onValueChange={(value) => setData('patient_id', value)}
                                required
                            >
                                <SelectTrigger className="w-[300px]">
                                    <SelectValue placeholder="Sélectionner un patient" />
                                </SelectTrigger>
                                <SelectContent>
                                    {safeAllPatients.map((patient) => (
                                        <SelectItem 
                                            key={patient.id} 
                                            value={patient.id.toString()}
                                        >
                                            {patient.user.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button type="submit" disabled={processing}>
                                Ajouter
                            </Button>
                        </form>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            Tous les patients sont déjà associés à ce professionnel
                        </p>
                    )}

                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nom</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {safePatients.length > 0 ? (
                                    safePatients.map((patient) => (
                                        <TableRow key={patient.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <UserIcon className="h-4 w-4 text-blue-500" />
                                                    {patient.user.name}
                                                </div>
                                            </TableCell>
                                            <TableCell className="flex justify-end">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        method="delete"
                                                        href={route('professionnels.patients.detach', [
                                                            safeProfessionnel.id, 
                                                            patient.id
                                                        ])}
                                                        preserveScroll
                                                    >
                                                        <XIcon className="h-4 w-4 text-red-500" />
                                                    </Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={2} className="text-center py-4">
                                            Aucun patient associé pour le moment
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}