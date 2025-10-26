import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Patient {
    id: number;
    name: string;
}

interface Traitement {
    id: number;
    patient_id: number;
    medoc: string;
    posologie: string;
    date_deb: string;
    date_fin: string;
    patient: {
        user: {
            name: string;
        };
    };
}

interface Props {
    traitement: Traitement;
    patients: Patient[];
}

export default function TraitementEdit({ traitement, patients }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        patient_id: traitement.patient_id.toString(),
        medoc: traitement.medoc,
        posologie: traitement.posologie,
        date_deb: traitement.date_deb,
        date_fin: traitement.date_fin,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('traitements.update', traitement.id));
    };

    return (
        <AppLayout>
            <Head title={`Modifier traitement - ${traitement.medoc}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Modifier traitement</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('traitements.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="patient_id">Patient *</Label>
                        <Select
                            value={data.patient_id}
                            onValueChange={(value) => setData('patient_id', value)}
                            required
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un patient" />
                            </SelectTrigger>
                            <SelectContent>
                                {patients.map((patient) => (
                                    <SelectItem key={patient.id} value={patient.id.toString()}>
                                        {patient.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.patient_id && <p className="text-sm text-red-500">{errors.patient_id}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="medoc">Médicament *</Label>
                        <Input
                            id="medoc"
                            value={data.medoc}
                            onChange={(e) => setData('medoc', e.target.value)}
                            required
                        />
                        {errors.medoc && <p className="text-sm text-red-500">{errors.medoc}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="posologie">Posologie *</Label>
                        <Input
                            id="posologie"
                            value={data.posologie}
                            onChange={(e) => setData('posologie', e.target.value)}
                            required
                        />
                        {errors.posologie && <p className="text-sm text-red-500">{errors.posologie}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date_deb">Date début *</Label>
                            <Input
                                id="date_deb"
                                type="date"
                                value={data.date_deb}
                                onChange={(e) => setData('date_deb', e.target.value)}
                                required
                            />
                            {errors.date_deb && <p className="text-sm text-red-500">{errors.date_deb}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="date_fin">Date fin *</Label>
                            <Input
                                id="date_fin"
                                type="date"
                                value={data.date_fin}
                                onChange={(e) => setData('date_fin', e.target.value)}
                                required
                            />
                            {errors.date_fin && <p className="text-sm text-red-500">{errors.date_fin}</p>}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Enregistrement...' : 'Enregistrer'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}