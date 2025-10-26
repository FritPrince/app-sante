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

interface Bracelet {
    id: number;
    patient_id: number;
    modele: string;
    date_activation: string;
    date_expir: string;
    patient: {
        user: {
            name: string;
        };
    };
}

interface Props {
    bracelet: Bracelet;
    patients: Patient[];
}

export default function BraceletEdit({ bracelet, patients }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        patient_id: bracelet.patient_id.toString(),
        modele: bracelet.modele,
        date_activation: bracelet.date_activation,
        date_expir: bracelet.date_expir,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('bracelets.update', bracelet.id));
    };

    return (
        <AppLayout>
            <Head title={`Modifier bracelet - ${bracelet.modele}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Modifier le bracelet</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('bracelets.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="patient_id">Patient</Label>
                        <Select
                            value={data.patient_id}
                            onValueChange={(value) => setData('patient_id', value)}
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
                        <Label htmlFor="modele">Modèle</Label>
                        <Input
                            id="modele"
                            value={data.modele}
                            onChange={(e) => setData('modele', e.target.value)}
                        />
                        {errors.modele && <p className="text-sm text-red-500">{errors.modele}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date_activation">Date d'activation</Label>
                            <Input
                                id="date_activation"
                                type="date"
                                value={data.date_activation}
                                onChange={(e) => setData('date_activation', e.target.value)}
                            />
                            {errors.date_activation && <p className="text-sm text-red-500">{errors.date_activation}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="date_expir">Date d'expiration</Label>
                            <Input
                                id="date_expir"
                                type="date"
                                value={data.date_expir}
                                onChange={(e) => setData('date_expir', e.target.value)}
                            />
                            {errors.date_expir && <p className="text-sm text-red-500">{errors.date_expir}</p>}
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