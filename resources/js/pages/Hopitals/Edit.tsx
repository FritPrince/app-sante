import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Hopital {
    id: number;
    nom: string;
    adresse: string;
    tel: string;
    email: string;
    image: string | null; // Ajout de l'attribut image
}

interface Props {
    hopital: Hopital;
}

export default function HopitalEdit({ hopital }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        nom: hopital.nom,
        adresse: hopital.adresse,
        tel: hopital.tel,
        email: hopital.email,
        image: null as File | null,

    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('hopitals.update', hopital.id));
    };

    return (
        <AppLayout>
            <Head title={`Modifier ${hopital.nom}`} />

            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Modifier {hopital.nom}</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('hopitals.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="nom">Nom</Label>
                        <Input
                            id="nom"
                            value={data.nom}
                            onChange={(e) => setData('nom', e.target.value)}
                            placeholder="Nom de l'hôpital"
                            className="w-full"
                        />
                        {errors.nom && <p className="text-sm text-red-500">{errors.nom}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="image">Image</Label>
                        <Input
                            id="image"
                            type="file"
                            onChange={(e) => {
                                if (e.target.files) {
                                    setData('image', e.target.files[0]);
                                }
                            }}
                            accept="image/*"
                        />
                        {errors.image && <p className="text-sm text-red-500">{errors.image}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="adresse">Adresse</Label>
                        <Textarea
                            id="adresse"
                            value={data.adresse}
                            onChange={(e) => setData('adresse', e.target.value)}
                            placeholder="Adresse complète"
                            className="w-full"
                        />
                        {errors.adresse && <p className="text-sm text-red-500">{errors.adresse}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="tel">Téléphone</Label>
                            <Input
                                id="tel"
                                value={data.tel}
                                onChange={(e) => setData('tel', e.target.value)}
                                placeholder="Numéro de téléphone"
                            />
                            {errors.tel && <p className="text-sm text-red-500">{errors.tel}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="Adresse email"
                            />
                            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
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