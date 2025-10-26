import { Head, Link, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Patients', href: '/patients' },
    { title: 'Nouveau patient', href: '/patients/create' },
];

export default function PatientCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        adresse: '',
        dateNaissance: '',
        sexe: '',
        historique_medic: '',
        facteurs_declenchants: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('patients.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nouveau patient" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Nouveau patient</h1>
                        <p className="text-muted-foreground mt-1">
                            Ajouter un nouveau patient au système
                        </p>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nom complet *</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Nom complet"
                                required
                            />
                            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="Email"
                                required
                            />
                            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Mot de passe *</Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Mot de passe"
                                required
                            />
                            {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="adresse">Adresse</Label>
                            <Input
                                id="adresse"
                                value={data.adresse}
                                onChange={(e) => setData('adresse', e.target.value)}
                                placeholder="Adresse"
                            />
                            {errors.adresse && <p className="text-sm text-red-500">{errors.adresse}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="dateNaissance">Date de naissance</Label>
                            <Input
                                id="dateNaissance"
                                type="date"
                                value={data.dateNaissance}
                                onChange={(e) => setData('dateNaissance', e.target.value)}
                            />
                            {errors.dateNaissance && <p className="text-sm text-red-500">{errors.dateNaissance}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="sexe">Sexe</Label>
                            <Select
                                value={data.sexe}
                                onValueChange={(value) => setData('sexe', value)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner le sexe" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="M">Masculin</SelectItem>
                                    <SelectItem value="F">Féminin</SelectItem>
                                    <SelectItem value="Autre">Autre</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.sexe && <p className="text-sm text-red-500">{errors.sexe}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="historique_medic">Historique médical</Label>
                        <Textarea
                            id="historique_medic"
                            value={data.historique_medic}
                            onChange={(e) => setData('historique_medic', e.target.value)}
                            placeholder="Décrire l'historique médical du patient"
                            rows={4}
                        />
                        {errors.historique_medic && <p className="text-sm text-red-500">{errors.historique_medic}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="facteurs_declenchants">Facteurs déclenchants</Label>
                        <Textarea
                            id="facteurs_declenchants"
                            value={data.facteurs_declenchants}
                            onChange={(e) => setData('facteurs_declenchants', e.target.value)}
                            placeholder="Décrire les facteurs déclenchants des crises"
                            rows={4}
                        />
                        {errors.facteurs_declenchants && <p className="text-sm text-red-500">{errors.facteurs_declenchants}</p>}
                    </div>

                    <div className="flex justify-end gap-4">
                        <Button variant="outline" asChild>
                            <Link href={route('patients.index')}>Annuler</Link>
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Création en cours...' : 'Créer le patient'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}