import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

export default function ProfessionnelCreate({ hopitals }: { hopitals: Array<{ id: number, nom: string }> }) {
    const { data, setData, post, processing, errors } = useForm({
        // User data
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        adresse: '',
        dateNaissance: '',
        sexe: '',
        
        // Professionnel data
        hopital_id: '',
        specialite: '',
        disponible: true
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('professionnels.store'));
    };

    return (
        <AppLayout>
            <Head title="Créer un professionnel" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Nouveau professionnel</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('professionnels.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nom complet</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                            />
                            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="password">Mot de passe</Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password_confirmation">Confirmation</Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="adresse">Adresse</Label>
                            <Input
                                id="adresse"
                                value={data.adresse}
                                onChange={(e) => setData('adresse', e.target.value)}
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
                                    <SelectValue placeholder="Sélectionner" />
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

                    <div className="border-t pt-4">
                        <h3 className="text-lg font-medium mb-4">Informations professionnelles</h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="hopital_id">Hôpital</Label>
                                <Select
                                    value={data.hopital_id}
                                    onValueChange={(value) => setData('hopital_id', value)}
                                    required
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Sélectionner un hôpital" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {hopitals.map((hopital) => (
                                            <SelectItem key={hopital.id} value={hopital.id.toString()}>
                                                {hopital.nom}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.hopital_id && <p className="text-sm text-red-500">{errors.hopital_id}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="specialite">Spécialité</Label>
                                <Input
                                    id="specialite"
                                    value={data.specialite}
                                    onChange={(e) => setData('specialite', e.target.value)}
                                    required
                                />
                                {errors.specialite && <p className="text-sm text-red-500">{errors.specialite}</p>}
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 mt-4">
                            <Checkbox
                                id="disponible"
                                checked={data.disponible}
                                onCheckedChange={(checked) => setData('disponible', checked as boolean)}
                            />
                            <Label htmlFor="disponible">Disponible</Label>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                        <Button type="submit" disabled={processing}>
                            Enregistrer
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}