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

interface DonneePhysiologique {
    id: number;
    patient_id: number;
    timestamp: string;
    frequence_cardiaque: number;
    saturation_oxygene: number;
    activite_physique: number;
    qualite_air: number;
    temperature: number;
    patient: {
        user: {
            name: string;
        };
    };
}

interface Props {
    donnee: DonneePhysiologique;
    patients: Patient[];
}

export default function DonneePhysiologiqueEdit({ donnee, patients }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        patient_id: donnee.patient_id.toString(),
        timestamp: donnee.timestamp.split(' ')[0] + 'T' + donnee.timestamp.split(' ')[1],
        frequence_cardiaque: donnee.frequence_cardiaque,
        saturation_oxygene: donnee.saturation_oxygene,
        activite_physique: donnee.activite_physique,
        qualite_air: donnee.qualite_air,
        temperature: donnee.temperature
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('donnees-physiologiques.update', donnee.id));
    };

    return (
        <AppLayout>
            <Head title={`Modifier donnée physiologique`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Modifier donnée physiologique</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('donnees-physiologiques.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                            <Label htmlFor="timestamp">Date et heure *</Label>
                            <Input
                                id="timestamp"
                                type="datetime-local"
                                value={data.timestamp}
                                onChange={(e) => setData('timestamp', e.target.value)}
                                required
                            />
                            {errors.timestamp && <p className="text-sm text-red-500">{errors.timestamp}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="frequence_cardiaque">Fréquence cardiaque (bpm) *</Label>
                            <Input
                                id="frequence_cardiaque"
                                type="number"
                                value={data.frequence_cardiaque}
                                onChange={(e) => setData('frequence_cardiaque', e.target.value)}
                                min="30"
                                max="200"
                                required
                            />
                            {errors.frequence_cardiaque && <p className="text-sm text-red-500">{errors.frequence_cardiaque}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="saturation_oxygene">Saturation en O₂ (%) *</Label>
                            <Input
                                id="saturation_oxygene"
                                type="number"
                                value={data.saturation_oxygene}
                                onChange={(e) => setData('saturation_oxygene', e.target.value)}
                                min="70"
                                max="100"
                                required
                            />
                            {errors.saturation_oxygene && <p className="text-sm text-red-500">{errors.saturation_oxygene}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="activite_physique">Activité physique (%) *</Label>
                            <Input
                                id="activite_physique"
                                type="number"
                                value={data.activite_physique}
                                onChange={(e) => setData('activite_physique', e.target.value)}
                                min="0"
                                max="100"
                                required
                            />
                            {errors.activite_physique && <p className="text-sm text-red-500">{errors.activite_physique}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="qualite_air">Qualité de l'air (%) *</Label>
                            <Input
                                id="qualite_air"
                                type="number"
                                value={data.qualite_air}
                                onChange={(e) => setData('qualite_air', e.target.value)}
                                min="0"
                                max="100"
                                required
                            />
                            {errors.qualite_air && <p className="text-sm text-red-500">{errors.qualite_air}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="temperature">Température (°C) *</Label>
                            <Input
                                id="temperature"
                                type="number"
                                step="0.1"
                                value={data.temperature}
                                onChange={(e) => setData('temperature', e.target.value)}
                                min="30"
                                max="45"
                                required
                            />
                            {errors.temperature && <p className="text-sm text-red-500">{errors.temperature}</p>}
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