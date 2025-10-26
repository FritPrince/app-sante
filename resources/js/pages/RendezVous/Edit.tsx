import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
    patient_id: number;
    professionnel_id: number;
    date_heure: string;
    statut: string;
    patient: Patient;
    professionnel: Professionnel;
}

interface Props {
    rendezVous: RendezVousMedical;
    patients: Patient[];
    professionnels: Professionnel[];
}

export default function RendezVousEdit({ rendezVous, patients, professionnels }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        patient_id: rendezVous.patient_id.toString(),
        professionnel_id: rendezVous.professionnel_id.toString(),
        date_heure: new Date(rendezVous.date_heure).toISOString().slice(0, 16),
        statut: rendezVous.statut
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('rendez-vous.update', rendezVous.id));
    };

    return (
        <AppLayout>
            <Head title={`Modifier le rendez-vous`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Modifier le rendez-vous</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('rendez-vous.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="patient_id">Patient</Label>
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
                                            {patient.user.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.patient_id && <p className="text-sm text-red-500">{errors.patient_id}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="professionnel_id">Professionnel</Label>
                            <Select
                                value={data.professionnel_id}
                                onValueChange={(value) => setData('professionnel_id', value)}
                                required
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner un professionnel" />
                                </SelectTrigger>
                                <SelectContent>
                                    {professionnels.map((pro) => (
                                        <SelectItem key={pro.id} value={pro.id.toString()}>
                                            {pro.user.name} ({pro.specialite})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.professionnel_id && <p className="text-sm text-red-500">{errors.professionnel_id}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date_heure">Date et heure</Label>
                            <Input
                                id="date_heure"
                                type="datetime-local"
                                value={data.date_heure}
                                onChange={(e) => setData('date_heure', e.target.value)}
                                required
                            />
                            {errors.date_heure && <p className="text-sm text-red-500">{errors.date_heure}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="statut">Statut</Label>
                            <Select
                                value={data.statut}
                                onValueChange={(value) => setData('statut', value)}
                                required
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Statut" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en_attente">En attente</SelectItem>
                                    <SelectItem value="confirme">Confirmé</SelectItem>
                                    <SelectItem value="annule">Annulé</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.statut && <p className="text-sm text-red-500">{errors.statut}</p>}
                        </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                        <Button type="submit" disabled={processing}>
                            Enregistrer les modifications
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}